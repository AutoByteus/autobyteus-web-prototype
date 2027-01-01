/**
 * run-section-baseline-refresh-775 (origin/personal@2102e534b9): the synthetic run world of the docked left panel's run
 * section (Runs, Workspaces and Projects views). Every name, summary, time and status here is invented and illustrative.
 *
 * It answers the run section's reads in the source's current shapes, for both sides of a comparison: the baseline
 * through `utils/apolloClient.ts` and the run status stand-in (`stores/runStatusStore.ts`), the pinned source through the
 * observation node (`prototype/source-observation/mock-node.mjs`, which calls `operationFixture`). The existing world's
 * runs keep their IDs (Research Assistant's "Compare current navigation states" with its delegated copies, the Product
 * Review Team run, the Product Launch Org run), so opening them shows their existing conversations; the runs added here
 * show the remaining row states (running, error, background tasks, a Temp Workspace run, an older run list).
 *
 * Starting state (no visible control): `autobyteus.prototype.runSection` = '' (populated), `history_error` (the history
 * read fails), `history_slow` (the first read takes 2.5 s). The scenario `empty` has no runs. Archive, delete and stop
 * are remembered in memory until the scenario changes or the page reloads.
 */

const MINUTE = 60_000
/** Times relative to now, by whole minutes, so the ages ("6m", "2h") read the same on both sides. */
const ago = (minutes) => new Date(Math.floor(Date.now() / MINUTE) * MINUTE - minutes * MINUTE).toISOString()
const CREATED = '2026-08-22T04:00:00.000Z'

const PROTOTYPE_ROOT = '/synthetic/prototype-workspace'
const TEMP_ROOT = '/synthetic/temp_workspace'

/** Minutes since each run was last active (the existing runs and the added ones). */
const ACTIVITY = {
  'rua-website': 1.5, 'rua-trip': 1.1, 'rua-speech': 1.2, 'rua-prices': 1.7, 'rua-openday': 1.8, 'rua-newsletter': 2, 'rua-party': 3, 'rua-logo': 6, 'rua-signin': 12, 'rua-heating': 15, 'rua-letter': 18, 'rua-confirm': 45, 'rua-lamp': 60 * 20, 'rua-thanks': 60 * 6,
  'rs-run-onboarding': 1, 'rs-team-pricing': 4, 'rs-run-export': 9, 'run-research-001': 14, 'rs-org-beta': 22,
  'rs-run-notes': 38, 'rs-run-temp-dates': 55, 'team-run-001': 95, 'org-run-001': 140, 'rs-run-sources': 60 * 5,
  'rs-run-glossary': 60 * 26, 'rs-run-metrics': 60 * 50, 'rs-run-screens': 60 * 24 * 4, 'rs-run-faq': 60 * 24 * 9,
}

