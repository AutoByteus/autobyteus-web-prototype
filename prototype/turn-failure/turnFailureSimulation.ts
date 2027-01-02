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
 *     'already_continued' | 'already_switched' | 'switch_refused' | 'continue_failed' | 'not_continuable' | 'switched_not_continued')
 */
import { watch } from 'vue'
import { useAgentContextsStore } from '~/stores/agentContextsStore'
import { useAgentRunStore } from '~/stores/agentRunStore'
import { useActiveContextStore } from '~/stores/activeContextStore'
import { AgentStatus } from '~/types/agent/AgentStatus'
import {
  FAILED_TURN_CONTINUE_SENDER_ID, RUNTIME_SWITCH_SENDER_ID, addEntries, handoverText, changed, continueNoticeText, continuedReply,
  failureState, isFailureRun, launchOf, openFailureOf, readingOf, runOf, USAGE_LIMIT_SENDER_ID, switchMarkerText, transcriptOf, type Entry, type Launch, type Refusal,
} from './turnFailureFixture'
import { keepsAccounts, activeIdentityOf, activeIsExhausted, activeIsSignedOut, limitIdentityOf, signedOutIdentityOf } from '~/prototype/runtime-accounts/accountsWorld'
import { letGoOfKey, limitFailure, workPaidBy } from '~/prototype/spend/spendCalls'
import { onAutomaticSwitch, onSwitchProposalUpdated, switchProposalOf, type AutomaticSwitch } from './switchProposalSimulation'
import { resetOf } from '~/services/runContinuation/nodeRuntimeReading'
import { keyProviderName } from '~/prototype/spend/spendWorld'
import { applySwitchProposal } from '~/services/runContinuation/switchProposalState'
import { onSwitchElsewhere, reportSwitch, sameRunIds, type SwitchReport } from './switchElsewhere'
import { useExistingRunConfigStore } from '~/stores/existingRunConfigStore'
import { useExistingRunConfigStore as usePhoneRunConfigStore } from '~/prototype/mobile-runs/mobileRunSettingsStore'

const SEED_KEY = 'autobyteus.design.turnFailure.next'
const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
const now = () => Date.now() / 1000

// --- Rendering an example run into its open view ------------------------------------------------------

/** The turn stopped because its account was signed out: the identity of that account, or null. */
const signedOutIdentity = (entry: Entry): string | null => entry.kind === 'failure' && !entry.errorKind && !entry.keyProblem
  && signedOutIdentityOf(entry.runtimeKind) ? entry.accountIdentityId ?? signedOutIdentityOf(entry.runtimeKind) : null

const toMessages = (runId: string, entries: Entry[]) => entries.map((entry) => {
  const timestamp = new Date(entry.ts * 1000)
  if (entry.kind === 'message' && entry.role === 'user') return { type: 'user', text: entry.content, timestamp, contextFilePaths: [] }
  if (entry.kind === 'message') return { type: 'ai', text: entry.content, timestamp, isComplete: true, segments: [{ type: 'text', content: entry.content }] }
  if (entry.kind === 'notice') return { type: 'ai', text: '', timestamp, isComplete: true, segments: [{ type: 'system_task_notification', senderId: entry.senderId, content: entry.content, messageId: null, preface: entry.preface ?? null, ...(entry.details ? { details: entry.details } : {}) }] }
  return {
    type: 'ai', text: 'Error Occurred', timestamp, isComplete: true,
    segments: [{ type: 'turn_failure', turnId: entry.turnId, code: signedOutIdentity(entry) ? 'RUNTIME_NOT_SIGNED_IN' : entry.code, message: entry.message, errorKind: entry.errorKind, keyProblem: entry.keyProblem, limitProvider: entry.limitProvider, switchProposal: switchProposalOf(entry.turnId),
      accountIdentityId: (entry.errorKind === 'usage_limit' ? entry.accountIdentityId ?? (keepsAccounts(entry.runtimeKind) ? limitIdentityOf(entry.runtimeKind) : null) : signedOutIdentity(entry)) ?? undefined, runtimeKind: entry.runtimeKind, llmModelIdentifier: entry.model, occurredAt: new Date(entry.ts * 1000).toISOString(),
      // The source card's state (autobyteus-83): a Continue in flight, the last answer that changed nothing, this failure's continue taken.
      pending: failureState.pending[entry.turnId] ?? null,
      refusal: failureState.refusal[entry.turnId] ? { outcome: failureState.refusal[entry.turnId]!.outcome, reason: failureState.refusal[entry.turnId]!.reason } : null,
      continued: Boolean(failureState.closed[runId]?.includes(entry.turnId)) }],
  }
})

