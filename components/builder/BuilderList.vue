<template>
  <!-- Everything he can evaluate or improve. A row is dragged to the area or clicked; both do the same. -->
  <aside class="flex min-h-0 shrink-0 flex-col border-gray-200 bg-gray-50 max-md:border-t md:w-[15.5rem] md:border-l xl:w-[19rem]" :aria-label="t('agentBuilder.list.title')" data-testid="builder-list">
    <div class="px-4 pb-2 pt-6">
      <h2 class="text-[0.9375rem] font-semibold text-gray-900">{{ t('agentBuilder.list.title') }}</h2>
      <div class="mt-3 flex items-center gap-2 rounded-md border border-gray-300 bg-white px-2.5 focus-within:border-blue-400">
        <Icon icon="heroicons:magnifying-glass" class="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
        <input v-model="query" type="search" class="w-full border-0 bg-transparent px-0 py-1.5 text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-0" :placeholder="t('agentBuilder.list.search')" :aria-label="t('agentBuilder.list.search')" data-testid="builder-list-search">
      </div>
    </div>
    <!-- Agents and teams apart; while he searches, each number is the matches there, also on the tab that is not open. -->
    <div class="flex border-b border-gray-200 px-2" role="tablist" :aria-label="t('agentBuilder.list.title')" @keydown.left.prevent="open(other)" @keydown.right.prevent="open(other)">
      <button
        v-for="tab in tabs"
        :id="`builder-tab-${tab.kind}`"
        :key="tab.kind"
        type="button"
        role="tab"
        :aria-selected="tab.kind === shown ? 'true' : 'false'"
        aria-controls="builder-list-panel"
        :tabindex="tab.kind === shown ? 0 : -1"
        class="relative flex min-w-0 flex-1 items-baseline justify-center gap-1.5 whitespace-nowrap rounded-t-md px-1 pb-2 pt-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
        :class="tab.kind === shown ? 'text-blue-700' : 'text-gray-600 hover:text-gray-900'"
        :data-testid="`builder-tab-${tab.kind}`"
        @click="shown = tab.kind"
      >
        {{ label(tab.kind) }}<span class="text-xs font-normal tabular-nums" :class="tab.kind === shown ? 'text-blue-700' : 'text-gray-500'">{{ tab.items.length }}</span>
        <span v-if="tab.kind === shown" class="absolute inset-x-0 -bottom-px h-0.5 rounded-t-sm bg-blue-600" aria-hidden="true"></span>
      </button>
    </div>
    <div id="builder-list-panel" ref="panelRef" class="min-h-0 flex-1 px-2 pb-3 pt-2 md:overflow-y-auto" role="tabpanel" :aria-labelledby="`builder-tab-${shown}`" @scroll.passive="tip = null">
      <ul>
        <li v-for="subject in items" :key="subject.id">
          <button
            type="button"
            draggable="true"
            :aria-pressed="subject.id === chosen ? 'true' : 'false'"
            class="group flex w-full cursor-grab items-center gap-2.5 rounded-lg px-2 py-1.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 active:cursor-grabbing"
            :class="subject.id === chosen ? 'bg-blue-50' : 'hover:bg-gray-200/60'"
            :data-testid="`builder-subject-${subject.id}`"
            @mouseenter="showTip($event, subject)"
            @mouseleave="hideTip"
            @focus="showTip($event, subject)"
            @blur="hideTip"
            @click="emit('choose', subject)"
            @dragstart="onDragStart($event, subject)"
            @dragend="emit('drag', null)"
          >
            <BuilderAvatar :target="subject" size="header" />
            <span class="min-w-0 flex-1">
              <span data-cut class="block truncate text-sm font-medium leading-5" :class="subject.id === chosen ? 'text-blue-800' : 'text-gray-900'">{{ subject.name }}</span>
              <span v-if="subject.description" data-cut class="block truncate text-xs leading-4 text-gray-500">{{ subject.description }}</span>
            </span>
            <Icon v-if="subject.id === chosen" icon="heroicons:check" class="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
            <svg v-else class="h-4 w-4 shrink-0 text-gray-300 group-hover:text-gray-500" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="6" cy="4" r="1.2" /><circle cx="10" cy="4" r="1.2" /><circle cx="6" cy="8" r="1.2" /><circle cx="10" cy="8" r="1.2" /><circle cx="6" cy="12" r="1.2" /><circle cx="10" cy="12" r="1.2" /></svg>
          </button>
        </li>
      </ul>
      <div v-if="!items.length && query.trim()" class="px-2 py-3 text-sm text-gray-600" role="status">
        <p>{{ t('agentBuilder.list.none', { tab: label(shown) }) }}</p>
        <button v-if="found(other).length" type="button" class="mt-1 rounded font-medium text-blue-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="builder-list-other" @click="shown = other">{{ t('agentBuilder.list.other', { count: found(other).length, tab: label(other) }) }}</button>
      </div>
    </div>
    <!-- The whole text of a row that is cut off, beside the list, so that it hides no other name. -->
    <Teleport to="body">
      <div v-if="tip" class="pointer-events-none fixed z-50 max-w-[18rem] -translate-y-1/2 rounded-md bg-gray-900 px-3 py-2 text-xs leading-[1.125rem] text-white shadow-lg max-md:hidden" :style="{ top: `${tip.top}px`, right: `${tip.right}px` }" role="tooltip" data-testid="builder-tip">
        <p class="font-medium">{{ tip.subject.name }}</p>
        <p class="text-gray-200">{{ tip.subject.description }}</p>
      </div>
    </Teleport>
  </aside>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import BuilderAvatar from './BuilderAvatar.vue'