/** The agent runs this world adds, by folder and agent (summaries invented). */
const AGENT_RUNS = [
  { runId: 'rs-run-onboarding', root: PROTOTYPE_ROOT, agentDefinitionId: 'agent-researcher', agentName: 'Research Assistant', summary: 'Summarize the onboarding interviews', live: 'running' },
  { runId: 'rs-run-export', root: PROTOTYPE_ROOT, agentDefinitionId: 'agent-researcher', agentName: 'Research Assistant', summary: 'Profile the export timings', failed: true },
  { runId: 'rs-run-sources', root: PROTOTYPE_ROOT, agentDefinitionId: 'agent-researcher', agentName: 'Research Assistant', summary: 'Collect sources on onboarding drop-off' },
  { runId: 'rs-run-glossary', root: PROTOTYPE_ROOT, agentDefinitionId: 'agent-researcher', agentName: 'Research Assistant', summary: 'Build a glossary of product terms' },
  { runId: 'rs-run-metrics', root: PROTOTYPE_ROOT, agentDefinitionId: 'agent-researcher', agentName: 'Research Assistant', summary: 'Compare the weekly activation metrics' },
  { runId: 'rs-run-screens', root: PROTOTYPE_ROOT, agentDefinitionId: 'agent-researcher', agentName: 'Research Assistant', summary: 'List the screens without empty states' },
  { runId: 'rs-run-faq', root: PROTOTYPE_ROOT, agentDefinitionId: 'agent-researcher', agentName: 'Research Assistant', summary: 'Draft answers for the pricing FAQ' },
  { runId: 'rs-run-notes', root: PROTOTYPE_ROOT, agentDefinitionId: 'agent-writer', agentName: 'Documentation Writer', summary: 'Write the 1.7 release notes' },
  // request-user-action-1016 (design): agents that wait for the user (prototype/user-requests/userRequestsFixture.ts).
  { runId: 'rua-newsletter', root: PROTOTYPE_ROOT, agentDefinitionId: 'agent-researcher', agentName: 'Research Assistant', summary: 'Write the spring newsletter', live: 'idle' },
  { runId: 'rua-website', root: PROTOTYPE_ROOT, agentDefinitionId: 'agent-researcher', agentName: 'Research Assistant', summary: 'Make a website for the garden club', live: 'idle' },
  { runId: 'rua-prices', root: PROTOTYPE_ROOT, agentDefinitionId: 'agent-writer', agentName: 'Documentation Writer', summary: 'Repair the price list on the website', live: 'idle' },
  { runId: 'rua-openday', root: PROTOTYPE_ROOT, agentDefinitionId: 'agent-researcher', agentName: 'Research Assistant', summary: 'Prepare the open day', live: 'idle' },
  { runId: 'rua-trip', root: PROTOTYPE_ROOT, agentDefinitionId: 'agent-researcher', agentName: 'Research Assistant', summary: 'Plan the trip to the botanical garden', live: 'running' },
  { runId: 'rua-speech', root: PROTOTYPE_ROOT, agentDefinitionId: 'agent-writer', agentName: 'Documentation Writer', summary: 'Write a speech for the anniversary', live: 'running' },
  { runId: 'rua-party', root: PROTOTYPE_ROOT, agentDefinitionId: 'agent-researcher', agentName: 'Research Assistant', summary: 'Plan Mia’s birthday party', live: 'idle' },
  { runId: 'rua-logo', root: PROTOTYPE_ROOT, agentDefinitionId: 'agent-researcher', agentName: 'Research Assistant', summary: 'Make a logo for the bakery', live: 'idle' },
  { runId: 'rua-signin', root: PROTOTYPE_ROOT, agentDefinitionId: 'agent-researcher', agentName: 'Research Assistant', summary: 'Publish the job offer', live: 'idle' },
  { runId: 'rua-letter', root: PROTOTYPE_ROOT, agentDefinitionId: 'agent-writer', agentName: 'Documentation Writer', summary: 'Write to the landlord about the heating', live: 'idle' },
  { runId: 'rua-heating', root: PROTOTYPE_ROOT, agentDefinitionId: 'agent-writer', agentName: 'Documentation Writer', summary: 'Compare the offers for the new heating', live: 'idle' },
  { runId: 'rua-confirm', root: PROTOTYPE_ROOT, agentDefinitionId: 'agent-writer', agentName: 'Documentation Writer', summary: 'Order new paper', live: 'idle' },
  { runId: 'rua-lamp', root: PROTOTYPE_ROOT, agentDefinitionId: 'agent-writer', agentName: 'Documentation Writer', summary: 'Write the shop page for the lamp', live: 'idle' },
  { runId: 'rua-thanks', root: TEMP_ROOT, agentDefinitionId: 'agent-researcher', agentName: 'Research Assistant', summary: 'Write a thank-you card for Anna', live: 'idle' },
  { runId: 'rs-run-temp-dates', root: TEMP_ROOT, agentDefinitionId: 'agent-researcher', agentName: 'Research Assistant', summary: 'Quick question about date formats' },
]

/** The Team run this world adds: running, its researcher working with one background task. */
const TEAM_RUNS = [
  { teamRunId: 'rs-team-pricing', root: PROTOTYPE_ROOT, summary: 'Review the pricing page copy', live: true,
    members: [['/researcher', 'rs-team-pricing-researcher', 'agent-researcher', 'Research Assistant'], ['/writer', 'rs-team-pricing-writer', 'agent-writer', 'Documentation Writer'],
      // team-member-stop-729 (design): a third member, stopped by its member stop while the Team runs.
      ['/reviewer', 'rs-team-pricing-reviewer', 'agent-researcher', 'Research Assistant']] },
]

/** Live statuses on `/ws/run-status` (every other agent is offline). */
const LIVE = {
  'rs-run-onboarding': { status: 'running' },
  'rs-team-pricing-researcher': { status: 'running', backgroundTasksRunning: 1 },
  'rs-team-pricing-writer': { status: 'idle' },
  'rs-org-beta-analyst': { status: 'running' },
  'rs-org-beta-review-researcher': { status: 'idle' },
  'rs-org-beta-review-writer': { status: 'idle' },
}
/** Offline agents whose latest turn failed (autobyteus-83: their rows read Error). */
const FAILED = new Set(['rs-run-export'])

/** The runs started under a Project (GetProjectRunHistory). */
const PROJECT_RUNS = { 'project-prototype-launch': { agentRunIds: ['rs-run-onboarding', 'run-research-001', 'rs-run-notes', 'rua-lamp'], teamRunIds: ['team-run-001'] } }

const ORG_RUN = 'rs-org-beta'

/** A generated badge (a teal square with a white circle), standing for a definition's uploaded picture. */
const SYNTHETIC_AVATAR = `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="#0d9488"/><circle cx="32" cy="32" r="14" fill="#ffffff"/></svg>')}`

export const RUN_SECTION_SEED_KEY = 'autobyteus.prototype.runSection'

const worldOf = (state) => {
  if (!state.runSection || state.runSection.scenario !== state.scenario || state.runSection.seed !== (state.runSectionSeed || '')) {
    state.runSection = { scenario: state.scenario, seed: state.runSectionSeed || '', removed: new Set(), stopped: new Set(), reads: 0, working: new Map() }
  }
  return state.runSection
}

