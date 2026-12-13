import { useActiveContextStore } from '~/stores/activeContextStore'
import { readingOf } from '~/prototype/turn-failure/turnFailureFixture'
import type { AvailableAgentRuntimesReport, AvailableModel } from '~/types/availableAgentRuntimes'

/**
 * UI reference stand-in for the source's `nodeRuntimeReading.ts` (same exports): the node's reading of what each runtime can
 * run now, read by the failed-turn card (its reset time) and the Switch model form. Nothing is fetched: the reading is the
 * turn-failure example's invented reading for the open run (prototype/turn-failure/turnFailureFixture.ts), answered after a
 * short node-like delay.
 */
const READ_MS = 450

export const readNodeRuntimes = async (_options: Readonly<{ force?: boolean }> = {}): Promise<AvailableAgentRuntimesReport | null> => {
  const runId = (useActiveContextStore().activeAgentContext as any)?.state?.runId ?? null
  await new Promise((resolve) => setTimeout(resolve, READ_MS))
  return readingOf(runId)
}

/** The models a runtime's entry lists, flat (the source's rule). */
const modelsOf = (entry: AvailableAgentRuntimesReport['agentRuntimes'][number]): readonly AvailableModel[] => {
  const lists = 'providers' in entry ? entry.providers.map((provider) => provider.models) : [entry.models]
  return lists.flatMap((models) => typeof models === 'string' ? [] : models)
}

/** When the model's block ends (ISO-8601), or null when the reading does not know it (the source's rule). */
export const resetOf = (report: AvailableAgentRuntimesReport | null, runtimeKind: string, llmModelIdentifier: string): string | null => {
  if (!report) return null
  for (const entry of report.agentRuntimes) {
    if (entry.runtime !== runtimeKind) continue
    const blocked = modelsOf(entry).find((model) => model.id === llmModelIdentifier)?.blocked
    if (blocked?.until) return blocked.until
  }
  return null
}

export const forgetNodeRuntimeReading = (): void => undefined
