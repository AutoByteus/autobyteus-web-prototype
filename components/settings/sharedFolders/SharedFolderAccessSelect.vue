<template>
  <!-- shared-folders-808 (design): a folder's access, REQ-014. One bordered select with one down arrow; each choice
       carries its own short line (DEC-029: "Read" / "Read, write"), and "Read, write" says why when this folder cannot have it. -->
  <div ref="root" class="relative">
    <button
      ref="trigger"
      type="button"
      class="flex min-w-[7.75rem] max-sm:min-w-0 items-center justify-between gap-1.5 rounded-lg border border-slate-300 bg-white py-1.5 pl-3 pr-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      aria-haspopup="listbox"
      :aria-expanded="open ? 'true' : 'false'"
      :aria-label="t('sharedFolders.access.label', { name: folderName })"
      :data-testid="`shared-folder-access-${folderId}`"
      @click.stop="open = !open"
    >
      <span class="whitespace-nowrap">{{ access === 'change' ? t('sharedFolders.access.change') : t('sharedFolders.access.read') }}</span>
      <svg class="h-4 w-4 text-slate-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m6 8 4 4 4-4" stroke-linecap="round" stroke-linejoin="round" /></svg>
    </button>
    <ul
      v-if="open"
      class="absolute right-0 top-full z-30 mt-1 w-72 rounded-lg border border-slate-200 bg-white py-1 shadow-lg max-sm:left-0 max-sm:right-auto"
      role="listbox"
      :aria-label="t('sharedFolders.access.label', { name: folderName })"
      :data-testid="`shared-folder-access-menu-${folderId}`"
      @keydown.esc.stop="close"
    >
      <li v-for="option in options" :key="option.value">
        <button
          type="button"
          role="option"
          :aria-selected="access === option.value ? 'true' : 'false'"
          :aria-disabled="option.disabled ? 'true' : undefined"
          class="flex w-full items-start gap-2 px-3 py-2 text-left focus:outline-none"
          :class="option.disabled ? 'cursor-default' : 'hover:bg-slate-50 focus:bg-slate-50'"
          :data-testid="`shared-folder-access-option-${option.value}`"
          @click.stop="choose(option)"
        >
          <svg class="mt-0.5 h-4 w-4 flex-shrink-0" :class="access === option.value ? 'text-blue-600' : 'text-transparent'" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m4.5 10.5 3.5 3.5 7.5-8" stroke-linecap="round" stroke-linejoin="round" /></svg>
          <span class="min-w-0">
            <span class="block text-sm font-medium" :class="option.disabled ? 'text-slate-400' : 'text-slate-900'">{{ option.label }}</span>
            <span class="mt-0.5 block text-xs leading-5" :class="option.disabled ? 'text-slate-500' : 'text-slate-500'">{{ option.line }}</span>
          </span>
        </button>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useLocalization } from '~/composables/useLocalization'
import type { Access } from '~/prototype/shared-folders/sharedFoldersWorld'

const props = defineProps<{ folderId: string; folderName: string; access: Access; writable: boolean }>()
const emit = defineEmits<{ (event: 'change', access: Access): void }>()
const { t } = useLocalization()
const open = ref(false)
const root = ref<HTMLElement | null>(null)
const trigger = ref<HTMLButtonElement | null>(null)

const options = computed(() => [
  { value: 'read' as Access, label: t('sharedFolders.access.read'), line: t('sharedFolders.access.readLine'), disabled: false },
  {
    value: 'change' as Access,
    label: t('sharedFolders.access.change'),
    line: props.writable ? t('sharedFolders.access.changeLine') : t('sharedFolders.access.changeRefused'),
    disabled: !props.writable,
  },
])

const close = () => { open.value = false; trigger.value?.focus() }
const choose = (option: { value: Access; disabled: boolean }) => {
  if (option.disabled) return
  open.value = false
  emit('change', option.value)
}
const outside = (event: MouseEvent) => { if (!root.value?.contains(event.target as Node)) open.value = false }
onMounted(() => document.addEventListener('click', outside))
onBeforeUnmount(() => document.removeEventListener('click', outside))
</script>