// runs-side-panel-775: seed `calm` starts with no run running (a run starts when the user sends it a message).
const isLive = (world, runId) => (designStatuses.has(runId) ? designStatuses.get(runId) !== 'offline' : (world.working?.get(runId) ?? 0) > Date.now() || (!world.stopped.has(runId) && world.seed !== 'calm'))
const workingNow = (world, agentRunId) => (world.working?.get(agentRunId) ?? 0) > Date.now()
/** request-user-action-1016 (design): the runs whose agent waits for the user; the list keeps them beyond its limit. */
export const designWaiting = new Set()
/** request-user-action-1016 (design): the example agents' statuses, as their world holds them (prototype/user-requests/). */
export const designStatuses = new Map()
const liveOf = (world, agentRunId, ownerRunId = agentRunId) => (designStatuses.has(agentRunId) && isLive(world, ownerRunId)
  ? { status: designStatuses.get(agentRunId), backgroundTasksRunning: 0 }
  : workingNow(world, agentRunId)
  ? { status: 'running', backgroundTasksRunning: 0 }
  : (world.seed !== 'calm' && isLive(world, ownerRunId) ? LIVE[agentRunId] : undefined))

/**
 * runs-side-panel-775: a message the user sends in one of this world's agent runs makes it work for a while (a scripted
 * turn), as the node reports it on `/ws/run-status`; then it is idle again.
 */
export const startRunWork = (state, agentRunId, ms = 20000) => {
  const world = worldOf(state)
  world.working.set(agentRunId, Date.now() + ms)
  world.stopped.delete(agentRunId)
}

/** A stored agent run in the source's history shape. */
const agentHistoryRun = (world, item) => {
  const live = item.live && isLive(world, item.runId)
  return {
    runId: item.runId, displayName: null, summary: item.summary, createdAt: CREATED, lastActivityAt: ago(ACTIVITY[item.runId] ?? 0),
    archivedAt: null, terminatedAt: null, status: live ? (designStatuses.get(item.runId) ?? 'running').toUpperCase() : 'IDLE', lastTurnFailed: FAILED.has(item.runId),
    isActive: Boolean(live), shouldConnectStream: false, statusSource: live ? 'live' : 'stored', hasCollaboration: false, application: null,
  }
}

const teamMembersOf = (world, item) => item.members.map(([address, agentRunId, agentDefinitionId, agentName]) => ({
  memberAddress: address, memberName: address.slice(1), displayName: agentName, agentRunId, agentDefinitionId, agentName,
  status: (liveOf(world, agentRunId, item.teamRunId)?.status ?? 'offline').toUpperCase(), lastTurnFailed: false, runtimeKind: 'autobyteus', workspaceRootPath: item.root,
}))

/** The added Team run's own tree: the existing Team run's, with this run's IDs. */
const remappedRootTeam = (item, baseRootTeam) => {
  if (!baseRootTeam) return null
  const ids = { [baseRootTeam.team_run_id]: item.teamRunId }
  for (const member of baseRootTeam.members ?? []) {
    const own = item.members.find(([address]) => address === member.address)
    if (own && member.agent_run_id) ids[member.agent_run_id] = own[1]
  }
  const tree = JSON.parse(JSON.stringify(baseRootTeam), (key, value) => (typeof value === 'string' && ids[value] ? ids[value] : value))
  // team-member-stop-729 (design): members the base tree lacks join as copies of its last member, with their own address and run ID.
  const template = tree.members?.[tree.members.length - 1]
  for (const [address, agentRunId, agentDefinitionId] of item.members) {
    if (template && !tree.members.some((entry) => entry.address === address)) tree.members.push({ ...template, address, agent_run_id: agentRunId, agent_definition_id: agentDefinitionId })
  }
  return tree
}

const teamHistoryRun = (world, item, baseRootTeam) => ({
  teamRunId: item.teamRunId, displayName: null, teamDefinitionId: 'team-product', teamDefinitionName: 'Product Review Team', coordinatorAddress: '/researcher',
  workspaceRootPath: item.root, summary: item.summary, createdAt: CREATED, lastActivityAt: ago(ACTIVITY[item.teamRunId] ?? 0), archivedAt: null, terminatedAt: null,
  isActive: Boolean(item.live && isLive(world, item.teamRunId)), shouldConnectStream: false, rootTeam: remappedRootTeam(item, baseRootTeam), application: null, members: teamMembersOf(world, item),
})

/** Every history item the source reads carries its newer fields (the existing world's and the design layers' runs too). */
const normalizeAgentRun = (run) => ({ displayName: null, lastTurnFailed: false, application: null, ...run, lastActivityAt: run.lastActivityAt ?? (ACTIVITY[run.runId] !== undefined ? ago(ACTIVITY[run.runId]) : run.createdAt) })
const normalizeTeamRun = (run) => ({ displayName: null, application: null, ...run, lastActivityAt: run.lastActivityAt ?? (ACTIVITY[run.teamRunId] !== undefined ? ago(ACTIVITY[run.teamRunId]) : run.createdAt),
  members: (run.members ?? []).map((member) => ({ lastTurnFailed: false, ...member })) })
const normalizeGroup = (group) => group && ({
  application: null, ...group,
  agentDefinitions: (group.agentDefinitions ?? []).map((agent) => ({ ...agent, runs: (agent.runs ?? []).map(normalizeAgentRun) })),
  teamDefinitions: (group.teamDefinitions ?? []).map((team) => ({ ...team, runs: (team.runs ?? []).map(normalizeTeamRun) })),
})

