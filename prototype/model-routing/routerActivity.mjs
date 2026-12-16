/**
 * model-routing-telemetry-314 (design): every Model Router request and what followed, for Settings → Model Routing.
 *
 * Shapes follow autobyteus-314 design-spec SR-007 § Data Contract B and C: one `RouterRequestRecord` per request
 * (`outcome`, `outcomeReason {code, detail}`, `routerRunId`, a usage limit's `subject.from`), joined by `requestId` to the existing records
 * (`SwitchProposalRecord`, `SwitchRecord`, `RoutingDecisionRecord`), and the status's `lastFailedRequest`. The page's list
 * is computed here from those records, as the node would answer it. There is no backend.
 *
 * Everything is invented and illustrative: agents, models, details, reasons, times and counts. A `detail` is only what
 * the occurrence knows beyond its code (a runtime's own text, a time-limit step), or null.
 */

const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

export const SONNET = Object.freeze({ runtimeKind: 'claude_agent_sdk', llmModelIdentifier: 'prototype-sonnet' })
export const OPUS = Object.freeze({ runtimeKind: 'claude_agent_sdk', llmModelIdentifier: 'prototype-opus' })
/** The router was changed from Opus to Sonnet this long before "now" (the cancelled `router_changed` request). */
const ROUTER_CHANGED_AGO = 9 * DAY
const routerAt = (ago) => (ago >= ROUTER_CHANGED_AGO ? OPUS : SONNET)

const CODEX = (model = 'gpt-prototype-codex') => ({ runtimeKind: 'codex_app_server', llmModelIdentifier: model })
export const ROUTER_RUN = 'run-model-router'
const CLAUDE = (model) => ({ runtimeKind: 'claude_agent_sdk', llmModelIdentifier: model })
const GROK = { runtimeKind: 'grok_build', llmModelIdentifier: 'grok-prototype' }
const AGY = { runtimeKind: 'antigravity_cli', llmModelIdentifier: 'prototype-agy' }

/**
 * The usage-limit requests (kind `usage_limit`), newest first (SR-008: no proposal or switch records are read).
 * `ago` is how long before "now" the request was opened; `took` how long it ran.
 */
const USAGE_LIMITS = [
  { id: 'rq_u01', ago: 9 * MINUTE, took: 4_000, agent: 'writer', from: CLAUDE('prototype-opus'), outcome: 'failed',
    reason: { code: 'TURN_FAILED', detail: 'The model is overloaded. Try again in a moment.' }, routerTurn: true },
  { id: 'rq_u02', ago: 2 * HOUR + 14 * MINUTE, took: 38_000, agent: 'writer', from: CLAUDE('prototype-opus'), outcome: 'answered', routerTurn: true,
    choice: { ...CODEX(), llmConfig: { reasoning_effort: 'high' }, reason: 'Opus is used up this week; Codex has most of its limits left.' } },
  { id: 'rq_u03', ago: 1 * DAY + 3 * HOUR, took: 52_000, agent: 'researcher', from: CLAUDE('prototype-opus'), outcome: 'answered', routerTurn: true,
    choice: { ...GROK, llmConfig: {}, reason: 'Grok is signed in and nothing limits it here.' } },
  { id: 'rq_u04', ago: 2 * DAY + 5 * HOUR, took: 1 * MINUTE + 12_000, agent: 'code_reviewer', from: CODEX('gpt-prototype-codex-mini'), outcome: 'answered', routerTurn: true,
    choice: { ...CLAUDE('prototype-sonnet'), llmConfig: { thinking: 'high' }, reason: 'Sonnet reviews code well and has 12% of its weekly limit left.' } },
  { id: 'rq_u05', ago: 3 * DAY + 2 * HOUR, took: 21_000, agent: 'writer', from: CLAUDE('prototype-opus'), outcome: 'cancelled', reason: { code: 'NO_LONGER_NEEDED', detail: null }, routerTurn: true },
  { id: 'rq_u06', ago: 4 * DAY + 6 * HOUR, took: 10 * MINUTE, agent: 'researcher', from: CLAUDE('prototype-opus'), outcome: 'failed', routerTurn: true,
    reason: { code: 'TIME_LIMIT', detail: 'answering' } },
  { id: 'rq_u07', ago: 6 * DAY + 1 * HOUR, took: 29_000, agent: 'answer_writer', from: CODEX('gpt-prototype-codex-mini'), outcome: 'answered', routerTurn: true,
    choice: { ...CLAUDE('prototype-haiku'), llmConfig: {}, reason: 'Haiku is enough for short answers and is not limited.' } },
  { id: 'rq_u08', ago: 11 * DAY + 4 * HOUR, took: 10 * MINUTE, agent: 'writer', from: CLAUDE('prototype-sonnet'), outcome: 'failed', routerTurn: false,
    reason: { code: 'BUSY', detail: null } },
  { id: 'rq_u09', ago: 13 * DAY + 2 * HOUR, took: 1 * MINUTE + 41_000, agent: 'reviewer', from: CODEX('gpt-prototype-codex-mini'), outcome: 'answered', routerTurn: true,
    choice: { ...CLAUDE('prototype-sonnet'), llmConfig: { thinking: 'medium' }, reason: 'Codex Mini is blocked for 5 hours; Sonnet is usable.' } },
  { id: 'rq_u10', ago: 21 * DAY + 7 * HOUR, took: 2 * MINUTE + 5_000, agent: 'writer', from: CLAUDE('prototype-opus'), outcome: 'answered', routerTurn: true,
    choice: { ...AGY, llmConfig: {}, reason: 'You taught the router that writing goes to Antigravity.' } },
]

