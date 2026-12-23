<template>
  <!-- Only with several builders on the node: which one the user talks to, beside the model and in its look. -->
  <div ref="rootRef" class="relative min-w-0 max-w-[16rem]">
    <button
      ref="triggerRef"
      type="button"
      class="inline-flex max-w-full items-center gap-1.5 rounded-md px-2 py-1 text-[0.8125rem] leading-5 transition-colors hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
      :class="popover.open.value ? 'bg-gray-100' : ''"
      aria-haspopup="menu"
      :aria-expanded="popover.open.value ? 'true' : 'false'"
      :aria-label="t('agentBuilder.choice.trigger', { name: current.name })"
      data-testid="builder-choice"
      @click="open"
    >
      <span class="truncate whitespace-nowrap font-medium text-gray-800">{{ current.name }}</span>
      <Icon icon="heroicons:chevron-down" class="h-3.5 w-3.5 flex-shrink-0 text-gray-400" aria-hidden="true" />
    </button>
    <div v-if="popover.open.value && popover.narrow.value" class="fixed inset-0 z-40 bg-black/20" aria-hidden="true"></div>
    <div
      v-if="popover.open.value"
      ref="menuRef"
      role="menu"
      :aria-label="t('agentBuilder.choice.menu')"
      class="z-50 overflow-y-auto rounded-lg border border-gray-200 bg-white p-1 text-left shadow-lg"
      :class="popover.narrow.value ? 'fixed inset-x-2 bottom-2 max-h-[80vh]' : ['absolute right-0 w-[19rem] max-w-[calc(100vw-1rem)]', popover.placement.value === 'above' ? 'bottom-full mb-1.5' : 'top-full mt-1.5']"
      :style="popover.narrow.value ? undefined : { maxHeight: `${popover.maxHeight.value}px`, ...inBoundary.style.value }"
      data-testid="builder-choice-menu"
      @keydown="onKeydown"
    >
      <button
        v-for="builder in builders"
        :key="builder.id"
        type="button"
        role="menuitemradio"
        :aria-checked="builder.id === current.id ? 'true' : 'false'"
        class="flex w-full items-start gap-2 rounded-md px-2 py-1.5 text-left hover:bg-gray-100 focus:bg-gray-100 focus:outline-none"
        :data-testid="`builder-choice-${builder.id}`"
        @click="choose(builder)"
      >
        <span class="min-w-0 flex-1">
          <span class="block truncate text-[0.8125rem] font-medium leading-5 text-gray-900">{{ builder.name }}</span>
          <span v-if="builder.description" class="line-clamp-2 text-xs leading-4 text-gray-500">{{ builder.description }}</span>
        </span>
        <span class="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center"><Icon v-if="builder.id === current.id" icon="heroicons:check" class="h-4 w-4 text-blue-600" aria-hidden="true" /></span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { useAnchoredPopover } from '~/composables/popover/useAnchoredPopover'
import { useMenuInBoundary } from '~/composables/popover/useMenuInBoundary'
import { useLocalization } from '~/composables/useLocalization'
import type { Builder } from '~/prototype/builder/builderWorld.mjs'

defineProps<{ builders: readonly Builder[]; current: Builder }>()
const emit = defineEmits<{ (event: 'choose', builder: Builder): void }>()
const { t } = useLocalization()
const rootRef = ref<HTMLElement | null>(null)
const triggerRef = ref<HTMLElement | null>(null)
const menuRef = ref<HTMLElement | null>(null)
const popover = useAnchoredPopover(rootRef, triggerRef, 200)
const inBoundary = useMenuInBoundary(menuRef, computed(() => popover.open.value), computed(() => !popover.narrow.value))
const rows = () => [...(menuRef.value?.querySelectorAll<HTMLElement>('[role="menuitemradio"]') ?? [])]
const open = async () => {
  await popover.toggle()
  await nextTick()
  if (popover.open.value) (rows().find((row) => row.getAttribute('aria-checked') === 'true') ?? rows()[0])?.focus()
}
const choose = (builder: Builder) => { emit('choose', builder); popover.close(true) }
const onKeydown = (event: KeyboardEvent) => {
  const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0
  if (!step) return
  event.preventDefault()
  const all = rows()
  all[(all.indexOf(document.activeElement as HTMLElement) + step + all.length) % all.length]?.focus()
}
</script>
