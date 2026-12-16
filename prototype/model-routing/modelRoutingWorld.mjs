/**
 * model-routing-baseline-refresh-314 (source d3474a7b99): the node's answers to Settings → Model Routing, as plain functions.
 *
 * The page (copied from the source) reads three JSON values (`modelRoutingStatus`, `modelRoutingDecisions`,
 * `modelRoutingStatistics`) and sets five things (`setModelRoutingEnabled`, `setModelRoutingAutoApprove`,
 * `setModelRoutingTimeLimit`, `setModelRouterLaunch`, `openModelRouterAgent`). There is no backend: this file only returns
 * invented fixture data, in the shapes the page reads, and keeps the few settings in the memory of the page (a reload resets).
 *
 * One module answers both sides: the baseline's local Apollo stand-in (`utils/apolloClient.ts`) and, in the comparison
 * harness, the observation node under the pinned source. Everything is invented and illustrative (runtimes, models, Tasks,
 * agents, reasons, times).
 *
 * Starting state (hidden seed, no control in the UI): local-storage key `autobyteus.prototype.modelRouting`, else the legacy
 * `autobyteus.prototype.scenario` names of the earlier design (`routing_off` ...). Seeds:
 *   populated      on, router Claude / Prototype Sonnet active, a month of decisions (default)
 *   off            switched off after use: history kept            fresh      off, never used, nothing recorded
 *   on_empty       on, router set, nothing recorded yet            not_set    on, the router has no runtime/model yet
 *   blocked        the router's model is blocked by a used-up limit
 *   signed_out     the router's runtime is signed out              model_missing  the runtime no longer offers the model
 *   runtime_missing  the router's runtime is not on this node      unreadable     this node's runtimes could not be read
 *   status_error   the first status read fails                     save_fails     every change is refused with a message
 *   decisions_error  the first Decisions read fails                stats_error    the first Overview read fails
 *   peer           a peer node's window: what other nodes delegated to it
 *   fast_off / fast_on   the router's model is a Codex model with the "Fast mode" model setting, off / on
 */
import { ANCHOR_MS, incomingDelegations, scenarioFor } from './modelRoutingData.ts'
// model-routing-telemetry-314 (design): every router request and what followed.
import { cancelledByRouterChange, decisionEntriesOf, lastFailedOf, routerRecordsOf, routerStatisticsOf } from './routerActivity.mjs'

export const ROUTER_RUN_ID = 'run-model-router'
const MINUTE = 60_000

const LEGACY = {
  routing_off: 'off', routing_fresh: 'fresh', routing_on_empty: 'on_empty', routing_not_set: 'not_set', routing_blocked: 'blocked',
}
const CLAUDE = { runtimeKind: 'claude_agent_sdk', llmModelIdentifier: 'prototype-sonnet', llmConfig: null }

/** seed → the starting settings and which legacy scenario's decisions it keeps. */
const SEEDS = {
  populated: { switchOn: true, launch: CLAUDE, history: 'populated' },
  off: { switchOn: false, launch: CLAUDE, history: 'routing_off' },
  fresh: { switchOn: false, launch: null, history: 'routing_fresh' },
  on_empty: { switchOn: true, launch: CLAUDE, history: 'routing_on_empty' },
  not_set: { switchOn: true, launch: null, history: 'routing_not_set' },
  blocked: { switchOn: true, launch: { runtimeKind: 'codex_app_server', llmModelIdentifier: 'gpt-prototype-codex-mini', llmConfig: null }, history: 'routing_blocked' },
  signed_out: { switchOn: true, launch: CLAUDE, history: 'populated', signedOut: ['claude_agent_sdk'] },
  model_missing: { switchOn: true, launch: { runtimeKind: 'claude_agent_sdk', llmModelIdentifier: 'prototype-retired', llmConfig: null }, history: 'populated' },
  runtime_missing: { switchOn: true, launch: { runtimeKind: 'deepseek_harness', llmModelIdentifier: 'prototype-deep', llmConfig: null }, history: 'populated' },
  unreadable: { switchOn: true, launch: CLAUDE, history: 'populated', unreadable: true },
  status_error: { switchOn: true, launch: CLAUDE, history: 'populated', failFirst: 'modelRoutingStatus' },
  decisions_error: { switchOn: true, launch: CLAUDE, history: 'populated', failFirst: 'modelRoutingDecisions' },
  stats_error: { switchOn: true, launch: CLAUDE, history: 'populated', failFirst: 'modelRoutingStatistics' },
  save_fails: { switchOn: true, launch: CLAUDE, history: 'populated', saveFails: 'Synthetic save failure: the node did not accept the change.' },
  peer: { switchOn: true, launch: CLAUDE, history: 'routing_on_empty', peer: true },
  fast_off: { switchOn: true, launch: { runtimeKind: 'codex_app_server', llmModelIdentifier: 'gpt-5.6-sol', llmConfig: { reasoning_effort: 'high' } }, history: 'populated' },
  fast_on: { switchOn: true, launch: { runtimeKind: 'codex_app_server', llmModelIdentifier: 'gpt-5.6-sol', llmConfig: { reasoning_effort: 'high', service_tier: 'fast' } }, history: 'populated' },
}

