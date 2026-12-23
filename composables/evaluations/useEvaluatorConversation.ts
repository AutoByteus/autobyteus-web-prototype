import { openWorkspaceExecutionLink } from '~/services/workspace/workspaceNavigationService'
import { evaluatorRunIdOf, type Evaluation } from '~/prototype/evaluations/evaluationsWorld.mjs'
import { useAgentContextsStore } from '~/stores/agentContextsStore'
import { useAgentSelectionStore } from '~/stores/agentSelectionStore'

/**
 * evaluations-927 (design): shows the evaluator's run in the app's run view. The run is opened by its ID: it is in no
 * list. The reference stands in its example Team run for a team that evaluates.
 */
export const useEvaluatorConversation = () => {
  const selection = useAgentSelectionStore()
  const open = async (item: Evaluation): Promise<boolean> => {
    const link = item.evaluator.kind === 'team'
      ? { kind: 'team' as const, teamRunId: 'team-run-001', agentRunId: 'team-member-researcher-001' }
      : { kind: 'agent' as const, runId: evaluatorRunIdOf(item) }
    try {
      const intent = selection.beginSelectionIntent()
      const opened = await openWorkspaceExecutionLink(link, intent)
      if (opened.disposition !== 'committed' || !intent.isCurrent()) return false
      // The ready-made evaluator is in no list of agents, so the reference names its run here.
      const context = link.kind === 'agent' ? useAgentContextsStore().getRun(link.runId) : null
      if (context) {
        context.config.agentDefinitionName = item.evaluator.name
      }
      return true
    } catch (error) {
      console.error('Failed to open the evaluator\'s conversation:', error)
      return false
    }
  }
  /** The run's status follows its evaluation: works, waits, or is over. */
  const statusOf = (item: Evaluation) => (item.state === 'running' ? 'running' : item.state === 'waiting' ? 'idle' : 'offline')
  const follow = (item: Evaluation) => {
    const context = useAgentContextsStore().getRun(evaluatorRunIdOf(item))
    if (context && context.state.currentStatus !== statusOf(item)) context.state.currentStatus = statusOf(item) as typeof context.state.currentStatus
  }
  return { open, follow }
}
