<template>
  <!--
    model-routing-telemetry-314 (design): one list, newest first, of every Model Router request (delegation starts and usage
    limits) with its outcome and what followed, and of the delegations the router was not asked about. A row opens in place.
  -->
  <section class="" data-testid="model-routing-decisions" :aria-label="t('settings.modelRouting.decisions.title')">
    <p v-if="loaded && status && !status.enabled && totalAll" class="mb-4 mt-4 text-sm text-gray-500" data-testid="model-routing-decisions-off-note">{{ t('settings.modelRouting.decisions.offNote') }}</p>
    <p v-else-if="status?.enabled && !status.active" class="mb-4 mt-4 text-sm text-amber-800" data-testid="model-routing-decisions-inactive-note">{{ t('settings.modelRouting.decisions.inactiveNote') }}</p>

    <p v-if="loadError" class="mt-4 text-sm text-red-600" role="alert" data-testid="model-routing-decisions-error">{{ loadError }}</p>

    <!-- Empty -->
    <div v-if="loaded && !totalAll" class="mt-5 rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center" data-testid="model-routing-decisions-empty">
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
          <!-- Closed: one line to scan; who, the key fact, what followed; the time at the right -->
          <button
            type="button"
            class="grid w-full grid-cols-[1.25rem_minmax(0,1fr)_auto_1rem] items-start gap-x-3 py-2.5 text-left text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
            :aria-expanded="isOpen(entry.id)"
            :aria-controls="`request-detail-${entry.id}`"
            data-testid="model-routing-entry-toggle"
            @click="toggle(entry.id)"
          >
            <span class="flex h-5 items-center justify-center" :title="t(`settings.modelRouting.result.${entry.result}`)">
              <Icon v-if="entry.result === 'ok'" icon="heroicons:check-circle-20-solid" class="h-4 w-4 text-green-600" aria-hidden="true" />
              <Icon v-else-if="entry.result === 'attention'" icon="heroicons:exclamation-triangle-20-solid" class="h-[18px] w-[18px] text-amber-500" aria-hidden="true" />
              <Icon v-else icon="heroicons:minus-circle-20-solid" class="h-4 w-4 text-gray-400" aria-hidden="true" />
              <span class="sr-only">{{ t(`settings.modelRouting.result.${entry.result}`) }}</span>
            </span>
            <span class="line-clamp-2 min-w-0 break-words leading-5 sm:line-clamp-1" data-testid="model-routing-entry-summary">
              <template v-for="(part, index) in entry.line" :key="index"><span :class="part.wide ? 'hidden sm:inline' : ''"><span v-if="index && part.lead !== '→ '" class="text-gray-300"> · </span><template v-else-if="index">{{ ' ' }}</template><span :class="part.class">{{ part.lead }}<span v-if="part.squares?.length" class="mr-1 inline-flex gap-0.5 align-[-1px]" aria-hidden="true"><span v-for="runtime in part.squares" :key="runtime" class="inline-block h-2.5 w-2.5 rounded-[3px]" :style="{ backgroundColor: runtimeColor(runtime) }"></span></span>{{ part.text }}</span></span></template>
            </span>
            <span class="whitespace-nowrap text-gray-400" :title="entry.fullTime">{{ entry.time }}</span>
            <Icon icon="heroicons:chevron-right-20-solid" class="mt-0.5 h-4 w-4 text-gray-400 transition-transform" :class="isOpen(entry.id) ? 'rotate-90' : ''" aria-hidden="true" />
          </button>

          <!-- Open: a few short lines, no labels; then the router and the links -->
          <div v-if="isOpen(entry.id)" :id="`request-detail-${entry.id}`" class="space-y-1 pb-3 pl-8 pr-7 text-sm" data-testid="model-routing-entry-detail">
            <p v-if="entry.task" class="text-gray-500"><span v-if="entry.task.key" class="mr-1.5 text-gray-400"><TaskKey :task-key="entry.task.key" /></span>{{ entry.task.title }}</p>
            <div v-for="(line, index) in entry.detail" :key="index" :class="line.indent ? 'pl-4' : ''">
              <p class="break-words" :class="line.class ?? 'text-gray-800'">
                <span v-if="line.lead">{{ line.lead }}</span>
                <span v-if="line.launch" class="whitespace-nowrap"><span class="mx-1 inline-block h-2.5 w-2.5 rounded-[3px] align-[-1px]" :style="{ backgroundColor: runtimeColor(line.launch.runtimeKind) }" aria-hidden="true"></span><span class="font-medium">{{ names.modelLabel(line.launch.runtimeKind, line.launch.llmModelIdentifier) }}</span></span>
                <span v-if="line.launch" class="ml-1 text-gray-400">{{ names.runtimeName(line.launch.runtimeKind) }}</span>
                <span v-if="line.tail" class="ml-1 text-gray-500">{{ line.tail }}</span>
              </p>
              <p v-if="line.note" class="break-words text-gray-500" :class="line.noteClass">{{ line.note }}</p>
            </div>
            <p class="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1.5 text-gray-500">
              <span v-if="entry.routerLaunch" class="whitespace-nowrap">{{ t('settings.modelRouting.row.router') }}<span class="mx-1 inline-block h-2.5 w-2.5 rounded-[3px] align-[-1px]" :style="{ backgroundColor: runtimeColor(entry.routerLaunch.runtimeKind) }" aria-hidden="true"></span>{{ names.modelLabel(entry.routerLaunch.runtimeKind, entry.routerLaunch.llmModelIdentifier) }}</span>
              <button v-if="entry.openRun" type="button" class="inline-flex items-center gap-1 whitespace-nowrap font-medium text-blue-700 hover:text-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1" :title="entry.openRunTitle" data-testid="model-routing-entry-open-run" @click="openRun(entry.openRun.runId)">
                {{ t('settings.modelRouting.decisions.openRun') }}<Icon icon="heroicons:arrow-top-right-on-square" class="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button v-if="entry.routerRunId" type="button" class="inline-flex items-center gap-1 whitespace-nowrap font-medium text-blue-700 hover:text-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1" data-testid="model-routing-entry-open-router" @click="openRun(entry.routerRunId)">
                {{ t('settings.modelRouting.decisions.openRouterConversation') }}<Icon icon="heroicons:arrow-top-right-on-square" class="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </p>
          </div>
        </li>
      </ul>
      <div class="mt-4 flex items-center justify-between gap-3 text-sm text-gray-500">
        <p>{{ t('settings.modelRouting.decisions.shownEntries', { shown: entries.length, total }) }}</p>
        <button v-if="entries.length < total" type="button" :disabled="loading" class="inline-flex min-h-9 items-center rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1" data-testid="model-routing-decisions-more" @click="loadPage()">{{ t('settings.modelRouting.decisions.showMore') }}</button>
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
import type { DecisionEntry, DecisionEntryPage, DecisionLaunchSource, DecisionLocator, Launch, ModelRoutingStatus, RoutingDecisionRecord } from '~/types/modelRouting'
import TaskKey from '~/components/projects/TaskKey.vue'
import {
  agentName, compactTime, decisionTime, durationText, failureExtra, failureShort, kindLabel, runtimeColor, thinkingText,
} from './modelRoutingPresentation'
import { useModelRoutingNames } from './modelRoutingNames'

