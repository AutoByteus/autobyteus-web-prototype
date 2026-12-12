<template>
  <!-- shared-folders-808 (design, SR-008 flow parts 1–3): the Computer Engine card's Shared folders. AutoByteus-Shared and
       the folders in it work at once, always; any other folder is added with the system picker (up to 10) and, while
       computers run, waits for the engine's restart. Shown in the desktop app on the node's own computer only. -->
  <section id="shared-folders" class="scroll-mt-6" data-testid="shared-folders-panel">
    <div class="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
      <div class="min-w-0">
        <h3 class="text-base font-semibold text-gray-900">{{ t('sharedFolders.title') }}</h3>
        <p class="mt-0.5 text-sm text-gray-500">{{ t('sharedFolders.description') }}</p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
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
          type="button"
          class="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          data-testid="shared-folders-add-existing"
          @click="store.startPick()"
        >
          {{ t('sharedFolders.addExisting') }}
        </button>
      </div>
    </div>

    <!-- A folder that cannot be added: its reason, until the next action or dismissed. -->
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
      <!-- AutoByteus-Shared: always shared, no restart, ever -->
      <FolderRow :folder="store.root" kind="shared" />
      <li v-if="!store.inside.length && store.draft?.kind !== 'new'" class="py-2.5 pl-16 pr-4 text-sm text-slate-500 max-sm:pl-12" data-testid="shared-folders-hint">
        {{ t('sharedFolders.hint') }}
      </li>
      <DraftRow v-if="store.draft?.kind === 'new'" indented />
      <FolderRow v-for="folder in store.inside" :key="folder.id" :folder="folder" kind="inside" />

      <!-- Any other folder the user added -->
      <li v-if="store.added.length || store.draft?.kind === 'picked'" class="flex items-baseline justify-between gap-3 bg-slate-50/70 px-4 pb-1.5 pt-3" data-testid="shared-folders-added-heading">
        <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">{{ t('sharedFolders.addedHeading') }}</span>
        <span class="text-xs tabular-nums text-slate-400">{{ t('sharedFolders.addedCount', { count: store.added.length, max: MAX_ADDED }) }}</span>
      </li>
      <FolderRow v-for="folder in store.added" :key="folder.id" :folder="folder" kind="added" />
      <DraftRow v-if="store.draft?.kind === 'picked'" />
    </ul>

    <!-- Changes to added folders while computers run (flow 3.3): Restart now, or Later. -->
    <div
      v-if="store.waitingCount"
      class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border px-4 py-3 text-sm"
      :class="store.later ? 'border-slate-200 bg-white' : 'border-blue-200 bg-blue-50/60'"
      role="status"
      data-testid="shared-folders-restart-bar"
    >
      <svg class="h-4 w-4 flex-shrink-0" :class="store.later ? 'text-slate-400' : 'text-blue-500'" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="7" /><path d="M10 6.5V10l2.5 1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
      <div class="min-w-0 flex-1 basis-60">
        <p class="text-slate-800">{{ store.later ? t('sharedFolders.restartBar.later') : t(computers.running.length === 1 ? 'sharedFolders.restartBar.ask_one' : 'sharedFolders.restartBar.ask_other', { count: computers.running.length }) }}</p>
        <p v-if="store.removedWaiting.length" class="mt-0.5 text-xs text-slate-500" data-testid="shared-folders-removed-waiting">
          {{ t('sharedFolders.restartBar.removed', { names: store.removedWaiting.join(', ') }) }}
        </p>
      </div>
      <div class="flex items-center gap-2">
        <button
          type="button"
          class="rounded-lg px-3 py-1.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-60"
          :class="store.later ? 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50' : 'bg-blue-600 text-white hover:bg-blue-700'"
          :disabled="computers.phase !== 'idle'"
          data-testid="shared-folders-restart-now"
          @click="computers.restartAsk = true"
        >{{ t('sharedFolders.restartBar.now') }}</button>
        <button
          v-if="!store.later"
          type="button"
          class="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          data-testid="shared-folders-restart-later"
          @click="store.later = true"
        >{{ t('sharedFolders.restartBar.laterButton') }}</button>
      </div>
    </div>

    <p class="mt-4 flex flex-wrap items-center gap-x-1.5 text-sm" data-testid="shared-folders-tell">
      <svg class="h-4 w-4 flex-shrink-0 text-slate-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 4.5h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H9l-3.5 3v-3H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1z" stroke-linejoin="round" /></svg>
      <span class="text-slate-600">{{ t('sharedFolders.tellLabel') }}</span>
      <span class="font-medium text-slate-900">{{ t('sharedFolders.tellSentence', { name: store.exampleName }) }}</span>
    </p>

    <!-- Remove from list (added folders only): the folder and its files stay. -->
    <Teleport to="body">
      <div v-if="removeFolder" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" data-testid="shared-folder-remove-overlay" @click.self="store.removeFor = null" @keydown.esc="store.removeFor = null">
        <div class="w-full max-w-md rounded-lg bg-white p-6 shadow-xl" role="alertdialog" aria-modal="true" aria-labelledby="shared-folder-remove-title" aria-describedby="shared-folder-remove-text" data-testid="shared-folder-remove-dialog">
          <h3 id="shared-folder-remove-title" class="text-lg font-semibold text-gray-900">{{ t('sharedFolders.removeDialog.title', { name: removeFolder.name }) }}</h3>
          <p id="shared-folder-remove-text" class="mt-2 break-words text-sm leading-6 text-gray-600">
            {{ t('sharedFolders.removeDialog.text', { path: displayPath(removeFolder.path) }) }}
            <template v-if="computers.anyRunning && !removeFolder.missing && removeFolder.waiting !== 'add'"> {{ t('sharedFolders.removeDialog.running') }}</template>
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
import { computed, defineComponent, h, nextTick, onMounted, ref, watch, type PropType } from 'vue'
import { useLocalization } from '~/composables/useLocalization'
import { ROOT_ID, inComputerName, useSharedFoldersStore } from '~/stores/sharedFoldersStore'
import { useManagedComputersStore } from '~/stores/managedComputersStore'
import { MAX_ADDED, SHARED_NAME, SHARED_ROOT, displayPath, writableAllowed, type SharedFolder } from '~/prototype/shared-folders/sharedFoldersWorld'
import SharedFolderAccessSelect from '~/components/settings/sharedFolders/SharedFolderAccessSelect.vue'
import RowMenu from '~/components/settings/sharedFolders/RowMenu.vue'
import SystemFolderPicker from '~/components/settings/sharedFolders/osStandIns/SystemFolderPicker.vue'
import FileManagerWindow from '~/components/settings/sharedFolders/osStandIns/FileManagerWindow.vue'

