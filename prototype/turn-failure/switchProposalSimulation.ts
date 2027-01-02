/**
 * model-routing-telemetry-314 (SR-009, Contract F), token-area-baseline-refresh-687: the router's progress on a failed
 * usage-limit turn, simulated beneath the source's card. Hand-written and illustrative; nothing runs.
 *
 * The server keeps one state per open failed turn and publishes each change on the run's stream (at most two: asking, then
 * ready). A card that opens reads `switchProposal(root, agentRunId, turnId)` once (utils/apolloClient.ts answers it from
 * here); with no state the read answers ready + the history pick, revision 0. The changes reach the open card through
 * `onSwitchProposalUpdated` (turnFailureSimulation.ts puts them on the card, as the stream's handler does).
 *
 * Here the router "starts" when a usage-limit card is first read in this page (so the reviewer sees it happen), and answers
 * after a few seconds. Reloading the page starts the example again, like the rest of the turn-failure example.
 *
 * token-area-687: it follows Settings → Model Routing. Off: nothing is asked. On: it is asked and suggests. On with Auto-approve: it is
 * asked and the run is switched (turnFailureSimulation.ts does that); the card has no router line meanwhile, as in the app.
 *
 * Seed `autobyteus.prototype.turnFailureRouter` (localStorage) freezes every usage-limit card in one state:
 *   live (default) | asking | answered | failed | none
 */
import { onRoutingSettingsChanged, usageLimitAction } from '~/prototype/model-routing/routingStore'
import { spendSeed } from '~/prototype/spend/spendWorld'
import type { SwitchProposalReading } from '~/types/modelRouting'
import { AUTOBYTEUS, CLAUDE, MEMBER_RUN_ID, PHONE_RUN_PREFIX, AGAIN_RUN_ID, EMPTY_RUN_ID, LIMIT_RUN_ID, changed, isFailureRun, runOf, transcriptOf, type Launch } from './turnFailureFixture'

type SwitchProposalLaunch = { runtimeKind: string; llmModelIdentifier: string; llmConfig: Record<string, unknown> | null }
type Scenario =
  | { kind: 'none' }
  | { kind: 'answered'; afterMs: number; proposal: Launch; reason: string }
  | { kind: 'failed'; afterMs: number; failure: { code: string; detail: string | null } }

const historyPick = (runId: string) => (/-tk-/.test(runId) && spendSeed() === 'nothing_else' ? null : runOf(runId)?.suggestion)
const ASK_LIMIT_MS = 60_000
const SEED_KEY = 'autobyteus.prototype.turnFailureRouter'
type Seed = 'live' | 'asking' | 'answered' | 'failed' | 'none'
const seed = (): Seed => {
  try {
    const value = globalThis.localStorage?.getItem(SEED_KEY)
    return value === 'asking' || value === 'answered' || value === 'failed' || value === 'none' ? value : 'live'
  } catch { return 'live' }
}

/** The router's answers per example run (desktop ids; the phone twins answer the same). */
const ROUTER_PICK: Record<string, { proposal: Launch; reason: string }> = {
  [LIMIT_RUN_ID]: { proposal: { runtimeKind: AUTOBYTEUS, model: 'mock/gpt-prototype' }, reason: 'AutoByteus is usable and reports no limit.' },
  [AGAIN_RUN_ID]: { proposal: { runtimeKind: AUTOBYTEUS, model: 'mock/gpt-prototype' }, reason: 'AutoByteus is usable and reports no limit.' },
  [MEMBER_RUN_ID]: { proposal: { runtimeKind: CLAUDE, model: 'claude-sonnet-4.5' }, reason: 'Claude is usable and reports no limit.' },
}
/** token-area-687: every run of the token area gets the same answer. */
const SPEND_PICK = { proposal: { runtimeKind: 'codex_app_server', model: 'gpt-6.1-terra' }, reason: 'Codex has 41% of its weekly limit left.' }
const ROUTER_FAILURE = { code: 'TURN_FAILED', detail: 'The model is overloaded. Try again in a moment.' }

const desktopIdOf = (runId: string): string => runId.replace(PHONE_RUN_PREFIX, 'run-tf-').replace('mx-tk-', 'run-tk-')
const scenarioOf = (runId: string): Scenario => {
  const id = runId === MEMBER_RUN_ID ? runId : desktopIdOf(runId)
  const pick = id.startsWith('run-tk-') ? SPEND_PICK : ROUTER_PICK[id] ?? ROUTER_PICK[LIMIT_RUN_ID]!
  // token-area-687: nothing else can run on this node, so there is nothing to choose.
  if (id.startsWith('run-tk-') && spendSeed() === 'nothing_else') return { kind: 'none' }
  switch (seed()) {
    case 'none': return { kind: 'none' }
    case 'asking': return { kind: 'answered', afterMs: Number.POSITIVE_INFINITY, ...pick }
    case 'answered': return { kind: 'answered', afterMs: 0, ...pick }
    case 'failed': return { kind: 'failed', afterMs: 0, failure: ROUTER_FAILURE }
    default: break
  }
  // live: the main run is answered, the run that failed twice sees the router fail, routing is off for the Codex-only node.
  if (id === EMPTY_RUN_ID || usageLimitAction() === 'off') return { kind: 'none' }
  if (id === AGAIN_RUN_ID) return { kind: 'failed', afterMs: 9_000, failure: ROUTER_FAILURE }
  return { kind: 'answered', afterMs: 7_000, ...pick }
}

