/**
 * turn-failure-error-and-continue (design): what the server does, scripted beneath the UI.
 *
 * - An opened example run shows its stored conversation: the failed turn is one `turn_failure` card, a continue is a
 *   notice row, a later turn follows. The run's status is Error while the latest turn failed (stopped or not).
 * - Continue (and Switch and continue): one per failure. The run restores like a sent message does, the failure
 *   closes, a continue notice is posted (no user-message row), the agent answers.
 * - A message typed after a failure runs as any message; the failure is no longer the latest, so it loses its buttons.
 *
 * Optional hidden seed for the server's refusals (no visible control), consumed by the next Continue or Switch and
 * continue. It sets the starting state of the server, it does not trigger the change:
 *   localStorage.setItem('autobyteus.design.turnFailure.next',
 *     'already_continued' | 'already_switched' | 'switch_refused' | 'continue_failed' | 'not_continuable')
 */
import { watch } from 'vue'
import { useAgentContextsStore } from '~/stores/agentContextsStore'
import { useAgentRunStore } from '~/stores/agentRunStore'
import { useActiveContextStore } from '~/stores/activeContextStore'
import { AgentStatus } from '~/types/agent/AgentStatus'
import {
  FAILED_TURN_CONTINUE_SENDER_ID, RUNTIME_SWITCH_SENDER_ID, addEntries, changed, continueNoticeText, continuedReply, failureEntryOf,
  failureState, isFailureRun, launchOf, openFailureOf, runOf, switchMarkerText, transcriptOf, type Entry, type Launch, type Refusal,
} from './turnFailureFixture'

const SEED_KEY = 'autobyteus.design.turnFailure.next'
const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
const now = () => Date.now() / 1000

// --- Rendering an example run into its open view ------------------------------------------------------

const toMessages = (runId: string, entries: Entry[]) => entries.map((entry) => {
  const timestamp = new Date(entry.ts * 1000)
  if (entry.kind === 'message' && entry.role === 'user') return { type: 'user', text: entry.content, timestamp, contextFilePaths: [] }
  if (entry.kind === 'message') return { type: 'ai', text: entry.content, timestamp, isComplete: true, segments: [{ type: 'text', content: entry.content }] }
  if (entry.kind === 'notice') return { type: 'ai', text: '', timestamp, isComplete: true, segments: [{ type: 'system_task_notification', senderId: entry.senderId, content: entry.content }] }
  return {
    type: 'ai', text: 'Error Occurred', timestamp, isComplete: true,
    segments: [{ type: 'turn_failure', turnId: entry.turnId, code: entry.code, message: entry.message, errorKind: entry.errorKind, runtimeKind: entry.runtimeKind, llmModelIdentifier: entry.model, occurredAt: new Date(entry.ts * 1000).toISOString() }],
  }
})

export const activeContextOf = (runId: string): any | null => {
  const context: any = useActiveContextStore().activeWorkspaceTarget?.context
  return context && context.state.runId === runId ? context : null
}

/** What the server says each example run's status is now. The product's own rebuild of a stopped run (it reads Offline) must not win. */
const scriptedStatus = new Map<string, string>()

/** The stored conversation into the open view; the run's status follows its latest turn. */
export const renderRun = (runId: string, context: any, status?: string) => {
  const entries = transcriptOf(runId)
  const shell = context.state.conversation ?? {}
  context.state.conversation = { ...shell, id: runId, messages: toMessages(runId, entries), turnFailureRevision: failureState.revision }
  const next = status ?? (openFailureOf(runId) ? AgentStatus.Error : AgentStatus.Idle)
  scriptedStatus.set(runId, next)
  context.state.currentStatus = next
  const launch = launchOf(runId)
  if (context.config) { context.config.runtimeKind = launch.runtimeKind; context.config.llmModelIdentifier = launch.model }
}

// --- Continue, and Switch and continue --------------------------------------------------------------------

const REFUSALS: Record<string, Refusal> = {
  already_continued: { code: 'ALREADY_CONTINUED', text: 'Already continued.' },
  not_continuable: { code: 'NOT_CONTINUABLE', text: 'This turn can no longer be continued.' },
  already_switched: { code: 'ALREADY_SWITCHED', text: 'The run was switched to another model in the meantime. Nothing changed.' },
  switch_refused: { code: 'SWITCH_REFUSED', text: 'Couldn\u2019t switch: the runtime refused this model. Nothing changed.' },
  continue_failed: { code: 'CONTINUE_FAILED', text: 'Couldn\u2019t continue. Nothing changed; try again.' },
}

const takeSeed = (): string | null => {
  try {
    const value = localStorage.getItem(SEED_KEY)
    if (value) localStorage.removeItem(SEED_KEY)
    return value && value in REFUSALS ? value : null
  } catch { return null }
}

/** The agent's turn after a continue or a message: the run restores, runs, and answers. */
const runTurn = async (runId: string, reply: string, restoring: boolean) => {
  const show = (status: string) => { const context = activeContextOf(runId); if (context) renderRun(runId, context, status) }
  if (restoring) { show(AgentStatus.Initializing ?? 'initializing'); await pause(650) }
  show(AgentStatus.Running)
  await pause(1500)
  addEntries(runId, [{ kind: 'message', role: 'assistant', content: reply, ts: now() }])
  show(AgentStatus.Idle)
}

