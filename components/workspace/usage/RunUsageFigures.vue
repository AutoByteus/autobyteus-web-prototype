<template>
  <!-- token-area-687: what a run cost and used, and on which runtimes and models. Each amount says what it is; amounts of different kinds
       are never added. -->
  <section class="run-usage rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" data-testid="run-usage">
    <div class="flex flex-wrap items-baseline justify-between gap-x-3">
      <h3 class="text-sm font-semibold text-slate-900">{{ format.t('usage.estimatedCost') }}</h3>
      <p v-if="figures.delegatedRunCount" class="text-xs text-slate-500" data-testid="usage-coverage">{{ format.included(figures.delegatedRunCount) }}</p>
    </div>
    <UsageMoneyFigures class="mt-2" size="large" :money="figures" :local="onlyLocal" />
    <FactLine class="run-usage-tokens mt-3 text-sm tabular-nums text-slate-600" :facts="tokens" data-testid="usage-tokens" />
    <RuntimeModelUsageList class="-mb-2 mt-3 border-t border-slate-100" :class="{ 'pt-3': figures.runtimeModels.length > 1 }" :rows="figures.runtimeModels" :names-only="figures.runtimeModels.length === 1" :cache-assumption="cacheAssumption" data-testid="usage-runtime-models" />
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import FactLine from '~/components/usage/FactLine.vue';
import RuntimeModelUsageList from '~/components/usage/RuntimeModelUsageList.vue';
import UsageMoneyFigures from '~/components/usage/UsageMoneyFigures.vue';
import { useUsageFormat } from '~/components/usage/usageFormatting';
import type { UsageFigures } from '~/types/usageFigures';

const props = defineProps<{ figures: UsageFigures; cacheAssumption?: boolean }>();
const format = useUsageFormat();
const onlyLocal = computed(() => props.figures.runtimeModels.every((row) => row.priceStatus === 'local'));
/** A local model has no provider cache: nothing to say. */
const tokens = computed(() => [
  format.t('usage.inputTokens', { tokens: format.short(props.figures.inputTokens) }), format.t('usage.outputTokens', { tokens: format.short(props.figures.outputTokens) }),
  ...(props.figures.cacheReadRate !== null ? [format.t('usage.cacheHitRate', { percent: format.percent(props.figures.cacheReadRate) })] : onlyLocal.value ? [] : [format.t('usage.cacheNotReported')]),
]);
</script>

<style scoped>
/* On a phone's width the line stays one line. */
.run-usage { container-type: inline-size; }
@container (max-width: 22.5rem) { .run-usage-tokens { font-size: 0.75rem; } }
</style>