export const seedNameOf = (stored, legacyScenario) => {
  if (stored && SEEDS[stored]) return stored
  return LEGACY[legacyScenario] ?? 'populated'
}

// ------------------------------------------------------------------------------------------------------ decisions
/** "Now" of the decision records: today at 09:40 UTC, so "Today, 09:12" and "Yesterday, 06:40" read the same on every day. */
const recordAnchor = () => { const day = new Date(); day.setUTCHours(9, 40, 0, 0); return day.getTime() }

const isTeamAddress = (address) => /_team$/.test(address)

/** Invented delegations the earlier design had no need of: a Task with two delegations, and the two newer launch sources. */
const extraDelegations = () => [
  { id: 'x-001', at: ANCHOR_MS - 2 * 3_600_000 - 50 * MINUTE, taskKey: 'autobyteus-30', taskLink: { projectId: 'project-desktop-app', taskId: 'dct-member-reach' },
    taskTitle: 'Members of a delegated team can\'t reach the agent package creator', targetAddress: '/support_team', delegatorRunId: 'run-ptm-0001', delegatorName: 'Project Task Manager',
    node: null, failure: null, choices: [
      { agent: 'triage_lead', kind: null, runtime: 'claude_agent_sdk', model: 'prototype-sonnet', source: 'node_fallback', reason: null },
      { agent: 'answer_writer', kind: null, runtime: 'codex_app_server', model: 'gpt-prototype-codex', source: 'agent_history', reason: null },
    ] },
  { id: 'x-002', at: ANCHOR_MS - 55 * MINUTE, taskKey: 'autobyteus-32', taskLink: { projectId: 'project-desktop-app', taskId: 'dct-image-context' },
    taskTitle: 'Image context files don\'t reach the model on the first turn', targetAddress: '/agent_package_creator', delegatorRunId: 'run-ptm-0001', delegatorName: 'Project Task Manager',
    node: null, failure: null, choices: [
      { agent: 'agent_package_creator', kind: null, runtime: 'claude_agent_sdk', model: 'prototype-haiku', source: 'agent_history', reason: null },
    ] },
]

const recordsOfDelegation = (delegation, anchor, from) => {
  const recordedAt = new Date(anchor - (ANCHOR_MS - delegation.at)).toISOString()
  const team = isTeamAddress(delegation.targetAddress)
  return delegation.choices.map((choice) => ({
    recordedAt,
    taskId: delegation.taskLink?.taskId ?? null,
    taskKey: delegation.taskKey,
    projectId: delegation.taskLink?.projectId ?? null,
    taskTitle: delegation.taskTitle,
    delegatingRunId: from ? null : delegation.delegatorRunId || null,
    delegatingAgentName: delegation.delegatorName,
    fromNode: from,
    copyAddress: delegation.targetAddress,
    copyKind: team ? 'agent_team' : 'agent',
    agentAddress: team ? `${delegation.targetAddress}/${choice.agent}` : delegation.targetAddress,
    runtimeKind: choice.runtime,
    llmModelIdentifier: choice.model,
    source: choice.source === 'router' ? 'model_router' : choice.source,
    taskKind: choice.source === 'router' ? choice.kind : null,
    choiceReason: choice.source === 'router' ? choice.reason : null,
    routerFailure: delegation.failure,
    skipped: choice.skipped
      ? [{ layer: choice.skipped.layer, runtimeKind: choice.skipped.runtime, llmModelIdentifier: choice.skipped.model, detail: choice.skipped.detail }] : [],
  }))
}

const recordsOf = (seed) => {
  const anchor = recordAnchor()
  if (seed.peer) return incomingDelegations().flatMap((delegation) => recordsOfDelegation(delegation, anchor, 'office-mac'))
  const scenario = scenarioFor(seed.history)
  const own = scenario.delegations.filter((delegation) => !delegation.node)
  const extras = scenario.delegations.length ? extraDelegations() : []
  return [...own, ...extras].flatMap((delegation) => recordsOfDelegation(delegation, anchor, null))
    .sort((left, right) => left.recordedAt.localeCompare(right.recordedAt))
}