import { useLocalization } from '~/composables/useLocalization'
import type { BuilderTarget } from '~/prototype/builder/builderWorld.mjs'

const props = defineProps<{ subjects: readonly BuilderTarget[]; chosen: string | null }>()
const emit = defineEmits<{ (event: 'choose', subject: BuilderTarget): void; (event: 'drag', subject: BuilderTarget | null): void }>()
const { t } = useLocalization()
type Kind = BuilderTarget['kind']
const query = ref('')
const shown = ref<Kind>('agent')
const other = computed<Kind>(() => (shown.value === 'agent' ? 'team' : 'agent'))
const panelRef = ref<HTMLElement | null>(null)
const label = (kind: Kind) => t(kind === 'team' ? 'agentBuilder.list.teams' : 'agentBuilder.list.agents')
const found = (kind: Kind) => {
  const wanted = query.value.trim().toLowerCase()
  return props.subjects.filter((entry) => entry.kind === kind && (!wanted || `${entry.name} ${entry.description ?? ''}`.toLowerCase().includes(wanted)))
}
const tabs = computed(() => (['agent', 'team'] as const).map((kind) => ({ kind, items: found(kind) })))
const items = computed(() => found(shown.value))
const open = (kind: Kind) => { shown.value = kind; document.getElementById(`builder-tab-${kind}`)?.focus() }
watch([shown, query], () => { hideTip(); panelRef.value?.scrollTo({ top: 0 }) })

const tip = ref<{ subject: BuilderTarget; top: number; right: number } | null>(null)
let wait: ReturnType<typeof setTimeout> | undefined
const hideTip = () => { clearTimeout(wait); tip.value = null }
const showTip = (event: Event, subject: BuilderTarget) => {
  hideTip()
  const row = event.currentTarget as HTMLElement
  wait = setTimeout(() => {
    if (!row.isConnected || ![...row.querySelectorAll<HTMLElement>('[data-cut]')].some((text) => text.scrollWidth > text.clientWidth)) return
    const box = row.getBoundingClientRect()
    tip.value = { subject, top: box.top + box.height / 2, right: window.innerWidth - box.left + 14 }
  }, 350)
}
onBeforeUnmount(hideTip)
/** What hangs on the pointer is the agent as a small card, not the whole row. */
const onDragStart = (event: DragEvent, subject: BuilderTarget) => {
  hideTip()
  if (!event.dataTransfer) return
  event.dataTransfer.effectAllowed = 'copy'
  event.dataTransfer.setData('text/plain', subject.name)
  const row = event.currentTarget as HTMLElement
  const card = document.createElement('div')
  card.className = 'fixed left-0 top-0 -translate-y-[200%] flex items-center gap-2.5 rounded-lg border border-gray-300 bg-white py-1.5 pl-2 pr-4 text-sm font-medium text-gray-900 shadow-lg'
  card.append(row.firstElementChild!.cloneNode(true), subject.name)
  document.body.append(card)
  event.dataTransfer.setDragImage(card, 18, 22)
  setTimeout(() => card.remove(), 0)
  emit('drag', subject)
}
</script>
