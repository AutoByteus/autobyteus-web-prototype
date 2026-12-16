/**
 * model-routing-telemetry-314 (design): every Model Router request and what followed, for Settings → Model Routing.
 *
 * Shapes follow autobyteus-314 design-spec SR-006 § Data Contract B and C: one `RouterRequestRecord` per request
 * (`outcome`, `outcomeReason {code, message}`, `routerRunId`), joined by `requestId` to the existing records
 * (`SwitchProposalRecord`, `SwitchRecord`, `RoutingDecisionRecord`), and the status's `lastFailedRequest`. The page's list
 * is computed here from those records, as the node would answer it. There is no backend.
 *
 * Everything is invented and illustrative: agents, models, messages, reasons, times and counts. Messages imitate the
 * node's existing reason texts (lower case, cut to 300 characters).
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
 * The usage-limit requests (kind `usage_limit`), newest first, with their proposal and switch records.
 * `ago` is how long before "now" the request was opened; `took` how long it ran.
 */
const USAGE_LIMITS = [
  { id: 'rq_u01', ago: 9 * MINUTE, took: 4_000, agent: 'writer', from: CLAUDE('prototype-opus'), outcome: 'failed',
    reason: { code: 'TURN_FAILED', message: "the Model Router's turn failed (The model is overloaded. Try again in a moment.)" }, routerTurn: true,
    proposal: { proposedBy: 'agent_history', launch: { ...CODEX(), llmConfig: {} } },
    switch: { chosenBy: 'person', accepted: true, outcome: 'switched', to: CODEX() } },
  { id: 'rq_u02', ago: 2 * HOUR + 14 * MINUTE, took: 38_000, agent: 'writer', from: CLAUDE('prototype-opus'), outcome: 'answered', routerTurn: true,
    choice: { ...CODEX(), llmConfig: { reasoning_effort: 'high' }, taskKind: 'writing', reason: 'Opus is used up this week; Codex has most of its limits left.' },
    switch: { chosenBy: 'model_router', accepted: null, outcome: 'switched', to: CODEX() } },
  { id: 'rq_u03', ago: 1 * DAY + 3 * HOUR, took: 52_000, agent: 'researcher', from: CLAUDE('prototype-opus'), outcome: 'answered', routerTurn: true,
    choice: { ...GROK, llmConfig: {}, taskKind: 'research', reason: 'Grok is signed in and nothing limits it here.' },
    switch: { chosenBy: 'person', accepted: false, outcome: 'switched', to: AGY } },
  { id: 'rq_u04', ago: 2 * DAY + 5 * HOUR, took: 1 * MINUTE + 12_000, agent: 'code_reviewer', from: CODEX('gpt-prototype-codex-mini'), outcome: 'answered', routerTurn: true,
    choice: { ...CLAUDE('prototype-sonnet'), llmConfig: { thinking: 'high' }, taskKind: 'code review', reason: 'Sonnet reviews code well and has 12% of its weekly limit left.' },
    switch: { chosenBy: 'person', accepted: true, outcome: 'switch_failed', to: CLAUDE('prototype-sonnet') } },
  { id: 'rq_u05', ago: 3 * DAY + 2 * HOUR, took: 21_000, agent: 'writer', from: CLAUDE('prototype-opus'), outcome: 'cancelled', reason: { code: 'NO_LONGER_NEEDED', message: 'the failed turn is no longer open' }, routerTurn: true },
  { id: 'rq_u06', ago: 4 * DAY + 6 * HOUR, took: 10 * MINUTE, agent: 'researcher', from: CLAUDE('prototype-opus'), outcome: 'failed', routerTurn: true,
    reason: { code: 'TIME_LIMIT', message: 'no valid answer by the 10-minute deadline' },
    proposal: { proposedBy: 'node_fallback', launch: { ...CLAUDE('prototype-sonnet'), llmConfig: {} } }, switch: null },
  { id: 'rq_u07', ago: 6 * DAY + 1 * HOUR, took: 29_000, agent: 'answer_writer', from: CODEX('gpt-prototype-codex-mini'), outcome: 'answered', routerTurn: true,
    choice: { ...CLAUDE('prototype-haiku'), llmConfig: {}, taskKind: 'writing', reason: 'Haiku is enough for short answers and is not limited.' },
    switch: { chosenBy: 'model_router', accepted: null, outcome: 'switched', to: CLAUDE('prototype-haiku') } },
  { id: 'rq_u08', ago: 11 * DAY + 4 * HOUR, took: 10 * MINUTE, agent: 'writer', from: CLAUDE('prototype-sonnet'), outcome: 'failed', routerTurn: false,
    reason: { code: 'BUSY', message: 'the Model Router was busy' },
    proposal: { proposedBy: 'agent_history', launch: { ...CODEX(), llmConfig: {} } },
    switch: { chosenBy: 'person', accepted: true, outcome: 'switched', to: CODEX() } },
  { id: 'rq_u09', ago: 13 * DAY + 2 * HOUR, took: 1 * MINUTE + 41_000, agent: 'reviewer', from: CODEX('gpt-prototype-codex-mini'), outcome: 'answered', routerTurn: true,
    choice: { ...CLAUDE('prototype-sonnet'), llmConfig: { thinking: 'medium' }, taskKind: 'code review', reason: 'Codex Mini is blocked for 5 hours; Sonnet is usable.' },
    switch: { chosenBy: 'person', accepted: true, outcome: 'switched', to: CLAUDE('prototype-sonnet') } },
  { id: 'rq_u10', ago: 21 * DAY + 7 * HOUR, took: 2 * MINUTE + 5_000, agent: 'writer', from: CLAUDE('prototype-opus'), outcome: 'answered', routerTurn: true,
    choice: { ...AGY, llmConfig: {}, taskKind: 'writing', reason: 'You taught the router that writing goes to Antigravity.' },
    switch: { chosenBy: 'person', accepted: true, outcome: 'switched', to: AGY } },
]

