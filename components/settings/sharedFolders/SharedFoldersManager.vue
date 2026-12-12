<template>
  <!-- shared-folders-808 (design): Settings → Shared folders. The folders agents' computers can read, kept by this
       window's node (REQ-007…REQ-011). Open and "Add a folder you already have" need the desktop app on the node's own
       computer; elsewhere the list still works and says where to do them. -->
  <section
    class="mx-auto w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    data-testid="shared-folders-panel"
  >
    <div class="space-y-2 border-b border-slate-200 pb-4">
      <p class="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">{{ t('sharedFolders.eyebrow') }}</p>
      <h2 class="text-3xl font-semibold text-slate-900">{{ t('sharedFolders.title') }}</h2>
      <p class="text-sm text-slate-600">{{ t('sharedFolders.description') }}</p>
      <p v-if="isRemoteWindow" class="flex flex-wrap items-center gap-x-2 pt-1 text-sm text-slate-600" data-testid="shared-folders-node-line">
        <svg class="h-4 w-4 text-slate-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="4" width="14" height="9" rx="1.5" /><path d="M7 16.5h6M10 13v3.5" stroke-linecap="round" /></svg>
        <span class="font-medium text-slate-900">{{ nodeName }}</span>
        <span class="text-slate-500">· {{ nodeAddress }}</span>
      </p>
    </div>

    <div class="mt-5 flex flex-wrap items-center gap-2">
      <button
        type="button"
        class="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-50"
        data-testid="shared-folders-new"
        :disabled="store.draft?.kind === 'new'"
        @click="store.startNew()"
      >
        <svg class="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 4.5v11M4.5 10h11" stroke-linecap="round" /></svg>
        {{ t('sharedFolders.new') }}
      </button>
      <button
        v-if="canOpen"
        type="button"
        class="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        data-testid="shared-folders-add-existing"
        @click="store.startPick()"
      >
        <svg class="h-4 w-4 text-slate-500" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2.75 5.75a1.5 1.5 0 0 1 1.5-1.5h3.4l1.6 1.75h6.5a1.5 1.5 0 0 1 1.5 1.5v6.75a1.5 1.5 0 0 1-1.5 1.5H4.25a1.5 1.5 0 0 1-1.5-1.5z" stroke-linejoin="round" /></svg>
        {{ t('sharedFolders.addExisting') }}
      </button>
    </div>

    <!-- A picked folder that cannot be listed: its reason, until the next action or dismissed. -->
    <div
      v-if="store.refusal"
      class="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900"
      role="alert"
      data-testid="shared-folders-refusal"
    >
      <svg class="mt-1 h-4 w-4 flex-shrink-0 text-amber-500" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="7.5" /><path d="M10 6.5v4M10 13.5v.01" stroke-linecap="round" /></svg>
      <p class="min-w-0 flex-1 break-words">{{ refusalText }}</p>
      <button type="button" class="-mr-1 rounded-md p-1 text-amber-700 hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500" :aria-label="t('sharedFolders.dismiss')" data-testid="shared-folders-refusal-dismiss" @click="store.refusal = null">
        <svg class="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m5.5 5.5 9 9M14.5 5.5l-9 9" stroke-linecap="round" /></svg>
      </button>
    </div>

    <ul class="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-200" data-testid="shared-folders-list">
      <!-- New shared folder / a picked folder to name -->
      <li v-if="store.draft" class="flex flex-wrap items-start gap-3 bg-slate-50 px-4 py-3 sm:flex-nowrap" data-testid="shared-folders-draft">
        <span class="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-500" aria-hidden="true">
          <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M2.5 5.5A1.75 1.75 0 0 1 4.25 3.75h3.3c.46 0 .9.18 1.23.5l1.2 1.25h5.77c.97 0 1.75.78 1.75 1.75v7.25c0 .97-.78 1.75-1.75 1.75H4.25c-.97 0-1.75-.78-1.75-1.75z" /></svg>
        </span>
        <div class="min-w-0 flex-1 basis-48">
          <input
            ref="nameInput"
            :value="store.draft.name"
            type="text"
            maxlength="40"
            class="w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2"
            :class="store.draft.problem ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : 'border-slate-300 focus:border-blue-500 focus:ring-blue-100'"
            :placeholder="t('sharedFolders.namePlaceholder')"
            :aria-label="t('sharedFolders.nameLabel')"
            :aria-invalid="store.draft.problem ? 'true' : undefined"
            aria-describedby="shared-folders-draft-line"
            data-testid="shared-folders-name-input"
            @input="store.setDraftName(($event.target as HTMLInputElement).value)"
            @keydown.enter.prevent="submit"
            @keydown.esc.prevent="store.cancelDraft()"
          >
          <p
            id="shared-folders-draft-line"
            class="mt-1.5 truncate text-xs"
            :class="store.draft.problem ? 'text-red-600' : 'text-slate-500'"
            data-testid="shared-folders-draft-line"
          >
            {{ draftLine }}
          </p>
        </div>
        <div class="flex flex-shrink-0 items-center gap-2 pt-0.5">
          <button
            type="button"
            class="rounded-lg bg-blue-600 px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-50"
            :disabled="!store.draft.name.trim() || Boolean(store.draft.problem) || store.busy"
            data-testid="shared-folders-draft-submit"
            @click="submit"
          >
            {{ store.busy ? t('sharedFolders.working') : store.draft.kind === 'new' ? t('sharedFolders.create') : t('sharedFolders.add') }}
          </button>
          <button
            type="button"
            class="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            data-testid="shared-folders-draft-cancel"
            @click="store.cancelDraft()"
          >
            {{ t('sharedFolders.cancel') }}
          </button>
        </div>
      </li>

      <li
        v-for="folder in store.folders"
        :key="folder.id"
        class="shared-folder-row flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3 sm:flex-nowrap"
        :class="{ 'is-recent': folder.id === store.recentId }"
        :data-testid="`shared-folder-row-${folder.id}`"
      >
        <span
          class="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg"
          :class="store.isMissing(folder) ? 'bg-slate-100 text-slate-400' : 'bg-blue-50 text-blue-500'"
          aria-hidden="true"
        >
          <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M2.5 5.5A1.75 1.75 0 0 1 4.25 3.75h3.3c.46 0 .9.18 1.23.5l1.2 1.25h5.77c.97 0 1.75.78 1.75 1.75v7.25c0 .97-.78 1.75-1.75 1.75H4.25c-.97 0-1.75-.78-1.75-1.75z" /></svg>
        </span>
        <div class="min-w-0 flex-1 basis-40">
          <div class="flex min-w-0 items-center gap-2">
            <span
              class="truncate text-sm font-semibold"
              :class="store.isMissing(folder) ? 'text-slate-500' : 'text-slate-900'"
              :title="t('sharedFolders.inComputer', { name: inComputerName(folder.name) })"
            >{{ folder.name }}</span>
            <span
              v-if="store.isMissing(folder)"
              class="flex-shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800 ring-1 ring-inset ring-amber-200"
              :title="t('sharedFolders.missingTitle')"
              data-testid="shared-folder-missing"
            >{{ t('sharedFolders.missing') }}</span>
          </div>
          <p v-if="store.copiedId === folder.id" class="mt-0.5 flex items-center gap-1 text-xs font-medium text-green-700" role="status" data-testid="shared-folder-copied">
            <svg class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m4.5 10.5 3.5 3.5 7.5-8" stroke-linecap="round" stroke-linejoin="round" /></svg>
            {{ t('sharedFolders.copied') }}
          </p>
          <p v-else class="mt-0.5 text-xs text-slate-500 [overflow-wrap:anywhere] sm:truncate" :title="folder.path">{{ displayPath(folder.path) }}</p>
          <p
            v-if="folder.access === 'change' && folder.pending && !store.isMissing(folder)"
            class="mt-1 flex items-center gap-1 text-xs text-amber-800"
            :title="t('sharedFolders.access.pendingTitle')"
            :data-testid="`shared-folder-pending-${folder.id}`"
          >
            <svg class="h-3.5 w-3.5 flex-shrink-0 text-amber-500" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="7" /><path d="M10 6.5V10l2.5 1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
            {{ t('sharedFolders.access.pending') }}
          </p>
          <p v-if="store.note?.id === folder.id" class="mt-1 text-xs text-slate-600" data-testid="shared-folder-note">
            {{ noteText(store.note.kind) }}
          </p>
        </div>
        <div class="flex flex-shrink-0 items-center gap-2 max-sm:w-full max-sm:pl-12">
        <SharedFolderAccessSelect
          v-if="!store.isMissing(folder)"
          :folder-id="folder.id"
          :folder-name="folder.name"
          :access="folder.access"
          :writable="writableAllowed(folder.path)"
          @change="(access) => store.setAccess(folder.id, access)"
        />
        <button
          v-if="canOpen && !store.isMissing(folder)"
          type="button"
          class="flex-shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          :data-testid="`shared-folder-open-${folder.id}`"
          @click="store.open(folder.path)"
        >
          {{ t('sharedFolders.open') }}
        </button>
        <div class="relative flex-shrink-0 max-sm:ml-auto">
          <button
            type="button"
            class="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            :aria-label="t('sharedFolders.more', { name: folder.name })"
            aria-haspopup="menu"
            :aria-expanded="menuFor === folder.id ? 'true' : 'false'"
            :data-testid="`shared-folder-more-${folder.id}`"
            @click.stop="toggleMenu(folder.id)"
          >
            <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><circle cx="4.5" cy="10" r="1.5" /><circle cx="10" cy="10" r="1.5" /><circle cx="15.5" cy="10" r="1.5" /></svg>
          </button>
          <div
            v-if="menuFor === folder.id"
            class="absolute right-0 top-full z-20 mt-1 w-48 rounded-lg border border-slate-200 bg-white py-1 shadow-lg"
            role="menu"
            :data-testid="`shared-folder-menu-${folder.id}`"
            @keydown.esc="menuFor = null"
          >
            <button type="button" role="menuitem" class="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 focus:bg-slate-50 focus:outline-none" data-testid="shared-folder-copy" @click="menuFor = null; store.copyPath(folder)">
              <svg class="h-4 w-4 text-slate-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="6.5" y="6.5" width="9" height="10" rx="1.5" /><path d="M13.5 6.5V5a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 5v7A1.5 1.5 0 0 0 6 13.5h.5" /></svg>
              {{ t('sharedFolders.copyPath') }}
            </button>
            <button type="button" role="menuitem" class="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 focus:bg-slate-50 focus:outline-none" data-testid="shared-folder-remove" @click="menuFor = null; store.askRemove(folder.id)">
              <svg class="h-4 w-4 text-slate-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 10h10" stroke-linecap="round" /><circle cx="10" cy="10" r="7.25" /></svg>
              {{ t('sharedFolders.remove') }}
            </button>
          </div>
        </div>
        </div>
      </li>

      <li v-if="!store.folders.length && !store.draft" class="px-6 py-10 text-center" data-testid="shared-folders-empty">
        <span class="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-500" aria-hidden="true">
          <svg class="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path d="M2.5 5.5A1.75 1.75 0 0 1 4.25 3.75h3.3c.46 0 .9.18 1.23.5l1.2 1.25h5.77c.97 0 1.75.78 1.75 1.75v7.25c0 .97-.78 1.75-1.75 1.75H4.25c-.97 0-1.75-.78-1.75-1.75z" /></svg>
        </span>
        <p class="mt-3 text-sm font-semibold text-slate-900">{{ t('sharedFolders.empty.title') }}</p>
        <p class="mt-1 text-sm text-slate-600">{{ t('sharedFolders.empty.text') }}</p>
      </li>
    </ul>

    <p v-if="store.exampleName" class="mt-4 flex flex-wrap items-center gap-x-1.5 text-sm" data-testid="shared-folders-tell">
      <svg class="h-4 w-4 flex-shrink-0 text-slate-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 4.5h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H9l-3.5 3v-3H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1z" stroke-linejoin="round" /></svg>
      <span class="text-slate-600">{{ t('sharedFolders.tellLabel') }}</span>
      <span class="font-medium text-slate-900">{{ t('sharedFolders.tellSentence', { name: store.exampleName }) }}</span>
    </p>

    <p v-if="!canOpen" class="mt-3 flex items-start gap-2 text-sm leading-6 text-slate-500" data-testid="shared-folders-elsewhere">
      <svg class="mt-1 h-4 w-4 flex-shrink-0 text-slate-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10" cy="10" r="7.5" /><path d="M10 9v4.5M10 6.5v.01" stroke-linecap="round" /></svg>
      {{ isRemoteWindow ? t('sharedFolders.elsewhere.remote', { node: nodeName }) : t('sharedFolders.elsewhere.browser') }}
    </p>

    <!-- Remove from list: the folder and its files stay (DEC-010). -->
    <Teleport to="body">
      <div v-if="removeFolder" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" data-testid="shared-folder-remove-overlay" @click.self="store.removeFor = null" @keydown.esc="store.removeFor = null">
        <div class="w-full max-w-md rounded-lg bg-white p-6 shadow-xl" role="alertdialog" aria-modal="true" aria-labelledby="shared-folder-remove-title" aria-describedby="shared-folder-remove-text" data-testid="shared-folder-remove-dialog">
          <h3 id="shared-folder-remove-title" class="text-lg font-semibold text-gray-900">{{ t('sharedFolders.removeDialog.title', { name: removeFolder.name }) }}</h3>
          <p id="shared-folder-remove-text" class="mt-2 break-words text-sm leading-6 text-gray-600">
            {{ t('sharedFolders.removeDialog.text', { path: displayPath(removeFolder.path) }) }}
            <template v-if="store.runningComputers > 0"> {{ t('sharedFolders.removeDialog.running') }}</template>
          </p>
          <div class="mt-6 flex justify-end gap-2">
            <button ref="removeCancel" type="button" class="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="shared-folder-remove-cancel" @click="store.removeFor = null">{{ t('sharedFolders.cancel') }}</button>
            <button type="button" class="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2" data-testid="shared-folder-remove-confirm" @click="store.confirmRemove()">{{ t('sharedFolders.remove') }}</button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Design-only stand-ins for the operating system's own windows (not part of the product). -->
    <SystemFolderPicker v-if="store.pickerOpen" @result="store.picked" />
    <FileManagerWindow v-if="store.fileWindowPath" :path="store.fileWindowPath" @close="store.closeFileWindow()" />
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useLocalization } from '~/composables/useLocalization'
import { useNodeStore } from '~/stores/nodeStore'
import { useWindowNodeContextStore } from '~/stores/windowNodeContextStore'
import { inComputerName, useSharedFoldersStore } from '~/stores/sharedFoldersStore'
import { SHARED_ROOT, displayPath, writableAllowed } from '~/prototype/shared-folders/sharedFoldersWorld'
import SharedFolderAccessSelect from '~/components/settings/sharedFolders/SharedFolderAccessSelect.vue'
import type { Note } from '~/stores/sharedFoldersStore'
import SystemFolderPicker from '~/components/settings/sharedFolders/osStandIns/SystemFolderPicker.vue'
import FileManagerWindow from '~/components/settings/sharedFolders/osStandIns/FileManagerWindow.vue'

