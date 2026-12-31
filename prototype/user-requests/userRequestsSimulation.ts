/**
 * request-user-action-1016 (design): the example agents' conversations in the open view, and the user's message into them.
 * The state is in userRequestsWorld.ts; this module draws it into the product's own conversation and takes the message
 * box's Send, on the desktop and on the phone, for a single agent and for a member.
 */
import { watch } from 'vue'
import { useActiveContextStore } from '~/stores/activeContextStore'
import { useAgentActivityStore } from '~/stores/agentActivityStore'
import { AgentStatus } from '~/types/agent/AgentStatus'
import { designStatuses, designWaiting } from '~/prototype/run-section/runSectionWorld.mjs'
import { teamOfAgentRun, memberOf } from '~/prototype/team-member-stop/teamStopWorld'
import { COMPUTER_ID, EXAMPLES, type Entry, type Example } from './userRequestsFixture'
import { showComputer } from '~/prototype/computers/computersWorld.mjs'
import { filledIn } from '~/utils/userRequests/requestAnswers'
import { answerNotArrived, deliverAnswer, draftOf, exampleOfRun, lookedAt, requestOf, requestsWorld, stateOf, takeReplacedWords, travel } from './userRequestsWorld'

const toolArguments = (entry: Extract<Entry, { kind: 'request' }>): Record<string, unknown> => {
  const { id, ...rest } = entry.request
  return JSON.parse(JSON.stringify(rest))
}

const toolSegment = ({ id, call }: Extract<Entry, { kind: 'tool' }>): any => ({
  type: 'tool_call', invocationId: id, toolName: call.tool, arguments: { ...call.args }, status: call.error ? 'error' : 'success', logs: [], result: call.result ?? null, error: call.error ?? null,
})

const messagesOf = (example: Example): any[] => {
  const messages: any[] = []
  for (const entry of stateOf(example).entries) {
    const timestamp = new Date(entry.ts)
    if (entry.kind === 'user') {
      messages.push({ type: 'user', text: entry.text, timestamp, contextFilePaths: [], messageId: entry.id,
        requestAnswer: entry.parts ? { parts: entry.parts, words: entry.words ?? '' } : null })
      continue
    }
    const segment = entry.kind === 'agent' ? { type: 'text', content: entry.text }
      : entry.kind === 'tool' ? toolSegment(entry)
      : { type: 'tool_call', invocationId: entry.request.id, toolName: 'request_user_action', arguments: toolArguments(entry), status: 'success', logs: [], result: 'Shown to the user.', error: null }
    const last = messages.at(-1)
    if (last?.type === 'ai') last.segments.push(segment)
    else messages.push({ type: 'ai', text: '', timestamp, isComplete: true, segments: [segment] })
  }
  return messages
}

const statusOf = (example: Example): AgentStatus => ({ running: AgentStatus.Running, idle: AgentStatus.Idle, offline: AgentStatus.Offline }[stateOf(example).status])