export const activeContextOf = (runId: string): any | null => {
  const context: any = useActiveContextStore().activeWorkspaceTarget?.context
  return context && context.state.runId === runId ? context : null
}

/** What the server says each example run's status is now. The product's own rebuild of a stopped run (it reads Offline) must not win. */
const scriptedStatus = new Map<string, string>()

/** token-area-687: the turn ends at a limit of the key, when there is one. */
const stopAtLimit = (runId: string, context: any): boolean => {
  const failure = limitFailure(runId, launchOf(runId))
  if (!failure) return false
  addEntries(runId, [failure])
  failureState.live[runId] = false
  if (context) renderRun(runId, context, AgentStatus.Error)
  return true
}

/** A message into an example run: it runs as any message, from a standalone box or a Team member's. */
export const answerExampleRun = async (runId: string, context: any, text: string) => {
  addEntries(runId, [{ kind: 'message', role: 'user', content: text, ts: now() }])
  renderRun(runId, context, AgentStatus.Running)
  await pause(1300)
  if (stopAtLimit(runId, context)) return
  const near = workPaidBy(runId, launchOf(runId))
  if (near) { addEntries(runId, [near]); renderRun(runId, context, AgentStatus.Running); await pause(1200) }
  addEntries(runId, [{ kind: 'message', role: 'assistant', content: 'Got it. I will take that into account.', ts: now() }])
  // A key at its stop: this call finished, the next one is not made.
  if (stopAtLimit(runId, context)) return
  renderRun(runId, context, AgentStatus.Idle)
}

/** The stored conversation into the open view; the run's status follows its latest turn. */
export const renderRun = (runId: string, context: any, status?: string) => {
  const entries = transcriptOf(runId)
  const shell = context.state.conversation ?? {}
  context.state.conversation = { ...shell, id: runId, messages: toMessages(runId, entries), turnFailureRevision: failureState.revision }
  const next = status ?? (openFailureOf(runId) ? AgentStatus.Error : AgentStatus.Idle)
  scriptedStatus.set(runId, next)
  context.state.currentStatus = next
  const launch = launchOf(runId)
  if (context.config) {
    context.config.runtimeKind = launch.runtimeKind
    context.config.llmModelIdentifier = launch.model
    // switch-model-settings-820: the model settings the switch applied (null: the model's defaults).
    context.config.llmConfig = launch.llmConfig ? JSON.parse(JSON.stringify(launch.llmConfig)) : null
    // The phone opens a run with its own default name ("Agent"); an example run belongs to the Research Assistant on both.
    const name = String(context.config.agentDefinitionName ?? '').trim()
    if (!name || name === 'Agent') context.config.agentDefinitionName = runOf(runId)?.agentName ?? 'Research Assistant'
  }
  const shown = String(context.state.conversation.agentName ?? '').trim()
  if (!shown || shown === 'Agent') context.state.conversation.agentName = runOf(runId)?.agentName ?? 'Research Assistant'
}

// --- Continue, and Switch and continue --------------------------------------------------------------------