/** An Org tree in the source's shape: no task lists (delegated runs are rows of its run tree). */
const withoutTaskExecutions = (node) => {
  if (!node || typeof node !== 'object') return node
  if (Array.isArray(node)) return node.map(withoutTaskExecutions)
  const { taskExecutions, task_executions, ...rest } = node
  return Object.fromEntries(Object.entries(rest).map(([key, value]) => [key, withoutTaskExecutions(value)]))
}
const normalizeOrgRoot = (item) => {
  if (!item) return item
  const { closed_task_executions, ...rest } = item
  return { ...rest, last_activity_at: rest.last_activity_at ?? (ACTIVITY[rest.root_run_id] !== undefined ? ago(ACTIVITY[rest.root_run_id]) : rest.created_at), org: withoutTaskExecutions(rest.org) }
}

/** The added Org run: the existing Org's tree with its own run IDs, running. */
const ORG_IDS = { 'org-member-analyst-001': `${ORG_RUN}-analyst`, 'org-team-run-001': `${ORG_RUN}-review`, 'org-member-review-researcher-001': `${ORG_RUN}-review-researcher`,
  'org-member-review-writer-001': `${ORG_RUN}-review-writer`, 'org-run-001': ORG_RUN }
const withOrgIds = (value) => JSON.parse(JSON.stringify(value), (key, entry) => (typeof entry === 'string' && ORG_IDS[entry] ? ORG_IDS[entry] : entry))
const addedOrgRun = (world, base) => {
  if (!base?.org) return null
  const org = withOrgIds(base.org)
  return { ...base, root_run_id: ORG_RUN, summary: 'Plan the beta announcement', created_at: CREATED, last_activity_at: ago(ACTIVITY[ORG_RUN]), is_active: isLive(world, ORG_RUN), org }
}

const byActivity = (a, b) => Date.parse(b.lastActivityAt) - Date.parse(a.lastActivityAt)

/** Adds this world's runs to the history groups, applies archive and delete, and the read window (runs per agent and folder). */
const withWorldRuns = (world, groups, limitPerAgent) => {
  const out = groups.map(normalizeGroup)
  const groupOf = (root) => {
    let group = out.find((entry) => entry.workspaceRootPath === root)
    if (!group) {
      group = { workspaceRootPath: root, workspaceName: root === TEMP_ROOT ? 'Temp Workspace' : root.split('/').pop(), application: null, agentDefinitions: [], teamDefinitions: [] }
      out.push(group)
    }
    return group
  }
  for (const item of AGENT_RUNS) {
    const group = groupOf(item.root)
    let agent = group.agentDefinitions.find((entry) => entry.agentDefinitionId === item.agentDefinitionId)
    if (!agent) { agent = { agentDefinitionId: item.agentDefinitionId, agentName: item.agentName, runs: [] }; group.agentDefinitions.push(agent) }
    agent.runs.push(agentHistoryRun(world, item))
  }
  const baseRootTeam = groups.flatMap((group) => group.teamDefinitions ?? []).flatMap((team) => team.runs ?? []).find((run) => run.rootTeam)?.rootTeam ?? null
  for (const item of TEAM_RUNS) {
    const group = groupOf(item.root)
    let team = group.teamDefinitions.find((entry) => entry.teamDefinitionId === 'team-product')
    if (!team) { team = { teamDefinitionId: 'team-product', teamDefinitionName: 'Product Review Team', runs: [] }; group.teamDefinitions.push(team) }
    team.runs.push(teamHistoryRun(world, item, baseRootTeam))
  }
  for (const group of out) {
    for (const agent of group.agentDefinitions) {
      agent.runs = agent.runs.filter((run) => !world.removed.has(run.runId)).sort(byActivity)
      if (limitPerAgent != null) agent.runs = agent.runs.filter((run, index) => index < limitPerAgent || designWaiting.has(run.runId))
    }
    for (const team of group.teamDefinitions) team.runs = team.runs.filter((run) => !world.removed.has(run.teamRunId)).sort(byActivity)
    group.agentDefinitions = group.agentDefinitions.filter((agent) => agent.runs.length)
    group.teamDefinitions = group.teamDefinitions.filter((team) => team.runs.length)
  }
  return out.filter((group) => group.agentDefinitions.length || group.teamDefinitions.length)
}

// ---- Run trees (the server's rows: autobyteus-server-ts run-tree-view.ts at the pin) ----

const slotNameOf = (address) => {
  const leaf = String(address ?? '').split('/').filter(Boolean).at(-1) ?? ''
  return leaf.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim() || null
}
const launchOf = (lc, ownSource = true) => lc ? { runtimeKind: lc.runtimeKind ?? lc.runtime_kind, llmModelIdentifier: lc.llmModelIdentifier ?? lc.llm_model_identifier,
  llmConfig: lc.llmConfig ?? lc.llm_config ?? null, autoExecuteTools: lc.autoExecuteTools ?? lc.auto_execute_tools ?? null,
  workspaceRootPath: lc.workspaceRootPath ?? lc.workspace_root_path ?? null, source: null, ownSource } : undefined
