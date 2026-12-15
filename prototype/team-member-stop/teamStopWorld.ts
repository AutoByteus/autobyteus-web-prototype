/**
 * team-member-stop-729 (design only): the live state of the Teams whose Settings this ticket designs, and the node's
 * answers to their stops and Saves. Nothing here is the node's logic; it is the simulation under the Settings screens.
 *
 * Teams (invented, illustrative):
 * - desktop, a Team the user started: Product Review Team, run "Review the pricing page copy" (`rs-team-pricing`);
 * - desktop, a Team copy the Research Assistant delegated: product review team (`worker-team-review-001`), in the run
 *   "Compare current navigation states";
 * - phone, a Team copy the Project Task Manager delegated: Software Engineering Team (`mx-set-0001`);
 * - phone, a Team the user started whose members are all stopped while it stays live (`mx-set-0003`).
 *
 * What the node does here (scripted):
 * - a member stop ends that member only (it is Stopped after ~1.2 s); the Team stays live;
 * - a Team stop stops the whole Team;
 * - a member Save changes that member only, and only while it is stopped;
 * - a Team Save changes the Team's choice and every member (members changed in the same edit keep their own); on a live
 *   Team the working members are stopped first and the Team stays live;
 * - a Team Save whose confirmation named fewer working members than work now is refused: nothing is saved.
 *
 * Hidden starting states (localStorage, scenario selection only):
 * - `autobyteus.prototype.teamStop` = `fail`: the first stop of each run is refused by the node (a failed stop);
 * - `autobyteus.prototype.teamRace` = `on`: a teammate's message starts an idle or stopped member a few seconds after
 *   the user opens the Team confirmation or edits a stopped member, so the following Save is refused (DEC-005, REQ-011).
 * Reset: reload the page (the state lives in memory).
 */
import { reactive } from 'vue'

export type TeamSelection = { runtimeKind: string; llmModelIdentifier: string; llmConfig: Record<string, unknown> | null }
export type MemberStatus = 'running' | 'idle' | 'offline'
export type WorldMember = {
  key: string
  name: string
  agentRunId: string
  coordinator: boolean
  status: MemberStatus
  stopping: boolean
  saved: TeamSelection
}
export type WorldTeam = {
  id: string
  name: string
  kind: 'team' | 'copy'
  live: boolean
  stopping: boolean
  choice: TeamSelection
  autoExecuteTools: boolean
  members: WorldMember[]
}
export type StopFailure = { target: string; name: string; message: string } | null

const AB = 'autobyteus'
const GPT = { runtimeKind: AB, llmModelIdentifier: 'mock/gpt-prototype', llmConfig: null }
const REASONING = { runtimeKind: AB, llmModelIdentifier: 'mock/reasoning-prototype', llmConfig: { thinking_enabled: true, reasoning_effort: 'high' } }

const member = (key: string, agentRunId: string, status: MemberStatus, saved: TeamSelection, coordinator = false): WorldMember =>
  ({ key, name: key.split('/').pop() ?? key, agentRunId, coordinator, status, stopping: false, saved: { ...saved } })

const seedTeams = (): Record<string, WorldTeam> => ({
  'rs-team-pricing': {
    id: 'rs-team-pricing', name: 'Product Review Team', kind: 'team', live: true, stopping: false, choice: { ...GPT }, autoExecuteTools: false,
    members: [
      member('/researcher', 'rs-team-pricing-researcher', 'running', GPT, true),
      member('/writer', 'rs-team-pricing-writer', 'idle', REASONING),
      member('/reviewer', 'rs-team-pricing-reviewer', 'offline', GPT),
    ],
  },
  'worker-team-review-001': {
    id: 'worker-team-review-001', name: 'product review team', kind: 'copy', live: true, stopping: false, choice: { ...GPT }, autoExecuteTools: false,
    members: [
      member('/product_review_team/researcher', 'worker-team-review-researcher-001', 'running', GPT, true),
      member('/product_review_team/writer', 'worker-team-review-writer-001', 'idle', REASONING),
    ],
  },
  'mx-set-0001': {
    id: 'mx-set-0001', name: 'Software Engineering Team', kind: 'copy', live: true, stopping: false, choice: { ...GPT }, autoExecuteTools: false,
    members: [
      member('/solution_designer', 'mx-set-0001-solution_designer', 'idle', GPT, true),
      member('/implementation_engineer', 'mx-set-0001-implementation_engineer', 'running', GPT),
      member('/code_reviewer', 'mx-set-0001-code_reviewer', 'idle', REASONING),
    ],
  },
  'mx-set-0003': {
    id: 'mx-set-0003', name: 'Software Engineering Team', kind: 'team', live: true, stopping: false, choice: { ...GPT }, autoExecuteTools: false,
    members: [
      member('/solution_designer', 'mx-set-0003-solution_designer', 'offline', GPT, true),
      member('/implementation_engineer', 'mx-set-0003-implementation_engineer', 'offline', GPT),
      member('/code_reviewer', 'mx-set-0003-code_reviewer', 'offline', GPT),
    ],
  },
})