const { t } = useLocalization()
const store = useSharedFoldersStore()
const nodeStore = useNodeStore()
const windowNode = useWindowNodeContextStore()

/** Open and the folder picker work only in the desktop app's window of the node on this same computer. */
const isDesktop = typeof window !== 'undefined' && Boolean(window.electronAPI)
const isRemoteWindow = computed(() => isDesktop && !windowNode.isEmbeddedWindow)
const canOpen = computed(() => isDesktop && windowNode.isEmbeddedWindow)
const entry = computed(() => nodeStore.getEntryById(windowNode.entryId))
const nodeName = computed(() => entry.value?.name ?? '')
const nodeAddress = computed(() => (entry.value?.baseUrl ?? '').replace(/^https?:\/\//, ''))

const nameInput = ref<HTMLInputElement | null>(null)
const removeCancel = ref<HTMLButtonElement | null>(null)
const menuFor = ref<string | null>(null)

const draftLine = computed(() => {
  const draft = store.draft
  if (!draft) return ''
  if (draft.problem === 'chars') return t('sharedFolders.problem.chars')
  if (draft.problem === 'taken') return t('sharedFolders.problem.taken', { name: draft.takenBy ?? draft.name.trim() })
  if (draft.kind === 'picked') return `${displayPath(draft.path ?? '')} · ${t('sharedFolders.pickedHint')}`
  return displayPath(`${SHARED_ROOT}/${draft.name.trim() || '…'}`)
})

const refusalText = computed(() => {
  const refusal = store.refusal
  if (!refusal) return ''
  if (refusal.reason === 'listed') return t('sharedFolders.refusal.listed', { name: refusal.name ?? '' })
  return t(`sharedFolders.refusal.${refusal.reason}`, { path: displayPath(refusal.path) })
})

const noteText = (kind: Note['kind']) => (kind === 'existed' ? t('sharedFolders.note.existed')
  : kind === 'runningKeep' ? t('sharedFolders.note.runningKeep')
    : t('sharedFolders.note.createdElsewhere', { node: nodeName.value }))

const removeFolder = computed(() => store.folders.find((folder) => folder.id === store.removeFor) ?? null)

const submit = () => { void store.submitDraft({ canOpen: canOpen.value }) }
const toggleMenu = (id: string) => { menuFor.value = menuFor.value === id ? null : id }
const closeMenu = () => { menuFor.value = null }
const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') menuFor.value = null }

watch(() => store.draft?.kind, async (kind) => { if (kind) { await nextTick(); nameInput.value?.focus() } })
watch(() => store.removeFor, async (value) => { if (value) { await nextTick(); removeCancel.value?.focus() } })
onMounted(() => { document.addEventListener('click', closeMenu); document.addEventListener('keydown', onKey) })
onBeforeUnmount(() => { document.removeEventListener('click', closeMenu); document.removeEventListener('keydown', onKey) })
</script>

<style scoped>
.shared-folder-row.is-recent {
  animation: shared-folder-arrive 2.4s ease-out;
}

@keyframes shared-folder-arrive {
  0%, 40% { background-color: rgb(239 246 255); }
  100% { background-color: transparent; }
}

@media (prefers-reduced-motion: reduce) {
  .shared-folder-row.is-recent { animation: none; }
}
</style>