/** The request of the failed turn: the last user message before the failure. */
const requestOf = (runId: string, turnId: string): string => {
  const entries = transcriptOf(runId)
  const failureAt = entries.findIndex((entry) => entry.kind === 'failure' && entry.turnId === turnId)
  for (let i = failureAt - 1; i >= 0; i -= 1) { const entry = entries[i]!; if (entry.kind === 'message' && entry.role === 'user') return entry.content }
  return runOf(runId)?.summary ?? ''
}

/** The continue notice the server stores (continue-notice.ts): the error, the check sentence, the failed turn's request. */
const continueNotice = (runId: string, turnId: string, ts: number): Entry => ({
  kind: 'notice', senderId: FAILED_TURN_CONTINUE_SENDER_ID, ts,
  content: continueNoticeText(failureEntryOf(runId, turnId)?.message ?? '', requestOf(runId, turnId) || null),
})

export const continueFailedTurn = async (runId: string, turnId: string, switchTo?: Launch | null): Promise<void> => {
  if (failureState.pending[turnId]) return
  failureState.pending[turnId] = switchTo ? 'switch' : 'continue'
  delete failureState.refusal[turnId]
  const refresh = () => { const context = activeContextOf(runId); if (context) renderRun(runId, context) }
  await pause(switchTo ? 1100 : 800)
  const seed = takeSeed()
  const refuse = (key: string) => { delete failureState.pending[turnId]; failureState.refusal[turnId] = REFUSALS[key]!; changed() }

  if (seed === 'already_continued') {
    // Another screen won: exactly one continue turn exists; this click changes nothing and the card says so.
    failureState.closed[runId] = [...(failureState.closed[runId] ?? []), turnId]
    addEntries(runId, [continueNotice(runId, turnId, now())])
    refuse(seed)
    refresh()
    void runTurn(runId, continuedReply(runId), false)
    return
  }
  if (seed === 'already_switched' || seed === 'switch_refused' || seed === 'continue_failed' || seed === 'not_continuable') { refuse(seed); return }
  if (openFailureOf(runId) !== turnId) { refuse('not_continuable'); return }

  // One continue per failure: the claim, then the notice (a person's switch first, when asked).
  failureState.closed[runId] = [...(failureState.closed[runId] ?? []), turnId]
  const rows: Entry[] = []
  if (switchTo) {
    // A person's switch in place: the switch's marker row first, then the continue notice (the hand-over has no row of its own).
    rows.push({ kind: 'notice', senderId: RUNTIME_SWITCH_SENDER_ID, ts: now(), content: switchMarkerText(launchOf(runId), switchTo) })
    failureState.launch[runId] = switchTo
  }
  rows.push(continueNotice(runId, turnId, now() + 0.01))
  addEntries(runId, rows)
  delete failureState.pending[turnId]
  refresh()
  await runTurn(runId, continuedReply(runId), true)
}

// --- Install --------------------------------------------------------------------------------------

export const installTurnFailureSimulation = (): void => {
  const agentRun = useAgentRunStore()
  const contexts = useAgentContextsStore()
  const active = useActiveContextStore()

  // A message typed into an example run: it runs as any message; the failure is no longer the latest turn (UC-010).
  const standaloneSend = agentRun.sendUserInputAndSubscribe.bind(agentRun)
  agentRun.sendUserInputAndSubscribe = async (...args: any[]) => {
    const context = contexts.activeRun as any
    const runId = context?.state.runId
    if (!isFailureRun(runId)) return (standaloneSend as any)(...args)
    const text = String(context.requirement || '').trim()
    if (!text) return
    context.requirement = ''
    context.contextFilePaths = []
    addEntries(runId, [{ kind: 'message', role: 'user', content: text, ts: now() }])
    renderRun(runId, context, AgentStatus.Running)
    await pause(1300)
    addEntries(runId, [{ kind: 'message', role: 'assistant', content: 'Got it. I will take that into account.', ts: now() }])
    renderRun(runId, context, AgentStatus.Idle)
  }

  // An opened example run shows its stored conversation, including its failures (the projection carries messages only).
  watch(() => {
    const context: any = active.activeWorkspaceTarget?.context
    return context ? [context.state.runId, context.state.conversation, failureState.revision] : null
  }, () => {
    const context: any = active.activeWorkspaceTarget?.context
    const runId = context?.state.runId
    if (!context || !isFailureRun(runId)) return
    if (context.state.conversation?.turnFailureRevision === failureState.revision) return
    renderRun(runId, context)
  }, { immediate: true })

  // The status of an example run is the server's word, scripted: a rebuild of the open run (the product reads a stopped run as
  // Offline) does not replace it.
  watch(() => {
    const context: any = active.activeWorkspaceTarget?.context
    return context ? [context.state.runId, context.state.currentStatus] : null
  }, () => {
    const context: any = active.activeWorkspaceTarget?.context
    const runId = context?.state.runId
    const want = isFailureRun(runId) ? scriptedStatus.get(runId) : null
    if (want && context.state.currentStatus !== want) context.state.currentStatus = want
  })
}
