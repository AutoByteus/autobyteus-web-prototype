/**
 * Settings → Model Routing (autobyteus-32): the server's JSON values as the page reads them (the shapes of
 * `modelRoutingStatus`, `modelRoutingDecisions` and `modelRoutingStatistics`).
 */
export type ModelRoutingReasonCode =
  | 'OFF' | 'ROUTER_NOT_SET' | 'RUNTIME_UNAVAILABLE' | 'SIGNED_OUT' | 'MODEL_NOT_OFFERED' | 'MODEL_BLOCKED' | 'REPORT_UNREADABLE'
  /** model-routing-telemetry-314 (contract C): params `code`, `message`, `at`, and (asked) `requestId`. */
  | 'LAST_REQUEST_FAILED'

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
  /** model-routing-telemetry-314 (design): the router's own numbers for the period. */
  router?: RouterStatistics
}>

/** Where "View decision" points: the delegating run, the copy and the agent (design D9). */
export type DecisionLocator = Readonly<{ runId: string; copy: string; agent: string }>

// ------------------------------------------------------------------------- model-routing-telemetry-314 (design)
export type RouterFailureCode = 'NOT_ACTIVE' | 'START_FAILED' | 'BUSY' | 'TIME_LIMIT' | 'TURN_FAILED' | 'NOT_TAKEN' | 'STOPPED'
export type RouterRequestOutcome = 'answered' | 'failed' | 'cancelled'
export type CancelReason = 'turn_closed' | 'routing_off' | 'router_changed'
export type Launch = Readonly<{ runtimeKind: string; llmModelIdentifier: string }>
export type LaunchWithSettings = Launch & Readonly<{ llmConfig?: Readonly<Record<string, unknown>> | null }>

/** One row of Decisions: a router request with its joins, or a delegation the router was not asked about. */
export type DecisionEntry = Readonly<{
  id: string
  at: string
  kind: 'start' | 'usage_limit'
  outcome: RouterRequestOutcome | 'not_routed'
  routerLaunch: Launch | null
  durationMs: number | null
  refusedAnswers: number
  failure: Readonly<{ code: RouterFailureCode; message: string }> | null
  cancelReason: CancelReason | null
  routerTurnId: string | null
  copy: Readonly<{ address: string; isTeam: boolean }> | null
  task: Readonly<{ key: string | null; title: string; link: string | null }> | null
  openRun: Readonly<{ runId: string; title: string | null }> | null
  agents: readonly Readonly<{
    name: string
    asked: boolean
    need: Readonly<{ kind: 'usage_limit'; from: Launch | null } | { kind: 'no_default'; skipped: RoutingDecisionRecord['skipped'] }>
    choice: (LaunchWithSettings & Readonly<{ taskKind: string | null; reason: string | null }>) | null
    started: (Launch & Readonly<{ source: DecisionLaunchSource }>) | null
  }>[]
  usageFrom: Launch | null
  proposal: Readonly<{ proposedBy: 'model_router' | 'agent_history' | 'node_fallback' | null; launch: LaunchWithSettings | null }> | null
  followed: Readonly<{ chosenBy: 'model_router' | 'agent_history' | 'node_fallback' | 'person' | null; accepted: boolean | null; outcome: 'switched' | 'no_fallback' | 'switch_failed'; to: Launch | null }> | null
}>

export type DecisionEntryPage = Readonly<{ entries: readonly DecisionEntry[]; total: number; totalAll: number }>

export type RouterStatistics = Readonly<{
  requests: number
  delegations: number
  usageLimits: number
  answered: number
  failed: number
  cancelled: number
  medianAnswerMs: number | null
  refusedAnswers: number
  failuresByCode: readonly Readonly<{ code: RouterFailureCode; count: number }>[]
  proposals: Readonly<{ total: number; taken: number; changed: number; auto: number; none: number }>
  switches: Readonly<{ switched: number; failed: number }>
  byRouterModel: readonly (Launch & Readonly<{ requests: number; answered: number; medianAnswerMs: number | null }>)[]
}>
