/**
 * turn-failure-error-and-continue (design): the node's reading of what can run now, shaped as the product's model
 * menu expects its catalog (`useChatModelCatalog`: runtimes, their models, search). A model that cannot run now carries
 * its reason in `blocked` ("Blocked until 09:20 AM"); the menu shows it and does not let it be picked.
 *
 * The product reads the real node (`availableAgentRuntimes`); here the reading is an invented example
 * (turnFailureFixture.ts). Nothing is fetched.
 */
import { computed } from 'vue'
import type { ChatCatalogState, ChatModelGroup, ChatModelOption, ChatRuntimeOption, useChatModelCatalog } from '~/composables/chat/useChatModelCatalog'
import { matchesModelQuery } from '~/composables/chat/useChatModelCatalog'
import type { AvailableAgentRuntimesReport } from '~/types/availableAgentRuntimes'
import { localTime } from '~/components/settings/model-routing/availableAgentRuntimesPresentation'
import { runtimeKindToLabel } from '~/types/agent/AgentRunConfig'
import { runtimeShortLabel } from '~/utils/chat/chatDefaults'

export type ReadingContext = {
  /** The launch the turn failed on: never pickable. */
  failed: { runtimeKind: string; model: string }
  locale: string
  t: (key: string, params?: Record<string, unknown>) => string
}

/** Every model of the reading as one menu row. */
export const optionsOf = (report: AvailableAgentRuntimesReport, ctx: ReadingContext): ChatModelOption[] => {
  const out: ChatModelOption[] = []
  for (const entry of report.agentRuntimes as any[]) {
    const pools: Array<{ providerName: string; models: any[] }> = entry.runtime === 'autobyteus'
      ? (entry.providers ?? []).map((provider: any) => ({ providerName: provider.provider, models: Array.isArray(provider.models) ? provider.models : [] }))
      : [{ providerName: runtimeKindToLabel(entry.runtime), models: Array.isArray(entry.models) ? entry.models : [] }]
    for (const pool of pools) {
      for (const model of pool.models) {
        const failedHere = entry.runtime === ctx.failed.runtimeKind && model.id === ctx.failed.model
        const block = model.blocked as { until: string | null } | undefined
        const blocked = block
          ? (block.until ? ctx.t('turnFailure.picker.blockedUntil', { time: localTime(block.until, ctx.locale) }) : ctx.t('turnFailure.picker.blocked'))
          : failedHere ? ctx.t('turnFailure.picker.failedHere') : null
        out.push({
          runtimeKind: entry.runtime, llmModelIdentifier: model.id, label: model.name, secondary: null, recommended: false,
          providerName: pool.providerName, displayName: model.name, canonicalName: model.id, blocked,
        })
      }
    }
  }
  return out
}

export const makeNodeReadingCatalog = (report: AvailableAgentRuntimesReport, ctx: ReadingContext): ReturnType<typeof useChatModelCatalog> => {
  const all = optionsOf(report, ctx)
  const runtimes = computed<ChatRuntimeOption[]>(() => (report.agentRuntimes as any[]).map((entry) => ({
    runtimeKind: entry.runtime, label: runtimeKindToLabel(entry.runtime), shortLabel: runtimeShortLabel(entry.runtime), enabled: true, reason: null,
  })))
  const modelsOf = (runtimeKind: string) => all.filter((option) => option.runtimeKind === runtimeKind)
  const modelGroups = (runtimeKind: string): ChatModelGroup[] => {
    const groups = new Map<string, ChatModelOption[]>()
    for (const option of modelsOf(runtimeKind)) groups.set(option.providerName, [...(groups.get(option.providerName) ?? []), option])
    return [...groups.entries()].map(([providerName, models]) => ({ providerName, models }))
  }
  const catalog = {
    runtimes,
    enabledRuntimeKinds: computed(() => runtimes.value.map((runtime) => runtime.runtimeKind)),
    ensureAvailability: async (): Promise<void> => undefined,
    catalogState: (): ChatCatalogState => 'ready',
    ensureCatalog: (): void => undefined,
    modelGroups,
    modelCount: (runtimeKind: string): number => modelsOf(runtimeKind).length,
    findModel: (runtimeKind: string, id: string): ChatModelOption | null => modelsOf(runtimeKind).find((option) => option.llmModelIdentifier === id) ?? null,
    modelLabel: (runtimeKind: string, id: string): string => modelsOf(runtimeKind).find((option) => option.llmModelIdentifier === id)?.label ?? id,
    schemaFor: () => null,
    search: (query: string, runtimeKinds: readonly string[]): ChatModelOption[] => {
      const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
      return terms.length ? all.filter((option) => runtimeKinds.includes(option.runtimeKind) && matchesModelQuery(option, terms)) : []
    },
    isSearching: (): boolean => false,
  }
  return catalog as unknown as ReturnType<typeof useChatModelCatalog>
}