/** The node's refusals, as the source card names them (`TurnFailureRefusalOutcome`); the card words each one. */
const REFUSALS: Record<string, Refusal> = {
  already_continued: { outcome: 'already_continued', reason: null },
  not_continuable: { outcome: 'not_continuable', reason: null },
  already_switched: { outcome: 'already_switched', reason: null },
  switch_refused: { outcome: 'switch_refused', reason: 'the runtime refused this model.' },
  continue_failed: { outcome: 'not_accepted', reason: null },
  switched_not_continued: { outcome: 'switched_not_continued', reason: null },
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
  if (stopAtLimit(runId, activeContextOf(runId))) return
  const near = workPaidBy(runId, launchOf(runId))
  if (near) addEntries(runId, [near])
  addEntries(runId, [{ kind: 'message', role: 'assistant', content: reply, ts: now() }])
  show(AgentStatus.Idle)
}

/** The continue notice the server stores (continue-notice.ts): one sentence. */
const continueNotice = (ts: number, preface?: string): Entry => ({ kind: 'notice', senderId: FAILED_TURN_CONTINUE_SENDER_ID, ts, content: continueNoticeText(), ...(preface ? { preface } : {}) })

/** A switch made without its continue (`switched_not_continued`): its marker is written at the run's next start. */
const pendingMarkers: Record<string, { from: Launch; to: Launch }> = {}

export const continueFailedTurn = async (runId: string, turnId: string, switchTo?: Launch | null): Promise<void> => {
  if (failureState.pending[turnId]) return
  failureState.pending[turnId] = switchTo ? 'switch' : 'continue'
  delete failureState.refusal[turnId]
  changed()
  const refresh = () => { const context = activeContextOf(runId); if (context) renderRun(runId, context) }
  await pause(switchTo ? 1100 : 800)
  const seed = takeSeed()
  const refuse = (key: string) => {
    delete failureState.pending[turnId]
    failureState.refusal[turnId] = REFUSALS[key]!
    // run-settings-baseline-refresh-820: as the source's card does, "already continued" and "no longer continuable" take
    // the buttons away (the card is continued); every other answer keeps them.
    if (key === 'not_continuable' && !failureState.closed[runId]?.includes(turnId)) failureState.closed[runId] = [...(failureState.closed[runId] ?? []), turnId]
    changed()
  }

  if (seed === 'already_continued') {
    // Another screen won: exactly one continue turn exists; this click changes nothing and the card says so.
    failureState.closed[runId] = [...(failureState.closed[runId] ?? []), turnId]
    addEntries(runId, [continueNotice(now())])
    refuse(seed)
    refresh()
    void runTurn(runId, continuedReply(runId), false)
    return
  }
  if (seed === 'already_switched' || seed === 'switch_refused' || seed === 'continue_failed' || seed === 'not_continuable') { refuse(seed); return }
  if (seed === 'switched_not_continued' && switchTo) {
    // The switch was made, the continue was not: the run is on the new model and the card keeps Continue.
    // run-settings-baseline-refresh-820: the node writes the switch's marker when the run next starts (runtime-switch.ts),
    // so nothing is added now: the card stays the latest turn and keeps Continue; the next Continue writes the marker first.
    const from = launchOf(runId)
    failureState.launch[runId] = switchTo
    pendingMarkers[runId] = { from, to: switchTo }
    refuse(seed)
    reportSwitch({ runId, from, to: switchTo, continued: false })
    return
  }
  if (openFailureOf(runId) !== turnId) { refuse('not_continuable'); return }

  // One continue per failure: the claim, then the notice (a person's switch first, when asked).
  failureState.closed[runId] = [...(failureState.closed[runId] ?? []), turnId]
  const rows: Entry[] = []
  const pendingMarker = pendingMarkers[runId]
  if (pendingMarker && !switchTo) {
    rows.push({ kind: 'notice', senderId: RUNTIME_SWITCH_SENDER_ID, ts: now(), content: switchMarkerText(pendingMarker.from, pendingMarker.to) })
  }
  delete pendingMarkers[runId]
  if (switchTo) {
    // A person's switch in place: the switch's marker row first, then the continue notice (the hand-over has no row of its own).
    const from = launchOf(runId)
    rows.push({ kind: 'notice', senderId: RUNTIME_SWITCH_SENDER_ID, ts: now(), content: switchMarkerText(from, switchTo) })
    failureState.launch[runId] = switchTo
    // switch-model-settings-820: the node reports the run's changed launch to every screen that holds it.
    reportSwitch({ runId, from, to: switchTo, continued: true })
  }
  rows.push(continueNotice(now() + 0.01, switchTo ? handoverText(runId) : undefined))
  addEntries(runId, rows)
  delete failureState.pending[turnId]
  failureState.live[runId] = true
  refresh()
  // runtime-accounts-498 (design): Continue runs on the account in use now. If that one
  // is at its limit or signed out, the turn stops again and the new card names that account (UC-006).
  const runtimeKind = (failureState.launch[runId] ?? runOf(runId)?.launch)?.runtimeKind ?? ''
  const exhausted = activeIsExhausted(runtimeKind)
  if (!switchTo && (exhausted || (signedOutIdentityOf(runtimeKind) && activeIsSignedOut(runtimeKind)))) {
    const show = (status: string) => { const context = activeContextOf(runId); if (context) renderRun(runId, context, status) }
    show(AgentStatus.Initializing ?? 'initializing'); await pause(650); show(AgentStatus.Running); await pause(1200)
    const failed = runOf(runId)?.transcript.find((entry) => entry.kind === 'failure') as Extract<Entry, { kind: 'failure' }> | undefined
    addEntries(runId, [{ kind: 'failure', turnId: `turn-ra-${Date.now()}`, code: failed?.code ?? 'TURN_FAILED', message: failed?.message ?? '', errorKind: exhausted ? 'usage_limit' : null, runtimeKind,
      model: failed?.model ?? '', ts: now(), accountIdentityId: activeIdentityOf(runtimeKind) }])
    failureState.live[runId] = false
    show(AgentStatus.Error)
    return
  }
  await runTurn(runId, continuedReply(runId), true)
}