const props = defineProps<{ status: ModelRoutingStatus | null; focus: DecisionLocator | null; focusRequest?: string | null; kind: string; outcome: string }>()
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
/** "See request" and "View decision" read at most this many pages to find their row. */
const FOCUS_PAGES = 12

const entries = shallowRef<readonly DecisionEntry[]>([])
const total = ref(0)
/** Every row, whatever the filters (the empty and "off with history" states). */
const totalAll = ref(0)
const loaded = ref(false)
const loading = ref(false)
const loadError = ref('')

const names = useModelRoutingNames(() => [...new Set(entries.value.flatMap((entry) => [
  entry.routerLaunch?.runtimeKind ?? '', entry.usageFrom?.runtimeKind ?? '', entry.followed?.to?.runtimeKind ?? '', entry.proposal?.launch?.runtimeKind ?? '',
  ...entry.agents.flatMap((agent) => [agent.choice?.runtimeKind ?? '', agent.started?.runtimeKind ?? '']),
].filter(Boolean)))])

const loadPage = async (): Promise<number> => {
  loading.value = true
  loadError.value = ''
  try {
    const { data } = await getApolloClient().query({
      query: ModelRoutingRequestsQuery,
      variables: { limit: PAGE, offset: entries.value.length, kind: props.kind || null, outcome: props.outcome || null },
      fetchPolicy: 'network-only', context: { queryDeduplication: false },
    })
    const page = data.modelRoutingRequests as DecisionEntryPage
    entries.value = [...entries.value, ...page.entries]
    total.value = page.total
    totalAll.value = page.totalAll
    return page.entries.length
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

/** The row "See request" (a request ID) or "View decision" (a delegating run, copy and agent) points at. */
const focusedId = computed(() => {
  if (props.focusRequest) return entries.value.some((entry) => entry.id === props.focusRequest) ? props.focusRequest : null
  if (!props.focus) return null
  return entries.value.find((entry) => entry.kind === 'start' && entry.openRun?.runId === props.focus!.runId && entry.copy?.address === props.focus!.copy)?.id ?? null
})
const reveal = async (): Promise<void> => {
  if (!props.focusRequest && !props.focus) return
  for (let page = 1; page < FOCUS_PAGES && !focusedId.value && entries.value.length < total.value; page += 1) {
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
  entries.value = []
  loaded.value = false
  await loadPage()
  await reveal()
  loaded.value = true
  emit('loaded', totalAll.value > 0)
}
onMounted(() => { void reload() })
watch(() => [props.kind, props.outcome], () => { void reload() })
watch(() => props.focusRequest, (value) => { if (value) void reveal() })
watch(() => node.bindingRevision, () => { void reload() })

const clearFilters = (): void => { emit('update:kind', ''); emit('update:outcome', '') }
const openRun = (runId: string): void => { void router.push(buildAgentRunChatRoute(runId)) }

// ------------------------------------------------------------------------------------------------ presentation
// The founder (2026-12-16): people scan. A closed row is one line, the key fact first; an opened row is a few short
// lines without labels.
type Part = Readonly<{ text: string; lead?: string; class?: string; squares?: readonly string[]; wide?: boolean }>
type Line = Readonly<{ lead?: string; launch?: Launch; tail?: string; class?: string; note?: string; noteClass?: string; indent?: boolean }>

const model = (launch: Launch): string => names.modelLabel(launch.runtimeKind, launch.llmModelIdentifier)
const person = (name: string): string => name.replace(/_/g, ' ')
const paren = (text: string): string => t('settings.modelRouting.row.paren', { text })
/** "timed out (2 min)"; no space before a full-width bracket ("超时（2 分钟）"). */
const join = (text: string, after: string): string => (!after ? text : after.startsWith('（') ? text + after : `${text} ${after}`)
const took = (entry: DecisionEntry): string => (entry.durationMs !== null ? paren(durationText(entry.durationMs, t)) : '')
const skippedText = (layer: RoutingDecisionRecord['skipped'][number]): string => t('settings.modelRouting.row.skipped', {
  model: layer.runtimeKind && layer.llmModelIdentifier ? names.modelLabel(layer.runtimeKind, layer.llmModelIdentifier) : (layer.llmModelIdentifier ?? names.runtimeName(layer.runtimeKind ?? '')),
  detail: layer.detail.replace(/[.。]\s*$/, ''),
})
const routerFailed = (entry: DecisionEntry, inline = false): string => t(`settings.modelRouting.row.${inline ? 'routerFailedInline' : 'routerFailed'}`, { reason: failureShort(entry.outcomeReason!, t) })
const cancelled = (entry: DecisionEntry, inline = false): string => t(`settings.modelRouting.${inline ? 'cancelInline' : 'cancel'}.${entry.outcomeReason?.code ?? 'NO_LONGER_NEEDED'}`)

/** What followed a usage-limit request (its switch record): short for the closed row, a little longer when opened. */
const followed = (entry: DecisionEntry, form: 'short' | 'long'): Part[] => {
  const record = entry.followed
  // No switch record: the contract does not say whether the card is still open or the turn was closed.
  if (!record) return [{ text: t(`settings.modelRouting.followed.${form}.none`), class: 'text-gray-500' }]
  if (record.outcome === 'no_fallback') return [{ text: t(`settings.modelRouting.followed.${form}.noFallback`), class: 'text-gray-500' }]
  const how = record.chosenBy && record.chosenBy !== 'person' ? 'auto' : record.accepted === false ? 'changed' : 'taken'
  const parts: Part[] = [{ text: t(`settings.modelRouting.followed.${form}.${how}`, { model: record.to ? model(record.to) : '' }), class: 'text-gray-600' }]
  if (record.outcome === 'switch_failed') parts.push({ text: t('settings.modelRouting.followed.switchFailed'), class: 'text-amber-800' })
  else if (form === 'long' && how !== 'auto') parts.push({ text: t('settings.modelRouting.followed.switched'), class: 'text-gray-600' })
  return parts
}
/** The row's icon follows the final result: the agent(s) ended up on a model, did not (or the switch failed), or the request was cancelled with nothing started. */
type Result = 'ok' | 'attention' | 'cancelled'
const resultOf = (entry: DecisionEntry): Result => {
  if (entry.kind === 'usage_limit') return entry.outcome === 'cancelled' ? 'cancelled' : entry.followed?.outcome === 'switched' ? 'ok' : 'attention'
  const ended = entry.agents.length > 0 && entry.agents.every((agent) => agent.choice || agent.started)
  return ended ? 'ok' : entry.outcome === 'cancelled' ? 'cancelled' : 'attention'
}
const sourceWords = (source: DecisionLaunchSource): string => t(`settings.modelRouting.row.source.${source}`)

/** The closed row, key fact first: who, the result (→ ■ model), then the router's trouble and what followed. */
const lineOf = (entry: DecisionEntry): Part[] => {
  const who: Part = { text: entry.copy?.isTeam ? `${person(agentName(entry.copy.address))} (${entry.agents.length})` : person(entry.copy ? agentName(entry.copy.address) : entry.agents[0]?.name ?? ''), class: 'font-medium text-gray-900' }
  const to = (launches: readonly Launch[], lead = '→ '): Part => ({ lead, text: [...new Set(launches.map((launch) => model(launch)))].join(', '), squares: [...new Set(launches.map((launch) => launch.runtimeKind))], class: 'text-gray-800' })
  const failed: Part[] = entry.outcome === 'failed' ? [{ text: routerFailed(entry, true), class: 'text-amber-800' }] : []
  if (entry.kind === 'usage_limit') {
    const limit = entry.usageFrom ? t('settings.modelRouting.row.limit', { model: model(entry.usageFrom) }) : ''
    if (entry.outcome === 'cancelled') return [who, { text: limit, class: 'text-gray-800' }, { text: cancelled(entry, true), class: 'text-gray-500' }]
    // Where it went (or was to go): the switch's target, else the router's pick or the card's offer.
    const target = entry.followed?.to ?? entry.agents[0]?.choice ?? entry.proposal?.launch ?? null
    const head: Part = target ? to([target], `${limit} → `) : { text: limit, class: 'text-gray-800' }
    return [who, head, ...failed, ...followed(entry, 'short')]
  }
  const key: Part[] = entry.task?.key ? [{ text: entry.task.key, class: 'text-gray-400', wide: true }] : []
  const launches = entry.agents.map((agent) => agent.choice ?? agent.started).filter((launch): launch is NonNullable<typeof launch> => Boolean(launch))
  const target: Part[] = launches.length ? [to(launches)] : []
  if (entry.outcome === 'failed') {
    const started = entry.agents.find((agent) => agent.asked)?.started
    return [who, ...key, ...target, ...failed, ...(started ? [{ text: t('settings.modelRouting.row.usedInstead', { how: sourceWords(started.source) }), class: 'text-gray-500' }] : [])]
  }
  if (entry.outcome === 'cancelled') return [who, ...key, ...target, { text: cancelled(entry, true), class: 'text-gray-500' }]
  if (entry.outcome === 'not_routed') {
    const only = !entry.copy?.isTeam ? entry.agents[0]?.started : null
    return [who, ...key, ...target, { text: only ? t('settings.modelRouting.row.notRoutedFrom', { source: sourceWords(only.source) }) : t('settings.modelRouting.row.notRouted'), class: 'text-gray-500' }]
  }
  return [who, ...key, ...target]
}

/** Thinking level, then the router's task kind (the founder may drop task kind: SHOW_TASK_KIND). */
const SHOW_TASK_KIND = true
const choiceTail = (choice: NonNullable<DecisionEntry['agents'][number]['choice']>): string =>
  [thinkingText(choice.llmConfig, t), SHOW_TASK_KIND && choice.taskKind ? kindLabel(choice.taskKind, t) : ''].filter(Boolean).map((part) => `· ${part}`).join(' ')

const detailOf = (entry: DecisionEntry): Line[] => {
  const lines: Line[] = []
  const many = entry.agents.length > 1
  const failure = entry.outcome === 'failed' && entry.outcomeReason
  const extra = failure ? failureExtra(entry.outcomeReason!, t) : ''
  const outcomeLine = (): Line => (entry.outcome === 'failed'
    ? { lead: join(routerFailed(entry), took(entry)), class: 'text-amber-800', note: extra || undefined }
    : { lead: join(cancelled(entry), took(entry)), class: 'text-gray-600' })

  if (entry.kind === 'usage_limit') {
    if (entry.usageFrom) lines.push({ lead: t('settings.modelRouting.row.hitLimit', { model: model(entry.usageFrom) }) })
    const choice = entry.agents[0]?.choice
    if (entry.outcome === 'answered' && choice) {
      lines.push({ lead: t('settings.modelRouting.row.picked'), launch: choice, tail: join(choiceTail(choice), took(entry)).trim(), note: choice.reason ?? undefined })
    } else if (entry.outcome !== 'answered') lines.push(outcomeLine())
    if (entry.outcome === 'failed') {
      const offered = entry.proposal?.proposedBy && entry.proposal.proposedBy !== 'model_router' ? entry.proposal : null
      lines.push(offered?.launch
        ? { lead: t('settings.modelRouting.row.offered'), launch: offered.launch, tail: paren(t(`settings.modelRouting.row.offeredBy.${offered.proposedBy}`, { agent: person(entry.agents[0]?.name ?? '') })) }
        : { lead: t('settings.modelRouting.row.offeredNothing'), class: 'text-gray-600' })
    }
    if (entry.outcome !== 'cancelled') {
      const parts = followed(entry, 'long')
      lines.push({ lead: parts.map((part) => part.text).join(' · '), class: entry.followed?.outcome === 'switch_failed' ? 'text-amber-800' : 'text-gray-800' })
    }
    return lines
  }

  // A delegation.
  const asked = entry.agents.filter((agent) => agent.asked)
  const skipped = (agent: DecisionEntry['agents'][number]): string | undefined =>
    agent.need.kind === 'no_default' && agent.need.skipped.length ? agent.need.skipped.map(skippedText).join(' ') : undefined
  if (entry.outcome === 'answered') {
    if (many) {
      lines.push({ lead: t('settings.modelRouting.row.pickedFor', { count: asked.length }), tail: took(entry) })
      for (const agent of asked) {
        if (agent.choice) lines.push({ lead: `${person(agent.name)}:`, launch: agent.choice, tail: choiceTail(agent.choice), note: agent.choice.reason ?? undefined, indent: true })
        if (skipped(agent)) lines.push({ note: skipped(agent), noteClass: 'text-amber-700', indent: true })
      }
    } else {
      const choice = asked[0]?.choice
      if (choice) lines.push({ lead: t('settings.modelRouting.row.picked'), launch: choice, tail: join(choiceTail(choice), took(entry)).trim(), note: choice.reason ?? undefined })
      if (asked[0] && skipped(asked[0])) lines.push({ note: skipped(asked[0]), noteClass: 'text-amber-700' })
    }
  } else if (entry.outcome !== 'not_routed') {
    lines.push(outcomeLine())
    for (const agent of asked) {
      if (agent.started) lines.push({ lead: many ? `${person(agent.name)}:` : t('settings.modelRouting.row.startedOn'), launch: agent.started, tail: paren(sourceWords(agent.started.source)), indent: many })
    }
  }
  // Agents that did not need the router (defaults), or every agent of a delegation it was not asked about.
  for (const agent of entry.agents.filter((item) => !item.asked && item.started)) {
    lines.push({ lead: many || entry.outcome !== 'not_routed' ? `${person(agent.name)}:` : t('settings.modelRouting.row.startedOn'), launch: agent.started!, tail: paren(sourceWords(agent.started!.source)), note: skipped(agent), noteClass: 'text-amber-700' })
  }
  return lines
}

type EntryView = DecisionEntry & Readonly<{ result: Result; time: string; fullTime: string; openRunTitle?: string; line: readonly Part[]; detail: readonly Line[] }>
const views = computed<readonly EntryView[]>(() => entries.value.map((entry) => ({
  ...entry,
  result: resultOf(entry),
  time: compactTime(entry.at, locale.value, t),
  fullTime: decisionTime(entry.at, locale.value, t),
  openRunTitle: entry.openRun?.title
    ? t('settings.modelRouting.decisions.openRunTitle', { delegator: entry.openRun.title })
    : t('settings.modelRouting.decisions.openRunUsageTitle', { agent: person(entry.agents[0]?.name ?? '') }),
  line: lineOf(entry),
  detail: detailOf(entry),
})))
</script>
