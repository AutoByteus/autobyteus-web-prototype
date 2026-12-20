<template>
  <!-- The menu at the left of API keys and Others: groups of names, each with a small dot. Narrow: above the rest, in a gray field that scrolls. -->
  <nav ref="menu" class="relative max-h-72 w-full flex-shrink-0 overflow-y-auto rounded-xl bg-gray-50 p-2 lg:-ml-3 lg:max-h-none lg:w-64 lg:rounded-none lg:border-r lg:border-gray-100 lg:bg-transparent lg:p-0 lg:pr-4" :aria-label="label">
    <template v-for="(group, index) in groups" :key="group.id">
      <h3 class="px-3 pb-1.5 pt-2 text-xs font-semibold uppercase tracking-wider text-gray-500" :class="index ? 'mt-3' : ''">{{ group.name }}</h3>
      <button
        v-for="item in group.items" :key="item.id" type="button" class="flex w-full items-center rounded-lg px-3 py-2.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
        :class="selected === item.id ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-white hover:text-gray-900 lg:hover:bg-gray-50'"
        :aria-current="selected === item.id ? 'true' : undefined" :data-testid="`${testid}-${item.id}`" @click="emit('select', item.id)"
      >
        <Icon v-if="item.dot === 'new'" icon="heroicons:plus-20-solid" class="-ml-1 mr-2 h-4 w-4 flex-shrink-0" aria-hidden="true" />
        <span v-else class="mr-3 h-2 w-2 flex-shrink-0 rounded-full" :class="DOTS[item.dot]" aria-hidden="true"></span>
        <span class="truncate text-sm font-medium" :title="item.name">{{ item.name }}</span>
        <span v-if="item.dotText" class="sr-only">{{ item.dotText }}</span>
      </button>
    </template>
  </nav>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import type { MenuGroup } from './vaultMenu'

defineProps<{ groups: MenuGroup[]; selected: string; label: string; testid: string }>()
const emit = defineEmits<{ (event: 'select', id: string): void }>()
/** A link can open the page on an entry further down: show it, without moving the page. */
const menu = ref<HTMLElement | null>(null)
onMounted(() => { const item = menu.value?.querySelector<HTMLElement>('[aria-current]'); if (item) menu.value!.scrollTop = item.offsetTop - menu.value!.clientHeight / 2 })
/** noKeyNeeded: the name stays aligned, without a dot. */
const DOTS: Record<string, string> = { ready: 'bg-green-500', attention: 'bg-amber-500', none: 'bg-gray-300', unknown: 'bg-gray-300' }
</script>
