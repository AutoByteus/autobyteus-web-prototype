<template>
  <!-- Design-only stand-in for Finder (Mac), Files (Linux) or File Explorer (Windows, windows-sr014-792), opened by Open or after New shared folder (Electron
       shell.openPath). Drawn only to show the moment after creation; not part of the product. Clicking AutoByteus
       (outside) or Escape brings the app back to the front. -->
  <Teleport to="body">
    <div class="fixed inset-0 z-[60]" data-testid="file-manager-backdrop" @click.self="emit('close')">
      <div class="absolute right-[6vw] top-[14vh] flex h-[300px] w-[520px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-xl border border-gray-300 bg-white text-[13px] shadow-2xl max-sm:right-4" role="dialog" :aria-label="`${appName}: ${baseName(path)}`" data-testid="file-manager-window">
        <div class="flex items-center gap-2 border-b border-gray-200 bg-gray-100 px-3 py-2">
          <button type="button" class="h-3 w-3 rounded-full bg-red-400 hover:bg-red-500" aria-label="Close" data-testid="file-manager-close" @click="emit('close')" />
          <span class="h-3 w-3 rounded-full bg-yellow-300" aria-hidden="true" />
          <span class="h-3 w-3 rounded-full bg-green-400" aria-hidden="true" />
          <span class="ml-2 flex min-w-0 items-center gap-1.5 font-semibold text-gray-700">
            <Icon icon="heroicons:folder-solid" class="h-4 w-4 text-sky-400" aria-hidden="true" />
            <span class="truncate">{{ baseName(path) }}</span>
          </span>
          <button type="button" class="ml-auto rounded px-1.5 py-0.5 text-gray-500 hover:bg-gray-200 hover:text-gray-800" title="New Folder" data-testid="file-manager-new-folder" @click="makeFolder">
            <Icon icon="heroicons:folder-plus" class="h-4 w-4" aria-hidden="true" />
          </button>
          <span class="text-xs text-gray-400">{{ appName }}</span>
        </div>
        <div v-if="files.length" class="grid flex-1 grid-cols-4 content-start gap-3 overflow-y-auto p-4 max-sm:grid-cols-3">
          <div v-for="item in files" :key="item.name" class="flex flex-col items-center gap-1 rounded-md p-1 text-center" :class="item.name === made ? 'bg-blue-100' : ''">
            <Icon :icon="item.folder ? 'heroicons:folder-solid' : 'heroicons:document-text'" class="h-10 w-10" :class="item.folder ? 'text-sky-400' : 'text-gray-400'" aria-hidden="true" />
            <span class="line-clamp-2 text-xs text-gray-700">{{ item.name }}</span>
          </div>
        </div>
        <div v-else class="flex flex-1 items-center justify-center text-gray-400" data-testid="file-manager-empty">This folder is empty.</div>
        <div class="truncate border-t border-gray-200 bg-gray-50 px-3 py-1 text-xs text-gray-500">{{ onWindowsPaths() ? displayPath(path) : path }}</div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { baseName, childrenOf, displayPath, newFolderIn, onWindowsPaths, useWindowsPaths } from '~/prototype/shared-folders/sharedFoldersWorld'
useWindowsPaths()
const appName = onWindowsPaths() ? 'File Explorer' : 'Finder'

const props = defineProps<{ path: string }>()
const emit = defineEmits<{ (event: 'close'): void }>()
const made = ref<string | null>(null)
const files = computed(() => {
  void made.value
  return [...childrenOf(props.path).folders.map((name) => ({ name, folder: true })), ...childrenOf(props.path).files.map((name) => ({ name, folder: false }))]
})
/** Finder's New Folder (shown so the reviewer can make a folder outside AutoByteus and see it listed, flow 2.2). */
const makeFolder = () => { made.value = newFolderIn(props.path) }
const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') emit('close') }
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>
