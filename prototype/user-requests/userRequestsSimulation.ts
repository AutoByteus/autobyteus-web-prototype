/**
 * request-user-action-1016 (design): the example agents' conversations in the open view, what the node reports about
 * their open requests, and the user's answers to them. The card, its form and what is filled in are the product's own;
 * the state is in userRequestsWorld.ts. This module draws it into the product's conversation and takes the two ways of
 * sending (the card's Send, the message box's), on the desktop and on the phone, for a single agent and for a member.
 */
import { watch } from 'vue'
import { useActiveContextStore } from '~/stores/activeContextStore'
import { useAgentActivityStore } from '~/stores/agentActivityStore'
import { useUserActionAnswersStore } from '~/stores/userActionAnswersStore'
import { useUserActionRequestsStore } from '~/stores/userActionRequestsStore'
import { AgentStatus } from '~/types/agent/AgentStatus'
import { withAnswers } from '~/utils/userActionRequests/answerMessage'
import { partsToSend } from '~/utils/userActionRequests/requestAnswers'
import { MessageNotDeliveredError } from '~/services/runSubmission/messageNotDelivered'
import { designStatuses, designWaiting } from '~/prototype/run-section/runSectionWorld.mjs'
import { teamOfAgentRun, memberOf } from '~/prototype/team-member-stop/teamStopWorld'
import { COMPUTER_ID, EXAMPLES, type Entry, type Example } from './userRequestsFixture'
import { showComputer } from '~/prototype/computers/computersWorld.mjs'
import { deliverAnswer, exampleOfRun, lookedAt, nodeRequestId, openRequestIdOf, requestsWorld, stateOf, travel } from './userRequestsWorld'

const toolArguments = (entry: Extract<Entry, { kind: 'request' }>): Record<string, unknown> => {
  const { id, ...rest } = entry.request
  return JSON.parse(JSON.stringify(rest))
}
const resultOf = (id: string) => ({ request_id: nodeRequestId(id), message: 'The user is asked. Their answer is their next message. End your turn now.' })

const toolSegment = ({ id, call }: Extract<Entry, { kind: 'tool' }>): any => ({
  type: 'tool_call', invocationId: id, toolName: call.tool, arguments: { ...call.args }, status: call.error ? 'error' : 'success', logs: [], result: call.result ?? null, error: call.error ?? null,
})

const messagesOf = (example: Example): any[] => {
  const messages: any[] = []
  for (const [index, entry] of stateOf(example).entries.entries()) {
    const timestamp = new Date(entry.ts)
    // autobyteus-1083: what another agent handed it opens its message, as in the app.
    if (example.from && index === 0) {
      messages.push({ type: 'ai', text: '', timestamp, isComplete: true, segments: [{ type: 'inter_agent_message', senderAgentRunId: example.from.runId, recipientRoleName: '', messageType: 'agent_message', content: example.asked }] })
      continue
    }
    if (entry.kind === 'user') {
      messages.push({ type: 'user', text: entry.text, timestamp, contextFilePaths: [], messageId: entry.id })
      continue
    }
    const segment = entry.kind === 'agent' ? { type: 'text', content: entry.text }
      : entry.kind === 'tool' ? toolSegment(entry)
      : { type: 'tool_call', invocationId: entry.request.id, toolName: 'request_user_action', arguments: toolArguments(entry), status: 'success', logs: [], result: resultOf(entry.request.id), error: null }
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
      contextText: '', arguments: toolArguments(entry), logs: [], result: resultOf(entry.request.id), error: null, timestamp: new Date(entry.ts) } as any)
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

/** The node's list of open requests, as it sends it on every change. */
const listOpen = (): Array<{ requestId: string; agentRunId: string; runIds: string[] }> => EXAMPLES.flatMap((example) =>
  [example.desktop, example.phone].flatMap((agentRunId) => {
    const open = openRequestIdOf(agentRunId)
    return open ? [{ requestId: nodeRequestId(open), agentRunId, runIds: [agentRunId, ...example.above] }] : []
  }))