const def = (id) => (id ? { definitionId: id } : {})

/** An agent run's tree: its own row, then the open runs it delegated (from its stored collaboration view). */
export const agentTree = (runId, view) => {
  const tree = view?.root_run_id === runId ? view.root_agent?.execution_tree : null
  const rootKey = `agent:${runId}`
  const rows = [{ key: rootKey, parentKey: null, depth: 0, kind: 'agent', name: slotNameOf(tree?.host?.address) ?? runId, address: tree?.host?.address ?? null,
    openTarget: { runKind: 'agent', runId, agentRunId: runId }, statusIds: [runId], ...def(tree?.host?.agentDefinitionId) }]
  const closed = new Set((view?.root_agent?.closed_task_executions ?? []).map((item) => item.teamRunId ?? item.agentRunId))
  for (const ex of tree?.taskExecutions ?? []) {
    if (closed.has(ex.teamRunId ?? ex.agentRunId)) continue
    if (ex.agentRunId) {
      rows.push({ key: `agent:${ex.agentRunId}`, parentKey: rootKey, depth: 1, kind: 'agent', name: slotNameOf(ex.address) ?? ex.agentRunId, address: ex.address,
        openTarget: { runKind: 'agent', runId: ex.agentRunId, agentRunId: ex.agentRunId }, statusIds: [ex.agentRunId],
        launch: launchOf(ex.source?.launchConfiguration), ...def(ex.source?.agentDefinitionId) })
      continue
    }
    const key = `team:${ex.teamRunId}`
    const coordinator = ex.members.find((member) => member.address === ex.source?.coordinatorAddress)
    rows.push({ key, parentKey: rootKey, depth: 1, kind: 'team', name: slotNameOf(ex.address) ?? ex.teamRunId, address: ex.address,
      openTarget: coordinator ? { runKind: 'agent_team', runId: ex.teamRunId, agentRunId: coordinator.agentRunId } : null, statusIds: [ex.teamRunId],
      launch: launchOf(ex.source?.defaultLaunchConfiguration), ...def(ex.source?.teamDefinitionId) })
    for (const member of ex.members) {
      const source = ex.source?.members?.find((entry) => entry.address === member.address) ?? {}
      rows.push({ key: `team_member:${ex.teamRunId}:${member.agentRunId}`, parentKey: key, depth: 2, kind: 'team_member', name: slotNameOf(member.address) ?? member.agentRunId,
        address: member.address, openTarget: { runKind: 'agent_team', runId: ex.teamRunId, agentRunId: member.agentRunId }, statusIds: [member.agentRunId],
        ...(source.launchConfiguration ? { launch: launchOf(source.launchConfiguration, !source.followsTeam) } : {}), ...def(source.agentDefinitionId) })
    }
  }
  return rows
}

const teamTree = (teamRunId, members, coordinatorAddress = '/researcher') => {
  const key = `team:${teamRunId}`
  const coordinator = members.find((member) => member.address === coordinatorAddress)
  return [
    { key, parentKey: null, depth: 0, kind: 'team', name: teamRunId, address: null,
      openTarget: coordinator ? { runKind: 'agent_team', runId: teamRunId, agentRunId: coordinator.agentRunId } : null, statusIds: [teamRunId], definitionId: 'team-product' },
    ...members.map((member) => ({ key: `team_member:${teamRunId}:${member.agentRunId}`, parentKey: key, depth: 1, kind: 'team_member', name: slotNameOf(member.address),
      address: member.address, openTarget: { runKind: 'agent_team', runId: teamRunId, agentRunId: member.agentRunId }, statusIds: [member.agentRunId], ...def(member.definitionId) })),
  ]
}

const orgTree = (orgRoot) => {
  const root = orgRoot?.org?.rootOrg
  if (!root) return []
  const orgRunId = orgRoot.root_run_id
  const inOrg = (agentRunId) => ({ runKind: 'agent_org', runId: orgRunId, agentRunId })
  const rows = []
  for (const part of root.members ?? []) {
    if (part.agentRunId) {
      rows.push({ key: `org_agent:${orgRunId}:${part.agentRunId}`, parentKey: null, depth: 0, kind: 'org_agent', name: slotNameOf(part.address), address: part.address,
        openTarget: inOrg(part.agentRunId), statusIds: [part.agentRunId], ...def(part.agentDefinitionId) })
      continue
    }
    const teamKey = `org_team:${part.teamRunId}`
    const coordinator = part.members.find((member) => member.address === part.coordinatorAddress)
    rows.push({ key: teamKey, parentKey: null, depth: 0, kind: 'org_team', name: slotNameOf(part.address), address: part.address,
      openTarget: coordinator ? inOrg(coordinator.agentRunId) : null, statusIds: part.members.map((member) => member.agentRunId), ...def(part.teamDefinitionId) })
    for (const member of part.members) {
      rows.push({ key: `team_member:${part.teamRunId}:${member.agentRunId}`, parentKey: teamKey, depth: 1, kind: 'team_member', name: slotNameOf(member.address), address: member.address,
        openTarget: inOrg(member.agentRunId), statusIds: [member.agentRunId], ...def(member.agentDefinitionId) })
    }
  }
  return rows
}

