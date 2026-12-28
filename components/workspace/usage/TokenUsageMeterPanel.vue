<template>
  <div class="flex h-full min-h-0 flex-col bg-slate-50" data-testid="token-tab">
    <div class="min-h-0 flex-1 overflow-auto">
      <div class="mx-auto flex w-full max-w-6xl flex-col gap-4 p-4 sm:p-5">
        <TokenUsageThroughputCard v-if="tps" :tps="tps" />
        <section v-if="primarySummary" class="space-y-4" data-test="token-usage-primary">
          <section v-if="hasCurrentPrompt(primarySummary)" class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div class="flex flex-wrap items-baseline justify-between gap-3">
              <h3 class="text-sm font-semibold text-slate-900" :title="t('shell.tokenUsage.latestPromptTooltip')">{{ $t('shell.tokenUsage.latestPrompt') }}</h3>
              <span
                v-if="hasKnownContextCapacity(primarySummary)"
                class="text-sm font-semibold tabular-nums"
                :class="awaitingPostCompactionReading ? 'text-slate-400' : isOverContextWindow(primarySummary) ? 'text-amber-700' : 'text-slate-900'"
                data-test="context-percent"
              >{{ formatPercent(primarySummary.contextWindowUsagePercent ?? 0) }}</span>
            </div>
            <div v-if="hasKnownContextCapacity(primarySummary)" class="relative mt-3" data-test="context-bar">
              <div class="h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  class="h-full rounded-full"
                  :class="awaitingPostCompactionReading ? 'bg-slate-300' : isOverContextWindow(primarySummary) ? 'bg-amber-500' : 'bg-blue-500'"
                  :style="{ width: formatProgressWidth(primarySummary.contextWindowUsagePercent ?? 0) }"
                  data-test="context-bar-fill"
                />
              </div>
              <div
                v-if="compactionMarkerPosition(primarySummary) !== null"
                class="pointer-events-none absolute -top-1 h-4 w-0.5 -translate-x-1/2 rounded-full bg-slate-600"
                :style="{ left: compactionMarkerPosition(primarySummary) ?? undefined }"
                aria-hidden="true"
                data-test="context-compaction-marker"
              />
            </div>
            <div v-if="hasKnownContextCapacity(primarySummary)" class="mt-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs text-slate-500">
              <p :class="{ 'text-slate-400': awaitingPostCompactionReading }" data-test="context-tokens">
                {{ formatInteger(primarySummary.latestPromptTokens ?? 0) }} /
                {{ formatInteger(primarySummary.effectiveContextWindowTokens ?? 0) }}
                {{ $t('shell.tokenUsage.contextTokens') }}
              </p>
              <p v-if="primarySummary.contextCompactionThresholdTokens !== null" class="ml-auto tabular-nums" data-test="context-compaction-label">
                {{ t('shell.tokenUsage.autoCompactsAt', { tokens: formatInteger(primarySummary.contextCompactionThresholdTokens) }) }}
              </p>
            </div>
            <p v-else class="mt-2 text-sm" :class="awaitingPostCompactionReading ? 'text-slate-400' : 'text-slate-600'" data-test="context-limit-unavailable">
              {{ formatInteger(primarySummary.latestPromptTokens ?? 0) }} · {{ $t('shell.tokenUsage.contextLimitUnavailable') }}
            </p>
            <p v-if="awaitingPostCompactionReading" class="mt-2 text-xs font-medium text-slate-600" data-test="context-compacted-note">
              {{ $t('shell.tokenUsage.compactedAwaitingReading') }}
            </p>
            <p v-else-if="isOverContextWindow(primarySummary)" class="mt-1 text-xs font-medium text-amber-700" data-test="context-over-window">
              {{ $t('shell.tokenUsage.overContextWindow') }}
            </p>
          </section>

          <RunUsageFigures v-if="figures" :key="primarySummary.runId ?? ''" :figures="figures" :cache-assumption="primarySummary.hasCacheWriteRateAssumption" />
        </section>

        <div v-if="!primarySummary" class="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500 shadow-sm">
          {{ primaryEmptyMessage }}
        </div>

        <TeamTokenUsageSummary
          v-if="groupKind"
          :kind="groupKind"
          :rows="teamRows"
          :total="teamTotalSummary"
          :total-loading="teamTotalLoading"
          :total-error="teamTotalError"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import TokenUsageThroughputCard from '~/components/workspace/usage/TokenUsageThroughputCard.vue';
