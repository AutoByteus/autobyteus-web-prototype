<template>
  <div ref="root" class="relative" @keydown.esc.stop="close(true)">
    <button ref="trigger" type="button" :class="buttonClass" aria-haspopup="menu" :aria-expanded="open" :aria-label="label" :disabled="disabled" :data-testid="testid" @click="toggle"><slot /></button>
    <div v-if="open" role="menu" class="absolute right-0 z-30 w-max min-w-44 max-w-72 rounded-lg border border-gray-200 bg-white py-1 shadow-lg" :class="up ? 'bottom-full mb-1' : 'top-full mt-1'">
      <button
        v-for="item in items" :key="item.id" type="button" role="menuitem" class="block w-full px-3 py-2 text-left text-sm hover:bg-gray-50 focus:bg-gray-50 focus:outline-none" :class="item.danger ? 'text-red-700' : 'text-gray-700'"
        :data-testid="`vault-menu-${item.id}`" @click="close(true); emit('select', item.id)" @keydown.down.prevent="step($event, 1)" @keydown.up.prevent="step($event, -1)"
      >{{ item.name }}<span v-if="item.note" class="block text-xs text-gray-500">{{ item.note }}</span></button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

defineProps<{ items: { id: string; name: string; note?: string; danger?: boolean }[]; buttonClass: string; label?: string; disabled?: boolean; testid?: string }>()
const emit = defineEmits<{ (event: 'select', id: string): void }>()
const open = ref(false)
const up = ref(false)
const root = ref<HTMLElement | null>(null)
const trigger = ref<HTMLButtonElement | null>(null)
const close = (focus = false) => { if (!open.value) return; open.value = false; if (focus) trigger.value?.focus() }
const toggle = async () => {
  up.value = window.innerHeight - (trigger.value?.getBoundingClientRect().bottom ?? 0) < 180
  open.value = !open.value; if (open.value) { await nextTick(); root.value?.querySelector<HTMLElement>('[role=menuitem]')?.focus() }
}
const step = (event: KeyboardEvent, by: number) => {
  const all = [...root.value!.querySelectorAll<HTMLElement>('[role=menuitem]')]
  all[(all.indexOf(event.currentTarget as HTMLElement) + by + all.length) % all.length]!.focus()
}
const outside = (event: Event) => { if (!root.value?.contains(event.target as Node)) close() }
onMounted(() => document.addEventListener('pointerdown', outside))
onBeforeUnmount(() => document.removeEventListener('pointerdown', outside))
</script>
