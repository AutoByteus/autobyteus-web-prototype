<template>
  <div class="h-full flex-1 overflow-auto bg-slate-50" data-testid="evaluation-new-page">
    <div class="w-full max-w-[1040px] px-4 py-5 sm:px-6 lg:px-8">
      <NuxtLink :to="backTarget" class="inline-flex min-h-9 items-center gap-1.5 rounded text-sm font-medium text-slate-600 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="evaluation-new-back"><Icon icon="heroicons:arrow-left" class="h-4 w-4" aria-hidden="true" />{{ base ? base.subject.name : t('evaluations.back') }}</NuxtLink>
      <h1 class="mb-5 mt-4 text-2xl font-semibold tracking-tight text-slate-900">{{ againId ? t('evaluations.again') : t('evaluations.new') }}</h1>

      <!-- Nothing until it is known whether test runs can work here. -->
      <template v-if="engine">
        <!-- Not possible here yet: said first, with the way to fix it. -->
        <section v-if="engine !== 'ready'" class="rounded-xl border border-slate-200 bg-white p-6" role="status" :data-testid="`evaluation-need-${engine}`">
          <h2 class="text-lg font-semibold text-slate-900">{{ t(ENGINE_TITLE[engine]) }}</h2>
          <p class="mt-1.5 max-w-[65ch] text-sm leading-6 text-slate-600">{{ t(engine === 'notHere' ? 'evaluations.need.engineNotHereWhy' : 'evaluations.need.engineWhy') }}</p>
          <NuxtLink to="/settings?section=extensions&extension=computer-engine" class="mt-4 inline-flex rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2" data-testid="evaluation-open-extensions">{{ t('evaluations.need.openExtensions') }}</NuxtLink>
        </section>

        <form v-else class="rounded-xl border border-slate-200 bg-white" novalidate @submit.prevent="submit">
          <div class="space-y-6 p-5 sm:p-6">
            <div>
              <template v-if="base">
                <p class="text-sm font-medium text-slate-700">{{ t('evaluations.form.subject') }}</p>
                <p class="mt-2 flex items-center gap-2.5 text-sm font-medium text-slate-900" data-testid="evaluation-subject-fixed"><EvaluationAvatar :target="base.subject" small />{{ base.subject.name }}</p>
              </template>
              <template v-else>
                <label for="evaluation-subject-field" class="block text-sm font-medium text-slate-700">{{ t('evaluations.form.subject') }}</label>
                <RunTargetSwitcher
                  class="mt-2"
                  field
                  no-orgs
                  field-id="evaluation-subject-field"
                  :name="subject?.name ?? ''"
                  :current-key="subject ? `${subject.kind}:${subject.id}` : ''"
                  :placeholder="t('evaluations.form.subjectPlaceholder')"
                  :invalid="Boolean(subjectError)"
                  :described-by="subjectError ? 'evaluation-subject-error' : undefined"
                  @choose="chooseSubject"
                >
                  <template #field-value><EvaluationAvatar v-if="subject" :target="subject" small /><span class="min-w-0 truncate font-medium text-slate-900">{{ subject?.name }}</span></template>
                </RunTargetSwitcher>
                <p v-if="subjectError" id="evaluation-subject-error" class="mt-2 text-sm text-red-600" role="alert">{{ subjectError }}</p>
              </template>
              <p v-if="missingTools" class="mt-2 text-sm text-slate-600" role="status" data-testid="evaluation-missing-tools">{{ t('evaluations.form.missingTools', { tools: missingTools }) }}</p>
              <!-- This agent's test runs lack a key: nothing else to fill in before that. -->
              <div v-if="missingKeys.length" class="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900" role="status" data-testid="evaluation-need-key">
                <p><span class="font-medium">{{ t('evaluations.need.key', { name: subject!.name, providers: missingKeys.join(t('evaluations.need.and')) }) }}</span> {{ t('evaluations.need.keyWhy') }}</p>
                <NuxtLink to="/settings?section=vault" class="mt-1 inline-flex rounded font-medium text-blue-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="evaluation-open-vault">{{ t('evaluations.need.openVault') }}</NuxtLink>
              </div>
            </div>

            <div>
              <label for="evaluation-question-field" class="block text-sm font-medium text-slate-700">{{ t('evaluations.form.question') }}</label>
              <div class="relative mt-2">
                <textarea
                  id="evaluation-question-field"
                  v-model="question"
                  rows="3"
                  :placeholder="t('evaluations.form.questionPlaceholder')"
                  :aria-invalid="questionError ? 'true' : 'false'"
                  :aria-describedby="questionError ? 'evaluation-question-error' : undefined"
                  class="block w-full resize-y rounded-lg border bg-white py-2.5 pl-3 pr-12 text-sm leading-6 text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2"
                  :class="questionError ? 'border-red-400 focus:ring-red-500/20' : 'border-slate-300 focus:border-blue-500 focus:ring-blue-500/20'"
                  data-testid="evaluation-question-input"
                />
                <div class="absolute bottom-2 right-2"><VoiceInputButton :target="voiceTarget" source="project-description" data-testid="evaluation-voice-button" /></div>
              </div>
              <p v-if="questionError" id="evaluation-question-error" class="mt-2 text-sm text-red-600" role="alert">{{ questionError }}</p>
              <ProjectVoiceStatus :target="voiceTarget" class="mt-3" />
            </div>

            <div v-if="base && versions.length">
              <label for="evaluation-compare-field" class="block text-sm font-medium text-slate-700">{{ t('evaluations.form.compare') }}</label>
              <div class="relative mt-2 max-w-sm">
                <select id="evaluation-compare-field" v-model="compareWithId" class="block min-h-11 w-full appearance-none rounded-lg border border-slate-300 bg-white py-2 pl-3 pr-9 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20" :aria-describedby="compareNote ? 'evaluation-compare-note' : undefined" data-testid="evaluation-compare">
                  <option v-for="version in versions" :key="version.id" :value="version.id">{{ t('evaluations.form.version', { date: version.date }) }}</option>
                  <option value="">{{ t('evaluations.form.compareNone') }}</option>
                </select>
                <Icon icon="heroicons:chevron-down" class="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              </div>
              <p v-if="compareNote" id="evaluation-compare-note" class="mt-2 text-sm leading-6" :class="compared?.copy === 'unreadable' ? 'text-amber-800' : 'text-slate-600'" role="status" data-testid="evaluation-compare-note">{{ compareNote }}</p>
            </div>

            <EvaluatorField ref="evaluatorField" v-model="evaluator" :subject="subject" />
          </div>
          <div class="flex flex-wrap items-center justify-end gap-x-4 gap-y-3 rounded-b-xl border-t border-slate-200 bg-slate-50/50 px-5 py-4 sm:px-6">
            <p v-if="!missingKeys.length" class="mr-auto text-sm text-slate-600" data-testid="evaluation-cost">{{ t('evaluations.form.time') }} {{ t('evaluations.form.cost') }}</p>
            <NuxtLink :to="backTarget" class="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">{{ t('evaluations.form.cancel') }}</NuxtLink>
            <button v-if="!missingKeys.length" type="submit" :disabled="voicePending" class="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-lg bg-blue-600 px-5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-60" data-testid="evaluation-start">{{ t('evaluations.form.start') }}</button>
          </div>
        </form>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { Icon } from '@iconify/vue'