const { t } = useLocalization()
const store = useSharedFoldersStore()
const computers = useManagedComputersStore()
const removeCancel = ref<HTMLButtonElement | null>(null)

const refusalText = computed(() => {
  const refusal = store.refusal
  if (!refusal) return ''
  if (refusal.reason === 'listed') return t('sharedFolders.refusal.listed', { name: refusal.name ?? '' })
  if (refusal.reason === 'full') return t('sharedFolders.refusal.full', { max: MAX_ADDED })
  return t(`sharedFolders.refusal.${refusal.reason}`, { path: displayPath(refusal.path) })
})
const removeFolder = computed(() => store.added.find((folder) => folder.id === store.removeFor) ?? null)
watch(() => store.removeFor, async (value) => { if (value) { await nextTick(); removeCancel.value?.focus() } })
onMounted(() => store.showList())

const FOLDER_PATH = 'M2.5 5.5A1.75 1.75 0 0 1 4.25 3.75h3.3c.46 0 .9.18 1.23.5l1.2 1.25h5.77c.97 0 1.75.78 1.75 1.75v7.25c0 .97-.78 1.75-1.75 1.75H4.25c-.97 0-1.75-.78-1.75-1.75z'
const folderIcon = (classes: string, size = 'h-5 w-5') => h('span', { class: `flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg ${classes}`, 'aria-hidden': 'true' },
  [h('svg', { class: size, viewBox: '0 0 20 20', fill: 'currentColor' }, [h('path', { d: FOLDER_PATH })])])