const draw = (context: any, example: Example): void => {
  const runId = context.state.runId
  // The same conversation goes on, as in the app: a new one would take the chat to its end while he reads further up.
  const next = { id: runId, messages: messagesOf(example), userRequestRevision: stateOf(example).rev }
  if (context.state.conversation) Object.assign(context.state.conversation, next)
  else context.state.conversation = next
  context.state.currentStatus = statusOf(example)
  context.state.markEventMonitorPresentationChanged?.()
  // closed-request-card-1047: words typed in a form that a later request replaced go on in the message box,
  // before what he has written there, so the cursor stays at the end of his own line.
  const words = takeReplacedWords(example)
  if (words) context.requirement = [words, String(context.requirement ?? '')].filter(Boolean).join('\n')
  // The phone opens a run with its own default name.
  if (context.config && [undefined, '', 'Agent', 'Research Assistant'].includes(context.config.agentDefinitionName?.trim())) context.config.agentDefinitionName = example.title ? example.agentName : context.config.agentDefinitionName || example.agentName
  const activities = useAgentActivityStore()
  const known = new Set((activities.getActivities?.(runId) ?? []).map((item: any) => item.invocationId))
  for (const entry of stateOf(example).entries) {
    if (entry.kind === 'tool' && !known.has(entry.id)) {
      const { type, ...call } = toolSegment(entry)
      activities.addToolActivity(runId, { ...call, kind: 'tool', type, activityId: entry.id, contextText: '', timestamp: new Date(entry.ts) } as any)
    }
    if (entry.kind !== 'request' || known.has(entry.request.id)) continue
    activities.addToolActivity(runId, { kind: 'tool', activityId: entry.request.id, invocationId: entry.request.id, toolName: 'request_user_action', type: 'tool_call', status: 'success',
      contextText: '', arguments: toolArguments(entry), logs: [], result: 'Shown to the user.', error: null, timestamp: new Date(entry.ts) } as any)
  }
}

/** The status every list shows for the examples' agents. */
const reportStatus = (): void => {
  for (const example of EXAMPLES) {
    designStatuses.set(example.desktop, stateOf(example).status)
    if (stateOf(example).open) designWaiting.add(example.desktop)
    else designWaiting.delete(example.desktop)
    const team = teamOfAgentRun(example.desktop)
    const member = team ? memberOf(team, example.desktop) : null
    if (member && member.status !== 'offline') member.status = stateOf(example).status
  }
}

/** A message typed in the box while the agent waits: what is filled in on the card goes with it (REQ-006). */
const sendFromBox = async (context: any, example: Example, t: (key: string, values?: Record<string, unknown>) => string): Promise<void> => {
  const typed = String(context.requirement || '')
  const words = typed.trim()
  if (!words) return
  const requestId = stateOf(example).open
  const request = requestId ? requestOf(example, requestId) : null
  const draft = requestId ? draftOf(requestId) : null
  if (draft?.sending) return
  const files = [...context.contextFilePaths]
  context.messageNotDelivered = null
  context.requirement = ''
  context.contextFilePaths = []
  context.submissionPending = true
  if (draft) draft.sending = true
  const outcome = await travel()
  context.submissionPending = false
  if (draft) draft.sending = false
  if (outcome !== 'arrived') {
    context.requirement = typed
    context.contextFilePaths = files
    context.messageNotDelivered = outcome
    answerNotArrived(example, requestId)
    return
  }
  deliverAnswer(example, request && draft ? filledIn(request, draft, t) : [], words, false, requestId)
}

export const installUserRequests = (t: (key: string, values?: Record<string, unknown>) => string): void => {
  const active: any = useActiveContextStore()
  showComputer(COMPUTER_ID, EXAMPLES.filter((example) => example.key === 'signin').flatMap((example) => [example.desktop, example.phone]))
  watch(() => EXAMPLES.map((example) => stateOf(example).status).join(), reportStatus, { immediate: true })

  const send = active.send.bind(active)
  active.send = async () => {
    const context = active.activeWorkspaceTarget?.context
    const example = exampleOfRun(context?.state.runId)
    return example ? sendFromBox(context, example, t) : send()
  }

  const contextNow = () => active.activeWorkspaceTarget?.context ?? null
  watch(() => {
    const context = contextNow()
    const example = exampleOfRun(context?.state.runId)
    return example ? [context.state.runId, context.state.conversation, context.state.currentStatus, requestsWorld.examples[example.key]?.rev] : null
  }, () => {
    const context = contextNow()
    const example = exampleOfRun(context?.state.runId)
    if (!example) return
    lookedAt(example)
    if (context.state.conversation?.userRequestRevision !== stateOf(example).rev) draw(context, example)
    else if (context.state.currentStatus !== statusOf(example)) context.state.currentStatus = statusOf(example)
  }, { immediate: true })
}