/** Delegation-start requests the decision fixtures do not imply (the failure and cancel cases). */
const EXTRA_STARTS = [
  { id: 'rq_s01', ago: 46 * MINUTE, took: 1_000, agent: 'release_checker', taskKey: 'autobyteus-31', taskTitle: 'Check the 1.6 release build on Windows',
    taskLink: { projectId: 'project-desktop-app', taskId: 'dct-release-check' }, delegator: { runId: 'run-ptm-0001', name: 'Project Task Manager' },
    outcome: 'failed', routerTurn: true, reason: { code: 'NOT_TAKEN', message: 'the Model Router agent did not take the request (it answered without a launch)' },
    started: { source: 'agent_history', ...CLAUDE('prototype-haiku') } },
  { id: 'rq_s02', ago: 5 * DAY + 3 * HOUR, took: 14_000, agent: 'translator', taskKey: null, taskTitle: 'Translate the onboarding emails into German',
    taskLink: null, delegator: { runId: 'run-ptm-0001', name: 'Project Task Manager' }, outcome: 'cancelled', reason: { code: 'TURNED_OFF', message: 'Model Routing was turned off' }, routerTurn: true,
    started: { source: 'inherited', ...CODEX() } },
  { id: 'rq_s03', ago: ROUTER_CHANGED_AGO, took: 33_000, agent: 'data_analyst', taskKey: null, taskTitle: 'Summarize last week\'s support tickets by topic',
    taskLink: null, delegator: { runId: 'run-ptm-0001', name: 'Project Task Manager' }, outcome: 'cancelled', reason: { code: 'ROUTER_CHANGED', message: 'the Model Router was replaced' }, routerTurn: true,
    started: { source: 'node_fallback', ...CLAUDE('prototype-sonnet') } },
  { id: 'rq_s04', ago: 16 * DAY, took: 0, agent: 'qa_engineer', taskKey: null, taskTitle: 'Test the new import dialog',
    taskLink: null, delegator: { runId: 'run-ptm-0001', name: 'Project Task Manager' }, outcome: 'failed', routerTurn: false,
    reason: { code: 'START_FAILED', message: 'the Model Router agent could not start (Claude Agent SDK exited before it was ready)' },
    started: { source: 'node_fallback', ...CODEX() } },
]

/** Old failure texts of the decision fixtures → a code (the fixtures pre-date the codes). */
const codeOfOldFailure = (text) => (/40 seconds|time/i.test(text) ? 'TIME_LIMIT' : 'TURN_FAILED')

const delegationKey = (record) => `${record.recordedAt}\u0000${record.delegatingRunId ?? record.fromNode ?? ''}\u0000${record.copyAddress}`
const agentOf = (address) => address.split('/').filter(Boolean).at(-1) ?? address
const iso = (ms) => new Date(ms).toISOString()

/**
 * The node's records for one page: router requests (contract B), and the three joined records, from the decision records
 * the baseline already has (`decisionRecords`, contract: RoutingDecisionRecord) plus the invented usage limits.
 */