// ---- Answers ----

const READS = new Set(['ListWorkspaceRunHistory', 'GetWorkspaceRunHistory', 'ListCollaborationRootHistory', 'GetAgentOrgRootHistory', 'GetRunTree', 'GetProjectRunHistory', 'GetTeamRunResumeConfig',
  'GetAgentDefinitionAvatars', 'GetAgentTeamDefinitionAvatars', 'GetAgentOrgDefinitionAvatars', 'GetRunProjection', 'GetAgentOrgRunInspection'])
const REMOVALS = {
  ArchiveStoredRun: ['archiveStoredRun', 'runId'], DeleteStoredRun: ['deleteStoredRun', 'runId'],
  ArchiveStoredTeamRun: ['archiveStoredTeamRun', 'teamRunId'], DeleteStoredTeamRun: ['deleteStoredTeamRun', 'teamRunId'],
  ArchiveStoredAgentOrgRun: ['archiveStoredAgentOrgRun', 'orgRunId'], DeleteStoredAgentOrgRun: ['deleteStoredAgentOrgRun', 'orgRunId'],
}
const STOPS = { TerminateAgentRun: ['agentRunId', 'runId'], TerminateAgentTeamRun: ['teamRunId'], TerminateAgentOrgRun: ['agentOrgRunId'] }

/** Whether `operationFixture`'s answer passes through `runSectionAnswer`. */
export const isRunSectionOperation = (name) => READS.has(name) || name in REMOVALS || name in STOPS || name === 'ArchiveStoredAgentRunGroup'

/**
 * The run section's answer for `name`: `data` is the existing world's answer (the base fixture); `base(name, variables)`
 * reads another existing answer. Returns the answer to use.
 */
