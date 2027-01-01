/**
 * autobyteus-1083 (design): the teams the App Builder gives its parts to, as the node tells of them: under the conversation
 * (`runTree`), their messages (`agentRunCollaboration`, its stream), their members' conversations, their states and their
 * Tasks. What they do is played in appBuilderWorld.mjs; the rows, the tab Messages and the run view are the app's own.
 */
import { buildConversationFromProjection, type RunProjectionConversationEntry } from '~/services/runHydration/runProjectionConversation'
import { exampleOfRun, presentRuns, stateOf, stopExample, wakeExample } from '~/prototype/user-requests/userRequestsWorld'
import { conversationOf } from '~/prototype/user-requests/userRequestsAnswers'
import { APP_BUILDER, TEAM, appProjects, wakeTeam, type AppTeam, type AppTeamMember, type AppWork } from './appBuilderWorld.mjs'

const HOST_ADDRESS = '/app_builder'
const iso = (at: number) => new Date(at).toISOString()
const plain = <T>(value: T): T => JSON.parse(JSON.stringify(value))
const definitionIdOf = (member: string) => `team-local-agent:${TEAM.id}:${member.replaceAll('_', '-')}`
const addressOf = (member: string) => `${TEAM.address}/${member}`
const pictureOf = (member: string) => `/prototype-assets/app-team/${member.replaceAll('_', '-')}.png`
/** Their pictures, for the rows (`GetAgentDefinitionAvatars`). */
export const teamPictures = () => TEAM.members.map((member) => ({ __typename: 'AgentDefinition', id: definitionIdOf(member), avatarUrl: pictureOf(member) }))
export const teamPictureOf = (agentRunId: string) => pictureOf(agentRunId.split('.').pop()!)

/** A member that waits for him is one of the examples of prototype/user-requests/: its state is kept there. */
export const memberStatusOf = (member: AppTeamMember, team: AppTeam) => {
  const example = team.atWork ? exampleOfRun(member.agentRunId) : null
  return example ? stateOf(example).status : member.status
}

/** The run's collaboration view. */
export const teamsView = (hostRunId: string, work: AppWork, root: string) => {
  const launch = { runtimeKind: work.model?.runtimeKind || 'claude_agent_sdk', llmModelIdentifier: work.model?.llmModelIdentifier || 'claude-sonnet-4.5', llmConfig: {}, autoExecuteTools: true, workspaceRootPath: root }
  const idOf = (team: AppTeam, at: number | null) => (at === null ? hostRunId : team.members[at]!.agentRunId)
  return {
    root_subject_kind: 'agent', root_run_id: hostRunId,
    root_agent: {
      base_change_sequence: 1, is_active: !work.offline,
      execution_tree: {
        subjectKind: 'agent', createdAt: iso(work.createdAt), host: { address: HOST_ADDRESS, agentRunId: hostRunId, agentDefinitionId: APP_BUILDER.id },
        taskExecutions: work.teams.map((team) => ({
          address: TEAM.address, teamRunId: team.runId, delegatorAgentRunId: hostRunId, startedAt: iso(team.startedAt),
          source: { kind: 'agent_team', teamDefinitionId: TEAM.id, coordinatorAddress: addressOf(TEAM.members[0]!), handoffs: [], defaultLaunchConfiguration: launch,
            members: team.members.map(({ name }) => ({ address: addressOf(name), agentDefinitionId: definitionIdOf(name), launchConfiguration: launch, followsTeam: true })) },
          members: team.members.map(({ name, agentRunId }) => ({ address: addressOf(name), agentRunId, platformAgentRunId: null })),
          taskExecutions: [],
        })),
      },
      closed_task_executions: work.teams.filter((team) => team.done).map((team) => ({ teamRunId: team.runId })),
      communication_messages: { schemaVersion: 1, subjectKind: 'agent', hostRunId, messages: work.teams.flatMap((team) => team.messages.map((message) => (
        { messageId: message.id, senderAgentRunId: idOf(team, message.from), receiverAgentRunId: idOf(team, message.to), content: message.text, messageType: 'direct_message', referenceFiles: [], createdAt: iso(message.at) }))) },
      agent_statuses: work.offline ? [] : work.teams.filter((team) => team.atWork || team.held).flatMap((team) => team.members.map((member) => (
        { member_address: addressOf(member.name), agent_run_id: member.agentRunId, status: memberStatusOf(member, team), trigger: null, tool_name: null, error_message: null, error_details: null, recoverableBlock: null }))),
      agent_input_states: [], remote_task_executions: [],
    },
  }
}

/** A member's conversation, as the node keeps it. */
const entriesOf = (hostRunId: string, team: AppTeam, member: AppTeamMember): RunProjectionConversationEntry[] => {
  const example = exampleOfRun(member.agentRunId)
  if (example) return conversationOf(example)
  return member.log.map((line) => {
    if (line.kind !== 'received') return { kind: 'message', role: line.kind === 'user' ? 'user' : 'assistant', content: line.text, messageId: line.kind === 'user' ? line.id : undefined, ts: line.at / 1000 }
    const [runId, address] = line.sender == null ? [hostRunId, HOST_ADDRESS] : [team.members[line.sender]!.agentRunId, addressOf(team.members[line.sender]!.name)]
    return { kind: 'inter_agent_message', role: 'user', content: `You received a message from the agent with sender address "${address}" and sender run id "${runId}".\nmessage:\n${line.text}`, senderAgentRunId: runId, senderAddress: address, ts: line.at / 1000 }
  })
}
export const memberProjection = (hostRunId: string, team: AppTeam, member: AppTeamMember) => ({
  agentRunId: member.agentRunId, memberAddress: addressOf(member.name), summary: team.title, lastActivityAt: iso(member.log.at(-1)?.at ?? team.startedAt), conversation: plain(entriesOf(hostRunId, team, member)), activities: [], hasEarlierActiveTraceEvents: false,
})
export const memberMessages = (hostRunId: string, team: AppTeam, member: AppTeamMember) => buildConversationFromProjection(member.agentRunId, entriesOf(hostRunId, team, member), { agentDefinitionId: definitionIdOf(member.name), agentName: member.name, llmModelIdentifier: '' }).messages

