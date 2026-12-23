<template>
  <!-- Every piece of work with its agent, its state and its time; a click opens its conversation. Nothing to see before the first. -->
  <div v-if="store.works.length" class="space-y-7" data-testid="builder-works">
    <section v-for="group in groups" :key="group.key" :aria-label="t(`agentBuilder.work.${group.key}`)">
      <h2 class="text-[0.9375rem] font-semibold text-gray-900">{{ t(`agentBuilder.work.${group.key}`) }}</h2>
      <ul class="mt-2 divide-y divide-gray-100 border-y border-gray-200">
        <li v-for="work in group.works" :key="work.id" class="group relative transition-colors duration-700 hover:bg-gray-50 motion-reduce:transition-none" :class="work.id === marked ? 'bg-blue-50' : ''">
          <NuxtLink :to="`/agent-builder/${work.id}`" class="flex min-w-0 items-center gap-3 py-2.5 pl-2 pr-11 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500" :data-testid="`builder-work-${work.id}`">
            <BuilderAvatar v-if="work.target" :target="work.target" size="header" />
            <span v-else class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-dashed border-gray-400 text-gray-500"><Icon icon="heroicons:plus" class="h-4 w-4" aria-hidden="true" /></span>
            <!-- Where the row is narrow, the state and the time go below the name. -->
            <span class="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-0.5">
            <span class="min-w-0 flex-[1_1_15rem]">
              <span class="block truncate text-sm font-medium leading-5 text-gray-900">{{ work.target?.name ?? work.sentence }}</span>
              <span class="block truncate text-[0.8125rem] leading-5 text-gray-500">{{ !work.target ? t('agentBuilder.work.create') : work.sentence || t('agentBuilder.work.improve') }}</span>
            </span>
            <span class="flex shrink-0 items-center gap-3">
            <span class="flex w-[6.75rem] shrink-0 items-center gap-2 text-sm" :class="work.state === 'needsAnswer' ? 'font-medium text-amber-800' : 'text-gray-600'"><BuilderStateDot :state="work.state" />{{ t(`agentBuilder.state.${work.state}`) }}</span>
            <time class="w-20 shrink-0 text-right text-[0.8125rem] tabular-nums text-gray-500" :datetime="new Date(work.since).toISOString()" :title="fullLocalTime(new Date(work.since).toISOString(), locale)">{{ timeOf(work) }}</time>
            </span>
            </span>
          </NuxtLink>
          <button type="button" class="absolute right-2 top-1/2 inline-flex -translate-y-1/2 rounded-md p-1.5 text-gray-400 opacity-0 transition-opacity hover:bg-gray-200 hover:text-gray-700 focus:outline-none focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-blue-500 group-hover:opacity-100 [@media(hover:none)]:opacity-100" :title="t('agentBuilder.delete.action')" :aria-label="t('agentBuilder.delete.actionFor', { title: work.target?.name ?? work.sentence })" @click="asked = work"><Icon icon="heroicons:trash-20-solid" class="h-4 w-4" aria-hidden="true" /></button>
        </li>
      </ul>
      <button v-if="group.key === 'earlier' && finished.length > group.works.length" type="button" class="mt-2 rounded-md px-2 py-1 text-[0.8125rem] font-medium text-blue-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" @click="all = true">{{ t('agentBuilder.work.all', { count: finished.length }) }}</button>
    </section>
    <BuilderDeleteDialog v-if="asked" :work="asked" @close="asked = null" />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import BuilderAvatar from './BuilderAvatar.vue'
import BuilderDeleteDialog from './BuilderDeleteDialog.vue'
import BuilderStateDot from './BuilderStateDot.vue'
import { useLocalization } from '~/composables/useLocalization'
import { localizationRuntime } from '~/localization/runtime/localizationRuntime'
import type { Work } from '~/prototype/builder/builderWorld.mjs'
import { useAgentBuilderStore } from '~/stores/agentBuilderStore'
import { fullLocalTime, shortRelativeTime } from '~/utils/notificationTime'

const RECENT = 5
const props = defineProps<{ /** Just started here: marked for a moment. */ fresh: string | null }>()
const { t } = useLocalization()
const store = useAgentBuilderStore()
const locale = computed(() => localizationRuntime.resolvedLocale.value)
const asked = ref<Work | null>(null)
const all = ref(false)
/** What needs him first, then what works; the newest first in each. */
const active = computed(() => [...store.works.filter((work) => work.state === 'needsAnswer'), ...store.works.filter((work) => work.state === 'working')])
const finished = computed(() => store.works.filter((work) => work.state === 'finished' || work.state === 'stopped'))
const groups = computed(() => [
  { key: 'now' as const, works: active.value },
  { key: 'earlier' as const, works: all.value ? finished.value : finished.value.slice(0, RECENT) },
].filter((group) => group.works.length))

const now = ref(Date.now())
const clock = setInterval(() => { now.value = Date.now() }, 20_000)
/** How long it works, or how long ago it ended its turn. */
const timeOf = (work: Work) => {
  if (work.state !== 'working') return shortRelativeTime(new Date(work.since).toISOString(), locale.value, now.value)
  const minutes = Math.max(1, Math.round((now.value - work.since) / 60_000))
  const [value, unit] = minutes < 60 ? [minutes, 'minute'] : [Math.round(minutes / 60), 'hour']
  return new Intl.NumberFormat(locale.value, { style: 'unit', unit: unit as string, unitDisplay: 'short' }).format(value as number)
}
const marked = ref<string | null>(null)
let mark: ReturnType<typeof setTimeout> | undefined
watch(() => props.fresh, (id) => { marked.value = id; clearTimeout(mark); mark = setTimeout(() => { marked.value = null }, 1800) })
onBeforeUnmount(() => { clearInterval(clock); clearTimeout(mark) })
</script>