/** Delegation-start requests the decision fixtures do not imply (the failure and cancel cases). */
const EXTRA_STARTS = [
  // A Task with no Project: `taskKey` is null, the closed row shows the Task title (SR-011 review item 5).
  { id: 'rq_s05', ago: 3 * HOUR + 12 * MINUTE, took: 52_000, agent: 'translator', taskKey: null, taskTitle: 'Translate the 1.6 release notes into Japanese and Korean for the pilot customers',
    taskLink: null, delegator: { runId: 'run-ptm-0001', name: 'Project Task Manager' }, outcome: 'answered', routerTurn: true,
    choice: { ...CLAUDE('prototype-sonnet'), llmConfig: { thinking: 'low' }, reason: 'Sonnet translates well and has most of its limit left.' },
    started: { source: 'model_router', ...CLAUDE('prototype-sonnet') } },
  { id: 'rq_s01', ago: 46 * MINUTE, took: 1_000, agent: 'release_checker', taskKey: 'autobyteus-31', taskTitle: 'Check the 1.6 release build on Windows',
    taskLink: { projectId: 'project-desktop-app', taskId: 'dct-release-check' }, delegator: { runId: 'run-ptm-0001', name: 'Project Task Manager' },
    outcome: 'failed', routerTurn: true, reason: { code: 'NO_ANSWER', detail: null },
    started: { source: 'agent_history', ...CLAUDE('prototype-haiku') } },
  { id: 'rq_s02', ago: 5 * DAY + 3 * HOUR, took: 14_000, agent: 'translator', taskKey: null, taskTitle: 'Translate the onboarding emails into German',
    taskLink: null, delegator: { runId: 'run-ptm-0001', name: 'Project Task Manager' }, outcome: 'cancelled', reason: { code: 'TURNED_OFF', detail: null }, routerTurn: true,
    started: { source: 'inherited', ...CODEX() } },
  { id: 'rq_s03', ago: ROUTER_CHANGED_AGO, took: 33_000, agent: 'data_analyst', taskKey: null, taskTitle: 'Summarize last week\'s support tickets by topic',
    taskLink: null, delegator: { runId: 'run-ptm-0001', name: 'Project Task Manager' }, outcome: 'cancelled', reason: { code: 'ROUTER_CHANGED', detail: null }, routerTurn: true,
    started: { source: 'node_fallback', ...CLAUDE('prototype-sonnet') } },
  { id: 'rq_s04', ago: 16 * DAY, took: 0, agent: 'qa_engineer', taskKey: null, taskTitle: 'Test the new import dialog',
    taskLink: null, delegator: { runId: 'run-ptm-0001', name: 'Project Task Manager' }, outcome: 'failed', routerTurn: false,
    reason: { code: 'START_FAILED', detail: 'Claude Agent SDK exited before it was ready.' },
    started: { source: 'node_fallback', ...CODEX() } },
]

