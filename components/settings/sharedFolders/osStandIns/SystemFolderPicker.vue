<template>
  <!-- Design-only stand-in for the operating system's folder picker (Electron dialog.showOpenDialog, openDirectory +
       createDirectory: the system's own New Folder button, DEC-028).
       It is drawn only so the journey can be walked; it is not a proposed AutoByteus dialog. -->
  <Teleport to="body">
    <div class="fixed inset-0 z-[60] flex items-start justify-center bg-black/20 p-4 pt-[8vh]" data-testid="system-folder-picker" @click.self="finish(null)">
      <div class="flex h-[440px] max-h-[80vh] w-[680px] max-w-full flex-col overflow-hidden rounded-xl border border-gray-300 bg-white text-[13px] shadow-2xl" role="dialog" aria-modal="true" aria-label="Choose a folder">
        <div class="flex items-center gap-2 border-b border-gray-200 bg-gray-100 px-3 py-2">
          <button type="button" class="rounded px-1.5 py-0.5 text-gray-500 hover:bg-gray-200 disabled:opacity-30" :disabled="current === '/'" aria-label="Back" data-testid="system-folder-picker-up" @click="go(parentOf(current))">‹</button>
          <span class="min-w-0 flex-1 truncate text-center font-semibold text-gray-700">{{ baseName(current) }}</span>
          <span class="w-6" />
        </div>
        <div class="flex min-h-0 flex-1">
          <nav class="w-40 flex-shrink-0 overflow-y-auto border-r border-gray-200 bg-gray-50 px-2 py-2 max-sm:hidden" aria-label="Places">
            <button
              v-for="place in pickerPlaces"
              :key="place.path"
              type="button"
              class="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left"
              :class="current === place.path ? 'bg-gray-200 text-gray-900' : 'text-gray-700 hover:bg-gray-100'"
              @click="go(place.path)"
            >
              <Icon :icon="place.icon" class="h-4 w-4 text-blue-500" aria-hidden="true" />
              <span class="truncate">{{ place.label }}</span>
            </button>
          </nav>
          <div class="min-w-0 flex-1 overflow-y-auto p-1.5" role="listbox" aria-label="Folders">
            <div
              v-for="name in children.folders"
              :key="name"
              class="flex items-center rounded-md"
              :class="selected === join(current, name) ? 'bg-blue-600 text-white' : name.startsWith('.') ? 'text-gray-400 hover:bg-gray-100' : 'text-gray-800 hover:bg-gray-100'"
            >
              <button
                type="button"
                role="option"
                :aria-selected="selected === join(current, name)"
                class="flex min-w-0 flex-1 items-center gap-2 px-2 py-1.5 text-left"
                :data-testid="`system-folder-${name}`"
                @click="selected = join(current, name)"
                @dblclick="go(join(current, name))"
              >
                <Icon icon="heroicons:folder-solid" class="h-4 w-4 flex-shrink-0" :class="selected === join(current, name) ? 'text-white' : 'text-sky-400'" aria-hidden="true" />
                <span class="min-w-0 flex-1 truncate">{{ name }}</span>
              </button>
              <button type="button" class="px-2.5 py-1.5 text-sm opacity-70 hover:opacity-100" :aria-label="`Go into ${name}`" :data-testid="`system-folder-enter-${name}`" @click="go(join(current, name))">›</button>
            </div>
            <div v-for="name in children.files" :key="name" class="flex items-center gap-2 px-2 py-1.5 text-gray-400">
              <Icon icon="heroicons:document" class="h-4 w-4 flex-shrink-0" aria-hidden="true" />
              <span class="truncate">{{ name }}</span>
            </div>
          </div>
        </div>
        <!-- New Folder: the system's own sheet, asking for the name. -->
        <form v-if="naming" class="flex flex-wrap items-center gap-2 border-t border-gray-200 bg-white px-3 py-2.5" data-testid="system-folder-picker-naming" @submit.prevent="makeFolder">
          <label for="system-folder-picker-name" class="text-gray-700">Name of new folder:</label>
          <input id="system-folder-picker-name" ref="nameInput" v-model="newName" type="text" class="min-w-0 flex-1 basis-40 rounded border border-gray-300 px-2 py-1 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200" data-testid="system-folder-picker-name" @keydown.esc.stop.prevent="naming = false" />
          <span v-if="nameTaken" class="w-full text-xs text-red-600">The name “{{ newName.trim() }}” is already taken.</span>
          <div class="ml-auto flex gap-2">
            <button type="button" class="rounded-md border border-gray-300 bg-white px-3 py-1 text-gray-700" @click="naming = false">Cancel</button>
            <button type="submit" class="rounded-md bg-blue-600 px-3 py-1 font-medium text-white disabled:opacity-50" :disabled="!newName.trim() || nameTaken" data-testid="system-folder-picker-create">Create</button>
          </div>
        </form>
        <div v-else class="flex items-center justify-end gap-2 border-t border-gray-200 bg-gray-50 px-3 py-2.5">
          <button type="button" class="mr-auto rounded-md border border-gray-300 bg-white px-3 py-1 text-gray-700" data-testid="system-folder-picker-new-folder" @click="startNaming">New Folder</button>
          <button type="button" class="rounded-md border border-gray-300 bg-white px-4 py-1 text-gray-700" data-testid="system-folder-picker-cancel" @click="finish(null)">Cancel</button>
          <button type="button" class="rounded-md bg-blue-600 px-4 py-1 font-medium text-white" data-testid="system-folder-picker-choose" @click="finish(selected ?? current)">{{ onWindowsPaths() ? 'Select Folder' : 'Open' }}</button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { HOME, baseName, childrenOf, join, makeFolderIn, parentOf, pickerPlaces, onWindowsPaths, useWindowsPaths } from '~/prototype/shared-folders/sharedFoldersWorld'
useWindowsPaths()

const emit = defineEmits<{ (event: 'result', path: string | null): void }>()
const current = ref(HOME)
const selected = ref<string | null>(null)
const diskVersion = ref(0)
const children = computed(() => { diskVersion.value; return childrenOf(current.value) })
const naming = ref(false)
const newName = ref('')
const nameInput = ref<HTMLInputElement | null>(null)
const nameTaken = computed(() => { diskVersion.value; return childrenOf(current.value).folders.includes(newName.value.trim()) })
const startNaming = async () => {
  naming.value = true
  newName.value = 'untitled folder'
  await nextTick()
  nameInput.value?.select()
}
/** The new folder is made where the picker is and selected, so Open chooses it. */
const makeFolder = () => {
  const name = newName.value.trim()
  if (!name || nameTaken.value) return
  const { path } = makeFolderIn(current.value, name)
  diskVersion.value += 1
  naming.value = false
  selected.value = path
}
const go = (path: string) => { current.value = path; selected.value = null }
const finish = (path: string | null) => emit('result', path)
// The system window owns Escape while it is open.
const onKey = (event: KeyboardEvent) => {
  if (event.key !== 'Escape' || naming.value) return
  event.preventDefault(); event.stopImmediatePropagation(); finish(null)
}
onMounted(() => window.addEventListener('keydown', onKey, true))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey, true))
</script>
