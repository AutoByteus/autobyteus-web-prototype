import { useRouter } from 'vue-router'
import { buildWorkspaceExecutionRoute, openWorkspaceExecutionLink } from '~/services/workspace/workspaceNavigationService'
import { evaluatorRunIdOf, type Evaluation } from '~/prototype/evaluations/evaluationsWorld.mjs'
import { useAgentContextsStore } from '~/stores/agentContextsStore'
import { useAgentSelectionStore } from '~/stores/agentSelectionStore'
import { useRunHistoryStore } from '~/stores/runHistoryStore'

/**
 * evaluations-927 (design): opens the evaluator's conversation, an ordinary run (Chat for an agent, the Team view for a
 * team). The reference stands in its example Team run for a team that evaluates.
 */
export const useEvaluatorConversation = () => {
  const router = useRouter()
  const selection = useAgentSelectionStore()
  const open = async (item: Evaluation) => {
    const link = item.evaluator.kind === 'team'
      ? { kind: 'team' as const, teamRunId: 'team-run-001', agentRunId: 'team-member-researcher-001' }
      : { kind: 'agent' as const, runId: evaluatorRunIdOf(item) }
    try {
      await useRunHistoryStore().fetchTree?.()
      const intent = selection.beginSelectionIntent()
      const opened = await openWorkspaceExecutionLink(link, intent)
      if (opened.disposition !== 'committed' || !intent.isCurrent()) return
      // The ready-made evaluator is in no list of agents, so the reference names its run here.
      const context = link.kind === 'agent' ? useAgentContextsStore().getRun(link.runId) : null
      if (context) {
        context.config.agentDefinitionName = item.evaluator.name
        if (item.state === 'waiting') context.state.currentStatus = 'idle' as typeof context.state.currentStatus
      }
      await router.push(buildWorkspaceExecutionRoute(link))
    } catch (error) { console.error('Failed to open the evaluator\'s conversation:', error) }
  }
  return { open }
}
