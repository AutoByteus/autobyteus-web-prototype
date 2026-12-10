<template>
  <!-- turn-failure-error-and-continue: "Switch model" on the failed turn's card. It looks like Settings' Model row because it is
       the same control: the product's model menu (runtimes, then their models), fed by the node's reading of what can run
       now. A model that cannot run now is shown, not pickable. The suggestion is listed first and preselected. One action:
       Switch and continue. -->
  <div ref="rootEl" class="turn-failure-picker mt-3 scroll-mb-4 rounded-lg border border-gray-200 bg-white p-3 text-gray-800 shadow-sm dark:bg-gray-900 dark:text-gray-100" data-testid="turn-failure-picker">
    <p class="text-sm font-semibold text-gray-900 dark:text-gray-100">{{ t('turnFailure.picker.title') }}</p>

    <div v-if="loading" class="mt-3 flex items-center gap-2 text-sm text-gray-500" role="status" data-testid="turn-failure-picker-loading">
      <Icon icon="heroicons:arrow-path" class="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
      {{ t('turnFailure.picker.loading') }}
    </div>

    <template v-else>
      <p v-if="nothingToPick" class="mt-2 text-sm text-gray-700 dark:text-gray-300" role="status" data-testid="turn-failure-picker-empty">
        {{ t('turnFailure.picker.empty') }}
      </p>

      <template v-else>
        <!-- The same row as Settings: label, then the product's model menu. -->
        <div class="mt-2 flex min-h-[2.25rem] items-center gap-2" data-testid="turn-failure-model-row">
          <span class="w-24 flex-shrink-0 text-[0.8125rem] text-gray-900 dark:text-gray-100">{{ t('runSettings.row.model') }}</span>
          <div class="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 [&>div>button]:max-w-full [&>div]:max-w-full">
            <ChatModelMenu
              :catalog="catalog"
              :suggested="suggestedOption"
              :runtime-kind="selected?.runtimeKind ?? ''"
              :llm-model-identifier="selected?.llmModelIdentifier ?? ''"
              :model-label="selected?.label ?? ''"
              placement="auto"
              align="left"
              :drill-in="true"
              @select="onSelect"
            />
            <span
              v-if="selectedIsSuggested"
              class="flex-shrink-0 rounded-full bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-900/60 dark:text-blue-200"
              data-testid="turn-failure-suggested-chip"
            >{{ t('turnFailure.picker.suggested') }}</span>
          </div>
        </div>
        <p class="mt-1 text-xs text-gray-500" data-testid="turn-failure-picker-explain">{{ t('turnFailure.picker.explain') }}</p>
      </template>

      <div class="mt-3 flex items-center justify-end gap-2">
        <button type="button" class="tf-btn tf-btn-secondary" :disabled="submitting" data-testid="turn-failure-picker-cancel" @click="emit('cancel')">
          {{ t('turnFailure.picker.cancel') }}
        </button>
        <button
          type="button"
          class="tf-btn tf-btn-primary"
          :disabled="!selected || submitting"
          :aria-busy="submitting ? 'true' : undefined"
          data-testid="turn-failure-picker-submit"
          @click="submit"
        >
          <Icon v-if="submitting" icon="heroicons:arrow-path" class="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
          {{ submitting ? t('turnFailure.picker.submitting') : t('turnFailure.picker.submit') }}
        </button>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import ChatModelMenu from '~/components/chat/ChatModelMenu.vue'
import type { ChatModelOption } from '~/composables/chat/useChatModelCatalog'
import type { ChatModelSelection } from '~/stores/chatDraftStore'
import type { TurnFailureSegment } from '~/types/segments'
import { useLocalization } from '~/composables/useLocalization'
import { makeNodeReadingCatalog, optionsOf } from '~/prototype/turn-failure/nodeReadingCatalog'
import { readingOf, runOf, type Launch } from '~/prototype/turn-failure/turnFailureFixture'

const props = defineProps<{ runId: string; segment: TurnFailureSegment; submitting?: boolean }>()
const emit = defineEmits<{ (event: 'submit', launch: Launch): void; (event: 'cancel'): void }>()
const { t, resolvedLocale } = useLocalization()

const context = computed(() => ({
  failed: { runtimeKind: props.segment.runtimeKind, model: props.segment.llmModelIdentifier },
  locale: String(resolvedLocale.value || 'en'),
  t: t as (key: string, params?: Record<string, unknown>) => string,
}))
const report = computed(() => readingOf(props.runId))
const catalog = computed(() => makeNodeReadingCatalog(report.value, context.value))
const options = computed<ChatModelOption[]>(() => optionsOf(report.value, context.value))

// Reading the node's runtimes takes a moment (the product asks the node; reading spends no tokens).
const loading = ref(true)
const rootEl = ref<HTMLElement | null>(null)
let timer: ReturnType<typeof setTimeout> | null = null
/** The form opens inside the chat, below the card's buttons: bring all of it into view, as little scrolling as needed. */
const reveal = async () => {
  await nextTick()
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  rootEl.value?.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' })
}
onMounted(() => {
  void reveal()
  timer = setTimeout(() => { loading.value = false; void reveal() }, 450)
})
onBeforeUnmount(() => { if (timer) clearTimeout(timer) })

const same = (a: { runtimeKind: string; llmModelIdentifier: string }, b: { runtimeKind: string; llmModelIdentifier: string }) =>
  a.runtimeKind === b.runtimeKind && a.llmModelIdentifier === b.llmModelIdentifier

/** The suggestion (REQ-010) is listed first and preselected; it never is the failed model or a blocked one. */
const suggestedOption = computed<ChatModelOption | null>(() => {
  const suggestion = runOf(props.runId)?.suggestion
  if (!suggestion) return null
  const option = options.value.find((item) => same(item, { runtimeKind: suggestion.runtimeKind, llmModelIdentifier: suggestion.model }))
  return option && !option.blocked ? option : null
})
const nothingToPick = computed(() => !options.value.some((option) => !option.blocked))
const selected = ref<ChatModelOption | null>(suggestedOption.value)
const selectedIsSuggested = computed(() => Boolean(selected.value && suggestedOption.value && same(selected.value, suggestedOption.value)))

const onSelect = (value: ChatModelSelection) => {
  const option = options.value.find((item) => same(item, value))
  if (option && !option.blocked) selected.value = option
}
const submit = () => {
  if (selected.value && !selected.value.blocked) emit('submit', { runtimeKind: selected.value.runtimeKind, model: selected.value.llmModelIdentifier })
}
</script>

<style scoped>
.tf-btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.375rem; border-radius: 0.375rem; padding: 0.375rem 0.75rem; font-size: 0.875rem; line-height: 1.25rem; font-weight: 500; }
.tf-btn:focus { outline: none; }
.tf-btn:focus-visible { box-shadow: 0 0 0 2px #fff, 0 0 0 4px #3b82f6; }
.tf-btn:disabled { cursor: not-allowed; opacity: 0.6; }
.tf-btn-primary { background: #2563eb; color: #fff; }
.tf-btn-primary:hover:not(:disabled) { background: #1d4ed8; }
.tf-btn-secondary { background: #fff; color: #1f2937; border: 1px solid #d1d5db; }
.tf-btn-secondary:hover:not(:disabled) { background: #f9fafb; }
</style>
