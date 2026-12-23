<template>
  <div class="h-full flex-1 overflow-auto bg-slate-50" data-testid="evaluation-page">
    <div class="w-full max-w-[1040px] px-4 py-5 sm:px-6 lg:px-8">
      <NuxtLink to="/evaluations" class="inline-flex min-h-9 items-center gap-1.5 rounded text-sm font-medium text-slate-600 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="evaluation-back"><Icon icon="heroicons:arrow-left" class="h-4 w-4" aria-hidden="true" />{{ t('evaluations.back') }}</NuxtLink>

      <div v-if="!item" class="mt-5 rounded-xl border border-slate-200 bg-white p-6" role="status" data-testid="evaluation-missing"><h1 class="text-lg font-semibold text-slate-900">{{ t('evaluations.missing.title') }}</h1></div>

      <template v-else>
        <header class="mt-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div class="flex min-w-0 gap-3.5">
            <EvaluationAvatar :target="item.subject" class="mt-0.5" />
            <div class="min-w-0">
              <h1 class="flex items-center gap-2 break-words text-2xl font-semibold tracking-tight text-slate-900" data-testid="evaluation-subject">
                {{ item.subject.name }}
                <Icon v-if="item.subjectDeleted" icon="heroicons:information-circle" class="h-5 w-5 text-slate-400" role="img" :aria-label="t('evaluations.detail.subjectDeleted')" :title="t('evaluations.detail.subjectDeleted')" />
              </h1>
              <p class="mt-1 whitespace-pre-line break-words text-base leading-6 text-slate-700" data-testid="evaluation-question">{{ item.question }}</p>
            </div>
          </div>
          <div class="flex flex-shrink-0 gap-2">
            <button v-if="working" type="button" :class="plainButton" data-testid="evaluation-stop" @click="dialog = 'stop'">{{ t('evaluations.stop') }}</button>
            <template v-else>
              <NuxtLink v-if="!item.subjectDeleted" :to="`/evaluations/new?again=${item.id}`" :class="plainButton" data-testid="evaluation-again">{{ t('evaluations.again') }}</NuxtLink>
              <button type="button" class="rounded-md border border-red-200 bg-white px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1" data-testid="evaluation-delete" @click="dialog = 'delete'">{{ t('evaluations.delete') }}</button>
            </template>
          </div>
        </header>

        <!-- The key fact first: the verdict, the question to answer, or where the evaluation is. -->
        <section class="mt-5 rounded-xl border bg-white p-5 sm:p-6" :class="item.state === 'waiting' ? 'border-amber-300' : 'border-slate-200'" aria-live="polite" :data-testid="`evaluation-summary-${item.state}`">
          <template v-if="item.result">
            <h2 class="flex flex-wrap items-baseline gap-x-2.5">
              <span class="text-2xl font-semibold" :class="verdictTextClass(item.result.verdict)" data-testid="evaluation-verdict-word">{{ t(`evaluations.verdict.${item.result.verdict}`) }}</span>
              <component :is="item.comparedWith?.id ? NuxtLink : 'span'" v-if="names" :to="item.comparedWith?.id ? `/evaluations/${item.comparedWith.id}` : undefined" class="min-w-0 break-words text-sm font-normal text-slate-600" :class="item.comparedWith?.id ? 'hover:underline' : ''" data-testid="evaluation-compared">{{ item.versions ? t('evaluations.detail.comparedNamed', names) : t('evaluations.detail.compared', { date: names.before }) }}</component>
            </h2>
            <p class="mt-2 max-w-[75ch] text-base leading-7 text-slate-800" data-testid="evaluation-why">{{ item.result.why }}</p>
          </template>
          <template v-else-if="item.state === 'waiting'">
            <h2 class="text-lg font-semibold text-slate-900">{{ t('evaluations.state.waiting') }}</h2>
            <p class="mt-2 max-w-[75ch] text-base leading-7 text-slate-800">{{ item.ask }}</p>
            <NuxtLink :to="conversationRoute" class="mt-4 inline-flex rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2" data-testid="evaluation-answer">{{ t('evaluations.detail.answer') }}</NuxtLink>
          </template>
          <template v-else-if="item.state === 'running'">
            <h2 class="flex items-center gap-2 text-lg font-semibold text-slate-900"><StatusDot status="running" />{{ stepText }}</h2>
          </template>
          <template v-else>
            <h2 class="text-lg font-semibold text-slate-900">{{ t(`evaluations.state.${item.state}`) }}</h2>
            <p class="mt-1 max-w-[75ch] text-base leading-7 text-slate-700">{{ reason }}</p>
            <NuxtLink v-if="item.failure === 'computers_full'" to="/settings?section=extensions&extension=computer-engine" class="mt-2 inline-flex rounded text-sm font-medium text-blue-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="evaluation-fix">{{ t('evaluations.detail.manageComputers') }}</NuxtLink>
          </template>
          <p class="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-500" data-testid="evaluation-facts">
            <span>{{ item.state === 'running' ? t('evaluations.detail.since', { time: sinceOf(item.startedAt, locale) }) : whenOf(item.startedAt, locale, t) }}</span>
            <!-- Named only when the user chose another than the ready-made one. -->
            <template v-if="item.evaluator.id !== READY_MADE_EVALUATOR.id">
              <span aria-hidden="true">·</span>
              <span>{{ t('evaluations.detail.by', { name: item.evaluator.name }) }}</span>
            </template>
            <template v-if="item.state !== 'waiting'">
              <span aria-hidden="true">·</span>
              <NuxtLink :to="conversationRoute" class="rounded font-medium text-blue-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="evaluation-conversation">{{ t('evaluations.detail.conversation') }}</NuxtLink>
            </template>
          </p>
        </section>

        <section v-if="item.runs.length" class="mt-7" aria-labelledby="evaluation-runs-heading">
          <div class="mb-2.5 flex items-baseline gap-2">
            <h2 id="evaluation-runs-heading" class="text-sm font-semibold text-slate-800">{{ t('evaluations.detail.runs') }}</h2>
            <!-- The model once; a team's different ones on hover and in an opened run. -->
            <span class="text-xs text-slate-500" :title="modelsText || undefined" data-testid="evaluation-models">{{ modelsText ? t('evaluations.detail.models', { count: modelCount }) : item.models[0]?.model }}</span>
          </div>
          <ul class="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <EvaluationTestRun v-for="run in item.runs" :key="run.index" :run="run" :open="openRuns.has(run.index)" :live="working" :labels="labels" :models="modelsText" @toggle="toggleRun(run.index)" />
          </ul>
        </section>

        <template v-if="item.result">
          <section class="mt-7" aria-labelledby="evaluation-checks-heading">
            <div class="mb-2.5 flex items-end gap-3 pr-4 sm:pr-5">
              <h2 id="evaluation-checks-heading" class="flex-1 text-sm font-semibold text-slate-800">{{ t('evaluations.detail.checks') }}</h2>
              <template v-if="names"><span v-for="name in [names.before, names.now]" :key="name" class="line-clamp-2 w-24 flex-shrink-0 break-all text-xs font-medium text-slate-500" :title="name">{{ name }}</span></template>
            </div>
            <ul class="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 bg-white">
              <li v-for="(check, index) in item.result.checks" :key="index" :data-testid="`evaluation-check-${index}`">
                <button type="button" class="flex w-full items-center gap-3 px-4 py-3.5 text-left hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 sm:px-5" :aria-expanded="openChecks.has(index) ? 'true' : 'false'" @click="toggle(openChecks, index)">
                  <Icon icon="heroicons:chevron-right" class="h-4 w-4 flex-shrink-0 text-slate-400 transition-transform motion-reduce:transition-none" :class="openChecks.has(index) ? 'rotate-90' : ''" aria-hidden="true" />
                  <span class="min-w-0 flex-1 text-sm text-slate-900">{{ check.text }}</span>
                  <span v-for="(mark, column) in marksOf(check)" :key="column" class="inline-flex w-24 flex-shrink-0 items-center gap-1 text-xs font-medium text-slate-700">
                    <Icon :icon="MARKS[mark].icon" class="h-4 w-4 flex-shrink-0" :class="MARKS[mark].class" aria-hidden="true" />{{ t(`evaluations.mark.${mark}`) }}
                  </span>
                </button>
                <p v-if="openChecks.has(index)" class="max-w-[80ch] px-4 pb-4 text-sm leading-6 text-slate-700 sm:pl-12 sm:pr-5">
                  {{ check.evidence }}
                  <button type="button" class="ml-1 whitespace-nowrap rounded font-medium text-blue-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" @click="showRun(check.run)">{{ t('evaluations.detail.seeRun', { number: check.run + 1 }) }}</button>
                </p>
              </li>
            </ul>
          </section>

          <section v-if="item.result.untested.length" class="mt-7" aria-labelledby="evaluation-untested-heading" data-testid="evaluation-untested">
            <h2 id="evaluation-untested-heading" class="mb-2 text-sm font-semibold text-slate-800">{{ t('evaluations.detail.untested') }}</h2>
            <ul class="list-disc space-y-1 pl-5 text-sm leading-6 text-slate-700"><li v-for="entry in item.result.untested" :key="entry">{{ entry }}</li></ul>
          </section>
        </template>
      </template>
    </div>

    <ProjectDialogFrame v-if="dialog && item" :title="t(`evaluations.${dialog}Dialog.title`)" :test-id="`evaluation-${dialog}-dialog`" @close="dialog = null">
      <p class="text-sm leading-6 text-slate-700">{{ t(`evaluations.${dialog}Dialog.text`, { name: item.subject.name }) }}</p>
      <template #actions>
        <button type="button" data-dialog-initial-focus :class="plainButton" @click="dialog = null">{{ t('evaluations.cancel') }}</button>
        <button type="button" class="rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1" data-testid="evaluation-dialog-confirm" @click="confirm">{{ t(`evaluations.${dialog}`) }}</button>
      </template>
    </ProjectDialogFrame>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, reactive, ref, resolveComponent, watch } from 'vue'
import { useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import StatusDot from '~/components/workspace/common/StatusDot.vue'
import ProjectDialogFrame from '~/components/projects/ProjectDialogFrame.vue'
import EvaluationAvatar from './EvaluationAvatar.vue'
import EvaluationTestRun from './EvaluationTestRun.vue'
import { useEvaluationsStore } from '~/stores/evaluationsStore'
import { useLocalization } from '~/composables/useLocalization'
import { READY_MADE_EVALUATOR, type EvaluationCheck } from '~/prototype/evaluations/evaluationsWorld.mjs'
import { MARKS, sinceOf, verdictTextClass, versionNames, whenOf } from '~/utils/evaluations/evaluationPresentation'

const props = defineProps<{ evaluationId: string }>()
const NuxtLink = resolveComponent('NuxtLink')
const { t, resolvedLocale: locale } = useLocalization()
const store = useEvaluationsStore()
const router = useRouter()

const item = computed(() => store.byId(props.evaluationId))
const working = computed(() => item.value?.state === 'running' || item.value?.state === 'waiting')
const names = computed(() => (item.value?.comparedWith || item.value?.versions ? versionNames(item.value, locale.value) : null))
const labels = computed(() => (!names.value || item.value?.versions ? names.value
  : { before: t('evaluations.detail.version', { date: names.value.before }), now: t('evaluations.detail.version', { date: names.value.now }) }))
const modelCount = computed(() => new Set(item.value?.models.map((entry) => entry.model)).size)
const modelsText = computed(() => (modelCount.value > 1 ? item.value!.models.map((entry) => `${entry.member}: ${entry.model}`).join(' · ') : ''))
const stepText = computed(() => (item.value?.step === 'testing'
  ? t('evaluations.detail.testing', { done: item.value.done, total: item.value.total })
  : t(item.value?.step === 'judging' ? 'evaluations.detail.judging' : 'evaluations.detail.preparing')))
const reason = computed(() => {
  if (!item.value) return ''
  if (item.value.state === 'failed') return t(`evaluations.detail.failed.${item.value.failure}` as any)
  return item.value.done ? t('evaluations.detail.stoppedReason', { done: item.value.done, total: item.value.runs.length }) : t('evaluations.detail.stoppedEarly')
})
const marksOf = (check: EvaluationCheck) => (names.value ? [check.before!, check.now!] : [check.result!])

const openRuns = reactive(new Set<number>())
const openChecks = reactive(new Set<number>())
const toggle = (set: Set<number>, index: number) => { if (!set.delete(index)) set.add(index) }
const toggleRun = (index: number) => toggle(openRuns, index)
const showRun = async (index: number) => {
  openRuns.add(index)
  await nextTick()
  const row = document.getElementById(`evaluation-run-${index}`)
  row?.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  row?.querySelector('button')?.focus({ preventScroll: true })
}
watch(() => props.evaluationId, () => { openRuns.clear(); openChecks.clear() })

const plainButton = 'rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1'
const dialog = ref<'stop' | 'delete' | null>(null)
const confirm = async () => {
  const action = dialog.value
  dialog.value = null
  if (action === 'stop') store.stop(props.evaluationId)
  if (action === 'delete') { await router.push('/evaluations'); store.remove(props.evaluationId) }
}
const conversationRoute = computed(() => `/evaluations/${props.evaluationId}/conversation`)
onMounted(() => store.refresh())
</script>