export const routerRecordsOf = (decisionRecords, anchor, { withUsageLimits = true } = {}) => {
  const requests = []
  const proposals = []
  const switches = []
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
      subject: { taskId: list[0].taskId, copyAddress: list[0].copyAddress },
      outcome: failed ? 'failed' : 'answered',
      choices: failed ? [] : routed.map((record) => ({ agent: agentOf(record.agentAddress), runtimeKind: record.runtimeKind, llmModelIdentifier: record.llmModelIdentifier,
        llmConfig: {}, taskKind: record.taskKind, reason: record.choiceReason })),
      outcomeReason: failed ? { code: codeOfOldFailure(failed.routerFailure), message: failed.routerFailure } : null,
      routerRunId: ROUTER_RUN,
    })
  }

  for (const start of withUsageLimits ? EXTRA_STARTS : []) {
    const closedAt = anchor - start.ago
    const copyAddress = `/${start.agent}`
    requests.push({
      requestId: start.id, openedAt: iso(closedAt - start.took), endedAt: iso(closedAt), kind: 'start', routerLaunch: routerAt(start.ago),
      agents: [{ agent: start.agent, agentDefinitionId: start.agent }], subject: { taskId: start.taskLink?.taskId ?? null, copyAddress },
      outcome: start.outcome, choices: [], outcomeReason: start.reason ?? null, routerRunId: start.routerTurn ? ROUTER_RUN : null,
    })
    decisions.push({
      recordedAt: iso(closedAt), taskId: start.taskLink?.taskId ?? null, taskKey: start.taskKey, projectId: start.taskLink?.projectId ?? null,
      taskTitle: start.taskTitle, delegatingRunId: start.delegator.runId, delegatingAgentName: start.delegator.name, fromNode: null,
      copyAddress, copyKind: 'agent', agentAddress: copyAddress, runtimeKind: start.started.runtimeKind, llmModelIdentifier: start.started.llmModelIdentifier,
      source: start.started.source, taskKind: null, choiceReason: null,
      routerFailure: start.outcome === 'failed' ? start.reason.message : null, skipped: [], requestId: start.id,
    })
  }

  if (withUsageLimits) {
    for (const item of USAGE_LIMITS) {
      const closedAt = anchor - item.ago
      const agentRunId = `run-${item.agent.replace(/_/g, '-')}-${item.id.slice(-2)}`
      requests.push({
        requestId: item.id, openedAt: iso(closedAt - item.took), endedAt: iso(closedAt), kind: 'usage_limit', routerLaunch: routerAt(item.ago),
        agents: [{ agent: item.agent, agentDefinitionId: item.agent }], subject: { agentRunId, turnId: `turn_${item.id}` },
        outcome: item.outcome, choices: item.choice ? [{ agent: item.agent, ...item.choice }] : [], outcomeReason: item.reason ?? null,
        routerRunId: item.routerTurn ? ROUTER_RUN : null,
      })
      const proposal = item.choice
        ? { proposedBy: 'model_router', launch: { runtimeKind: item.choice.runtimeKind, llmModelIdentifier: item.choice.llmModelIdentifier, llmConfig: item.choice.llmConfig } }
        : item.proposal ?? null
      if (proposal) {
        proposals.push({ at: iso(closedAt), agentRunId, turnId: `turn_${item.id}`, agentDefinitionId: item.agent, from: item.from, need: { kind: 'usage_limit' },
          proposal: proposal.launch, proposedBy: proposal.proposedBy, reason: item.choice?.reason ?? null, routerFailure: item.outcome === 'failed' ? item.reason.message : null, requestId: item.id })
      }
      if (item.switch) {
        switches.push({ at: iso(closedAt + 2 * MINUTE), agentRunId, agentDefinitionId: item.agent, from: item.from, to: item.switch.to,
          chosenBy: item.switch.chosenBy, reason: item.choice?.reason ?? null, routerFailure: item.outcome === 'failed' ? item.reason.message : null,
          outcome: item.switch.outcome, proposedBy: proposal?.proposedBy ?? null, accepted: item.switch.accepted, requestId: item.id })
      }
    }
  }
  requests.sort((left, right) => right.endedAt.localeCompare(left.endedAt))
  return { requests, proposals, switches, decisions }
}

/** A request opened now (for the router change while it is open): settles `cancelled` with `ROUTER_CHANGED` (D-9). */
export const cancelledByRouterChange = (launch, now) => ({
  requestId: `rq_open_${now}`, openedAt: iso(now - 18_000), endedAt: iso(now), kind: 'usage_limit', routerLaunch: { runtimeKind: launch.runtimeKind, llmModelIdentifier: launch.llmModelIdentifier },
  agents: [{ agent: 'researcher', agentDefinitionId: 'researcher' }], subject: { agentRunId: 'run-researcher-open', turnId: 'turn_open' },
  outcome: 'cancelled', choices: [], outcomeReason: { code: 'ROUTER_CHANGED', message: 'the Model Router was replaced' }, routerRunId: ROUTER_RUN,
})