/** token-area-687: Model Routing with Auto-approve. The node takes the failed turn's one continue, switches the run and says why in one notice. */
const switchByItself = async (runId: string, turnId: string, { to, chosenBy, reason }: AutomaticSwitch): Promise<void> => {
  if (openFailureOf(runId) !== turnId || failureState.pending[turnId]) return
  const failed = transcriptOf(runId).find((entry) => entry.kind === 'failure' && entry.turnId === turnId) as Extract<Entry, { kind: 'failure' }>
  const from = launchOf(runId)
  const yours = failed.keyProblem?.problem === 'BUDGET_REACHED'
  const provider = failed.limitProvider ?? (failed.keyProblem ? keyProviderName(failed.keyProblem.keyring) : null)
  const side = ({ runtimeKind, model }: Launch) => ({ runtimeKind, llmModelIdentifier: model })
  failureState.closed[runId] = [...(failureState.closed[runId] ?? []), turnId]
  failureState.launch[runId] = to
  addEntries(runId, [{ kind: 'notice', senderId: USAGE_LIMIT_SENDER_ID, ts: now(), preface: handoverText(runId), content: continueNoticeText(),
    details: { kind: 'runtime_switch', from: side(from), to: { ...side(to), llmConfig: to.llmConfig ?? {} }, chosenBy, reason,
      resetAt: yours ? null : resetOf(readingOf(runId), from.runtimeKind, from.model) ?? null,
      ...(provider ? { limit: { source: yours ? 'your_budget' : 'provider', provider } } : {}) } }])
  failureState.live[runId] = true
  reportSwitch({ runId, from, to, continued: true })
  await runTurn(runId, continuedReply(runId), true)
}

// --- A switch made on another screen (switch-model-settings-820) ----------------------------------------

const sameLaunch = (a: Launch, b: Launch) => a.runtimeKind === b.runtimeKind && a.model === b.model
  && JSON.stringify(a.llmConfig ?? null) === JSON.stringify(b.llmConfig ?? null)

/**
 * autobyteus-820 REQ-003: an open Settings view follows its run. With no unsaved edits it shows the run's new launch at
 * once; with unsaved edits it keeps them and says what the run uses now, with Refresh.
 */
