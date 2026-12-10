<template>
  <!-- turn-failure-error-and-continue: "Switch model" on the failed turn's card. The node's runtimes and their models, from
       the same reading Settings → Agent Runtimes shows; the suggestion first and preselected; a model that cannot run now
       is shown, not pickable. One action: Switch and continue. -->
  <div ref="rootEl" class="turn-failure-picker mt-3 scroll-mb-4 rounded-md border border-red-200 bg-white p-3 text-gray-800 shadow-sm dark:bg-gray-900 dark:text-gray-100" data-testid="turn-failure-picker">
    <p class="text-sm font-semibold text-gray-900 dark:text-gray-100">{{ t('turnFailure.picker.title') }}</p>

    <div v-if="loading" class="mt-3 flex items-center gap-2 text-sm text-gray-500" role="status" data-testid="turn-failure-picker-loading">
      <Icon icon="heroicons:arrow-path" class="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
      {{ t('turnFailure.picker.loading') }}
    </div>

    <template v-else>
      <p v-if="nothingToPick" class="mt-2 text-sm text-gray-700 dark:text-gray-300" role="status" data-testid="turn-failure-picker-empty">
        {{ t('turnFailure.picker.empty') }}
      </p>

      <div class="tf-picker-list mt-2 max-h-[28rem] overflow-y-auto pr-1" role="radiogroup" :aria-label="t('turnFailure.picker.groupAria')">
        <div v-for="group in groups" :key="group.key" class="tf-picker-group">
          <p class="mb-0.5 mt-3 text-xs font-semibold uppercase tracking-wide text-gray-500 first:mt-0" :data-testid="`turn-failure-group-${group.key}`">{{ group.label }}</p>
          <label
            v-for="option in group.options"
            :key="option.key"
            class="tf-picker-row flex items-center gap-3 rounded-md px-2 py-1.5"
            :class="option.selectable ? 'cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800' : 'cursor-not-allowed'"
            :data-testid="`turn-failure-option`"
            :data-option="option.key"
            :data-selectable="option.selectable ? 'true' : 'false'"
          >
            <input
              type="radio"
              class="h-4 w-4 flex-shrink-0 accent-blue-600"
              name="turn-failure-model"
              :value="option.key"
              :checked="selected === option.key"
              :disabled="!option.selectable || submitting"
              @change="selected = option.key"
            />
            <span class="min-w-0 flex-1">
              <span class="block break-words text-sm" :class="option.selectable ? 'text-gray-900 dark:text-gray-100' : 'text-gray-500'">{{ option.modelName }}</span>
              <span v-if="option.hint" class="block text-xs" :class="option.hintTone" :data-testid="option.hintTestid">{{ option.hint }}</span>
            </span>
          </label>
        </div>
      </div>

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
import type { TurnFailureSegment } from '~/types/segments'
import { useLocalization } from '~/composables/useLocalization'
import { localTime } from '~/components/settings/model-routing/availableAgentRuntimesPresentation'
import { readingOf, runOf, type Launch } from '~/prototype/turn-failure/turnFailureFixture'

const props = defineProps<{ runId: string; segment: TurnFailureSegment; submitting?: boolean }>()
const emit = defineEmits<{ (event: 'submit', launch: Launch): void; (event: 'cancel'): void }>()
const { t, resolvedLocale } = useLocalization()
const locale = computed(() => String(resolvedLocale.value || 'en'))

type Option = {
  key: string; runtimeKind: string; runtimeName: string; modelId: string; modelName: string
  selectable: boolean; hint: string; hintTone: string; hintTestid: string
}
type Group = { key: string; label: string; options: Option[] }

// Reading the node's runtimes takes a moment (the product asks the node; reading spends no tokens).
const loading = ref(true)
const rootEl = ref<HTMLElement | null>(null)
let timer: ReturnType<typeof setTimeout> | null = null
/** The picker opens inside the chat, below the card's buttons: bring all of it into view, as little scrolling as needed. */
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

const optionsAll = computed<Option[]>(() => {
  const out: Option[] = []
  for (const entry of readingOf(props.runId).agentRuntimes as any[]) {
    const pools: Array<{ models: any[]; provider?: string }> = entry.runtime === 'autobyteus'
      ? (entry.providers ?? []).map((provider: any) => ({ models: Array.isArray(provider.models) ? provider.models : [], provider: provider.provider }))
      : [{ models: Array.isArray(entry.models) ? entry.models : [] }]
    for (const pool of pools) {
      for (const model of pool.models) {
        const failedHere = entry.runtime === props.segment.runtimeKind && model.id === props.segment.llmModelIdentifier
        const blocked = model.blocked as { until: string | null } | undefined
        const selectable = !blocked && !failedHere
        out.push({
          key: `${entry.runtime}::${model.id}`, runtimeKind: entry.runtime, runtimeName: entry.name, modelId: model.id, modelName: model.name,
          selectable,
          hint: blocked
            ? (blocked.until ? t('turnFailure.picker.blockedUntil', { time: localTime(blocked.until, locale.value) }) : t('turnFailure.picker.blocked'))
            : failedHere ? t('turnFailure.picker.failedHere') : (pool.provider ?? ''),
          hintTone: blocked ? 'text-amber-700' : 'text-gray-500',
          hintTestid: blocked ? 'turn-failure-option-blocked' : 'turn-failure-option-hint',
        })
      }
    }
  }
  return out
})

/** The suggestion (REQ-010) is shown first and preselected; it never is the failed model or a blocked one. */
const suggestedKey = computed<string | null>(() => {
  const suggestion = runOf(props.runId)?.suggestion
  const key = suggestion ? `${suggestion.runtimeKind}::${suggestion.model}` : null
  return key && optionsAll.value.some((option) => option.key === key && option.selectable) ? key : null
})

const groups = computed<Group[]>(() => {
  const list: Group[] = []
  const suggested = optionsAll.value.find((option) => option.key === suggestedKey.value)
  if (suggested) list.push({ key: 'suggested', label: t('turnFailure.picker.suggested'), options: [{ ...suggested, hint: suggested.runtimeName, hintTone: 'text-gray-500', hintTestid: 'turn-failure-option-hint' }] })
  for (const option of optionsAll.value) {
    if (option.key === suggestedKey.value) continue
    let group = list.find((item) => item.key === option.runtimeKind)
    if (!group) { group = { key: option.runtimeKind, label: option.runtimeName, options: [] }; list.push(group) }
    group.options.push(option)
  }
  return list
})

const nothingToPick = computed(() => !optionsAll.value.some((option) => option.selectable))
const selected = ref<string | null>(suggestedKey.value)

const submit = () => {
  const option = optionsAll.value.find((item) => item.key === selected.value && item.selectable)
  if (option) emit('submit', { runtimeKind: option.runtimeKind, model: option.modelId })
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
