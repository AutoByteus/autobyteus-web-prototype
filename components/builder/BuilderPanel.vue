<template>
  <!-- The right panel: everything he can evaluate or improve, and the computers once there are some. A row is dragged to the area
       or clicked; both do the same. It collapses to a strip of icons like the app's own right panel. -->
  <div v-if="!panel.open" class="relative flex h-full w-[50px] flex-none flex-col items-center border-l border-gray-200 bg-white py-4 max-md:hidden" data-testid="builder-strip">
    <div class="flex flex-col space-y-4">
      <button v-for="tab in tabs" :key="tab.name" type="button" class="group relative rounded-md p-2 transition-colors hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" :class="tab.name === shown ? 'bg-blue-50 text-blue-600' : ''" :aria-label="tab.label" :data-testid="`builder-strip-${tab.name}`" @click="expand(tab.name)">
        <Icon :icon="tab.icon" class="h-5 w-5" :class="tab.name === shown ? 'text-gray-900' : 'text-gray-500'" aria-hidden="true" />
        <span class="invisible absolute right-full top-1/2 z-50 mr-2 -translate-y-1/2 whitespace-nowrap rounded bg-gray-900 px-2 py-1 text-xs text-white opacity-0 transition-all group-hover:visible group-hover:opacity-100" aria-hidden="true">{{ tab.label }}</span>
      </button>
    </div>
  </div>
  <template v-else>
    <div class="relative z-10 -ml-0.5 w-1 flex-none cursor-col-resize transition-colors hover:bg-gray-400 active:bg-gray-500 max-md:hidden" data-testid="builder-panel-resize" @mousedown="resize"></div>
    <aside ref="asideRef" class="flex min-h-0 shrink-0 flex-col border-gray-200 bg-gray-50 max-md:border-t md:w-[var(--builder-panel)] md:border-l" :style="{ '--builder-panel': `${width}px` }" :aria-label="t('agentBuilder.list.title')" data-testid="builder-list">
      <!-- While he searches, each number is the matches there, also on the tab that is not open. -->
      <div class="flex h-14 shrink-0 items-end border-b border-gray-200 bg-white pl-2 pr-1">
        <div class="no-scrollbar flex h-full min-w-0 flex-1 items-stretch overflow-x-auto" role="tablist" :aria-label="t('agentBuilder.list.title')" @keydown.left.prevent="step(-1)" @keydown.right.prevent="step(1)">
          <button
            v-for="tab in tabs"
            :id="`builder-tab-${tab.name}`"
            :key="tab.name"
            type="button"
            role="tab"
            :aria-selected="tab.name === shown ? 'true' : 'false'"
            aria-controls="builder-list-panel"
            :tabindex="tab.name === shown ? 0 : -1"
            class="relative flex shrink-0 grow items-center justify-center gap-1.5 whitespace-nowrap px-2 pt-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
            :class="tab.name === shown ? 'text-blue-600' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'"
            :data-testid="`builder-tab-${tab.name}`"
            @click="shown = tab.name"
          >
            {{ tab.label }}<span v-if="tab.count !== null" class="text-xs font-normal tabular-nums" :class="tab.name === shown ? 'text-blue-600' : 'text-gray-500'">{{ tab.count }}</span>
            <span v-if="tab.name === shown" class="absolute inset-x-0 bottom-0 h-0.5 rounded-t-sm bg-blue-600" aria-hidden="true"></span>
          </button>
        </div>
        <button type="button" class="mb-2.5 ml-1 mr-1 shrink-0 rounded-md p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 max-md:hidden" :title="t('shell.components.layout.RightSideTabs.toggle_sidebar')" :aria-label="t('shell.components.layout.RightSideTabs.toggle_sidebar')" data-testid="builder-panel-toggle" @click="panel.open = false">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M15 3v18" /></svg>
        </button>
      </div>
      <div v-if="shown === 'computers'" id="builder-list-panel" class="min-h-0 flex-1" role="tabpanel" aria-labelledby="builder-tab-computers"><ComputersPanel /></div>
      <template v-else>
        <div class="px-3 pb-1 pt-3">
          <div class="flex items-center gap-2 rounded-md border border-gray-300 bg-white px-2.5 focus-within:border-blue-400">
            <Icon icon="heroicons:magnifying-glass" class="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
            <input v-model="query" type="search" class="w-full border-0 bg-transparent px-0 py-1.5 text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-0" :placeholder="t('agentBuilder.list.search')" :aria-label="t('agentBuilder.list.search')" data-testid="builder-list-search">
          </div>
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
            <p v-if="!found(other).length">{{ t('agentBuilder.list.none') }}</p>
            <button v-if="found(other).length" type="button" class="rounded font-medium text-blue-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="builder-list-other" @click="shown = other">{{ t('agentBuilder.list.other', { count: found(other).length, tab: label(other) }) }}</button>
          </div>
        </div>
      </template>
      <!-- The whole text of a row that is cut off, beside the list, so that it hides no other name. -->
      <Teleport to="body">
        <div v-if="tip" class="pointer-events-none fixed z-50 max-w-[18rem] -translate-y-1/2 rounded-md bg-gray-900 px-3 py-2 text-xs leading-[1.125rem] text-white shadow-lg max-md:hidden" :style="{ top: `${tip.top}px`, right: `${tip.right}px` }" role="tooltip" data-testid="builder-tip">
          <p class="font-medium">{{ tip.subject.name }}</p>
          <p class="text-gray-200">{{ tip.subject.description }}</p>
        </div>
      </Teleport>
    </aside>
  </template>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import BuilderAvatar from './BuilderAvatar.vue'