const followOpenSettings = (runId: string, to: Launch, continued: boolean) => {
  const desktop: any = useExistingRunConfigStore()
  if (desktop.loadTarget?.kind === 'agent' && desktop.loadTarget.runId === runId && desktop.draft) {
    if (desktop.dirty) {
      desktop.reconciliationRequired = true
      desktop.runChangedTo = { runtimeKind: to.runtimeKind, llmModelIdentifier: to.model }
      // The run's status is live (the node reports it at once): a continued run is running again, so its header says so.
      if (continued) desktop.draft.isActive = true
    }
    else void desktop.reloadCanonical()
  }
  const phone: any = usePhoneRunConfigStore()
  if (activeContextOf(runId) && phone.draft) phone.followRunChange({ runtimeKind: to.runtimeKind, llmModelIdentifier: to.model }, continued)
}

const applySwitchElsewhere = (report: SwitchReport) => {
  for (const runId of sameRunIds(report.runId)) {
    if (failureState.launch[runId] && sameLaunch(failureState.launch[runId]!, report.to)) continue
    failureState.launch[runId] = report.to
    const open = openFailureOf(runId)
    if (report.continued && open) {
      failureState.closed[runId] = [...(failureState.closed[runId] ?? []), open]
      addEntries(runId, [
        { kind: 'notice', senderId: RUNTIME_SWITCH_SENDER_ID, ts: now(), content: switchMarkerText(report.from, report.to) },
        continueNotice(now() + 0.01, handoverText(runId)),
      ])
      failureState.live[runId] = true
      const context = activeContextOf(runId)
      if (context) renderRun(runId, context, AgentStatus.Running)
      window.setTimeout(() => {
        addEntries(runId, [{ kind: 'message', role: 'assistant', content: continuedReply(runId), ts: now() }])
        const shown = activeContextOf(runId); if (shown) renderRun(runId, shown, AgentStatus.Idle)
      }, 1500)
    } else {
      changed()
      const context = activeContextOf(runId)
      if (context) renderRun(runId, context)
    }
    followOpenSettings(runId, report.to, report.continued)
  }
}

// --- Install --------------------------------------------------------------------------------------

export const installTurnFailureSimulation = (): void => {
  onSwitchElsewhere(applySwitchElsewhere)
  onAutomaticSwitch((runId, turnId, choice) => { void switchByItself(runId, turnId, choice) })
  // The stream's handler: a change of the switch proposal goes to its card in the open conversation.
  onSwitchProposalUpdated((runId, turnId, state) => {
    const segments = (activeContextOf(runId)?.state.conversation?.messages ?? []).flatMap((message: any) => message.segments ?? [])
    const card = segments.find((segment: any) => segment.type === 'turn_failure' && segment.turnId === turnId)
    if (card) applySwitchProposal(card, state)
  })
  // The source card's two store calls (autobyteus-83): whether the shown run takes a Continue, and the Continue itself.
  const activeStore: any = useActiveContextStore()
  activeStore.canContinueFailedTurn = (runId: string): boolean => {
    const context: any = activeStore.activeWorkspaceTarget?.context
    return Boolean(context && context.state.runId === runId && isFailureRun(runId))
  }
  activeStore.continueFailedTurnOf = (card: { turnId: string }, switchTo: { runtimeKind: string; llmModelIdentifier: string; llmConfig?: Record<string, unknown> | null } | null): Promise<void> => {
    const runId = activeStore.activeWorkspaceTarget?.context?.state.runId
    return continueFailedTurn(runId, card.turnId, switchTo ? { runtimeKind: switchTo.runtimeKind, model: switchTo.llmModelIdentifier, llmConfig: switchTo.llmConfig ? JSON.parse(JSON.stringify(switchTo.llmConfig)) : null } : null)
  }
  const agentRun = useAgentRunStore()
  const contexts = useAgentContextsStore()
  const active = useActiveContextStore()

  const terminate = agentRun.terminateRun.bind(agentRun)
  agentRun.terminateRun = (runId: string) => { letGoOfKey(runId); return terminate(runId) }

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
    await answerExampleRun(runId, context, text)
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
