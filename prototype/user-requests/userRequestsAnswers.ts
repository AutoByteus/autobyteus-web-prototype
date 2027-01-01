/**
 * request-user-action-1016 (design): what the node answers about the example agents' runs: their stored conversation and
 * activity, their definition, the files they name; an archived or deleted run takes its requests with it.
 */
import { EXAMPLES, exampleFileText, type Example } from './userRequestsFixture'
import { dropRuns, exampleOfRun, nodeRequestId, stateOf, stopExample } from './userRequestsWorld'
import { readAnswers } from '~/utils/userActionRequests/answerMessage'

const plain = <T>(value: T): T => JSON.parse(JSON.stringify(value))
const iso = (ts: number): string => new Date(ts).toISOString()
const resultOf = (id: string) => ({ request_id: nodeRequestId(id), message: 'The user is asked. Their answer is their next message. End your turn now.' })

/** What another agent handed it, as the node keeps it. */
const handed = ({ asked, from }: Example) => ({ role: 'user', content: `You received a message from the agent with sender address "${from!.address}" and sender run id "${from!.runId}".\nmessage:\n${asked}`, senderAgentRunId: from!.runId, senderAddress: from!.address })
export const conversationOf = (example: Example): any[] => stateOf(example).entries.map((entry, index) => {
  if (example.from && index === 0) return { kind: 'inter_agent_message', ...handed(example), ts: iso(entry.ts) }
  if (entry.kind === 'tool') return { kind: 'tool_call', invocationId: entry.id, toolName: entry.call.tool, toolArgs: plain(entry.call.args), toolResult: entry.call.result ?? null, toolError: entry.call.error ?? null, ts: iso(entry.ts) }
  if (entry.kind !== 'request') return { kind: 'message', role: entry.kind === 'user' ? 'user' : 'assistant', content: entry.text, ts: iso(entry.ts) }
  const { id, ...toolArgs } = plain(entry.request)
  return { kind: 'tool_call', invocationId: id, toolName: 'request_user_action', toolArgs, toolResult: resultOf(id), ts: iso(entry.ts) }
})
export const activitiesOf = (example: Example): any[] => stateOf(example).entries.flatMap((entry) => {
  if (entry.kind === 'tool') return [{ kind: 'tool', invocationId: entry.id, toolName: entry.call.tool, type: 'tool_call', status: entry.call.error ? 'error' : 'success', contextText: '', arguments: plain(entry.call.args), logs: [], result: entry.call.result ?? null, error: entry.call.error ?? null, ts: iso(entry.ts) }]
  if (entry.kind !== 'request') return []
  const { id, ...args } = plain(entry.request)
  return [{ kind: 'tool', invocationId: id, toolName: 'request_user_action', type: 'tool_call', status: 'success', contextText: '', arguments: args, logs: [], result: resultOf(id), error: null, ts: iso(entry.ts) }]
})

const DEFINITIONS: Record<string, string> = { 'Research Assistant': 'agent-researcher', 'Documentation Writer': 'agent-writer' }
/** The examples outside the first workspace. */
const FOLDERS: Record<string, string> = { thanks: '/synthetic/temp_workspace' }

/** The logo has the colour he picked. */
const logoColour = (): string => {
  const logo = EXAMPLES.find((example) => example.key === 'logo')!
  const answer = stateOf(logo).entries.flatMap((entry) => (entry.kind === 'user' ? readAnswers(entry.text).answers : []))[0]?.answer ?? ''
  return /orange|橙/.test(answer) ? '#ea580c' : /green|绿/.test(answer) ? '#166534' : '#1e3a8a'
}
/** The address an example's file loads from, in place of the node's: the viewers show it as they show a node's file. */
export const exampleFileUrl = (path: string): string | null => {
  const text = exampleFileText(path)
  if (text === null) return null
  return `data:${path.endsWith('.svg') ? 'image/svg+xml' : 'text/markdown'};charset=utf-8,${encodeURIComponent(text.replaceAll('LOGO', logoColour()))}`
}

/** A Task handed to the Team whose researcher waits. */
const PROJECT = 'project-prototype-launch'
const startPageTask = () => ({
  __typename: 'ProjectTask', taskId: 'task-start-page', taskKey: 'prototype-launch-9', dependsOnTaskIds: [], projectId: PROJECT, title: 'New start page', description: 'Look at the new start page with fresh eyes.',
  status: 'IN_PROGRESS', createdAt: '2026-08-22T04:00:00.000Z', updatedAt: '2026-08-22T04:00:00.000Z', contextFiles: [], comments: [], partOfTaskId: null,
  root: { __typename: 'TaskRoot', kind: 'team', recipientAddress: '/product_review_team', teamRunId: 'worker-team-review-001', ingressAgentRunId: 'worker-team-review-researcher-001',
    hostRoot: { __typename: 'TaskRootHost', kind: 'agent', runId: 'run-research-001' }, start: 'started', startError: null, closed: false, status: stateOf(EXAMPLES.find((example) => example.key === 'design')!).status },
})

export const withUserRequests = (name: string, variables: Record<string, any>, data: any): any => {
  if (name === 'GetFileContent') {
    const text = exampleFileText(String(variables.filePath ?? ''))
    return text === null ? data : { fileContent: text }
  }
  if (name === 'GetProjectTasks' && variables.projectId === PROJECT && data?.projectTasks?.length) return { ...data, projectTasks: [...data.projectTasks, startPageTask()] }
  if (name === 'TerminateAgentRun') {
    const stopped = exampleOfRun(variables.agentRunId ?? variables.runId)
    if (stopped) stopExample(stopped)
    return data
  }
  if (/^(Archive|Delete)Stored/.test(name)) {
    dropRuns([variables.runId, variables.teamRunId, variables.orgRunId, ...(data?.archiveStoredAgentRunGroup?.archivedRunIds ?? [])].filter(Boolean))
    return data
  }
  const example = exampleOfRun(variables.runId ?? variables.agentRunId)
  if (!example || !data) return data
  const lastActivityAt = iso(stateOf(example).entries.at(-1)!.ts)
  if (name === 'GetRunProjection' && data.getRunProjection) {
    return { ...data, getRunProjection: { ...data.getRunProjection, runId: variables.runId, summary: example.title ?? data.getRunProjection.summary, lastActivityAt, conversation: conversationOf(example), activities: activitiesOf(example), hasEarlierActiveTraceEvents: false } }
  }
  if (name === 'GetTeamMemberRunProjection' && data.getTeamMemberRunProjection) {
    return { ...data, getTeamMemberRunProjection: { ...data.getTeamMemberRunProjection, lastActivityAt, conversation: conversationOf(example), activities: activitiesOf(example), hasEarlierActiveTraceEvents: false } }
  }
  if (name === 'GetAgentRunResumeConfig' && data.getAgentRunResumeConfig && DEFINITIONS[example.agentName]) {
    return { ...data, getAgentRunResumeConfig: { ...data.getAgentRunResumeConfig, runId: variables.runId, isActive: true,
      metadataConfig: { ...data.getAgentRunResumeConfig.metadataConfig, agentDefinitionId: DEFINITIONS[example.agentName], ...(FOLDERS[example.key] ? { workspaceRootPath: FOLDERS[example.key] } : {}) } } }
  }
  if (name === 'GetAgentRunCollaboration' && String(variables.runId).startsWith('rua-')) return { agentRunCollaboration: null }
  return data
}
