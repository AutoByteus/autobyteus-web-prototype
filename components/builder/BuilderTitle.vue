<template>
  <!-- The place's name where New chat has its agent's, and below it who does the work here, unless it has the place's own name. With several builders on the node,
       an arrow chooses who gets the message. -->
  <div ref="rootRef" class="flex max-w-full flex-col items-center">
    <h1 v-if="!several" class="px-3 py-1 text-center text-[1.5rem] font-semibold leading-tight tracking-tight text-gray-900 sm:text-[1.75rem]">{{ title }}</h1>
    <div v-else class="relative max-w-full">
      <h1 class="flex justify-center">
        <button
          ref="triggerRef"
          type="button"
          class="group inline-flex max-w-full items-center gap-3 rounded-xl px-3 py-1 text-[1.5rem] font-semibold leading-tight tracking-tight text-gray-900 transition-colors hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 sm:text-[1.75rem]"
          :class="open ? 'bg-gray-50' : ''"
          aria-haspopup="menu"
          :aria-expanded="open ? 'true' : 'false'"
          :aria-label="t('agentBuilder.choice.trigger', { name: current!.name })"
          data-testid="builder-choice"
          @click="toggle"
          @keydown.down.prevent="open || toggle()"
        >
          {{ title }}
          <Icon icon="heroicons:chevron-down" class="h-5 w-5 shrink-0 text-gray-400 transition-transform duration-150 group-hover:text-gray-600 motion-reduce:transition-none" :class="open ? 'rotate-180' : ''" aria-hidden="true" />
        </button>
      </h1>
      <div v-if="open" ref="menuRef" role="menu" :aria-label="t('agentBuilder.choice.menu')" class="absolute left-1/2 top-full z-50 mt-8 max-h-72 w-[23rem] max-w-[calc(100vw-1rem)] -translate-x-1/2 overflow-y-auto rounded-lg border border-gray-200 bg-white p-1 text-left shadow-lg" data-testid="builder-choice-menu" @keydown="onKeydown">
        <button v-for="entry in builders" :key="entry.id" type="button" role="menuitemradio" :aria-checked="entry.id === current!.id ? 'true' : 'false'" class="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left hover:bg-gray-100 focus:bg-gray-100 focus:outline-none" :data-testid="`builder-choice-${entry.id}`" @click="choose(entry)">
          <BuilderAvatar :target="entry" size="small" />
          <span class="min-w-0 flex-1">
            <span class="block truncate text-[0.8125rem] font-medium text-gray-900">{{ entry.name }}</span>
            <span v-if="entry.description" class="block truncate text-xs text-gray-500">{{ entry.description }}</span>
          </span>
          <Icon v-if="entry.id === current!.id" icon="heroicons:check" class="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
        </button>
      </div>
    </div>
    <p v-if="current && current.name !== title" class="mt-0.5 max-w-full truncate px-3 text-center text-sm text-gray-500" data-testid="builder-current">{{ t('agentBuilder.by', { name: current.name }) }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import { Icon } from '@iconify/vue'
import BuilderAvatar from './BuilderAvatar.vue'
import { useLocalization } from '~/composables/useLocalization'
import type { Builder } from '~/prototype/builder/builderWorld.mjs'

const props = defineProps<{ title: string; builders: readonly Builder[]; current: Builder | null }>()
const emit = defineEmits<{ (event: 'choose', builder: Builder): void }>()
const { t } = useLocalization()
const several = computed(() => props.builders.length > 1 && props.current)
const open = ref(false)
const rootRef = ref<HTMLElement | null>(null)
const triggerRef = ref<HTMLElement | null>(null)
const menuRef = ref<HTMLElement | null>(null)
const outside = (event: PointerEvent) => { if (!rootRef.value?.contains(event.target as Node)) close(false) }
const close = (back: boolean) => { open.value = false; document.removeEventListener('pointerdown', outside); if (back) triggerRef.value?.focus() }
const rows = () => [...(menuRef.value?.querySelectorAll<HTMLElement>('[role="menuitemradio"]') ?? [])]
const toggle = async () => {
  if (open.value) return close(true)
  open.value = true
  document.addEventListener('pointerdown', outside)
  await nextTick()
  rows().find((row) => row.getAttribute('aria-checked') === 'true')?.focus()
}
const choose = (builder: Builder) => { close(false); emit('choose', builder) }
const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') { event.preventDefault(); return close(true) }
  if (event.key === 'Tab') return close(false)
  const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0
  if (!step) return
  event.preventDefault()
  const all = rows()
  all[(all.indexOf(document.activeElement as HTMLElement) + step + all.length) % all.length]?.focus()
}
onBeforeUnmount(() => document.removeEventListener('pointerdown', outside))
</script>
