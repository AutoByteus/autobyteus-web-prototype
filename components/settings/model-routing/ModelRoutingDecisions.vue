<template>
  <!--
    model-routing-telemetry-314 (design): one list, newest first, of every Model Router request (delegation starts and usage
    limits): who asked and why, the router's answer, failure or cancel. Only the router's work; a row opens in place.
  -->
  <section class="" data-testid="model-routing-decisions" :aria-label="t('settings.modelRouting.decisions.title')">
    <p v-if="loaded && status && !status.enabled && hasAny" class="mb-4 mt-4 text-sm text-gray-500" data-testid="model-routing-decisions-off-note">{{ t('settings.modelRouting.decisions.offNote') }}</p>

    <p v-if="loadError" class="mt-4 text-sm text-red-600" role="alert" data-testid="model-routing-decisions-error">{{ loadError }}</p>

    <!-- Empty -->
    <div v-if="loaded && !entries.length && !filtered" class="mt-5 rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center" data-testid="model-routing-decisions-empty">
      <p class="text-sm font-medium text-gray-700">{{ status?.enabled ? t('settings.modelRouting.decisions.emptyOn') : t('settings.modelRouting.decisions.emptyOff') }}</p>
      <p class="mx-auto mt-1 max-w-xl text-sm text-gray-500">{{ status?.enabled ? t('settings.modelRouting.decisions.emptyOnHint') : t('settings.modelRouting.decisions.emptyOffHint') }}</p>
      <button v-if="!status?.enabled" type="button" class="mt-3 text-sm font-medium text-blue-700 hover:text-blue-800" @click="emit('show-setup')">{{ t('settings.modelRouting.status.goToSetup') }}</button>
    </div>

    <div v-else-if="loaded && !entries.length" class="mt-5 rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center" data-testid="model-routing-decisions-no-match">
      <p class="text-sm text-gray-600">{{ t('settings.modelRouting.decisions.noMatch') }}</p>
      <button type="button" class="mt-2 text-sm font-medium text-blue-700 hover:text-blue-800" @click="clearFilters">{{ t('settings.modelRouting.decisions.clearFilters') }}</button>
    </div>

    <template v-else-if="entries.length">
      <ul class="-mt-2 divide-y divide-slate-100" data-testid="model-routing-decisions-list" :aria-label="t('settings.modelRouting.decisions.title')">
        <li
          v-for="entry in views"
          :id="`request-${entry.id}`"
          :key="entry.id"
          class="transition-colors"
          :class="entry.id === focusedId ? '-mx-3 rounded-xl bg-blue-50/60 px-3 ring-1 ring-blue-200' : ''"
          :data-testid="`model-routing-entry-${entry.id}`"
          :data-kind="entry.kind"
          :data-outcome="entry.outcome"
        >
          <!-- Closed: one line to scan; who asked and why, the answer / failure / cancel; the time at the right -->
          <button
            type="button"
            class="grid w-full grid-cols-[1.25rem_minmax(0,1fr)_auto_1rem] items-start gap-x-3 py-2.5 text-left text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
            :aria-expanded="entry.opens ? isOpen(entry.id) : undefined"
            :aria-controls="entry.opens ? `request-detail-${entry.id}` : undefined"
            :class="entry.opens ? '' : 'cursor-default'"
            data-testid="model-routing-entry-toggle"
            @click="entry.opens && toggle(entry.id)"
          >
            <span class="flex h-5 items-center justify-center" :title="t(`settings.modelRouting.decisions.outcome.${entry.outcome}`)">
              <Icon v-if="entry.outcome === 'answered'" icon="heroicons:check-circle-20-solid" class="h-4 w-4 text-green-600" aria-hidden="true" />
              <Icon v-else-if="entry.outcome === 'failed'" icon="heroicons:exclamation-triangle-20-solid" class="h-[18px] w-[18px] text-amber-500" aria-hidden="true" />
              <Icon v-else icon="heroicons:minus-circle-20-solid" class="h-4 w-4 text-gray-400" aria-hidden="true" />
              <span class="sr-only">{{ t(`settings.modelRouting.decisions.outcome.${entry.outcome}`) }}</span>
            </span>
            <span class="min-w-0 break-words leading-5" data-testid="model-routing-entry-summary">
              <template v-for="(part, index) in entry.line" :key="index"><span><span v-if="index && part.lead !== '→ '" class="text-gray-300"> · </span><template v-else-if="index">{{ ' ' }}</template><span :class="part.class" :title="part.title">{{ part.lead }}<span v-if="part.squares?.length" class="mr-1 inline-flex gap-0.5 align-[-1px]" aria-hidden="true"><span v-for="runtime in part.squares" :key="runtime" class="inline-block h-2.5 w-2.5 rounded-[3px]" :style="{ backgroundColor: runtimeColor(runtime) }"></span></span>{{ part.text }}</span></span></template>
            </span>
            <span class="whitespace-nowrap text-gray-400" :title="entry.fullTime">{{ entry.time }}</span>
            <Icon v-if="entry.opens" icon="heroicons:chevron-right-20-solid" class="mt-0.5 h-4 w-4 text-gray-400 transition-transform" :class="isOpen(entry.id) ? 'rotate-90' : ''" aria-hidden="true" />
            <span v-else aria-hidden="true"></span>
          </button>

          <!-- Open: the router's proposals (or the failure's detail), then its conversation -->
          <div v-if="entry.opens && isOpen(entry.id)" :id="`request-detail-${entry.id}`" class="space-y-1 pb-3 pl-8 pr-7 text-sm" data-testid="model-routing-entry-detail">
            <p v-if="entry.task?.title" class="text-gray-500">{{ entry.task.title }}</p>
            <div v-for="(line, index) in entry.detail" :key="index">
              <p class="break-words" :class="line.class ?? 'text-gray-800'">
                <span v-if="line.lead">{{ line.lead }}</span>
                <span v-if="line.launch" class="whitespace-nowrap"><span class="mx-1 inline-block h-2.5 w-2.5 rounded-[3px] align-[-1px]" :style="{ backgroundColor: runtimeColor(line.launch.runtimeKind) }" aria-hidden="true"></span><span class="font-medium">{{ names.modelLabel(line.launch.runtimeKind, line.launch.llmModelIdentifier) }}</span></span>
                <span v-if="line.launch" class="ml-1 text-gray-400">{{ names.runtimeName(line.launch.runtimeKind) }}</span>
                <span v-if="line.tail" class="ml-1 text-gray-500">{{ line.tail }}</span>
              </p>
              <p v-if="line.note" class="break-words text-gray-500">{{ line.note }}</p>
            </div>
            <p v-if="entry.routerRunId || entry.answeredIn" class="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1">
              <button v-if="entry.routerRunId" type="button" class="inline-flex items-center gap-1 whitespace-nowrap font-medium text-blue-700 hover:text-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1" data-testid="model-routing-entry-open-router" @click="openRun(entry.routerRunId)">
                {{ t('settings.modelRouting.decisions.openRouterConversation') }}<Icon icon="heroicons:arrow-top-right-on-square" class="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span v-if="entry.answeredIn" class="text-gray-500" data-testid="model-routing-entry-answered-in">{{ entry.answeredIn }}</span>
            </p>
          </div>
        </li>
      </ul>
      <div v-if="nextBefore" class="mt-4 flex items-center justify-end gap-3 text-sm text-gray-500">
        <button type="button" :disabled="loading" class="inline-flex min-h-9 items-center rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1" data-testid="model-routing-decisions-more" @click="loadPage()">{{ t('settings.modelRouting.decisions.showMore') }}</button>
      </div>
    </template>
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref, shallowRef, watch } from 'vue'
import { useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import { getApolloClient } from '~/utils/apolloClient'
import { useWindowNodeContextStore } from '~/stores/windowNodeContextStore'
import { ModelRoutingRequestsQuery } from '~/graphql/queries/modelRoutingQueries'
import { buildAgentRunChatRoute } from '~/services/workspace/workspaceNavigationService'
import type { DecisionEntry, DecisionEntryPage, Launch, ModelRoutingStatus } from '~/types/modelRouting'
import {
  compactTime, decisionTime, durationText, failureExtra, failureShort, runtimeColor, thinkingText,
} from './modelRoutingPresentation'
import { useModelRoutingNames } from './modelRoutingNames'

const props = defineProps<{ status: ModelRoutingStatus | null; focusRequest?: string | null; kind: string; outcome: string }>()
const emit = defineEmits<{
  (event: 'show-setup'): void
  (event: 'update:kind', value: string): void
  (event: 'update:outcome', value: string): void
  (event: 'loaded', hasDecisions: boolean): void
}>()
const { t, resolvedLocale } = useLocalization()
const router = useRouter()
const node = useWindowNodeContextStore()
const locale = computed(() => String(resolvedLocale.value || 'en'))

const PAGE = 12
/** "See" reads at most this many pages to find its row. */
const FOCUS_PAGES = 12

const entries = shallowRef<readonly DecisionEntry[]>([])
/** SR-011: the next page's cursor; null at the end ("Show more" hidden). No totals. */
const nextBefore = ref<string | null>(null)
const filtered = computed(() => Boolean(props.kind || props.outcome))
/** Anything recorded at all: an unfiltered first page with a row (a filter is only offered when there is). */
const hasAny = ref(false)
const loaded = ref(false)
const loading = ref(false)
const loadError = ref('')

const names = useModelRoutingNames(() => [...new Set(entries.value.flatMap((entry) => [
  entry.usageFrom?.runtimeKind ?? '', ...entry.choices.map((choice) => choice.runtimeKind),
].filter(Boolean)))])

/** Each reload starts a new generation; a page that answers for an older one is dropped (filters changed meanwhile). */
let generation = 0
const loadPage = async (): Promise<number> => {
  const mine = generation
  loading.value = true
  loadError.value = ''
  try {
    const { data } = await getApolloClient().query({
      query: ModelRoutingRequestsQuery,
      variables: { limit: PAGE, before: entries.value.length ? nextBefore.value : null, kind: props.kind || null, outcome: props.outcome || null },
      fetchPolicy: 'network-only', context: { queryDeduplication: false },
    })
    const page = data.modelRoutingRequests as DecisionEntryPage
    if (mine !== generation) return 0
    entries.value = [...entries.value, ...page.requests]
    nextBefore.value = page.nextBefore
    if (!filtered.value) hasAny.value = entries.value.length > 0
    return page.requests.length
  } catch (cause) {
    loadError.value = cause instanceof Error ? cause.message : String(cause)
    return 0
  } finally {
    loading.value = false
  }
}

const opened = ref(new Set<string>())
const isOpen = (id: string): boolean => opened.value.has(id)
const toggle = (id: string): void => { const next = new Set(opened.value); next.has(id) ? next.delete(id) : next.add(id); opened.value = next }

/** The row "See" in the strip points at (a request ID). */
const focusedId = computed(() => (props.focusRequest && entries.value.some((entry) => entry.id === props.focusRequest) ? props.focusRequest : null))
const reveal = async (): Promise<void> => {
  if (!props.focusRequest) return
  for (let page = 1; page < FOCUS_PAGES && !focusedId.value && nextBefore.value; page += 1) {
    if (!await loadPage()) break
  }
  if (!focusedId.value) return
  opened.value = new Set([...opened.value, focusedId.value])
  await nextTick()
  const row = document.getElementById(`request-${focusedId.value}`)
  row?.scrollIntoView({ block: 'center' })
  row?.querySelector<HTMLElement>('button[aria-expanded]')?.focus({ preventScroll: true })
}

const reload = async (): Promise<void> => {
  if (!await node.waitForBoundBackendReady()) return
  generation += 1
  const mine = generation
  entries.value = []
  nextBefore.value = null
  loaded.value = false
  await loadPage()
  if (mine !== generation) return
  await reveal()
  loaded.value = true
  emit('loaded', hasAny.value)
}
onMounted(() => { void reload() })
watch(() => [props.kind, props.outcome], () => { void reload() })
watch(() => props.focusRequest, (value) => { if (value) void reveal() })
watch(() => node.bindingRevision, () => { void reload() })

const clearFilters = (): void => { emit('update:kind', ''); emit('update:outcome', '') }
const openRun = (runId: string): void => { void router.push(buildAgentRunChatRoute(runId)) }

// ------------------------------------------------------------------------------------------------ presentation
// The founder (2026-12-16): "what has been requested? What is answered? What model is being proposed? That's it."
// One row per router request, read from the request record alone (SR-008): who asked and why, then the answer
// (→ model), the failure or the cancel, and the time. Nothing that happened after the answer is shown.
type Part = Readonly<{ text: string; lead?: string; class?: string; squares?: readonly string[]; title?: string }>
type Line = Readonly<{ lead?: string; launch?: Launch; tail?: string; class?: string; note?: string }>

const model = (launch: Launch): string => names.modelLabel(launch.runtimeKind, launch.llmModelIdentifier)
const person = (name: string): string => name.replace(/_/g, ' ')

/** The closed row: who asked and why, then the answer, the failure or the cancel. */
const lineOf = (entry: DecisionEntry): Part[] => {
  const who: Part = { text: entry.agentCount > 1 ? `${person(entry.who)} (${entry.agentCount})` : person(entry.who), class: 'font-medium text-gray-900' }
  const why: Part[] = entry.kind === 'usage_limit'
    ? (entry.usageFrom ? [{ text: t('settings.modelRouting.row.limit', { model: model(entry.usageFrom) }), class: 'text-gray-600' }] : [])
    : entry.task?.key ? [{ text: entry.task.key, class: 'text-gray-400' }]
      : entry.task?.title ? [{ text: entry.task.title, title: entry.task.title, class: 'inline-block max-w-[11rem] truncate align-bottom text-gray-400 sm:max-w-[20rem]' }] : []
  if (entry.outcome === 'failed') return [who, ...why, { text: t('settings.modelRouting.row.routerFailedInline', { reason: failureShort(entry.outcomeReason!, t) }), class: 'text-amber-800' }]
  if (entry.outcome === 'cancelled') return [who, ...why, { text: t(`settings.modelRouting.cancelInline.${entry.outcomeReason?.code ?? 'NO_LONGER_NEEDED'}`), class: 'text-gray-500' }]
  return [who, ...why, { lead: '→ ', text: [...new Set(entry.choices.map(model))].join(', '), squares: [...new Set(entry.choices.map((choice) => choice.runtimeKind))], class: 'text-gray-800' }]
}

/** The opened row: each proposal (agent, model, runtime, settings) with the router's reason; on failure the detail, when the record has one. */
const detailOf = (entry: DecisionEntry): Line[] => {
  if (entry.outcome === 'failed') {
    const extra = failureExtra(entry.outcomeReason!, t)
    return extra ? [{ lead: extra, class: 'text-gray-600' }] : []
  }
  if (entry.outcome !== 'answered') return []
  const many = entry.choices.length > 1 || entry.agentCount > 1
  return entry.choices.map((choice) => ({
    lead: many ? `${person(choice.agent)}:` : t('settings.modelRouting.row.picked'),
    launch: choice,
    tail: thinkingText(choice.llmConfig, t) ? `· ${thinkingText(choice.llmConfig, t)}` : '',
    note: choice.reason ?? undefined,
  }))
}

type EntryView = DecisionEntry & Readonly<{ time: string; fullTime: string; line: readonly Part[]; detail: readonly Line[]; answeredIn: string; opens: boolean }>
const views = computed<readonly EntryView[]>(() => entries.value.map((entry) => {
  const detail = detailOf(entry)
  return {
    ...entry,
    time: compactTime(entry.at, locale.value, t),
    fullTime: decisionTime(entry.at, locale.value, t),
    line: lineOf(entry),
    detail,
    // The request's own time, once (not beside one agent's proposal).
    answeredIn: entry.outcome === 'answered' && entry.durationMs !== null ? t('settings.modelRouting.row.answeredIn', { duration: durationText(entry.durationMs, t) }) : '',
    opens: detail.length > 0 || Boolean(entry.routerRunId) || Boolean(entry.task?.title),
  }
}))
</script>
