import type { TeamTreeNode, WorkspaceHistoryWorkspaceNode } from '~/stores/runHistoryTypes'
import { anyWaits, openRequestIdOf, waitsAt } from '~/prototype/user-requests/userRequestsWorld'

const anyOf = (runIds: ReadonlyArray<string | null | undefined>): boolean => runIds.some((id) => waitsAt(id))

/**
 * request-user-action-1016 (design): which rows carry the "waiting for you" mark. A run carries it while its agent, or
 * an agent under it, has an open request; a group, a folder or a Project while one of its runs does. In the product the
 * node tells which agents wait and under which runs; here the example world answers.
 */
export const useWaitingForYou = () => ({
  waitsAt,
  anyWaits,
  openRequestIdOf,
  anyOf,
  /** A folder's or a Project's section: any of its agents', Teams' and Orgs' runs. */
  sectionWaits: (node: WorkspaceHistoryWorkspaceNode, teams: readonly TeamTreeNode[]): boolean => anyOf([
    ...node.agents.flatMap((agent) => agent.runs.map((run) => run.runId)),
    ...teams.map((team) => team.teamRunId),
    ...(node.agentOrgDefinitions ?? []).flatMap((group) => group.runs.map((run) => run.rootRunId)),
  ]),
})