const seed = (key: string): string => { try { return globalThis.localStorage?.getItem(key) ?? '' } catch { return '' } }

const state = reactive({
  teams: seedTeams() as Record<string, WorldTeam>,
  /** Each run's last failed stop (`member:<agentRunId>` or `team:<teamId>`), shown until the next stop. */
  stopFailure: {} as Record<string, StopFailure>,
  /** Stops refused once already (the `fail` seed refuses only the first). */
  refusedStops: [] as string[],
  /** A change that happened under the user (a teammate's message), by team, for the race seed. */
  raced: [] as string[],
})

export const sameSelection = (a: TeamSelection, b: TeamSelection): boolean => a.runtimeKind === b.runtimeKind
  && a.llmModelIdentifier === b.llmModelIdentifier && JSON.stringify(a.llmConfig ?? null) === JSON.stringify(b.llmConfig ?? null)

const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms))

/** The world's Teams and their members, read by the Settings screens. */
export const useTeamStopWorld = () => state

export const teamById = (id: string | null | undefined): WorldTeam | null => (id ? state.teams[id] ?? null : null)
export const teamOfAgentRun = (agentRunId: string | null | undefined): WorldTeam | null =>
  Object.values(state.teams).find((team) => team.members.some((entry) => entry.agentRunId === agentRunId)) ?? null
export const memberOf = (team: WorldTeam, agentRunId: string | null | undefined): WorldMember | null =>
  team.members.find((entry) => entry.agentRunId === agentRunId) ?? null
/** A designed Team member's status, for the screens that show it (run bar, list), or null for any other run. */
export const worldStatusOf = (agentRunId: string | null | undefined): MemberStatus | null => {
  const team = teamOfAgentRun(agentRunId)
  return team ? memberOf(team, agentRunId)?.status ?? null : null
}
/** A member's own setting differs from its Team's current choice. */
export const hasOwnSetting = (team: WorldTeam, entry: WorldMember): boolean => !sameSelection(team.choice, entry.saved)

const refuseOnce = (target: string): boolean => {
  if (seed('autobyteus.prototype.teamStop') !== 'fail' || state.refusedStops.includes(target)) return false
  state.refusedStops.push(target)
  return true
}

/** "Stop <member>": that member only. The Team and its other members keep running. */
export const stopMember = async (teamId: string, agentRunId: string): Promise<boolean> => {
  const team = teamById(teamId), entry = team ? memberOf(team, agentRunId) : null
  if (!team || !entry || entry.status === 'offline' || entry.stopping) return false
  const target = `member:${agentRunId}`
  state.stopFailure[target] = null
  entry.stopping = true
  await wait(1200)
  entry.stopping = false
  if (refuseOnce(target)) {
    state.stopFailure[target] = { target, name: entry.name, message: 'the node did not answer in time' }
    return false
  }
  entry.status = 'offline'
  return true
}

/** "Stop <Team>": the whole Team (or Team copy), as today's Team stop. */
export const stopTeam = async (teamId: string): Promise<boolean> => {
  const team = teamById(teamId)
  if (!team || !team.live || team.stopping) return false
  const target = `team:${teamId}`
  state.stopFailure[target] = null
  team.stopping = true
  await wait(1200)
  team.stopping = false
  if (refuseOnce(target)) {
    state.stopFailure[target] = { target, name: team.name, message: 'the node did not answer in time' }
    return false
  }
  team.live = false
  for (const entry of team.members) entry.status = 'offline'
  return true
}

