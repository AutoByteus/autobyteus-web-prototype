/**
 * Settings → Model Routing (autobyteus-32): the server's JSON values as the page reads them (the shapes of
 * `modelRoutingStatus`, `modelRoutingDecisions` and `modelRoutingStatistics`).
 */
export type ModelRoutingReasonCode =
  | 'OFF' | 'ROUTER_NOT_SET' | 'RUNTIME_UNAVAILABLE' | 'SIGNED_OUT' | 'MODEL_NOT_OFFERED' | 'MODEL_BLOCKED' | 'REPORT_UNREADABLE'

/** The Model Router's launch configuration: runtime, model and model settings, like any agent's (autobyteus-313). */
export type ModelRouterLaunch = Readonly<{
  runtimeKind: string
  llmModelIdentifier: string
  llmConfig: Readonly<Record<string, unknown>> | null
}>

export type ModelRoutingStatus = Readonly<{
  /** Effectively on: the switch is on and the router's runtime and model are set (autobyteus-771). */
  enabled: boolean
  /** A root-held run switches to the router's proposal by itself at a usage limit; false while effectively off. */
  autoApprove: boolean
  timeLimitMinutes: number
  routerLaunch: ModelRouterLaunch | null
  active: boolean
  reasonCode: ModelRoutingReasonCode | null
  reasonParams: Readonly<Record<string, string | null>>
  reasonText: string | null
  agentRunId: string | null
  /** model-routing-telemetry-314 (contract C): the router's last request failed; set only while no live-read reason applies. */
  lastFailedRequest?: Readonly<{ requestId: string; code: RouterFailureCode; detail: string | null; at: string }> | null
}>

export type DecisionLaunchSource = 'agent_default' | 'team_default' | 'model_router' | 'agent_history' | 'node_fallback' | 'inherited'

export type RoutingDecisionRecord = Readonly<{
  recordedAt: string
  taskId: string | null
  taskKey: string | null
  projectId: string | null
  taskTitle: string
  delegatingRunId: string | null
  delegatingAgentName: string | null
  fromNode: string | null
  copyAddress: string
  copyKind: 'agent' | 'agent_team'
  agentAddress: string
  runtimeKind: string
  llmModelIdentifier: string
  source: DecisionLaunchSource
  taskKind: string | null
  choiceReason: string | null
  routerFailure: string | null
  skipped: readonly Readonly<{ layer: 'agent_default' | 'team_default'; runtimeKind: string | null; llmModelIdentifier: string | null; detail: string }>[]
}>

export type RoutingDecisionDelegation = Readonly<{
  recordedAt: string
  delegatingRunId: string | null
  delegatingAgentName: string | null
  fromNode: string | null
  copyAddress: string
  copyKind: 'agent' | 'agent_team'
  records: readonly RoutingDecisionRecord[]
}>

export type RoutingDecisionTaskGroup = Readonly<{
  taskId: string | null
  taskKey: string | null
  projectId: string | null
  taskTitle: string
  latestAt: string
  delegations: readonly RoutingDecisionDelegation[]
}>

export type RoutingDecisionPage = Readonly<{ groups: readonly RoutingDecisionTaskGroup[]; totalTasks: number }>

export type RuntimeCount = Readonly<{ runtimeKind: string; count: number }>
export type ModelCount = Readonly<{ runtimeKind: string; llmModelIdentifier: string; count: number }>
export type RoutingStatisticsGroup = Readonly<{ count: number; runtimes: readonly RuntimeCount[]; models: readonly ModelCount[] }>

export type RoutingStatistics = Readonly<{
  totalAgents: number
  sources: Readonly<Record<DecisionLaunchSource, number>>
  taskKinds: readonly (RoutingStatisticsGroup & Readonly<{ taskKind: string }>)[]
  notRouted: RoutingStatisticsGroup
  routerFailures: number
}>

// ------------------------------------------------------------------------- model-routing-telemetry-314 (design)
export type RouterFailureCode = 'NOT_ACTIVE' | 'START_FAILED' | 'BUSY' | 'TIME_LIMIT' | 'NO_ANSWER' | 'TURN_FAILED' | 'NOT_TAKEN' | 'STOPPED' | 'REQUEST_ERROR'
export type RouterRequestOutcome = 'answered' | 'failed' | 'cancelled'
export type CancelCode = 'TURNED_OFF' | 'ROUTER_CHANGED' | 'NO_LONGER_NEEDED'
export type Launch = Readonly<{ runtimeKind: string; llmModelIdentifier: string }>
export type LaunchWithSettings = Launch & Readonly<{ llmConfig?: Readonly<Record<string, unknown>> | null }>

/**
 * One row of Decisions: one router request (contract B, SR-008), read on its own (no joins). `who` is the delegated
 * agent or team (`subject.target`) or the agent at its limit; `task` the delegation's Task (`subject.taskTitle` and
 * `subject.taskKey`, SR-010); `usageFrom` the usage-limit `subject.from`.
 */
export type DecisionEntry = Readonly<{
  id: string
  /** `endedAt`. */
  at: string
  kind: 'start' | 'usage_limit'
  outcome: RouterRequestOutcome
  routerLaunch: Launch | null
  /** `endedAt − openedAt`. */
  durationMs: number | null
  /** Null iff answered. `detail`: only what this occurrence knows beyond the code (≤300 characters), or null. */
  outcomeReason: Readonly<{ code: RouterFailureCode | CancelCode; detail: string | null }> | null
  /** The router run that carried the request; null when it never reached a run. */
  routerRunId: string | null
  who: string
  /** How many agents the request asked about (`agents.length`); shown as "(n)" when above 1 (SR-010). */
  agentCount: number
  task: Readonly<{ key: string | null; title: string }> | null
  usageFrom: Launch | null
  /** The accepted answer; empty unless answered. */
  choices: readonly (LaunchWithSettings & Readonly<{ agent: string; reason: string | null }>)[]
}>

/** SR-011: `nextBefore` is an opaque cursor for the next page; null at the end. No totals. */
export type DecisionEntryPage = Readonly<{ requests: readonly DecisionEntry[]; nextBefore: string | null }>