import RunTargetSwitcher, { type RunTargetChoice } from '~/components/run-settings/RunTargetSwitcher.vue'
import VoiceInputButton from '~/components/voiceInput/VoiceInputButton.vue'
import ProjectVoiceStatus from '~/components/projects/ProjectVoiceStatus.vue'
import EvaluationAvatar from './EvaluationAvatar.vue'
import EvaluatorField from './EvaluatorField.vue'
import { useLocalization } from '~/composables/useLocalization'
import { READY_MADE_EVALUATOR, missingToolsOf, type EvaluationTarget } from '~/prototype/evaluations/evaluationsWorld.mjs'
import { useAgentDefinitionStore } from '~/stores/agentDefinitionStore'
import { useAgentTeamDefinitionStore } from '~/stores/agentTeamDefinitionStore'
import { useEvaluationsStore, type EngineReadiness } from '~/stores/evaluationsStore'
import { useVoiceInputStore } from '~/stores/voiceInputStore'
import type { VoiceTranscriptTarget } from '~/types/voiceInput'
import { clockTime, dayOf } from '~/utils/evaluations/evaluationPresentation'
import { mergeTranscriptWithDraft } from '~/utils/voiceInputCapture'

const ENGINE_TITLE = {
  missing: 'evaluations.need.engine', off: 'evaluations.need.engineOff', busy: 'evaluations.need.engineBusy', notHere: 'evaluations.need.engineNotHere',
} as const satisfies Record<Exclude<EngineReadiness, 'ready'>, string>