/** Old failure texts of the decision fixtures → a code and detail (the fixtures pre-date the codes). */
const oldFailureReason = (text) => (/40 seconds|time/i.test(text) ? { code: 'TIME_LIMIT', detail: 'answering' } : { code: 'TURN_FAILED', detail: text })

const delegationKey = (record) => `${record.recordedAt}\u0000${record.delegatingRunId ?? record.fromNode ?? ''}\u0000${record.copyAddress}`
const agentOf = (address) => address.split('/').filter(Boolean).at(-1) ?? address
const iso = (ms) => new Date(ms).toISOString()

/**
 * The node's router requests (contract B, SR-008), derived from the decision records the baseline already has plus the
 * invented failures, cancels and usage limits. `decisions` stays for the baseline's run Settings rows only.
 */
export const routerRecordsOf = (decisionRecords, anchor, { withUsageLimits = true } = {}) => {
  const requests = []
  const decisions = decisionRecords.map((record) => ({ ...record, requestId: null }))

  // Delegations: every delegation with a router-chosen agent, or a router failure, was one start request.
  const byDelegation = new Map()
  for (const record of decisions) {
    if (record.fromNode) continue
    const list = byDelegation.get(delegationKey(record)) ?? []
    list.push(record)
    byDelegation.set(delegationKey(record), list)
  }
  let n = 0
  for (const list of byDelegation.values()) {
    const routed = list.filter((record) => record.source === 'model_router')
    const failed = list.find((record) => record.routerFailure)
    if (!routed.length && !failed) continue
    n += 1
    const requestId = `rq_d${String(n).padStart(2, '0')}`
    const closedAt = Date.parse(list[0].recordedAt)
    const ago = anchor - closedAt
    const took = failed ? 40_000 : 12_000 + ((n * 7_919) % 70_000)
    const asked = failed ? list.filter((record) => record.source !== 'agent_default' && record.source !== 'team_default') : routed
    for (const record of asked) record.requestId = requestId
    requests.push({
      requestId, openedAt: iso(closedAt - took), endedAt: iso(closedAt), kind: 'start', routerLaunch: routerAt(ago),
      agents: asked.map((record) => ({ agent: agentOf(record.agentAddress), agentDefinitionId: agentOf(record.agentAddress) })),
      subject: { kind: 'start', taskKey: list[0].taskKey, taskTitle: list[0].taskTitle, target: agentOf(list[0].copyAddress) },
      outcome: failed ? 'failed' : 'answered',
      choices: failed ? [] : routed.map((record) => ({ agent: agentOf(record.agentAddress), runtimeKind: record.runtimeKind, llmModelIdentifier: record.llmModelIdentifier,
        llmConfig: {}, reason: record.choiceReason })),
      outcomeReason: failed ? oldFailureReason(failed.routerFailure) : null,
      routerRunId: ROUTER_RUN,
    })
  }

  for (const start of withUsageLimits ? EXTRA_STARTS : []) {
    const closedAt = anchor - start.ago
    const copyAddress = `/${start.agent}`
    requests.push({
      requestId: start.id, openedAt: iso(closedAt - start.took), endedAt: iso(closedAt), kind: 'start', routerLaunch: routerAt(start.ago),
      agents: [{ agent: start.agent, agentDefinitionId: start.agent }], subject: { kind: 'start', taskKey: start.taskKey, taskTitle: start.taskTitle, target: start.agent },
      outcome: start.outcome, choices: start.choice ? [{ ...start.choice, agent: start.agent }] : [], outcomeReason: start.reason ?? null, routerRunId: start.routerTurn ? ROUTER_RUN : null,
    })
    decisions.push({
      recordedAt: iso(closedAt), taskId: start.taskLink?.taskId ?? null, taskKey: start.taskKey, projectId: start.taskLink?.projectId ?? null,
      taskTitle: start.taskTitle, delegatingRunId: start.delegator.runId, delegatingAgentName: start.delegator.name, fromNode: null,
      copyAddress, copyKind: 'agent', agentAddress: copyAddress, runtimeKind: start.started.runtimeKind, llmModelIdentifier: start.started.llmModelIdentifier,
      source: start.started.source, taskKind: null,
      routerFailure: start.outcome === 'failed' ? (start.reason.detail ?? start.reason.code) : null, choiceReason: start.choice?.reason ?? null, skipped: [], requestId: start.id,
    })
  }

  if (withUsageLimits) {
    for (const item of USAGE_LIMITS) {
      const closedAt = anchor - item.ago
      requests.push({
        requestId: item.id, openedAt: iso(closedAt - item.took), endedAt: iso(closedAt), kind: 'usage_limit', routerLaunch: routerAt(item.ago),
        agents: [{ agent: item.agent, agentDefinitionId: item.agent }], subject: { kind: 'usage_limit', from: { ...item.from } },
        outcome: item.outcome, choices: item.choice ? [{ agent: item.agent, ...item.choice }] : [], outcomeReason: item.reason ?? null,
        routerRunId: item.routerTurn ? ROUTER_RUN : null,
      })
    }
  }
  requests.sort((left, right) => right.endedAt.localeCompare(left.endedAt))
  return { requests, decisions }
}

