<template>
  <li :id="`evaluation-run-${run.index}`" :data-testid="`evaluation-run-${run.index}`" :data-state="run.state">
    <component
      :is="run.state === 'done' ? 'button' : 'div'"
      :type="run.state === 'done' ? 'button' : undefined"
      :aria-expanded="run.state === 'done' ? (open ? 'true' : 'false') : undefined"
      class="flex w-full items-center gap-3 px-4 py-3.5 text-left sm:px-5"
      :class="run.state === 'done' ? 'hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500' : ''"
      @click="run.state === 'done' && emit('toggle')"
    >
      <Icon v-if="run.state === 'done'" icon="heroicons:chevron-right" class="h-4 w-4 flex-shrink-0 text-slate-400 transition-transform motion-reduce:transition-none" :class="open ? 'rotate-90' : ''" aria-hidden="true" />
      <span v-else class="h-4 w-4 flex-shrink-0" aria-hidden="true" />
      <span class="min-w-0 flex-1 text-sm" :class="[open ? '' : 'line-clamp-2', run.state === 'done' || run.state === 'running' || run.state === 'waiting' ? 'text-slate-900' : 'text-slate-500']">{{ run.request }}</span>
      <Icon v-if="run.state === 'done' && live" icon="heroicons:check-20-solid" class="h-4 w-4 flex-shrink-0 text-emerald-600" :aria-label="t('evaluations.mark.met')" />
      <span v-else-if="run.state !== 'done'" class="inline-flex flex-shrink-0 items-center gap-1.5 text-xs font-medium" :class="run.state === 'running' ? 'text-blue-700' : 'text-slate-500'">
        <StatusDot v-if="run.state === 'running'" status="running" />
        {{ t(`evaluations.detail.run.${run.state}`) }}
      </span>
    </component>

    <div v-if="open && run.state === 'done'" class="px-4 pb-5 sm:pl-12 sm:pr-5">
      <div class="grid gap-3" :class="labels ? 'lg:grid-cols-2' : ''">
        <section v-for="side in sides" :key="side.key" class="min-w-0" :aria-label="side.label" :data-testid="`evaluation-output-${side.key}`">
          <h3 class="mb-1.5 flex flex-wrap items-baseline gap-x-2 text-xs font-medium text-slate-600">
            <span class="min-w-0 break-all">{{ side.label }}</span><span v-if="run.file" class="font-normal text-slate-500">{{ run.file }}</span>
          </h3>
          <div class="relative rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
            <div :ref="(el) => measure(side.key, el as HTMLElement | null)" class="evaluation-output overflow-hidden" :class="all[side.key] ? '' : 'max-h-80'">
              <MarkdownRenderer :content="side.text" />
            </div>
            <div v-if="long[side.key] && !all[side.key]" class="absolute inset-x-px bottom-px flex justify-center rounded-b-lg bg-gradient-to-t from-slate-50 via-slate-50 to-transparent pb-2 pt-10">
              <button type="button" class="rounded-md border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" @click="all[side.key] = true">{{ t('evaluations.detail.showAll') }}</button>
            </div>
          </div>
        </section>
      </div>
      <p v-if="models" class="mt-2.5 text-xs text-slate-500" data-testid="evaluation-run-models">{{ models }}</p>
    </div>
  </li>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue'
import { Icon } from '@iconify/vue'
import StatusDot from '~/components/workspace/common/StatusDot.vue'
import MarkdownRenderer from '~/components/conversation/segments/renderer/MarkdownRenderer.vue'
import { useLocalization } from '~/composables/useLocalization'
import type { EvaluationRun } from '~/prototype/evaluations/evaluationsWorld.mjs'

const props = defineProps<{
  run: EvaluationRun
  open: boolean
  /** While the evaluation runs, a finished test run is ticked. */
  live: boolean
  /** Two versions: the heading of each output. */
  labels: { before: string; now: string } | null
  /** The members' models when they differ. */
  models: string
}>()
const emit = defineEmits<{ (event: 'toggle'): void }>()
const { t } = useLocalization()

const sides = computed(() => (props.labels
  ? [{ key: 'before', label: props.labels.before, text: props.run.before ?? '' }, { key: 'now', label: props.labels.now, text: props.run.output }]
  : [{ key: 'now', label: t('evaluations.detail.output'), text: props.run.output }]))
const all = reactive<Record<string, boolean>>({})
const long = reactive<Record<string, boolean>>({})
const measure = (key: string, el: HTMLElement | null) => {
  if (el && long[key] === undefined) requestAnimationFrame(() => { long[key] = el.scrollHeight > el.clientHeight + 8 })
}
</script>

<style scoped>
/* An output is read inside a row of the page: the renderer's article sizes would be louder than the verdict. */
.evaluation-output :deep(.prose) { font-size: 0.875rem; line-height: 1.5rem; }
.evaluation-output :deep(.prose :is(h1, h2, h3)) { margin: 0.875rem 0 0.375rem; font-size: 0.9375rem; line-height: 1.5rem; font-weight: 600; }
.evaluation-output :deep(.prose h1) { font-size: 1.0625rem; }
.evaluation-output :deep(.prose :is(p, ul, ol, pre)) { margin: 0.5rem 0; }
.evaluation-output :deep(.prose li) { margin: 0.125rem 0; }
.evaluation-output :deep(.prose > :first-child) { margin-top: 0; }
.evaluation-output :deep(.prose > :last-child) { margin-bottom: 0; }
</style>
