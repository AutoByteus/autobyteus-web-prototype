<template>
  <!--
    model-routing-telemetry-314 (design): one list, newest first, of every Model Router request (delegation starts and usage
    limits) with its outcome and what followed, and of the delegations the router was not asked about. A row opens in place.
  -->
  <section class="" data-testid="model-routing-decisions" :aria-label="t('settings.modelRouting.decisions.title')">
    <p v-if="loaded && status && !status.enabled && totalAll" class="mt-4 text-sm text-gray-500" data-testid="model-routing-decisions-off-note">{{ t('settings.modelRouting.decisions.offNote') }}</p>
    <p v-else-if="status?.enabled && !status.active" class="mt-4 text-sm text-amber-800" data-testid="model-routing-decisions-inactive-note">{{ t('settings.modelRouting.decisions.inactiveNote') }}</p>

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
          <!-- Collapsed: outcome, who, kind, Task, time; then the result in one line -->
          <button
            type="button"
            class="decision-row grid w-full grid-cols-[1.25rem_minmax(0,1fr)_1rem] items-start gap-x-3 py-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
            :aria-expanded="isOpen(entry.id)"
            :aria-controls="`request-detail-${entry.id}`"
            data-testid="model-routing-entry-toggle"
            @click="toggle(entry.id)"
          >
            <span class="flex h-5 items-center justify-center" :title="t(`settings.modelRouting.decisions.outcome.${entry.outcome}`)">
              <Icon v-if="entry.outcome === 'answered'" icon="heroicons:check-circle-20-solid" class="h-[18px] w-[18px] text-green-600" aria-hidden="true" />
              <Icon v-else-if="entry.outcome === 'failed'" icon="heroicons:exclamation-triangle-20-solid" class="h-[18px] w-[18px] text-amber-500" aria-hidden="true" />
              <Icon v-else-if="entry.outcome === 'cancelled'" icon="heroicons:minus-circle-20-solid" class="h-[18px] w-[18px] text-gray-400" aria-hidden="true" />
              <span v-else class="h-1.5 w-1.5 rounded-full bg-slate-300" aria-hidden="true"></span>
              <span class="sr-only">{{ t(`settings.modelRouting.decisions.outcome.${entry.outcome}`) }}</span>
            </span>

            <span class="min-w-0">
              <span class="flex min-w-0 items-baseline gap-x-2">
                <span class="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span class="text-sm font-medium text-gray-900">{{ entry.who }}</span>
                  <span v-if="entry.teamCount" class="text-sm text-gray-400">{{ t(entry.teamCount === 1 ? 'settings.modelRouting.decisions.agentCountOne' : 'settings.modelRouting.decisions.agentCount', { count: entry.teamCount }) }}</span>
                  <span class="whitespace-nowrap rounded bg-slate-100 px-1.5 py-px text-xs font-medium text-slate-600" data-testid="model-routing-entry-kind">{{ t(`settings.modelRouting.decisions.badge.${entry.kind}`) }}</span>
                  <span v-if="entry.task" class="min-w-0 basis-full truncate text-sm text-gray-500 sm:basis-auto sm:flex-1" :title="entry.task.title"><span v-if="entry.task.key" class="mr-1.5 text-gray-400"><TaskKey :task-key="entry.task.key" /></span>{{ entry.task.title }}</span>
                </span>
                <span class="flex-shrink-0 whitespace-nowrap text-sm text-gray-400">{{ entry.time }}</span>
              </span>
              <span class="mt-0.5 flex min-w-0 items-start gap-x-2 text-sm" data-testid="model-routing-entry-summary">
                <template v-if="entry.summary.launches.length">
                  <span class="inline-flex h-5 flex-shrink-0 items-center gap-1" aria-hidden="true"><span v-for="runtime in entry.summary.squares" :key="runtime" class="inline-block h-2.5 w-2.5 rounded-[3px]" :style="{ backgroundColor: runtimeColor(runtime) }"></span></span>
                </template>
                <span class="line-clamp-2 min-w-0">
                  <span v-if="entry.summary.lead" :class="entry.summary.leadClass">{{ entry.summary.lead }}</span>
                  <span v-if="entry.summary.lead && entry.summary.after" class="text-gray-400"> · </span>
                  <span v-if="entry.summary.after" class="text-gray-500">{{ entry.summary.after }}</span>
                </span>
              </span>
            </span>

            <Icon icon="heroicons:chevron-right-20-solid" class="mt-0.5 h-4 w-4 text-gray-400 transition-transform" :class="isOpen(entry.id) ? 'rotate-90' : ''" aria-hidden="true" />
          </button>

          <!-- Expanded: what was asked, the answer or the failure, what followed, the router, links -->
          <div v-if="isOpen(entry.id)" :id="`request-detail-${entry.id}`" class="pb-4 pl-8 pr-7" data-testid="model-routing-entry-detail">
            <dl class="decision-detail grid gap-x-4 gap-y-2.5 text-sm">
              <template v-for="line in entry.detail" :key="line.label">
                <dt class="text-gray-500">{{ line.label }}</dt>
                <dd class="min-w-0 space-y-1.5">
                  <div v-for="(item, index) in line.items" :key="index" class="min-w-0">
                    <p class="min-w-0 break-words" :class="item.class ?? 'text-gray-800'">
                      <span v-if="item.agent" class="mr-2 font-medium text-gray-900">{{ item.agent }}</span>
                      <span v-if="item.prefix" class="mr-2">{{ item.prefix }}</span>
                      <span v-if="item.model" class="whitespace-nowrap"><span class="mr-1.5 inline-block h-2.5 w-2.5 rounded-[3px] align-[-1px]" :style="{ backgroundColor: runtimeColor(item.runtime!) }" aria-hidden="true"></span><span class="font-medium">{{ item.model }}</span></span>
                      <span v-if="item.runtimeName" class="ml-1 text-gray-400">{{ item.runtimeName }}</span>
                      <span v-if="item.text">{{ item.text }}</span>
                      <span v-if="item.extras?.length" class="ml-1 text-gray-500"><span class="mr-1 text-gray-400">·</span>{{ item.extras.join(' · ') }}</span>
                    </p>
                    <p v-if="item.note" class="mt-0.5 break-words" :class="item.noteClass ?? 'text-gray-500'">{{ item.note }}</p>
                  </div>
                </dd>
              </template>
            </dl>
            <p v-if="entry.openRun || entry.routerTurnId" class="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
              <button v-if="entry.openRun" type="button" class="inline-flex items-center gap-1 whitespace-nowrap font-medium text-blue-700 hover:text-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1" :title="entry.openRunTitle" data-testid="model-routing-entry-open-run" @click="openRun(entry.openRun.runId)">
                {{ t('settings.modelRouting.decisions.openRun') }}<Icon icon="heroicons:arrow-top-right-on-square" class="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button v-if="entry.routerTurnId && status?.agentRunId !== undefined" type="button" class="inline-flex items-center gap-1 whitespace-nowrap font-medium text-blue-700 hover:text-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1" data-testid="model-routing-entry-open-router" @click="openRouter()">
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
import type { DecisionEntry, DecisionEntryPage, DecisionLocator, Launch, ModelRoutingStatus, RoutingDecisionRecord } from '~/types/modelRouting'
import TaskKey from '~/components/projects/TaskKey.vue'
import {
  agentName, decisionTime, durationText, failureCarriesMessage, failureWords, kindLabel, runtimeColor, SOURCE_KEY, thinkingText,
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
/** The router's conversation (one run per node); at the request's turn once the record carries `routerTurnId` (asked). */
const openRouter = (): void => { void router.push(buildAgentRunChatRoute(props.status?.agentRunId ?? 'run-model-router')) }

// ------------------------------------------------------------------------------------------------ presentation
type Item = Readonly<{
  agent?: string; prefix?: string; runtime?: string; model?: string; runtimeName?: string; text?: string; extras?: readonly string[]
  class?: string; note?: string; noteClass?: string
}>
type DetailLine = Readonly<{ label: string; items: readonly Item[] }>

const launchItem = (launch: Launch, rest: Omit<Item, 'runtime' | 'model' | 'runtimeName'> = {}): Item => ({
  runtime: launch.runtimeKind, model: names.modelLabel(launch.runtimeKind, launch.llmModelIdentifier), runtimeName: names.runtimeName(launch.runtimeKind), ...rest,
})
const modelText = (launch: Launch): string => names.modelWithRuntimeText(launch.runtimeKind, launch.llmModelIdentifier)
const skippedText = (layer: RoutingDecisionRecord['skipped'][number]): string => t('runSettings.delegated.fallback', {
  layer: t(`runSettings.delegated.layer.${layer.layer}`),
  model: layer.runtimeKind && layer.llmModelIdentifier ? names.modelWithRuntimeText(layer.runtimeKind, layer.llmModelIdentifier)
    : layer.runtimeKind ? names.runtimeName(layer.runtimeKind) : (layer.llmModelIdentifier ?? '—'),
  detail: layer.detail,
})

/** What followed a usage-limit request (the switch record joined by requestId). */
const followedText = (entry: DecisionEntry): string => {
  const followed = entry.followed
  if (!followed) return t('settings.modelRouting.followed.none')
  if (followed.outcome === 'no_fallback') return t('settings.modelRouting.followed.noFallback')
  const failed = followed.outcome === 'switch_failed'
  if (followed.chosenBy && followed.chosenBy !== 'person') return t(failed ? 'settings.modelRouting.followed.autoFailed' : 'settings.modelRouting.followed.auto')
  if (followed.accepted === false && followed.to) {
    return t(failed ? 'settings.modelRouting.followed.changedFailed' : 'settings.modelRouting.followed.changed', { model: modelText(followed.to) })
  }
  return t(failed ? 'settings.modelRouting.followed.takenFailed' : 'settings.modelRouting.followed.taken')
}
/** What was used when the router failed: the card's pick (usage limit) or how the agent started (delegation). */
const insteadText = (entry: DecisionEntry): string => {
  if (entry.kind === 'usage_limit') return t(`settings.modelRouting.card.${entry.proposal?.proposedBy && entry.proposal.proposedBy !== 'model_router' ? entry.proposal.proposedBy : 'none'}`)
  const started = entry.agents.find((agent) => agent.asked)?.started
  return started ? t(`settings.modelRouting.instead.${started.source}`) : ''
}
const cancelText = (entry: DecisionEntry): string => t(`settings.modelRouting.cancel.${entry.cancelReason ?? 'none'}`)

type EntryView = DecisionEntry & Readonly<{
  who: string; teamCount: number; time: string; openRunTitle?: string
  summary: Readonly<{ launches: readonly Launch[]; squares: readonly string[]; lead: string; leadClass: string; after: string }>
  detail: readonly DetailLine[]
}>

const summaryOf = (entry: DecisionEntry): EntryView['summary'] => {
  const squaresOf = (launches: readonly Launch[]) => [...new Set(launches.map((launch) => launch.runtimeKind))]
  if (entry.outcome === 'failed' && entry.failure) {
    return { launches: [], squares: [], lead: failureWords(entry.failure, t), leadClass: 'text-amber-800', after: entry.kind === 'usage_limit' ? `${insteadText(entry)} · ${followedText(entry)}` : insteadText(entry) }
  }
  if (entry.outcome === 'cancelled') return { launches: [], squares: [], lead: cancelText(entry), leadClass: 'text-gray-500', after: '' }
  if (entry.outcome === 'answered' && entry.kind === 'usage_limit') {
    const choice = entry.agents[0]?.choice
    const launches = choice ? [choice] : []
    const from = entry.usageFrom ? names.modelLabel(entry.usageFrom.runtimeKind, entry.usageFrom.llmModelIdentifier) : ''
    return { launches, squares: squaresOf(launches), lead: choice ? `${from} → ${modelText(choice)}` : '', leadClass: 'text-gray-800', after: followedText(entry) }
  }
  // A delegation: the launches it got (the router's choices, or the defaults when it was not routed).
  const launches = entry.agents.map((agent) => agent.choice ?? agent.started).filter((launch): launch is NonNullable<typeof launch> => Boolean(launch))
  if (entry.copy?.isTeam) {
    return { launches, squares: squaresOf(launches), lead: [...new Set(launches.map((launch) => names.runtimeName(launch.runtimeKind)))].join(', '), leadClass: 'text-gray-600', after: '' }
  }
  const only = entry.agents[0]
  const launch = only?.choice ?? only?.started
  const kind = only?.choice?.taskKind ? kindLabel(only.choice.taskKind, t) : ''
  const source = entry.outcome === 'not_routed' && only?.started ? t(SOURCE_KEY[only.started.source]) : ''
  return { launches, squares: squaresOf(launches), lead: launch ? modelText(launch) : '', leadClass: 'text-gray-800', after: kind || source }
}

const detailOf = (entry: DecisionEntry): DetailLine[] => {
  const lines: DetailLine[] = []
  const many = entry.agents.length > 1
  const asked = entry.agents.filter((agent) => agent.asked)
  if (entry.outcome !== 'not_routed') {
    lines.push({ label: t('settings.modelRouting.detail.asked'), items: entry.kind === 'usage_limit'
      ? [{ text: entry.usageFrom ? t('settings.modelRouting.ask.usageLimit', { model: modelText(entry.usageFrom) }) : '' }]
      : asked.map((agent) => ({
        agent: many ? agent.name.replace(/_/g, ' ') : undefined,
        text: t('settings.modelRouting.ask.noDefault'),
        note: agent.need.kind === 'no_default' && agent.need.skipped.length ? agent.need.skipped.map(skippedText).join(' ') : undefined,
        noteClass: 'text-amber-700',
      })) })
  }
  if (entry.outcome === 'answered') {
    lines.push({ label: t('settings.modelRouting.detail.proposed'), items: entry.agents.filter((agent) => agent.choice).map((agent) => launchItem(agent.choice!, {
      agent: many ? agent.name.replace(/_/g, ' ') : undefined,
      extras: [thinkingText(agent.choice!.llmConfig, t), agent.choice!.taskKind ? kindLabel(agent.choice!.taskKind, t) : ''].filter(Boolean),
      note: agent.choice!.reason ?? undefined,
    })) })
  }
  if (entry.outcome === 'failed' && entry.failure) {
    lines.push({ label: t('settings.modelRouting.detail.failed'), items: [{
      text: failureWords(entry.failure, t), class: 'text-amber-800',
      note: failureCarriesMessage(entry.failure.code) ? undefined : entry.failure.message,
    }] })
    const started = entry.kind === 'start' ? asked.map((agent) => agent.started).find(Boolean) : null
    const offered = entry.kind === 'usage_limit' ? entry.proposal?.launch : null
    const launch = started ?? offered
    // The "Instead" line: the words, then the launch that was used.
    lines.push({ label: t('settings.modelRouting.detail.instead'), items: [launch ? launchItem(launch, { prefix: `${insteadText(entry)}:` }) : { text: insteadText(entry) }] })
  }
  if (entry.outcome === 'cancelled') lines.push({ label: t('settings.modelRouting.decisions.outcome.cancelled'), items: [{ text: t(`settings.modelRouting.cancelReason.${entry.cancelReason ?? 'none'}`), class: 'text-gray-600' }] })
  // Agents launched without the router (defaults), in a delegation that also asked it, or one it was not asked about.
  const unasked = entry.kind === 'start' ? entry.agents.filter((agent) => !agent.asked && agent.started) : []
  if (unasked.length) {
    lines.push({ label: t('settings.modelRouting.detail.started'), items: unasked.map((agent) => launchItem(agent.started!, {
      agent: many ? agent.name.replace(/_/g, ' ') : undefined,
      extras: [t(SOURCE_KEY[agent.started!.source])],
      note: agent.need.kind === 'no_default' && agent.need.skipped.length ? agent.need.skipped.map(skippedText).join(' ') : undefined,
      noteClass: 'text-amber-700',
    })) })
  }
  if (entry.kind === 'usage_limit' && entry.outcome !== 'cancelled') {
    lines.push({ label: t('settings.modelRouting.detail.then'), items: [{ text: followedText(entry), class: entry.followed?.outcome === 'switch_failed' ? 'text-amber-800' : 'text-gray-800' }] })
  }
  if (entry.routerLaunch) {
    lines.push({ label: t('settings.modelRouting.detail.router'), items: [launchItem(entry.routerLaunch, {
      extras: [
        entry.durationMs !== null ? t('settings.modelRouting.detail.took', { duration: durationText(entry.durationMs, t) }) : '',
        entry.refusedAnswers === 1 ? t('settings.modelRouting.detail.refusedOne')
          : entry.refusedAnswers > 1 ? t('settings.modelRouting.detail.refusedMany', { count: entry.refusedAnswers }) : '',
      ].filter(Boolean),
    })] })
  }
  return lines
}

const views = computed<readonly EntryView[]>(() => entries.value.map((entry) => {
  const isTeam = Boolean(entry.copy?.isTeam)
  return {
    ...entry,
    who: (entry.copy ? agentName(entry.copy.address) : entry.agents[0]?.name ?? '').replace(/_/g, ' '),
    teamCount: isTeam ? entry.agents.length : 0,
    time: decisionTime(entry.at, locale.value, t),
    openRunTitle: entry.openRun?.title
      ? t('settings.modelRouting.decisions.openRunTitle', { delegator: entry.openRun.title })
      : t('settings.modelRouting.decisions.openRunUsageTitle', { agent: (entry.agents[0]?.name ?? '').replace(/_/g, ' ') }),
    summary: summaryOf(entry),
    detail: detailOf(entry),
  }
}))
</script>

<style scoped>
/* Labels beside their values on wide panels; above them on a phone. */
.decision-detail { grid-template-columns: minmax(0, 1fr); }
.decision-detail dt { margin-bottom: -0.375rem; }
@media (min-width: 640px) {
  .decision-detail { grid-template-columns: 5.5rem minmax(0, 1fr); }
  .decision-detail dt { margin-bottom: 0; }
}
</style>