const delegationKey = (record) => `${record.recordedAt}\u0000${record.delegatingRunId ?? record.fromNode ?? ''}\u0000${record.copyAddress}`
const taskGroupKey = (record) => (record.taskId ? `task:${record.taskId}` : `delegation:${delegationKey(record)}`)
const matches = (record, filter) => !filter || (filter === 'router') === (record.source === 'model_router')

const taskGroups = (records, { before, limit, source }) => {
  const groups = new Map()
  for (const record of records.filter((item) => matches(item, source))) {
    const key = taskGroupKey(record)
    const entry = groups.get(key) ?? { group: { taskId: record.taskId, taskKey: record.taskKey, projectId: record.projectId, taskTitle: record.taskTitle }, delegations: new Map() }
    groups.set(key, entry)
    const list = entry.delegations.get(delegationKey(record)) ?? []
    list.push(record)
    entry.delegations.set(delegationKey(record), list)
  }
  const ordered = [...groups.values()].map(({ group, delegations }) => {
    const list = [...delegations.values()].map((agents) => {
      const first = agents[0]
      return { recordedAt: first.recordedAt, delegatingRunId: first.delegatingRunId, delegatingAgentName: first.delegatingAgentName,
        fromNode: first.fromNode, copyAddress: first.copyAddress, copyKind: first.copyKind, records: agents }
    }).sort((left, right) => right.recordedAt.localeCompare(left.recordedAt))
    return { ...group, latestAt: list[0].recordedAt, delegations: list }
  }).sort((left, right) => right.latestAt.localeCompare(left.latestAt))
  const after = before ? ordered.filter((group) => group.latestAt < before) : ordered
  return { groups: after.slice(0, Math.max(0, limit)), totalTasks: ordered.length }
}

// ---------------------------------------------------------------------------------------------------- statistics
const PERIOD_DAYS = { DAYS_7: 7, DAYS_30: 30, ALL: null }
const byCountThenName = (name) => (left, right) => right.count - left.count || name(left).localeCompare(name(right))
const groupOf = (records) => {
  const runtimes = new Map()
  const models = new Map()
  for (const record of records) {
    runtimes.set(record.runtimeKind, (runtimes.get(record.runtimeKind) ?? 0) + 1)
    const key = `${record.runtimeKind}\u0000${record.llmModelIdentifier}`
    const model = models.get(key)
    models.set(key, { runtimeKind: record.runtimeKind, llmModelIdentifier: record.llmModelIdentifier, count: (model?.count ?? 0) + 1 })
  }
  return {
    count: records.length,
    runtimes: [...runtimes].map(([runtimeKind, count]) => ({ runtimeKind, count })).sort(byCountThenName((item) => item.runtimeKind)),
    models: [...models.values()].sort(byCountThenName((item) => `${item.runtimeKind}/${item.llmModelIdentifier}`)),
  }
}
const statisticsOf = (records, period, routerRecords) => {
  const days = PERIOD_DAYS[period]
  const since = days === null ? null : recordAnchor() - days * 86_400_000
  const inPeriod = records.filter((record) => since === null || Date.parse(record.recordedAt) >= since)
  const sources = { model_router: 0, agent_default: 0, team_default: 0, agent_history: 0, node_fallback: 0, inherited: 0 }
  for (const record of inPeriod) sources[record.source] += 1
  const kinds = new Map()
  // model-routing-telemetry-314: "By task kind" counts the router's usage-limit proposals too.
  const router = routerStatisticsOf(routerRecords, since)
  const usageKinds = router.usageChoices.map((choice) => ({ runtimeKind: choice.runtimeKind, llmModelIdentifier: choice.llmModelIdentifier, taskKind: choice.taskKind }))
  for (const record of [...inPeriod.filter((item) => item.source === 'model_router' && item.taskKind), ...usageKinds.filter((item) => item.taskKind)]) {
    const key = record.taskKind.trim().toLowerCase()
    kinds.set(key, { label: record.taskKind.trim().charAt(0).toUpperCase() + record.taskKind.trim().slice(1), records: [...(kinds.get(key)?.records ?? []), record] })
  }
  return {
    period: days ?? 'all',
    totalAgents: inPeriod.length,
    sources,
    taskKinds: [...kinds.values()].map(({ label, records: list }) => ({ taskKind: label, ...groupOf(list) })).sort(byCountThenName((item) => item.taskKind)),
    notRouted: groupOf(inPeriod.filter((record) => record.source !== 'model_router')),
    routerFailures: inPeriod.filter((record) => record.routerFailure !== null).length,
    router: { ...router, usageChoices: undefined },
  }
}