import RunUsageFigures from '~/components/workspace/usage/RunUsageFigures.vue';
import TeamTokenUsageSummary from '~/components/workspace/usage/TeamTokenUsageSummary.vue';
import { useUsageFormat } from '~/components/usage/usageFormatting';
import { createTokenUsageFormatter } from '~/components/workspace/usage/tokenUsageFormatting';
import { useTokenUsageWorkspaceScope } from '~/composables/useTokenUsageWorkspaceScope';
import { useTokenUsageMeterStore } from '~/stores/tokenUsageMeterStore';
import type { TokenUsageRunSummary } from '~/types/tokenUsageMeter';
import type { UsageFigures } from '~/types/usageFigures';

const { t } = useLocalization();
const { formatInteger, formatProgressWidth } = createTokenUsageFormatter(t);
const { percent } = useUsageFormat();
const formatPercent = (value: number) => percent(value / 100);

const {
  tps,
  groupKind,
  nothingSelected,
  primaryError,
  primaryLoading,
  primarySummary,
  primaryUnavailable,
  teamRows,
  teamTotalError,
  teamTotalLoading,
  teamTotalSummary,
} = useTokenUsageWorkspaceScope();

const meterStore = useTokenUsageMeterStore();
/**
 * D-13: after a completed compaction on a runtime whose new size arrives only with its next call,
 * the previous reading stays, muted, with a note. The card's run (the host for a standalone
 * roll-up) owns the mark; only that run's next live model call clears it.
 */
const awaitingPostCompactionReading = computed(() => {
  const summary = primarySummary.value;
  return Boolean(summary && (summary.latestRuntimeKind === 'autobyteus' || summary.latestRuntimeKind === 'claude_agent_sdk')
    && meterStore.isAwaitingPostCompactionReading(summary.runId));
});

/** The rows and the server's totals (data contract C-5). */
const figures = computed(() => (primarySummary.value?.runtimeModels ? primarySummary.value as TokenUsageRunSummary & UsageFigures : null));

const hasCurrentPrompt = (summary: TokenUsageRunSummary): boolean => (
  summary.latestPromptTokens !== null
);

const hasKnownContextCapacity = (summary: TokenUsageRunSummary): boolean => (
  summary.effectiveContextWindowTokens !== null
  && summary.effectiveContextWindowTokens > 0
  && summary.contextWindowUsagePercent !== null
);

/** Only the runtime's own reading can exceed its window (REQ-009); the bar stays clamped at 100 %. */
const isOverContextWindow = (summary: TokenUsageRunSummary): boolean => (
  hasKnownContextCapacity(summary) && (summary.contextWindowUsagePercent ?? 0) > 100
);

/** Marker position of the runtime-reported auto-compaction threshold on the context bar. */
const compactionMarkerPosition = (summary: TokenUsageRunSummary): string | null => {
  const threshold = summary.contextCompactionThresholdTokens;
  const window = summary.effectiveContextWindowTokens;
  if (threshold === null || window === null || window <= 0) return null;
  return `${Math.min(Math.max((threshold / window) * 100, 0), 100)}%`;
};

const primaryEmptyMessage = computed(() => {
  if (nothingSelected.value) return t('usage.selectRun');
  if (primaryUnavailable.value) return t('usage.selectMember');
  if (primaryLoading.value) return t('usage.loading');
  if (primaryError.value) return t('usage.unavailable');
  return t('usage.empty');
});
</script>