const props = defineProps<{ againId: string | null; initialQuestion: string }>()
const router = useRouter()
const { t, resolvedLocale: locale } = useLocalization()
const store = useEvaluationsStore()
const { engine } = storeToRefs(store)
const agents = useAgentDefinitionStore()
const teams = useAgentTeamDefinitionStore()

store.refresh()
engine.value = null
const base = props.againId ? store.byId(props.againId) : null
const backTarget = computed(() => (base ? `/evaluations/${base.id}` : '/evaluations'))
const subject = ref<EvaluationTarget | null>(base?.subject ?? null)
const question = ref(base?.question ?? props.initialQuestion)
const evaluator = ref<EvaluationTarget>(base?.evaluator ?? READY_MADE_EVALUATOR)
const evaluatorField = ref<InstanceType<typeof EvaluatorField> | null>(null)
const subjectError = ref('')
const questionError = ref('')
watch(question, (value) => { if (value.trim()) questionError.value = '' })
const missingKeys = computed(() => (subject.value ? store.missingKeysOf(subject.value) : []))

const missingTools = computed(() => (subject.value ? missingToolsOf(subject.value).map((tool) => t(`evaluations.tool.${tool}`)).join(t('evaluations.tool.separator')) : ''))

const chooseSubject = (choice: RunTargetChoice) => {
  const name = choice.kind === 'team' ? teams.agentTeamDefinitions.find((entry) => entry.id === choice.definitionId)?.name : agents.getAgentDefinitionById(choice.definitionId)?.name
  subject.value = { kind: choice.kind === 'team' ? 'team' : 'agent', id: choice.definitionId, name: name ?? '' }
  subjectError.value = ''
  void nextTick(() => document.getElementById('evaluation-question-field')?.focus())
}

/** Again: the versions of this agent that were tested, newest first, each named by its day. */
// A question that names its two versions brings its own comparison.
const tested = base && !base.versions ? store.evaluations.filter((item) => item.subject.id === base.subject.id && item.result && !item.versions && (item.id === base.id || item.copy !== 'unreadable')) : []
const days = tested.map((item) => dayOf(item.startedAt, locale.value))
const versions = tested.map((item, index) => ({ id: item.id, copy: item.copy, date: days.filter((day) => day === days[index]).length > 1 ? `${days[index]}, ${clockTime(item.startedAt, locale.value)}` : days[index]! }))
const compareWithId = ref(base?.result ? base.id : base?.comparedWith?.id ?? '')
const compared = computed(() => versions.find((version) => version.id === compareWithId.value) ?? null)
const compareNote = computed(() => {
  if (compared.value?.copy === 'unreadable') return t('evaluations.form.unreadable', { date: compared.value.date })
  if (compared.value?.copy === 'unchanged') return t('evaluations.form.unchanged', { name: base!.subject.name, date: compared.value.date })
  return ''
})

const voice = useVoiceInputStore()
let alive = true
const voiceTarget: VoiceTranscriptTarget = {
  key: `evaluation-question-${Math.random().toString(36).slice(2)}`,
  isCurrent: () => alive,
  appendTranscript: (transcript) => { if (alive) question.value = mergeTranscriptWithDraft(question.value, transcript) },
}
const voicePending = computed(() => voice.transcriptTarget?.key === voiceTarget.key && (voice.isStarting || voice.isRecording || voice.isTranscribing))
onBeforeUnmount(() => { alive = false; void voice.cancelOperationForTarget(voiceTarget.key) })

const submit = async () => {
  subjectError.value = subject.value ? '' : t('evaluations.form.subjectRequired')
  questionError.value = question.value.trim() ? '' : t('evaluations.form.questionRequired')
  if (subjectError.value || questionError.value) {
    await nextTick()
    document.getElementById(subjectError.value ? 'evaluation-subject-field' : 'evaluation-question-field')?.focus()
    return
  }
  if (!(await evaluatorField.value?.check())) return
  const id = store.start({
    subject: subject.value!, question: question.value.trim(), evaluator: evaluator.value,
    compareWithId: compared.value?.copy === 'changed' ? compared.value.id : null,
  })
  // Back leads to the list, not to a filled form.
  await router.replace(`/evaluations/${id}`)
}
// While the Computer Engine is being installed, the form appears by itself when it is ready.
let engineTimer: ReturnType<typeof setInterval> | null = null
onMounted(() => {
  void store.checkEngine()
  engineTimer = setInterval(() => { if (engine.value === 'busy') void store.checkEngine() }, 2000)
})
onBeforeUnmount(() => { if (engineTimer) clearInterval(engineTimer) })
</script>