export const runSectionAnswer = (name, variables, data, state, base) => {
  const world = worldOf(state)
  const empty = state.scenario === 'empty'
  if (name in REMOVALS) {
    const [field, key] = REMOVALS[name]
    if (variables[key]) world.removed.add(variables[key])
    return data ?? { [field]: { success: true, message: 'Synthetic operation completed.' } }
  }
  // A folder's agent group archived: its runs that are not running leave the lists (the running ones stay, as the node keeps them).
  if (name === 'ArchiveStoredAgentRunGroup') {
    const groups = runSectionAnswer('ListWorkspaceRunHistory', { limitPerAgent: null }, base('ListWorkspaceRunHistory', { limitPerAgent: null }), state, base).listWorkspaceRunHistory
    world.reads -= 1
    const runs = groups.find((group) => group.workspaceRootPath === variables.workspaceRootPath)?.agentDefinitions
      .find((agent) => agent.agentDefinitionId === variables.agentDefinitionId)?.runs ?? []
    const activeRunIds = runs.filter((run) => run.isActive).map((run) => run.runId)
    const archivedRunIds = runs.filter((run) => !run.isActive).map((run) => run.runId)
    for (const runId of archivedRunIds) world.removed.add(runId)
    return { archiveStoredAgentRunGroup: { archivedRunIds, activeRunIds, failedRunIds: [] } }
  }
  if (name in STOPS) {
    const id = STOPS[name].map((key) => variables[key]).find(Boolean)
    if (id) world.stopped.add(id)
    // The existing world has no Org stop answer (the baseline scripts its own, `recordOrgTermination`): the node accepts it.
    if (name === 'TerminateAgentOrgRun' && !data?.terminateAgentOrgRun) return { terminateAgentOrgRun: { success: true, message: 'Synthetic operation completed.', agentOrgRunId: id } }
    return data
  }
  if (world.seed === 'history_error' && (name === 'ListWorkspaceRunHistory' || name === 'ListCollaborationRootHistory')) {
    return { __projectError: { message: 'The run history could not be read: the node did not answer.', extensions: { code: 'RUN_HISTORY_UNAVAILABLE' } } }
  }
  if (name === 'ListWorkspaceRunHistory') {
    world.reads += 1
    return { listWorkspaceRunHistory: empty ? [] : withWorldRuns(world, data?.listWorkspaceRunHistory ?? [], variables.limitPerAgent ?? null) }
  }
  if (name === 'GetWorkspaceRunHistory') {
    const group = data?.workspaceRunHistory
    if (empty || !group) return data
    return { workspaceRunHistory: withWorldRuns(world, [group], variables.limitPerAgent ?? null).find((entry) => entry.workspaceRootPath === group.workspaceRootPath) ?? normalizeGroup({ ...group, agentDefinitions: [], teamDefinitions: [] }) }
  }
  if (name === 'ListCollaborationRootHistory') {
    if (empty) return { listCollaborationRootHistory: [] }
    const listed = (data?.listCollaborationRootHistory ?? []).map(normalizeOrgRoot)
    const added = addedOrgRun(world, listed.find((item) => item.root_run_id === 'org-run-001'))
    return { listCollaborationRootHistory: [...listed, ...(added ? [added] : [])].filter((item) => !world.removed.has(item.root_run_id)) }
  }
  if (name === 'GetAgentOrgRootHistory') {
    if (variables.orgRunId === ORG_RUN && !empty) return { getAgentOrgRootHistory: addedOrgRun(world, normalizeOrgRoot(base('GetAgentOrgRootHistory', { orgRunId: 'org-run-001' })?.getAgentOrgRootHistory)) }
    return { getAgentOrgRootHistory: normalizeOrgRoot(data?.getAgentOrgRootHistory ?? null) }
  }
  // One definition with a picture (a generated synthetic badge), the rest with none: both kinds of row avatar.
  if (name === 'GetAgentDefinitionAvatars') return { agentDefinitions: empty ? [] : [{ __typename: 'AgentDefinition', id: 'agent-writer', avatarUrl: SYNTHETIC_AVATAR }] }
  if (name === 'GetAgentTeamDefinitionAvatars') return { agentTeamDefinitions: [] }
  if (name === 'GetAgentOrgDefinitionAvatars') return { agentOrgDefinitions: [] }
  // This world's agent runs keep no stored conversation (a live one's comes from its stream): opened, or hydrated while
  // running, each starts empty, as the source's open of such a run shows it.
  if (name === 'GetRunProjection') {
    const own = AGENT_RUNS.find((item) => item.runId === variables.runId)
    if (!own || empty) return data
    return { getRunProjection: { runId: own.runId, summary: own.summary, lastActivityAt: null, conversation: [], activities: [], hasEarlierActiveTraceEvents: false } }
  }
  // The added Org run opens with the existing Org run's view under its own IDs.
  if (name === 'GetAgentOrgRunInspection') {
    if (variables.orgRunId !== ORG_RUN || empty) return data
    const view = base('GetAgentOrgRunInspection', { orgRunId: 'org-run-001' })
    return view ? withOrgIds(view) : data
  }
  if (name === 'GetTeamRunResumeConfig') {
    // The added Team run opens (and, running, hydrates) with the existing Team run's configuration under its own IDs.
    const added = TEAM_RUNS.find((item) => item.teamRunId === variables.teamRunId)
    if (!added || empty) return data
    const config = base('GetTeamRunResumeConfig', { teamRunId: 'team-run-001' })?.getTeamRunResumeConfig
    const rootTeam = remappedRootTeam(added, config?.executionTree?.root_team)
    if (!config || !rootTeam) return data
    return { getTeamRunResumeConfig: { ...config, teamRunId: added.teamRunId, isActive: Boolean(added.live && isLive(world, added.teamRunId)),
      executionTree: { ...config.executionTree, root_team: rootTeam } } }
  }
  if (name === 'GetRunTree') {
    const { kind, runId } = variables
    let rows = []
    if (!empty && kind === 'agent') rows = agentTree(runId, base('GetAgentRunCollaboration', { runId })?.agentRunCollaboration)
    if (!empty && kind === 'agent_team') {
      const added = TEAM_RUNS.find((item) => item.teamRunId === runId)
      if (added) rows = teamTree(runId, added.members.map(([address, agentRunId, definitionId]) => ({ address, agentRunId, definitionId })))
      else {
        const config = base('GetTeamRunResumeConfig', { teamRunId: runId })?.getTeamRunResumeConfig
        const root = config?.teamRunId === runId ? config.executionTree?.root_team : null
        if (root) rows = teamTree(runId, root.members.map((member) => ({ address: member.address, agentRunId: member.agent_run_id, definitionId: member.agent_definition_id })), root.coordinator_address)
      }
    }
    if (!empty && kind === 'agent_org') {
      const listed = runSectionAnswer('ListCollaborationRootHistory', {}, base('ListCollaborationRootHistory', {}), state, base)?.listCollaborationRootHistory ?? []
      rows = orgTree(listed.find((item) => item.root_run_id === runId))
    }
    return { runTree: { kind, runId, rows } }
  }
  if (name === 'GetProjectRunHistory') {
    const assigned = PROJECT_RUNS[variables.projectId]
    if (empty || !assigned) return { projectRunHistory: { projectId: variables.projectId, agentDefinitions: [], teamDefinitions: [] } }
    const groups = runSectionAnswer('ListWorkspaceRunHistory', { limitPerAgent: null }, base('ListWorkspaceRunHistory', { limitPerAgent: null }), state, base).listWorkspaceRunHistory
    const agentDefinitions = []
    const teamDefinitions = []
    for (const group of groups) {
      for (const agent of group.agentDefinitions) {
        const runs = agent.runs.filter((run) => assigned.agentRunIds.includes(run.runId))
        if (!runs.length) continue
        const existing = agentDefinitions.find((entry) => entry.agentDefinitionId === agent.agentDefinitionId)
        if (existing) existing.runs.push(...runs)
        else agentDefinitions.push({ agentDefinitionId: agent.agentDefinitionId, agentName: agent.agentName, runs })
      }
      for (const team of group.teamDefinitions) {
        const runs = team.runs.filter((run) => assigned.teamRunIds.includes(run.teamRunId))
        if (runs.length) teamDefinitions.push({ teamDefinitionId: team.teamDefinitionId, teamDefinitionName: team.teamDefinitionName, runs })
      }
    }
    return { projectRunHistory: { projectId: variables.projectId, agentDefinitions, teamDefinitions } }
  }
  return data
}