// -------------------------------------------------------------------------------------------------------- status
const RUNTIME_NAMES = { codex_app_server: 'Codex', claude_agent_sdk: 'Claude Agent SDK', antigravity_cli: 'Antigravity', grok_build: 'Grok', autobyteus: 'AutoByteus', deepseek_harness: 'DeepSeek' }

const modelsOf = (entry) => {
  const list = entry.providers ? entry.providers.flatMap((provider) => (typeof provider.models === 'string' ? [] : provider.models)) : (typeof entry.models === 'string' ? [] : entry.models)
  return list
}

/** Why the router is or is not active (the node's reading of its runtimes and sign-ins). */
const inactiveReason = (launch, store, report) => {
  const runtime = RUNTIME_NAMES[launch.runtimeKind] ?? launch.runtimeKind
  const subject = { runtime: launch.runtimeKind, model: launch.llmModelIdentifier }
  if (store.unreadable || !report) return { code: 'REPORT_UNREADABLE', params: subject, text: 'this node\'s runtimes could not be read' }
  if (store.signedOut.has(launch.runtimeKind)) return { code: 'SIGNED_OUT', params: subject, text: `${runtime} is signed out` }
  const entry = report.agentRuntimes.find((item) => item.runtime === launch.runtimeKind)
  if (!entry) return { code: 'RUNTIME_UNAVAILABLE', params: subject, text: `${runtime} is not available on this node` }
  const model = modelsOf(entry).find((item) => item.id === launch.llmModelIdentifier)
  if (!model) return { code: 'MODEL_NOT_OFFERED', params: subject, text: `${runtime} does not offer ${launch.llmModelIdentifier}` }
  if (model.blocked) {
    return { code: 'MODEL_BLOCKED', params: { ...subject, until: model.blocked.until, limit: model.blocked.by },
      text: `${runtime} · ${launch.llmModelIdentifier} is blocked${model.blocked.until ? ` until ${model.blocked.until}` : ''} (${model.blocked.by})` }
  }
  return null
}

/** Only the requests settled after the router's last launch change count for the status line (D-9). */
const sinceLaunchChange = (store) => ({ ...store.routerRecords,
  requests: store.routerRecords.requests.filter((request) => !store.launchChangedAt || Date.parse(request.endedAt) > store.launchChangedAt) })

export const statusOf = (store, report) => {
  const base = { timeLimitMinutes: store.timeLimitMinutes, routerLaunch: store.launch ? { ...store.launch } : null, agentRunId: store.agentRunId }
  if (!store.switchOn) {
    return { enabled: false, autoApprove: false, ...base, active: false, reasonCode: 'OFF', reasonParams: {}, reasonText: 'Model Routing is off' }
  }
  if (!store.launch) {
    return { enabled: false, autoApprove: false, ...base, active: false, reasonCode: 'ROUTER_NOT_SET', reasonParams: {}, reasonText: 'the router has no runtime/model' }
  }
  const inactive = inactiveReason(store.launch, store, report)
  // model-routing-telemetry-314 (contract C): the router is set and usable, but its last request (since the last launch
  // change) failed. Live-read problems take precedence. The router stays active: the next request may be answered.
  const lastFailed = inactive ? null : lastFailedOf(sinceLaunchChange(store), store.launch)
  if (lastFailed) {
    return { enabled: true, autoApprove: store.autoApprove, ...base, active: true, reasonCode: 'LAST_REQUEST_FAILED', reasonParams: lastFailed, reasonText: lastFailed.message }
  }
  return { enabled: true, autoApprove: store.autoApprove, ...base, active: !inactive, reasonCode: inactive?.code ?? null, reasonParams: inactive?.params ?? {}, reasonText: inactive?.text ?? null }
}

// -------------------------------------------------------------------------------------------------- the world
/** The settings of one node's page, from a seed name. */
export const createRoutingStore = (seedName) => {
  const seed = SEEDS[seedName] ?? SEEDS.populated
  return {
    seedName, switchOn: seed.switchOn, launch: seed.launch ? { ...seed.launch } : null, autoApprove: false, timeLimitMinutes: 10,
    signedOut: new Set(seed.signedOut ?? []), unreadable: Boolean(seed.unreadable), saveFails: seed.saveFails ?? null,
    failFirst: seed.failFirst ?? null, agentRunId: null, records: recordsOf(seed),
    routerRecords: null, launchChangedAt: null, openRequest: !seed.peer && seed.history === 'populated',
  }
}

