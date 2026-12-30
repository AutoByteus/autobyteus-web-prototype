import type { TeamTreeNode, WorkspaceHistoryWorkspaceNode } from '~/stores/runHistoryTypes'
import { anyWaits, openRequestIdOf, waitsAt } from '~/prototype/user-requests/userRequestsWorld'

const anyOf = (runIds: ReadonlyArray<string | null | undefined>): boolean => runIds.some((id) => waitsAt(id))

/**
 * request-user-action-1016 (design): which rows show the hand, "an agent here needs you". A run's row has it while
 * its own agent waits, and while it is folded over an agent that waits (`handAt`); a group, a folder and a Project only
 * while folded (`anyOf`, `sectionWaits`). In the product the node tells which agents wait and under which runs; here the
 * example world answers.
 */
export const useWaitingForYou = () => ({
  waitsAt,
  /** The hand of a run's row: `folded` when the rows under it are hidden. */
  handAt: (runId: string | null | undefined, folded = false): boolean => (folded ? waitsAt(runId) : openRequestIdOf(runId) !== null),
  anyWaits,
  anyOf,
  /** A folder's or a Project's section: any of its agents', Teams' and Orgs' runs. */
  sectionWaits: (node: WorkspaceHistoryWorkspaceNode, teams: readonly TeamTreeNode[]): boolean => anyOf([
    ...node.agents.flatMap((agent) => agent.runs.map((run) => run.runId)),
    ...teams.map((team) => team.teamRunId),
    ...(node.agentOrgDefinitions ?? []).flatMap((group) => group.runs.map((run) => run.rootRunId)),
  ]),
})
