/**
 * model-routing-telemetry-314 (SR-009, Contract F): the router's progress on a failed usage-limit turn, simulated beneath
 * the card. Hand-written and illustrative; nothing runs.
 *
 * The server keeps one state per open failed turn and publishes each change as `SWITCH_PROPOSAL_UPDATED` (at most two:
 * asking, then ready). A screen that opens late reads `switchProposal(root, agentRunId, turnId)` once; with no state the
 * read answers ready + the history pick, revision 0. The card keeps the highest revision.
 *
 * Here the router "starts" when a usage-limit card is first read in this page (so the reviewer sees it happen), and answers
 * after a few seconds. Reloading the page starts the example again, like the rest of the turn-failure example.
 *
 * Seed `autobyteus.prototype.turnFailureRouter` (localStorage) freezes every usage-limit card in one state:
 *   live (default) | asking | answered | failed | none
 */
import { reactive } from 'vue'
import { AUTOBYTEUS, CLAUDE, MEMBER_RUN_ID, PHONE_RUN_PREFIX, AGAIN_RUN_ID, EMPTY_RUN_ID, LIMIT_RUN_ID, runOf, type Launch } from './turnFailureFixture'

export type SwitchProposalLaunch = { runtimeKind: string; llmModelIdentifier: string; llmConfig: Record<string, unknown> | null }
export type SwitchProposalState = {
  turnId: string
  status: 'asking' | 'ready'
  askUntil: string | null
  proposal: SwitchProposalLaunch | null
  proposedBy: 'model_router' | 'agent_history' | 'node_fallback' | null
  reason: string | null
  routerFailure: { code: string; detail: string | null } | null
  revision: number
}

type Scenario =
  | { kind: 'none' }
  | { kind: 'answered'; afterMs: number; proposal: Launch; reason: string }
  | { kind: 'failed'; afterMs: number; failure: { code: string; detail: string | null } }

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
const ROUTER_FAILURE = { code: 'TURN_FAILED', detail: 'The model is overloaded. Try again in a moment.' }

const desktopIdOf = (runId: string): string => runId.replace(PHONE_RUN_PREFIX, 'run-tf-')
const scenarioOf = (runId: string): Scenario => {
  const id = runId === MEMBER_RUN_ID ? runId : desktopIdOf(runId)
  const pick = ROUTER_PICK[id] ?? ROUTER_PICK[LIMIT_RUN_ID]
  switch (seed()) {
    case 'none': return { kind: 'none' }
    case 'asking': return { kind: 'answered', afterMs: Number.POSITIVE_INFINITY, ...pick }
    case 'answered': return { kind: 'answered', afterMs: 0, ...pick }
    case 'failed': return { kind: 'failed', afterMs: 0, failure: ROUTER_FAILURE }
    default: break
  }
  // live: the main run is answered, the run that failed twice sees the router fail, routing is off for the Codex-only node.
  if (id === EMPTY_RUN_ID) return { kind: 'none' }
  if (id === AGAIN_RUN_ID) return { kind: 'failed', afterMs: 9_000, failure: ROUTER_FAILURE }
  return { kind: 'answered', afterMs: 7_000, ...pick }
}

const launchOf = (launch: Launch | null | undefined): SwitchProposalLaunch | null =>
  launch ? { runtimeKind: launch.runtimeKind, llmModelIdentifier: launch.model, llmConfig: launch.llmConfig ?? null } : null
/** The history pick and its reason: the agent's most used launch that can run now. */
const historyOf = (runId: string) => ({
  proposal: launchOf(runOf(runId)?.suggestion),
  proposedBy: runOf(runId)?.suggestion ? 'agent_history' as const : null,
  reason: runOf(runId)?.suggestion ? `${runOf(runId)?.agentName ?? 'Research Assistant'}'s most used` : null,
})

const server = reactive({ states: {} as Record<string, SwitchProposalState> })
type Listener = (agentRunId: string, state: SwitchProposalState) => void
const listeners = new Set<Listener>()
const publish = (agentRunId: string, state: SwitchProposalState) => {
  server.states[state.turnId] = state
  const copy = JSON.parse(JSON.stringify(state)) as SwitchProposalState
  listeners.forEach((listener) => listener(agentRunId, copy))
}

/** Stands in for the server starting the router when the turn failed. */
const start = (agentRunId: string, turnId: string) => {
  const scenario = scenarioOf(agentRunId)
  if (scenario.kind === 'none' || server.states[turnId]) return
  const history = historyOf(agentRunId)
  publish(agentRunId, {
    turnId, status: 'asking', askUntil: new Date(Date.now() + ASK_LIMIT_MS).toISOString(),
    ...history, routerFailure: null, revision: 1,
  })
  const settle = () => publish(agentRunId, scenario.kind === 'answered'
    ? { turnId, status: 'ready', askUntil: null, proposal: launchOf(scenario.proposal), proposedBy: 'model_router', reason: scenario.reason, routerFailure: null, revision: 2 }
    : { turnId, status: 'ready', askUntil: null, ...history, routerFailure: scenario.failure, revision: 2 })
  if (scenario.afterMs === 0) settle()
  else if (Number.isFinite(scenario.afterMs)) setTimeout(settle, scenario.afterMs)
}

/** `switchProposal(root, agentRunId, turnId)`: the current state, or ready + the history pick at revision 0. */
export const readSwitchProposal = (agentRunId: string, turnId: string): SwitchProposalState => {
  start(agentRunId, turnId)
  const state = server.states[turnId]
  if (state) return JSON.parse(JSON.stringify(state))
  return { turnId, status: 'ready', askUntil: null, ...historyOf(agentRunId), routerFailure: null, revision: 0 }
}

/** The run's event stream, `SWITCH_PROPOSAL_UPDATED` only. Returns the unsubscribe. */
export const onSwitchProposalUpdated = (listener: Listener): (() => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