/** model-routing-telemetry-314: the router requests and their joined records, made once per page store. */
const routerRecordsNow = (store) => {
  if (!store.routerRecords) {
    const records = store.records
    store.routerRecords = routerRecordsOf(records, recordAnchor(), { withUsageLimits: records.length > 0 && store.seedName !== 'peer' })
  }
  return store.routerRecords
}

export const MODEL_ROUTING_QUERIES = new Set(['ModelRoutingStatus', 'ModelRoutingDecisions', 'ModelRoutingStatistics', 'ModelRoutingRequests'])
export const MODEL_ROUTING_MUTATIONS = new Set(['SetModelRoutingEnabled', 'SetModelRoutingAutoApprove', 'SetModelRoutingTimeLimit', 'SetModelRouterLaunch', 'OpenModelRouterAgent'])
export const isModelRoutingOperation = (name) => MODEL_ROUTING_QUERIES.has(name) || MODEL_ROUTING_MUTATIONS.has(name)

const failure = (message, code) => ({ __projectError: { message, extensions: { code } } })
const FIELD_OF = { ModelRoutingStatus: 'modelRoutingStatus', ModelRoutingDecisions: 'modelRoutingDecisions', ModelRoutingStatistics: 'modelRoutingStatistics', ModelRoutingRequests: 'modelRoutingDecisions' }
const SOURCE_FILTERS = { ROUTER: 'router', NOT_ROUTER: 'not_router' }

/**
 * The answer to one operation, as GraphQL data; `{ __projectError }` for a refused one. `readReport()` is the node's reading of
 * its runtimes (null when unreadable).
 */
export const modelRoutingAnswer = (name, variables, store, readReport) => {
  const field = FIELD_OF[name]
  if (field && store.failFirst === field) {
    store.failFirst = null
    return failure('Synthetic read failure: the node could not answer.', 'MODEL_ROUTING_READ_FAILED')
  }
  routerRecordsNow(store)
  switch (name) {
    case 'ModelRoutingStatus': return { modelRoutingStatus: statusOf(store, readReport()) }
    case 'ModelRoutingRequests': {
      const all = decisionEntriesOf(store.routerRecords)
      const entries = decisionEntriesOf(store.routerRecords, { kind: variables.kind ?? '', outcome: variables.outcome ?? '' })
      const offset = Number(variables.offset ?? 0)
      return { modelRoutingRequests: { entries: entries.slice(offset, offset + variables.limit), total: entries.length, totalAll: all.length } }
    }
    case 'ModelRoutingDecisions': {
      const source = variables.source ? SOURCE_FILTERS[variables.source] ?? null : null
      return { modelRoutingDecisions: taskGroups(store.records, { before: variables.before ?? null, limit: variables.limit, source }) }
    }
    case 'ModelRoutingStatistics': {
      return { modelRoutingStatistics: statisticsOf(store.records, variables.period, store.routerRecords) }
    }
    default: break
  }
  if (store.saveFails) return failure(store.saveFails, 'BAD_USER_INPUT')
  switch (name) {
    case 'SetModelRoutingEnabled': store.switchOn = Boolean(variables.enabled); return { setModelRoutingEnabled: statusOf(store, readReport()) }
    case 'SetModelRoutingAutoApprove': store.autoApprove = Boolean(variables.enabled); return { setModelRoutingAutoApprove: statusOf(store, readReport()) }
    case 'SetModelRoutingTimeLimit': {
      store.timeLimitMinutes = variables.minutes
      return { setModelRoutingTimeLimit: statusOf(store, readReport()) }
    }
    case 'SetModelRouterLaunch': {
      // model-routing-telemetry-314 (D-9): a router change cancels the open request, and the status starts afresh.
      const changed = !store.launch || store.launch.runtimeKind !== variables.runtimeKind || store.launch.llmModelIdentifier !== variables.llmModelIdentifier
      const now = Math.max(Date.now(), recordAnchor() + 60_000)
      if (changed && store.launch && store.openRequest) {
        store.routerRecords.requests.unshift(cancelledByRouterChange(store.launch, now))
        store.openRequest = false
      }
      if (changed) store.launchChangedAt = now
    }
      store.launch = { runtimeKind: variables.runtimeKind, llmModelIdentifier: variables.llmModelIdentifier, llmConfig: variables.llmConfig ?? null }
      return { setModelRouterLaunch: statusOf(store, readReport()) }
    case 'OpenModelRouterAgent':
      store.agentRunId = ROUTER_RUN_ID
      return { openModelRouterAgent: ROUTER_RUN_ID }
    default: return undefined
  }
}