/** Normalizes the run history answers after the baseline's design layers added their runs (in the older shape). */
export const normalizeRunSectionHistory = (name, data) => {
  if (!data) return data
  if (name === 'ListWorkspaceRunHistory' && Array.isArray(data.listWorkspaceRunHistory)) return { ...data, listWorkspaceRunHistory: data.listWorkspaceRunHistory.map(normalizeGroup) }
  if (name === 'GetWorkspaceRunHistory' && data.workspaceRunHistory) return { ...data, workspaceRunHistory: normalizeGroup(data.workspaceRunHistory) }
  if (name === 'ListCollaborationRootHistory' && Array.isArray(data.listCollaborationRootHistory)) return { ...data, listCollaborationRootHistory: data.listCollaborationRootHistory.map(normalizeOrgRoot) }
  return data
}

/** How long the first history read takes (`history_slow`). */
export const runSectionReadDelayMs = (name, state) => (worldOf(state).seed === 'history_slow' && name === 'ListWorkspaceRunHistory' && worldOf(state).reads <= 1 ? 2500 : 0)

// ---- /ws/run-status ----

const TEAM_AGENTS = (state, base) => {
  const out = {}
  for (const item of TEAM_RUNS) out[item.teamRunId] = item.members.map(([, agentRunId]) => agentRunId)
  const groups = base('ListWorkspaceRunHistory', { limitPerAgent: null })?.listWorkspaceRunHistory ?? []
  for (const group of groups) for (const team of group.teamDefinitions ?? []) for (const run of team.runs ?? []) out[run.teamRunId] ??= (run.members ?? []).map((member) => member.agentRunId)
  return out
}
const ORG_AGENTS = (state, base) => {
  const out = {}
  const listed = runSectionAnswer('ListCollaborationRootHistory', {}, base('ListCollaborationRootHistory', {}), state, base)?.listCollaborationRootHistory ?? []
  for (const item of listed) {
    const ids = []
    for (const part of item.org?.rootOrg?.members ?? []) part.agentRunId ? ids.push(part.agentRunId) : ids.push(...part.members.map((member) => member.agentRunId))
    out[item.root_run_id] = ids
  }
  return out
}
const RANK = ['offline', 'idle', 'error', 'initializing', 'running']
/** The team rule the node applies to a run's own agents (illustrative: the most active status). */
const ownStatusOf = (agents) => agents.reduce((best, agent) => (RANK.indexOf(agent.status) > RANK.indexOf(best) ? agent.status : best), 'offline')

/** The `RUN_STATUS_SNAPSHOT` runs for the held refs. `extraRunning`: agent run IDs a design seed marks running. */
export const runStatusSnapshot = (refs, state, base, extraRunning = []) => {
  const world = worldOf(state)
  const teams = TEAM_AGENTS(state, base)
  const orgs = ORG_AGENTS(state, base)
  return refs.map(({ kind, runId }) => {
    const ids = kind === 'agent_team' ? teams[runId] ?? [] : kind === 'agent_org' ? orgs[runId] ?? [] : [runId]
    const agents = ids.map((agentRunId) => {
      const live = extraRunning.includes(agentRunId) ? { status: 'running' } : liveOf(world, agentRunId, kind === 'agent' ? agentRunId : runId)
      return { agentRunId, status: live?.status ?? 'offline', backgroundTasksRunning: live?.backgroundTasksRunning ?? 0, lastTurnFailed: !live && FAILED.has(agentRunId) }
    })
    return { kind, runId, answer: 'ok', node: null, status: ownStatusOf(agents), backgroundTasksRunning: agents.reduce((sum, agent) => sum + agent.backgroundTasksRunning, 0),
      lastTurnFailed: agents.some((agent) => agent.lastTurnFailed), lastActivityAt: null, agents }
  })
}

/**
 * The design's vendored collaboration contracts (an older build) still require each Org tree's `taskExecutions`; the
 * node at 2102e534b9 sends none (a run's delegated runs are its tree's rows). The baseline adds the empty lists back so
 * the copied history parse accepts the same answer; nothing shown reads them.
 */
const withEmptyTaskExecutions = (org) => (org?.rootOrg ? { ...org, rootOrg: { ...org.rootOrg, taskExecutions: org.rootOrg.taskExecutions ?? [],
  members: org.rootOrg.members.map((member) => ('teamRunId' in member ? { ...member, taskExecutions: member.taskExecutions ?? [] } : member)) } } : org)
export const forDesignOrgSchema = (name, data) => {
  if (!data) return data
  if (name === 'ListCollaborationRootHistory' && Array.isArray(data.listCollaborationRootHistory)) return { ...data, listCollaborationRootHistory: data.listCollaborationRootHistory.map((item) => (item?.org ? { ...item, org: withEmptyTaskExecutions(item.org) } : item)) }
  if (name === 'GetAgentOrgRootHistory' && data.getAgentOrgRootHistory?.org) return { ...data, getAgentOrgRootHistory: { ...data.getAgentOrgRootHistory, org: withEmptyTaskExecutions(data.getAgentOrgRootHistory.org) } }
  return data
}