/** One folder row: name, path, its state lines; access, Open and ⋯. */
const FolderRow = defineComponent({
  props: { folder: { type: Object as PropType<SharedFolder>, required: true }, kind: { type: String as PropType<'shared' | 'inside' | 'added'>, required: true } },
  setup(props) {
    return () => {
      const folder = props.folder
      const missing = Boolean(folder.missing)
      const menuItems = [{ id: 'copy', label: t('sharedFolders.copyPath'), run: () => void store.copyPath(folder) }]
      if (props.kind === 'inside') menuItems.push({ id: 'show-shared', label: t('sharedFolders.openShared'), run: () => store.open(SHARED_ROOT) })
      if (props.kind === 'added') menuItems.push({ id: 'remove', label: t('sharedFolders.remove'), run: () => store.askRemove(folder.id) })
      const lines = []
      if (store.copiedId === folder.id) {
        lines.push(h('p', { class: 'mt-0.5 text-xs font-medium text-green-700', role: 'status', 'data-testid': 'shared-folder-copied' }, t('sharedFolders.copied')))
      } else {
        lines.push(h('p', { class: 'mt-0.5 text-xs text-slate-500 [overflow-wrap:anywhere] sm:truncate', title: folder.path }, props.kind === 'shared' ? `${displayPath(folder.path)} · ${t('sharedFolders.alwaysShared')}` : displayPath(folder.path)))
      }
      if (folder.waiting && !missing) {
        lines.push(h('p', { class: 'mt-1 flex items-center gap-1 text-xs text-blue-800', 'data-testid': `shared-folder-waiting-${folder.id}` }, [
          h('svg', { class: 'h-3.5 w-3.5 flex-shrink-0 text-blue-500', viewBox: '0 0 20 20', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8', 'aria-hidden': 'true' },
            [h('circle', { cx: 10, cy: 10, r: 7 }), h('path', { d: 'M10 6.5V10l2.5 1.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })]),
          t('sharedFolders.waiting'),
        ]))
      }
      if (store.note?.id === folder.id) {
        lines.push(h('p', { class: 'mt-1 text-xs text-slate-600', 'data-testid': 'shared-folder-note' }, store.note.kind === 'existed' ? t('sharedFolders.note.existed') : t('sharedFolders.note.runningKeep')))
      }
      return h('li', {
        class: ['shared-folder-row relative flex flex-wrap items-center gap-x-3 gap-y-2 py-3 pr-4 sm:flex-nowrap', props.kind === 'inside' ? 'pl-10 max-sm:pl-6' : 'pl-4', folder.id === store.recentId ? 'is-recent' : ''],
        'data-testid': `shared-folder-row-${folder.id}`,
      }, [
        props.kind === 'inside' ? h('span', { class: 'h-px w-2 flex-shrink-0 bg-slate-300 max-sm:hidden', 'aria-hidden': 'true' }) : null,
        folderIcon(missing ? 'bg-slate-100 text-slate-400' : props.kind === 'shared' ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-500'),
        h('div', { class: 'min-w-0 flex-1 basis-40 max-sm:pr-8' }, [
          h('div', { class: 'flex min-w-0 items-center gap-2' }, [
            h('span', { class: ['truncate text-sm font-semibold', missing ? 'text-slate-500' : 'text-slate-900'], title: t('sharedFolders.inComputer', { name: inComputerName(folder.name) }) }, folder.name),
            missing ? h('span', { class: 'flex-shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800 ring-1 ring-inset ring-amber-200', title: t('sharedFolders.missingTitle'), 'data-testid': 'shared-folder-missing' }, t('sharedFolders.missing')) : null,
          ]),
          ...lines,
        ]),
        h('div', { class: 'flex flex-shrink-0 items-center gap-2 max-sm:w-full' }, [
          missing || props.kind === 'inside' ? null : h(SharedFolderAccessSelect, {
            folderId: folder.id, folderName: folder.name, access: folder.access, writable: writableAllowed(folder.path),
            onChange: (access: SharedFolder['access']) => store.setAccess(folder.id, access),
          }),
          missing ? null : h('button', {
            type: 'button',
            class: 'flex-shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 max-sm:px-2.5',
            'data-testid': `shared-folder-open-${folder.id}`,
            onClick: () => store.open(folder.path),
          }, t('sharedFolders.open')),
          h('div', { class: 'max-sm:absolute max-sm:right-2 max-sm:top-2.5' }, [h(RowMenu, {
            label: t('sharedFolders.more', { name: folder.name }), testid: `shared-folder-${folder.id === ROOT_ID ? 'root' : folder.id}`, items: menuItems,
            note: props.kind === 'inside' ? t('sharedFolders.insideMenuNote') : props.kind === 'shared' ? t('sharedFolders.sharedMenuNote') : undefined,
          })]),
        ]),
      ])
    }
  },
})

/** New shared folder (inside AutoByteus-Shared) or a picked folder whose own name cannot be used. */
const DraftRow = defineComponent({
  props: { indented: { type: Boolean, default: false } },
  setup(props) {
    const input = ref<HTMLInputElement | null>(null)
    onMounted(() => input.value?.focus())
    return () => {
      const draft = store.draft!
      const line = draft.problem === 'chars' ? t('sharedFolders.problem.chars')
        : draft.problem === 'taken' ? t('sharedFolders.problem.taken', { name: draft.takenBy ?? draft.name.trim() })
          : draft.kind === 'picked' ? `${displayPath(draft.path ?? '')} · ${t('sharedFolders.pickedHint')}`
            : displayPath(`${SHARED_ROOT}/${draft.name.trim() || '…'}`)
      return h('li', { class: ['flex flex-wrap items-start gap-3 bg-slate-50 py-3 pr-4 sm:flex-nowrap', props.indented ? 'pl-10 max-sm:pl-6' : 'pl-4'], 'data-testid': 'shared-folders-draft' }, [
        props.indented ? h('span', { class: 'mt-[1.1rem] h-px w-2 flex-shrink-0 bg-slate-300 max-sm:hidden', 'aria-hidden': 'true' }) : null,
        folderIcon('bg-blue-50 text-blue-500 mt-0.5'),
        h('div', { class: 'min-w-0 flex-1 basis-48' }, [
          h('input', {
            ref: input, value: draft.name, type: 'text', maxlength: 40,
            class: ['w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2', draft.problem ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : 'border-slate-300 focus:border-blue-500 focus:ring-blue-100'],
            placeholder: t('sharedFolders.namePlaceholder'), 'aria-label': t('sharedFolders.nameLabel'), 'aria-invalid': draft.problem ? 'true' : undefined,
            'data-testid': 'shared-folders-name-input',
            onInput: (event: Event) => store.setDraftName((event.target as HTMLInputElement).value),
            onKeydown: (event: KeyboardEvent) => {
              if (event.key === 'Enter') { event.preventDefault(); void store.submitDraft() }
              if (event.key === 'Escape') { event.preventDefault(); store.cancelDraft() }
            },
          }),
          h('p', { class: ['mt-1.5 truncate text-xs', draft.problem ? 'text-red-600' : 'text-slate-500'], 'data-testid': 'shared-folders-draft-line' }, line),
        ]),
        h('div', { class: 'flex flex-shrink-0 items-center gap-2 pt-0.5' }, [
          h('button', {
            type: 'button',
            class: 'rounded-lg bg-blue-600 px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-50',
            disabled: !draft.name.trim() || Boolean(draft.problem) || store.busy, 'data-testid': 'shared-folders-draft-submit',
            onClick: () => void store.submitDraft(),
          }, store.busy ? t('sharedFolders.working') : draft.kind === 'new' ? t('sharedFolders.create') : t('sharedFolders.add')),
          h('button', {
            type: 'button',
            class: 'rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
            'data-testid': 'shared-folders-draft-cancel', onClick: () => store.cancelDraft(),
          }, t('sharedFolders.cancel')),
        ]),
      ])
    }
  },
})
void SHARED_NAME
</script>

<style>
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