/** What `/ws/run-status` says of the teams that are still listed; the store keeps it (stores/appBuilderStore.ts). */
type OwnState = { agentRunId: string; status: string }
const states = new Map<string, OwnState[]>()
/** The one who waits for him stops and goes on with its team; his answer wakes a stopped team, as every message does. */
const follow = (team: AppTeam, agentRunId: string) => {
  const example = exampleOfRun(agentRunId)
  if (!example || team.done) return
  const { status } = stateOf(example)
  const there = team.atWork || team.held
  if (there && status === 'offline') wakeExample(example)
  if (!there && status === 'idle') stopExample(example)
  if (!team.atWork && status === 'running') wakeTeam(team.runId)
}
export const keepStates = (works: readonly AppWork[]) => {
  states.clear()
  const present = new Set(works.flatMap((work) => work.teams).filter((team) => !team.done).flatMap((team) => team.members.map((member) => member.agentRunId)).filter((id) => exampleOfRun(id)))
  for (const id of [...presentRuns]) if (!present.has(id)) presentRuns.delete(id)
  for (const id of present) presentRuns.add(id)
  for (const team of works.flatMap((work) => work.teams)) {
    states.set(team.runId, team.members.map((member) => ({ agentRunId: member.agentRunId, status: team.done ? 'offline' : memberStatusOf(member, team) })))
    for (const member of team.members) follow(team, member.agentRunId)
  }
}
const RANK = ['offline', 'idle', 'running']
/** The node's answer for one of these teams, or null for another run. */
export const teamStateOf = (ref: { kind: string; runId: string }) => {
  const agents = ref.kind === 'agent_team' ? states.get(ref.runId) : null
  if (!agents) return null
  return { kind: ref.kind, runId: ref.runId, answer: 'ok', node: null, status: agents.reduce((best, agent) => (RANK.indexOf(agent.status) > RANK.indexOf(best) ? agent.status : best), 'offline'), backgroundTasksRunning: 0, lastTurnFailed: false, lastActivityAt: null,
    agents: agents.map((agent) => ({ ...agent, backgroundTasksRunning: 0, lastTurnFailed: false })) }
}

// ---- The apps' Projects: a team's row names its Task and shows it there ----
const projectIdOf = (appId: string) => `app-project-${appId}`
const LONG_AGO = '2026-08-01T08:00:00.000Z'
const taskOf = (app: ReturnType<typeof appProjects>[number], task: ReturnType<typeof appProjects>[number]['tasks'][number], hostOf: (work: string) => string) => ({
  __typename: 'ProjectTask', taskId: task.id, projectId: projectIdOf(app.id), title: task.title, description: task.text, status: { todo: 'TODO', doing: 'IN_PROGRESS', done: 'DONE' }[task.state],
  createdAt: LONG_AGO, updatedAt: LONG_AGO, contextFiles: [], comments: [], dependsOnTaskIds: [], partOfTaskId: null, taskKey: `${app.id}-${app.tasks.indexOf(task) + 1}`,
  root: task.teamRunId && task.work ? { __typename: 'TaskRoot', kind: 'team', recipientAddress: TEAM.address, teamRunId: task.teamRunId, ingressAgentRunId: `${task.teamRunId}.${TEAM.members[0]}`, hostRoot: { __typename: 'TaskRootHost', kind: 'agent', runId: hostOf(task.work) },
    start: 'started', startError: null, closed: task.state === 'done', status: states.get(task.teamRunId)?.some((agent) => agent.status === 'running') ? 'running' : states.get(task.teamRunId)?.some((agent) => agent.status === 'idle') ? 'idle' : 'offline' } : null,
})
export const withAppProjects = (name: string, variables: Record<string, any>, data: any, hostOf: (work: string) => string): any => {
  if (!data) return data
  const projects = () => appProjects().map((app) => ({ __typename: 'Project', projectId: projectIdOf(app.id), name: app.name, description: app.description, createdAt: LONG_AGO, updatedAt: LONG_AGO, taskCount: app.tasks.length, openTaskCount: app.tasks.filter((task) => task.state !== 'done').length,
    workspaces: [{ __typename: 'ProjectWorkspace', workspaceRootPath: app.folder, displayName: 'app', description: '', availability: 'AVAILABLE' }] }))
  const tasksOf = (projectId: string) => appProjects().filter((app) => projectIdOf(app.id) === projectId).flatMap((app) => app.tasks.map((task) => taskOf(app, task, hostOf)))
  if (name === 'GetProjects' && data.projects?.length) return { ...data, projects: [...data.projects, ...projects()] }
  const ours = String(variables.projectId ?? '').startsWith('app-project-')
  if (name === 'GetProject' && ours) return { project: projects().find((project) => project.projectId === variables.projectId) ?? null }
  if (name === 'GetProjectTasks' && ours) return { projectTasks: tasksOf(variables.projectId) }
  if (name === 'GetTaskWorkerTasks') {
    const all = appProjects().flatMap((app) => app.tasks.map((task) => taskOf(app, task, hostOf)))
    return { taskWorkerTasks: data.taskWorkerTasks.map((answer: any) => { const task = answer.workerKind === 'team' && all.find((entry) => entry.root?.teamRunId === answer.workerRunId); return task ? { ...answer, task } : answer }) }
  }
  return data
}