import ComputersPanel from '~/components/workspace/tools/ComputersPanel.vue'
import { useLocalization } from '~/composables/useLocalization'
import { useManagedComputersStore } from '~/stores/managedComputersStore'
import type { BuilderTarget } from '~/prototype/builder/builderWorld.mjs'

const props = defineProps<{ subjects: readonly BuilderTarget[]; chosen: string | null }>()
const emit = defineEmits<{ (event: 'choose', subject: BuilderTarget): void; (event: 'drag', subject: BuilderTarget | null): void }>()
const { t } = useLocalization()
const managed = useManagedComputersStore()
type Kind = BuilderTarget['kind']
type Tab = Kind | 'computers'
const query = ref('')
const shown = ref<Tab>('agent')
const other = computed<Kind>(() => (shown.value === 'agent' ? 'team' : 'agent'))
const panelRef = ref<HTMLElement | null>(null)
const label = (kind: Kind) => t(kind === 'team' ? 'agentBuilder.list.teams' : 'agentBuilder.list.agents')
const found = (kind: Kind) => {
  const wanted = query.value.trim().toLowerCase()
  return props.subjects.filter((entry) => entry.kind === kind && (!wanted || `${entry.name} ${entry.description ?? ''}`.toLowerCase().includes(wanted)))
}
const isDesktopApp = typeof window !== 'undefined' && Boolean(window.electronAPI)
/** The same computers as the app's Computers tab shows. */
const computers = computed(() => managed.kept.some((computer) => (isDesktopApp && !computer.own) || computer.forEvaluations))
const tabs = computed<{ name: Tab; label: string; icon: string; count: number | null }[]>(() => [
  { name: 'agent', label: label('agent'), icon: 'heroicons:users', count: found('agent').length },
  { name: 'team', label: label('team'), icon: 'heroicons:user-group', count: found('team').length },
  ...(computers.value ? [{ name: 'computers' as const, label: t('shell.rightTabs.computers'), icon: 'heroicons:computer-desktop', count: null }] : []),
])
const items = computed(() => (shown.value === 'computers' ? [] : found(shown.value)))
const step = (by: number) => {
  const next = tabs.value[(tabs.value.findIndex((tab) => tab.name === shown.value) + by + tabs.value.length) % tabs.value.length]!
  shown.value = next.name
  document.getElementById(`builder-tab-${next.name}`)?.focus()
}
watch(computers, (there) => { if (!there && shown.value === 'computers') shown.value = 'agent' })
watch([shown, query], () => { hideTip(); panelRef.value?.scrollTo({ top: 0 }) })

// Open or collapsed, and how wide: remembered.
const PANEL_KEY = 'autobyteus.agentBuilder.panel'
const kept = (() => { try { return JSON.parse(localStorage.getItem(PANEL_KEY) || 'null') as { open?: boolean; width?: number | null } | null } catch { return null } })()
const panel = reactive({ open: kept?.open !== false, width: kept?.width ?? null as number | null })
watch(panel, () => { hideTip(); try { localStorage.setItem(PANEL_KEY, JSON.stringify(panel)) } catch { /* not kept */ } })
const asideRef = ref<HTMLElement | null>(null)
const NARROWEST = 264
const LEFT_OVER = 340
const space = ref(1120)
const width = computed(() => Math.max(NARROWEST, Math.min(panel.width ?? 336, space.value - LEFT_OVER)))
const measure = () => { const all = asideRef.value?.parentElement?.clientWidth; if (all) space.value = all }
onMounted(() => { measure(); window.addEventListener('resize', measure) })
onBeforeUnmount(() => window.removeEventListener('resize', measure))
const resize = (event: MouseEvent) => {
  event.preventDefault()
  measure()
  const [from, wide] = [event.clientX, width.value]
  const drag = (move: MouseEvent) => { panel.width = Math.max(NARROWEST, Math.min(wide + from - move.clientX, space.value - LEFT_OVER)) }
  const stop = () => { document.removeEventListener('mousemove', drag); document.removeEventListener('mouseup', stop) }
  document.addEventListener('mousemove', drag)
  document.addEventListener('mouseup', stop)
}
const expand = (tab: Tab = shown.value) => { shown.value = tab; panel.open = true; void nextTick(() => { measure(); document.getElementById(`builder-tab-${tab}`)?.focus() }) }
defineExpose({ expand: () => { if (!panel.open || shown.value === 'computers') expand('agent') } })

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

<style scoped>
.no-scrollbar { scrollbar-width: none; }
.no-scrollbar::-webkit-scrollbar { display: none; }
</style>