const launchOf = (launch: Launch | null | undefined): SwitchProposalLaunch | null =>
  launch ? { runtimeKind: launch.runtimeKind, llmModelIdentifier: launch.model, llmConfig: launch.llmConfig ?? null } : null
/** The history pick and its reason: the agent's most used launch that can run now. */
const historyOf = (runId: string) => ({
  proposal: launchOf(historyPick(runId)),
  proposedBy: historyPick(runId) ? 'agent_history' as const : null,
  reason: historyPick(runId) ? `${runOf(runId)?.agentName ?? 'Research Assistant'}'s most used` : null,
})

const states = new Map<string, SwitchProposalReading>()
const askedAt = new Map<string, number>()
type Listener = (agentRunId: string, turnId: string, state: SwitchProposalReading) => void
const listeners = new Set<Listener>()
const publish = (agentRunId: string, turnId: string, state: SwitchProposalReading) => {
  states.set(turnId, state)
  listeners.forEach((listener) => listener(agentRunId, turnId, { ...state }))
}

export type AutomaticSwitch = { to: Launch; chosenBy: 'model_router' | 'agent_history'; reason: string | null }
const SWITCH_AFTER_MS = 4_000
const switching = new Map<string, ReturnType<typeof setTimeout>>()
let switchRun: ((agentRunId: string, turnId: string, choice: AutomaticSwitch) => void) | null = null
/** With Auto-approve the node switches the run itself. */
export const onAutomaticSwitch = (handler: NonNullable<typeof switchRun>): void => { switchRun = handler }
/** A changed setting: what the router was asked before no longer counts, and an open card is read again. */
onRoutingSettingsChanged(() => { switching.forEach((timer) => clearTimeout(timer)); switching.clear(); states.clear(); changed() })

/** Stands in for the server starting the router when the turn failed. */
const start = (agentRunId: string, turnId: string) => {
  const scenario = scenarioOf(agentRunId)
  if (scenario.kind === 'none' || states.has(turnId)) return
  const history = historyOf(agentRunId)
  if (seed() === 'live' && usageLimitAction() === 'switch') {
    if (switching.has(turnId)) return
    const pick = scenario.kind === 'answered' ? { to: scenario.proposal, chosenBy: 'model_router' as const, reason: scenario.reason } : { to: historyPick(agentRunId), chosenBy: 'agent_history' as const, reason: null }
    if (!pick.to) return
    switching.set(turnId, setTimeout(() => { switching.delete(turnId); switchRun?.(agentRunId, turnId, { ...pick, to: pick.to! }) }, SWITCH_AFTER_MS))
    return
  }
  askedAt.set(turnId, Date.now())
  const settled: SwitchProposalReading = scenario.kind === 'answered'
    ? { status: 'ready', askMsLeft: null, proposal: launchOf(scenario.proposal), proposedBy: 'model_router', reason: scenario.reason, routerFailure: null, revision: 2 }
    : { status: 'ready', askMsLeft: null, ...history, routerFailure: scenario.failure, revision: 2 }
  if (scenario.afterMs === 0) { states.set(turnId, settled); return }
  const asking: SwitchProposalReading = { status: 'asking', askMsLeft: ASK_LIMIT_MS, ...history, routerFailure: null, revision: 1 }
  states.set(turnId, asking)
  if (Number.isFinite(scenario.afterMs)) setTimeout(() => { if (states.get(turnId) === asking) publish(agentRunId, turnId, settled) }, scenario.afterMs)
}

/** The card's state now, for a conversation that is rendered again; undefined before the card read it. */
export const switchProposalOf = (turnId: string): SwitchProposalReading | undefined => {
  const state = states.get(turnId)
  return state ? { ...state } : undefined
}

/** `SwitchProposal(root, agentRunId, turnId)`: the current state, or ready + the history pick at revision 0. */
export const switchProposalAnswer = (variables: Record<string, any>) => {
  const { agentRunId, turnId } = variables
  const failure = isFailureRun(agentRunId) ? transcriptOf(agentRunId).find((entry) => entry.kind === 'failure' && entry.turnId === turnId) : null
  if (!failure || failure.kind !== 'failure') return { switchProposal: null }
  // The router is asked for a usage limit only; any other failure has the agent's history.
  if (failure.errorKind === 'usage_limit') start(agentRunId, turnId)
  const state = states.get(turnId) ?? { status: 'ready' as const, askMsLeft: null, ...historyOf(agentRunId), routerFailure: null, revision: 0 }
  const askMsLeft = state.status === 'asking' ? Math.max(0, ASK_LIMIT_MS - (Date.now() - (askedAt.get(turnId) ?? Date.now()))) : null
  return { switchProposal: { ...state, status: state.status.toUpperCase(), askMsLeft } }
}

/** The run's event stream, the switch proposal's changes only. Returns the unsubscribe. */
export const onSwitchProposalUpdated = (listener: Listener): (() => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
