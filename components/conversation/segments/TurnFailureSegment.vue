<template>
  <!-- turn-failure-error-and-continue: one failed turn, one card, at the turn. It is the error row (same red family and
       left border) with what to do. Continue and Switch model are on the latest failed turn's card only. -->
  <section
    class="turn-failure-card error-segment my-4 rounded-r-lg border-l-4 border-red-500 bg-red-50 p-4 text-red-800 dark:border-red-600 dark:bg-gray-800 dark:text-red-300"
    role="group"
    :aria-labelledby="titleId"
    data-testid="turn-failure-card"
    :data-turn-id="segment.turnId"
    :data-open="open ? 'true' : 'false'"
  >
    <div class="flex items-start">
      <div class="flex-shrink-0">
        <svg class="h-6 w-6 text-red-500 dark:text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
        </svg>
      </div>
      <div class="ml-3 min-w-0 flex-1">
        <p :id="titleId" class="font-bold text-red-900 dark:text-red-200" data-testid="turn-failure-title">{{ title }}</p>
        <p v-if="resetText" class="mt-0.5 text-sm" data-testid="turn-failure-reset">{{ resetText }}</p>
        <p v-if="!isUsageLimit" class="mt-1 break-words text-sm" data-testid="turn-failure-message">{{ segment.message }}</p>
        <p class="mt-2 text-sm text-red-900 dark:text-red-200" data-testid="turn-failure-guidance">{{ guidance }}</p>

        <div v-if="open" class="tf-actions mt-3 flex flex-wrap items-center gap-2" data-testid="turn-failure-actions">
          <button
            type="button"
            class="tf-btn tf-btn-primary"
            :disabled="busy"
            :aria-label="t('turnFailure.continueAria')"
            :aria-busy="pending === 'continue' ? 'true' : undefined"
            data-testid="turn-failure-continue"
            @click="onContinue"
          >
            <Icon v-if="pending === 'continue'" icon="heroicons:arrow-path" class="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
            {{ pending === 'continue' ? t('turnFailure.continuing') : t('turnFailure.continue') }}
          </button>
          <button
            type="button"
            class="tf-btn tf-btn-secondary"
            :disabled="busy"
            :aria-label="t('turnFailure.switchModelAria')"
            aria-haspopup="true"
            :aria-expanded="pickerOpen ? 'true' : 'false'"
            data-testid="turn-failure-switch"
            @click="pickerOpen = !pickerOpen"
          >
            {{ t('turnFailure.switchModel') }}
          </button>
        </div>

        <p v-if="refusal" class="mt-2 flex items-start gap-1.5 text-sm font-medium text-red-900 dark:text-red-200" role="status" data-testid="turn-failure-refusal">
          <Icon icon="heroicons:information-circle-20-solid" class="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
          <span>{{ refusal.text }}</span>
        </p>

        <TurnFailureSwitchPicker
          v-if="open && pickerOpen"
          :run-id="runId"
          :segment="segment"
          :submitting="pending === 'switch'"
          @submit="onSwitch"
          @cancel="pickerOpen = false"
        />

        <details v-if="isUsageLimit && segment.message" class="mt-2 text-xs">
          <summary class="cursor-pointer font-medium text-red-700 dark:text-red-400">{{ t('turnFailure.showMessage') }}</summary>
          <pre class="mt-1 overflow-auto whitespace-pre-wrap rounded bg-red-100 p-2 font-mono dark:bg-gray-700"><code>{{ segment.message }}</code></pre>
        </details>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import type { TurnFailureSegment } from '~/types/segments'
import TurnFailureSwitchPicker from '~/components/conversation/TurnFailureSwitchPicker.vue'
import { useLocalization } from '~/composables/useLocalization'
import { localTime } from '~/components/settings/model-routing/availableAgentRuntimesPresentation'
import { failureState, openFailureOf, readingOf, runtimeName, type Launch } from '~/prototype/turn-failure/turnFailureFixture'
import { continueFailedTurn } from '~/prototype/turn-failure/turnFailureSimulation'

const props = defineProps<{ segment: TurnFailureSegment; runId: string }>()
const { t, resolvedLocale } = useLocalization()
const titleId = `tf-title-${props.segment.turnId}`

/** The card of the run's latest failed turn offers Continue and Switch model; an older card keeps its text only. */
const open = computed(() => { void failureState.revision; return openFailureOf(props.runId) === props.segment.turnId })
const pending = computed(() => failureState.pending[props.segment.turnId] ?? null)
const refusal = computed(() => failureState.refusal[props.segment.turnId] ?? null)
const busy = computed(() => Boolean(pending.value))
const pickerOpen = ref(false)
watch(open, (value) => { if (!value) pickerOpen.value = false })

const isUsageLimit = computed(() => props.segment.errorKind === 'usage_limit')

/** The reset time is not stored (DEC-010): it is read from the node's runtime reading when the card is shown. */
const resetAt = computed<string | null>(() => {
  for (const entry of readingOf(props.runId).agentRuntimes as any[]) {
    if (entry.runtime !== props.segment.runtimeKind || !Array.isArray(entry.models)) continue
    const model = entry.models.find((item: any) => item.id === props.segment.llmModelIdentifier)
    if (model?.blocked?.until) return model.blocked.until as string
  }
  return null
})
const resetText = computed(() => isUsageLimit.value && resetAt.value
  ? t('turnFailure.resets', { time: localTime(resetAt.value, String(resolvedLocale.value || 'en')) })
  : '')
const title = computed(() => isUsageLimit.value
  ? t('turnFailure.title.usageLimit', { runtime: runtimeName(props.segment.runtimeKind) })
  : t('turnFailure.title.other'))
const guidance = computed(() => !isUsageLimit.value
  ? t('turnFailure.guidance.other')
  : resetText.value ? t('turnFailure.guidance.usageLimit') : t('turnFailure.guidance.usageLimitLater'))

const onContinue = () => { void continueFailedTurn(props.runId, props.segment.turnId) }
const onSwitch = (launch: Launch) => { void continueFailedTurn(props.runId, props.segment.turnId, launch) }
</script>

<style scoped>
/* Buttons: the product's primary (blue) and secondary (white, grey border) buttons. */
.tf-btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.375rem; border-radius: 0.375rem; padding: 0.375rem 0.75rem; font-size: 0.875rem; line-height: 1.25rem; font-weight: 500; }
.tf-btn:focus { outline: none; }
.tf-btn:focus-visible { box-shadow: 0 0 0 2px #fff, 0 0 0 4px #3b82f6; }
.tf-btn:disabled { cursor: not-allowed; opacity: 0.6; }
.tf-btn-primary { background: #2563eb; color: #fff; }
.tf-btn-primary:hover:not(:disabled) { background: #1d4ed8; }
.tf-btn-secondary { background: #fff; color: #1f2937; border: 1px solid #d1d5db; }
.tf-btn-secondary:hover:not(:disabled) { background: #f9fafb; }
</style>