// ------------------------------------------------------------------------------------------------- the page's list
/**
 * One row of Decisions: a router request (with its joins), or a delegation the router was not asked about.
 * Rows are newest first; `kind` and `outcome` filter before paging.
 */
export const decisionEntriesOf = (records, { kind = '', outcome = '' } = {}) => {
  const { requests, proposals, switches, decisions } = records
  const decisionsOf = (requestId) => decisions.filter((record) => record.requestId === requestId)
  const entries = []

  for (const request of requests) {
    const joined = decisionsOf(request.requestId)
    const first = joined[0] ?? null
    const proposal = proposals.find((item) => item.requestId === request.requestId) ?? null
    const switched = switches.find((item) => item.requestId === request.requestId) ?? null
    const delegation = request.kind === 'start'
      ? decisions.filter((record) => first && delegationKey(record) === delegationKey(first)) : []
    entries.push({
      id: request.requestId, at: request.endedAt, kind: request.kind, outcome: request.outcome,
      routerLaunch: request.routerLaunch, durationMs: Date.parse(request.endedAt) - Date.parse(request.openedAt),
      outcomeReason: request.outcomeReason, routerRunId: request.routerRunId,
      copy: request.kind === 'start' ? { address: request.subject.copyAddress, isTeam: first?.copyKind === 'agent_team' } : null,
      task: request.kind === 'start' && first ? { key: first.taskKey, title: first.taskTitle, link: first.taskKey && first.projectId && first.taskId ? `/projects/${first.projectId}/tasks/${first.taskId}` : null } : null,
      openRun: request.kind === 'usage_limit' ? { runId: request.subject.agentRunId, title: null }
        : first?.delegatingRunId ? { runId: first.delegatingRunId, title: first.delegatingAgentName } : null,
      agents: (request.kind === 'start' ? delegation : request.agents).map((item) => {
        const name = request.kind === 'start' ? agentOf(item.agentAddress) : item.agent
        const choice = request.choices.find((entry) => entry.agent === name) ?? null
        const record = request.kind === 'start' ? item : null
        return {
          name,
          asked: request.agents.some((entry) => entry.agent === name),
          need: request.kind === 'usage_limit' ? { kind: 'usage_limit', from: proposal?.from ?? switched?.from ?? null } : { kind: 'no_default', skipped: record?.skipped ?? [] },
          choice,
          started: record ? { runtimeKind: record.runtimeKind, llmModelIdentifier: record.llmModelIdentifier, source: record.source } : null,
        }
      }),
      usageFrom: request.kind === 'usage_limit' ? (proposal?.from ?? switched?.from ?? null) : null,
      proposal: proposal ? { proposedBy: proposal.proposedBy, launch: proposal.proposal } : null,
      followed: switched ? { chosenBy: switched.chosenBy, accepted: switched.accepted, outcome: switched.outcome, to: switched.to } : null,
    })
  }

  // Delegations the router was not asked about (defaults covered them): shown with their source, no outcome.
  const seen = new Set(decisions.filter((record) => record.requestId).map(delegationKey))
  for (const record of decisions) {
    if (record.requestId || record.fromNode) continue
    const key = delegationKey(record)
    if (seen.has(key)) continue
    seen.add(key)
    const list = decisions.filter((item) => delegationKey(item) === key)
    entries.push({
      id: `d_${key.replace(/[^a-zA-Z0-9]+/g, "-")}`, at: record.recordedAt, kind: 'start', outcome: 'not_routed', routerLaunch: null, durationMs: null,
      outcomeReason: null, routerRunId: null,
      copy: { address: record.copyAddress, isTeam: record.copyKind === 'agent_team' },
      task: { key: record.taskKey, title: record.taskTitle, link: record.taskKey && record.projectId && record.taskId ? `/projects/${record.projectId}/tasks/${record.taskId}` : null },
      openRun: record.delegatingRunId ? { runId: record.delegatingRunId, title: record.delegatingAgentName } : null,
      agents: list.map((item) => ({ name: agentOf(item.agentAddress), asked: false, need: { kind: 'no_default', skipped: item.skipped }, choice: null,
        started: { runtimeKind: item.runtimeKind, llmModelIdentifier: item.llmModelIdentifier, source: item.source } })),
      usageFrom: null, proposal: null, followed: null,
    })
  }

  entries.sort((left, right) => right.at.localeCompare(left.at))
  return entries.filter((entry) => (!kind || entry.kind === kind) && (!outcome || entry.outcome === outcome))
}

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
    ? { requestId: newest.requestId, code: newest.outcomeReason.code, message: newest.outcomeReason.message, at: newest.endedAt }
    : null
}