/** One message of his to an example agent: the same outcomes and the same bookkeeping as the product's own send. */
const deliver = async (context: any, example: Example, text: string, way: 'message' | 'answer'): Promise<'arrived' | 'not_sent' | 'unknown'> => {
  const requests = useUserActionRequestsStore()
  const answers = useUserActionAnswersStore()
  const open = stateOf(example).open
  const id = open ? nodeRequestId(open) : null
  const draft = id ? answers.entries.get(id)?.draft : null
  if (draft) draft.sending = way
  context.submissionPending = true
  const outcome = await travel()
  context.submissionPending = false
  if (outcome === 'arrived') {
    if (id) requests.markAnswered(id)
    deliverAnswer(example, text, false, open)
    if (id) answers.end(id)
  }
  if (draft) draft.sending = null
  return outcome
}

/** A message typed in the box while the agent waits: what is filled in on the card goes with it. */
const sendFromBox = async (context: any, example: Example, t: (key: string, values?: Record<string, string | number>) => string): Promise<void> => {
  const typed = String(context.requirement || '')
  const words = typed.trim()
  if (!words) return
  const open = stateOf(example).open
  const entry = open ? useUserActionAnswersStore().entries.get(nodeRequestId(open)) : null
  if (entry?.draft.sending) return
  const files = [...context.contextFilePaths]
  context.messageNotDelivered = null
  context.requirement = ''
  context.contextFilePaths = []
  const text = entry ? withAnswers(words, partsToSend(entry.request, entry.draft, t, 'own')) : words
  const outcome = await deliver(context, example, text, 'message')
  if (outcome === 'arrived') return
  context.requirement = typed
  context.contextFilePaths = files
  context.messageNotDelivered = outcome
}

export const installUserRequests = (t: (key: string, values?: Record<string, string | number>) => string): void => {
  const active: any = useActiveContextStore()
  showComputer(COMPUTER_ID, EXAMPLES.filter((example) => example.key === 'signin').flatMap((example) => [example.desktop, example.phone]))
  watch(() => EXAMPLES.map((example) => stateOf(example).status).join(), reportStatus, { immediate: true })
  watch(() => JSON.stringify(listOpen()), (requests) => {
    useUserActionRequestsStore().applyMessage({ type: 'USER_ACTION_REQUESTS', payload: { requests: JSON.parse(requests) } })
  }, { immediate: true })

  const send = active.send.bind(active)
  active.send = async () => {
    const context = active.activeWorkspaceTarget?.context
    const example = exampleOfRun(context?.state.runId)
    return example ? sendFromBox(context, example, t) : send()
  }
  const sendAnswer = active.sendAnswer.bind(active)
  active.sendAnswer = async (agentRunId: string, text: string) => {
    const context = active.activeWorkspaceTarget?.context
    const example = exampleOfRun(agentRunId)
    if (!example) return sendAnswer(agentRunId, text)
    if (context?.state.runId !== agentRunId || !stateOf(example).open || context.submissionPending) return 'not_delivered'
    const outcome = await deliver(context, example, text, 'answer')
    if (outcome === 'unknown') throw new MessageNotDeliveredError('unknown', '')
    return outcome === 'arrived' ? 'delivered' : 'not_delivered'
  }

  const filling = (requestId: string): boolean => {
    const draft = useUserActionAnswersStore().entries.get(requestId)?.draft
    return Boolean(draft && (draft.review || Object.values(draft.answers).some((answer) => answer.length)))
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
    lookedAt(example, filling)
    if (context.state.conversation?.userRequestRevision !== stateOf(example).rev) draw(context, example)
    else if (context.state.currentStatus !== statusOf(example)) context.state.currentStatus = statusOf(example)
  }, { immediate: true })
}
