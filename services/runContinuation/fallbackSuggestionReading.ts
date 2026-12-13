import { useActiveContextStore } from '~/stores/activeContextStore'
import { runOf } from '~/prototype/turn-failure/turnFailureFixture'
import type { FailedLaunch } from './nodeReadingCatalog'

/**
 * UI reference stand-in for the source's `fallbackSuggestionReading.ts` (same export): the node's suggested model for the
 * failed turn's agent. Here it is the open example run's invented suggestion (turnFailureFixture.ts); null when it has none.
 */
export const readFallbackSuggestion = async (_agentDefinitionId: string, _failed: FailedLaunch): Promise<FailedLaunch | null> => {
  const runId = (useActiveContextStore().activeAgentContext as any)?.state?.runId ?? null
  const suggestion = runOf(runId)?.suggestion
  return suggestion ? { runtimeKind: suggestion.runtimeKind, llmModelIdentifier: suggestion.model } : null
}