export const stopFailureOf = (target: string): StopFailure => state.stopFailure[target] ?? null

/**
 * A teammate's message reaches a member (DEC-005): it starts again (stopped) or starts working (idle) and works for a
 * while; a stopped Team starts again too.
 */
export const startWorking = (teamId: string, agentRunId: string, ms = 30000): void => {
  const team = teamById(teamId), entry = team ? memberOf(team, agentRunId) : null
  if (!team || !entry) return
  team.live = true
  entry.status = 'running'
  window.setTimeout(() => { if (entry.status === 'running') entry.status = 'idle' }, ms)
}

/** The race seed: once per Team, a teammate's message starts this member a few seconds from now. */
export const raceLater = (teamId: string, agentRunId: string | null, ms = 4000): void => {
  if (seed('autobyteus.prototype.teamRace') !== 'on' || !agentRunId || state.raced.includes(teamId)) return
  state.raced.push(teamId)
  window.setTimeout(() => startWorking(teamId, agentRunId), ms)
}

export type SaveAnswer = { ok: true } | { ok: false; reason: 'member_started'; name: string } | { ok: false; reason: 'working'; names: string[] }

/** A member's own Save: only while it is stopped (the node refuses a member that started again meanwhile). */
export const saveMember = async (teamId: string, agentRunId: string, selection: TeamSelection): Promise<SaveAnswer> => {
  const team = teamById(teamId), entry = team ? memberOf(team, agentRunId) : null
  await wait(500)
  if (!team || !entry) return { ok: true }
  if (entry.status !== 'offline' && team.live) return { ok: false, reason: 'member_started', name: entry.name }
  entry.saved = { ...selection }
  return { ok: true }
}

/** What a Team-level edit would do: each member's resulting setting, and who loses or is stopped. */
export const planTeamChange = (team: WorldTeam, choice: TeamSelection, memberEdits: Readonly<Record<string, TeamSelection>>) => {
  const teamChanged = !sameSelection(team.choice, choice)
  const results = team.members.map((entry) => {
    const own = memberEdits[entry.agentRunId]
    // A Team-level change reaches every member (REQ-009) except one changed in the same edit; without one, each keeps its own.
    const result = own ?? (teamChanged ? choice : entry.saved)
    return { entry, result, editedHere: Boolean(own), changes: !sameSelection(entry.saved, result) }
  })
  return {
    results,
    teamChanged,
    /** Members with their own different setting that this change replaces. */
    overridden: teamChanged ? results.filter((row) => !row.editedHere && hasOwnSetting(team, row.entry) && row.changes).map((row) => row.entry) : [],
    /** Members working now that this change stops (only those whose setting changes). */
    working: team.live ? results.filter((row) => row.changes && row.entry.status === 'running').map((row) => row.entry) : [],
  }
}

/**
 * A Team-level Save. `acknowledged`: the working members the user confirmed; if more work now, nothing is saved.
 * On a live Team the working members (whose setting changes) are stopped first; the Team stays live.
 */
export const saveTeam = async (teamId: string, choice: TeamSelection, memberEdits: Readonly<Record<string, TeamSelection>>,
  acknowledged: readonly string[]): Promise<SaveAnswer> => {
  const team = teamById(teamId)
  if (!team) return { ok: true }
  await wait(500)
  const plan = planTeamChange(team, choice, memberEdits)
  const unexpected = plan.working.filter((entry) => !acknowledged.includes(entry.agentRunId))
  if (unexpected.length) return { ok: false, reason: 'working', names: unexpected.map((entry) => entry.name) }
  for (const entry of plan.working) entry.stopping = true
  if (plan.working.length) await wait(1200)
  for (const entry of plan.working) { entry.stopping = false; entry.status = 'offline' }
  team.choice = { ...choice }
  for (const row of plan.results) row.entry.saved = { ...row.result }
  return { ok: true }
}