/** A request opened now (for the router change while it is open): settles `cancelled` with `ROUTER_CHANGED` (D-9). */
export const cancelledByRouterChange = (launch, now) => ({
  requestId: `rq_open_${now}`, openedAt: iso(now - 18_000), endedAt: iso(now), kind: 'usage_limit', routerLaunch: { runtimeKind: launch.runtimeKind, llmModelIdentifier: launch.llmModelIdentifier },
  agents: [{ agent: 'researcher', agentDefinitionId: 'researcher' }], subject: { kind: 'usage_limit', from: { runtimeKind: 'claude_agent_sdk', llmModelIdentifier: 'prototype-opus' } },
  outcome: 'cancelled', choices: [], outcomeReason: { code: 'ROUTER_CHANGED', detail: null }, routerRunId: ROUTER_RUN,
})

// ------------------------------------------------------------------------------------------------- the page's list
/**
 * One row of Decisions per router request, read from the request record alone (SR-008: no joins). Newest first;
 * `kind` and `outcome` filter before paging. Start subject (SR-010): `{kind: "start", taskKey | null, taskTitle, target}`;
 * the count "(n)" is `agents.length` when above 1.
 */
export const decisionEntriesOf = (records, { kind = '', outcome = '' } = {}) => records.requests
  .map((request) => ({
    id: request.requestId, at: request.endedAt, kind: request.kind, outcome: request.outcome,
    routerLaunch: request.routerLaunch, durationMs: Date.parse(request.endedAt) - Date.parse(request.openedAt),
    outcomeReason: request.outcomeReason, routerRunId: request.routerRunId,
    who: request.kind === 'start' ? request.subject.target : request.agents[0]?.agent ?? '',
    agentCount: request.agents.length,
    task: request.kind === 'start' ? { key: request.subject.taskKey ?? null, title: request.subject.taskTitle } : null,
    usageFrom: request.kind === 'usage_limit' ? request.subject.from : null,
    choices: request.choices,
  }))
  .sort((left, right) => right.at.localeCompare(left.at))
  .filter((entry) => (!kind || entry.kind === kind) && (!outcome || entry.outcome === outcome))

/**
 * The status's `lastFailedRequest` (contract C, D-16): the newest request of any launch, ignoring cancelled ones and
 * `NOT_ACTIVE` failures, when it failed and was made to the current router launch. After a router change the earlier
 * router's failures do not show; the first request on the new router decides.
 */
export const lastFailedOf = (records, launch) => {
  if (!launch) return null
  const newest = records.requests.find((request) => request.outcome !== 'cancelled' && request.outcomeReason?.code !== 'NOT_ACTIVE')
  const current = newest && newest.routerLaunch.runtimeKind === launch.runtimeKind && newest.routerLaunch.llmModelIdentifier === launch.llmModelIdentifier
  return current && newest.outcome === 'failed'
    ? { requestId: newest.requestId, code: newest.outcomeReason.code, detail: newest.outcomeReason.detail, at: newest.endedAt }
    : null
}
