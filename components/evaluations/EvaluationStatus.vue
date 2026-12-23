<template>
  <!-- A verdict is a pill; so is the one state that needs the user. The other states are quiet words. -->
  <span v-if="item.result" class="inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset" :class="verdictPillClass(item.result.verdict)" data-testid="evaluation-verdict">
    {{ t(`evaluations.verdict.${item.result.verdict}`) }}
  </span>
  <span v-else-if="item.state === 'waiting'" class="inline-flex whitespace-nowrap rounded-full bg-amber-500 px-2.5 py-1 text-xs font-medium text-slate-900" data-testid="evaluation-waiting">
    {{ t('evaluations.state.waiting') }}
  </span>
  <span v-else class="inline-flex items-center gap-1.5 whitespace-nowrap px-1 text-xs font-medium" :class="item.state === 'running' ? 'text-blue-700' : 'text-slate-500'" :data-testid="`evaluation-${item.state}`">
    <StatusDot v-if="item.state === 'running'" status="running" />
    {{ t(`evaluations.state.${item.state}`) }}
  </span>
</template>

<script setup lang="ts">
import StatusDot from '~/components/workspace/common/StatusDot.vue'
import type { Evaluation } from '~/prototype/evaluations/evaluationsWorld.mjs'
import { useLocalization } from '~/composables/useLocalization'
import { verdictPillClass } from '~/utils/evaluations/evaluationPresentation'

defineProps<{ item: Evaluation }>()
const { t } = useLocalization()
</script>
