<template>
  <!-- Everything he can evaluate or improve. A row is dragged to the area or clicked; both do the same. -->
  <aside class="flex min-h-0 shrink-0 flex-col border-gray-200 bg-gray-50 max-md:border-t md:w-[15.5rem] md:border-l xl:w-[19rem]" :aria-label="t('agentBuilder.list.title')" data-testid="builder-list">
    <div class="px-4 pb-3 pt-6">
      <h2 class="text-[0.9375rem] font-semibold text-gray-900">{{ t('agentBuilder.list.title') }}</h2>
      <div class="mt-3 flex items-center gap-2 rounded-md border border-gray-300 bg-white px-2.5 focus-within:border-blue-400">
        <Icon icon="heroicons:magnifying-glass" class="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
        <input v-model="query" type="search" class="w-full border-0 bg-transparent px-0 py-1.5 text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-0" :placeholder="t('agentBuilder.list.search')" :aria-label="t('agentBuilder.list.search')" data-testid="builder-list-search">
      </div>
    </div>
    <div class="min-h-0 flex-1 px-2 md:overflow-y-auto">
      <template v-for="group in groups" :key="group.kind">
        <!-- Both headings stay in view with their number, so that the teams are not lost below many agents; a click goes there. -->
        <h3 class="sticky bottom-0 top-0 z-10 bg-gray-50">
          <button type="button" class="flex w-full items-baseline gap-1.5 rounded-md px-2 py-1.5 text-left text-xs font-medium text-gray-600 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500" :data-testid="`builder-list-${group.kind}`" @click="goTo(group.kind)">
            {{ t(group.kind === 'team' ? 'agentBuilder.list.teams' : 'agentBuilder.list.agents') }}<span class="font-normal tabular-nums text-gray-500">{{ group.items.length }}</span>
          </button>
        </h3>
        <ul :ref="(list) => { lists[group.kind] = list as HTMLElement | null }" class="scroll-mt-8 pb-3">
          <li v-for="subject in group.items" :key="subject.id">
            <button
              type="button"
              draggable="true"
              :aria-pressed="subject.id === chosen ? 'true' : 'false'"
              class="group flex w-full cursor-grab items-center gap-2.5 rounded-lg px-2 py-1.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 active:cursor-grabbing"
              :class="subject.id === chosen ? 'bg-blue-50' : 'hover:bg-gray-200/60'"
              :title="subject.description || undefined"
              :data-testid="`builder-subject-${subject.id}`"
              @click="emit('choose', subject)"
              @dragstart="onDragStart($event, subject)"
              @dragend="emit('drag', null)"
            >
              <BuilderAvatar :target="subject" size="header" />
              <span class="min-w-0 flex-1">
                <span class="block truncate text-sm font-medium leading-5" :class="subject.id === chosen ? 'text-blue-800' : 'text-gray-900'">{{ subject.name }}</span>
                <span v-if="subject.description" class="block truncate text-xs leading-4 text-gray-500">{{ subject.description }}</span>
              </span>
              <Icon v-if="subject.id === chosen" icon="heroicons:check" class="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
              <svg v-else class="h-4 w-4 shrink-0 text-gray-300 group-hover:text-gray-500" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="6" cy="4" r="1.2" /><circle cx="10" cy="4" r="1.2" /><circle cx="6" cy="8" r="1.2" /><circle cx="10" cy="8" r="1.2" /><circle cx="6" cy="12" r="1.2" /><circle cx="10" cy="12" r="1.2" /></svg>
            </button>
          </li>
        </ul>
      </template>
      <p v-if="!groups.length && query" class="px-2 py-3 text-sm text-gray-500">{{ t('agentBuilder.list.none') }}</p>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import BuilderAvatar from './BuilderAvatar.vue'
import { useLocalization } from '~/composables/useLocalization'
import type { BuilderTarget } from '~/prototype/builder/builderWorld.mjs'

const props = defineProps<{ subjects: readonly BuilderTarget[]; chosen: string | null }>()
const emit = defineEmits<{ (event: 'choose', subject: BuilderTarget): void; (event: 'drag', subject: BuilderTarget | null): void }>()
const { t } = useLocalization()
const query = ref('')
const lists: Partial<Record<'agent' | 'team', HTMLElement | null>> = {}
const goTo = (kind: 'agent' | 'team') => lists[kind]?.scrollIntoView({ block: 'start' })
const groups = computed(() => {
  const wanted = query.value.trim().toLowerCase()
  const found = props.subjects.filter((entry) => !wanted || `${entry.name} ${entry.description ?? ''}`.toLowerCase().includes(wanted))
  return (['agent', 'team'] as const).map((kind) => ({ kind, items: found.filter((entry) => entry.kind === kind) })).filter((group) => group.items.length)
})
/** What hangs on the pointer is the agent as a small card, not the whole row. */
const onDragStart = (event: DragEvent, subject: BuilderTarget) => {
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
