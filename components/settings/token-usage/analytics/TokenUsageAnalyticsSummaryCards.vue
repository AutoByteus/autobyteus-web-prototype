<template>
  <!-- token-area-687: what was spent in the period, apart from it what was not billed or has no known bill, and the tokens. -->
  <section class="token-summary rounded-2xl border border-slate-200 bg-white p-4 sm:p-5" :aria-label="t('settings.components.settings.TokenUsageAnalytics.summary')">
    <p v-if="result.coverage.status !== 'FULL'" class="mb-4 flex items-center gap-2 text-sm text-amber-800" data-testid="coverage"><span class="h-2 w-2 flex-shrink-0 rounded-full bg-amber-500" aria-hidden="true"></span>{{ coverageText(result) }}</p>
    <dl class="token-summary-grid" data-testid="token-summary-grid">
      <div v-for="figure in figures" :key="figure.id" class="min-w-0" :data-summary-id="figure.id">
        <dt class="text-sm text-slate-600">{{ figure.label }}</dt>
        <dd class="mt-1 text-2xl font-semibold tabular-nums" :class="figure.muted ? 'text-slate-600' : 'text-slate-950'" :title="figure.title">{{ figure.value }}</dd>
        <dd class="mt-1 text-xs text-slate-500">{{ figure.note }}</dd>
      </div>
    </dl>
    <p v-if="result.figures.unpricedTokens" class="mt-4 text-sm text-amber-700" data-testid="summary-unpriced">{{ t('usage.unpricedApart', { tokens: short(result.figures.unpricedTokens) }) }}</p>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { moneyFigures, useUsageFormat } from '~/components/usage/usageFormatting';
import { billedWithoutPrice, spendRecorded, useCoverageText } from './coverageText';
import type { TokenUsageAnalyticsResult } from '~/types/tokenUsageAnalytics';

const props = defineProps<{ result: TokenUsageAnalyticsResult }>();
const { t, number, short, percent, money, day } = useUsageFormat();
const coverageText = useCoverageText();
interface SummaryFigure { id: string; label: string; value: string; note: string; title?: string; muted?: boolean }
const figures = computed<SummaryFigure[]>(() => {
  const { figures: all, countsFrom } = props.result;
  const tokens = all.inputTokens + all.outputTokens;
  return [
    { id: 'spent', label: t('spend.total.spent'), value: !spendRecorded(props.result) ? t('spend.total.notRecorded') : billedWithoutPrice(props.result) ? t('usage.noPrice') : money(all.billedCost ?? 0), note: countsFrom ? t('spend.total.from', { date: day(countsFrom) }) : t('spend.total.note') },
    ...moneyFigures(all).filter(({ kind }) => kind !== 'billed').map(({ kind, amount }) => ({ id: kind, label: t(`usage.money.${kind}`), value: money(amount), note: t(`usage.moneyNote.${kind}`), muted: true })),
    { id: 'tokens', label: t('usage.column.tokens'), value: short(tokens), title: number(tokens), note: all.cacheReadRate === null ? '' : t('usage.cacheHitRate', { percent: percent(all.cacheReadRate) }) },
  ];
});
</script>

<style scoped>
.token-summary { container-type: inline-size; }
.token-summary-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.25rem 1rem; }
@container (min-width: 640px) { .token-summary-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
</style>
