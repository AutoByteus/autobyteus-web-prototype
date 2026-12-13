<template>
  <Teleport to="body">
    <!-- New computer / Edit (flow 5.2, 5.5) -->
    <div v-if="form" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" data-testid="computer-form-overlay" @click.self="closeForm" @keydown.esc="closeForm">
      <div class="flex max-h-[90vh] w-full max-w-lg flex-col rounded-lg bg-white shadow-xl" role="dialog" aria-modal="true" aria-labelledby="computer-form-title" data-testid="computer-form">
        <div class="px-6 pb-2 pt-5">
          <h3 id="computer-form-title" class="text-lg font-semibold text-gray-900">{{ editing ? t('computers.form.editTitle', { name: editing.name }) : t('computers.form.newTitle') }}</h3>
        </div>
        <div class="min-h-0 flex-1 overflow-y-auto px-6 pb-2">
          <label class="block text-sm font-medium text-slate-700" for="computer-form-name">{{ t('computers.form.name') }}</label>
          <input
            id="computer-form-name"
            ref="nameInput"
            v-model="form.name"
            type="text"
            maxlength="40"
            :disabled="editing?.own"
            class="mt-1 w-full rounded-lg border px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 disabled:bg-slate-50 disabled:text-slate-500"
            :class="nameProblem ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : 'border-slate-300 focus:border-blue-500 focus:ring-blue-100'"
            :placeholder="t('computers.form.namePlaceholder')"
            data-testid="computer-form-name"
            @keydown.enter.prevent="submit"
          >
          <p v-if="nameProblem" class="mt-1 text-xs text-red-600" data-testid="computer-form-name-problem">{{ t(`computers.form.problem.${nameProblem}`) }}</p>

          <!-- Kind: chosen once, at creation -->
          <fieldset class="mt-5">
            <legend class="text-sm font-medium text-slate-700">{{ t('computers.form.kind') }}</legend>
            <p v-if="editing" class="mt-1 text-sm text-slate-600">{{ editing.kind === 'plain' ? t('computers.kind.plain') : t('computers.kind.autobyteus') }}</p>
            <div v-else class="mt-2 grid gap-2 sm:grid-cols-2">
              <label
                v-for="kind in KINDS"
                :key="kind"
                class="flex cursor-pointer gap-2.5 rounded-lg border p-3 text-sm"
                :class="form.kind === kind ? 'border-blue-500 bg-blue-50/50 ring-1 ring-blue-500' : 'border-slate-300 hover:bg-slate-50'"
                :data-testid="`computer-form-kind-${kind}`"
              >
                <input v-model="form.kind" type="radio" name="computer-kind" :value="kind" class="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-600 focus:ring-blue-500">
                <span>
                  <span class="block font-medium text-slate-900">{{ t(`computers.kind.${kind}`) }}</span>
                  <span class="mt-0.5 block text-xs leading-5 text-slate-500">{{ t(`computers.kind.${kind}Line`) }}</span>
                </span>
              </label>
            </div>
          </fieldset>

          <!-- Folders, from the Shared folders list, each with its access -->
          <fieldset class="mt-5">
            <legend class="text-sm font-medium text-slate-700">{{ t('computers.form.folders') }}</legend>
            <ul class="mt-2 divide-y divide-slate-100 rounded-lg border border-slate-200" data-testid="computer-form-folders">
              <li v-for="folder in choosable" :key="folder.id">
                <label class="flex items-center gap-2.5 px-3 py-2 text-sm" :class="folder.waiting ? 'cursor-default' : 'cursor-pointer hover:bg-slate-50'">
                  <input
                    type="checkbox"
                    class="h-4 w-4 flex-shrink-0 rounded border-slate-300 text-blue-600 focus:ring-blue-500 disabled:opacity-50"
                    :checked="form.folders.includes(folder.name)"
                    :disabled="Boolean(folder.waiting)"
                    :data-testid="`computer-form-folder-${folder.id}`"
                    @change="toggleFolder(folder.name)"
                  >
                  <span class="min-w-0 flex-1 truncate" :class="folder.waiting ? 'text-slate-400' : 'text-slate-900'">{{ folder.name }}</span>
                  <span class="flex-shrink-0 text-xs text-slate-500">{{ folder.waiting ? t('computers.form.afterRestart') : folder.access === 'change' ? t('sharedFolders.access.change') : t('sharedFolders.access.read') }}</span>
                </label>
              </li>
            </ul>
          </fieldset>

          <!-- First computer of a kind: its one-time download (flow 5.2) -->
          <p v-if="!editing && !store.downloaded[form.kind]" class="mt-4 flex items-start gap-2 text-sm leading-6 text-slate-600" data-testid="computer-form-download">
            <svg class="mt-1 h-4 w-4 flex-shrink-0 text-slate-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M10 3.5v9m0 0-3.5-3.5M10 12.5l3.5-3.5M4 15.5h12" stroke-linecap="round" stroke-linejoin="round" /></svg>
            {{ t(form.kind === 'plain' ? 'computers.form.firstDownloadPlain' : 'computers.form.firstDownloadAutobyteus', firstDownload(form.kind, store.downloaded.plain)) }}
          </p>
          <p v-if="!editing && store.runningFull" class="mt-3 text-sm text-slate-600" data-testid="computer-form-running-full">{{ t('computers.form.runningFull', { max: MAX_RUNNING }) }}</p>

          <!-- Edit: what a folder change keeps, and when it applies -->
          <template v-if="editing && foldersChanged">
            <p class="mt-4 rounded-lg bg-slate-50 px-3 py-2 text-sm leading-6 text-slate-700" data-testid="computer-form-keeps">{{ editing.own ? t('computers.form.ownKeeps') : t('computers.form.keeps') }}</p>
            <fieldset v-if="editingRunning && !editing.own" class="mt-3 space-y-1.5" data-testid="computer-form-when">
              <legend class="sr-only">{{ t('computers.form.when') }}</legend>
              <label class="flex items-center gap-2 text-sm text-slate-800"><input v-model="form.when" type="radio" value="next" class="h-4 w-4 text-blue-600 focus:ring-blue-500" data-testid="computer-form-when-next"> {{ t('computers.form.atNextStart') }}</label>
              <label class="flex items-center gap-2 text-sm text-slate-800"><input v-model="form.when" type="radio" value="now" class="h-4 w-4 text-blue-600 focus:ring-blue-500" data-testid="computer-form-when-now"> {{ t('computers.form.restartNow') }}</label>
            </fieldset>
          </template>
        </div>
        <div class="flex justify-end gap-2 border-t border-slate-100 px-6 py-4">
          <button type="button" class="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="computer-form-cancel" @click="closeForm">{{ t('sharedFolders.cancel') }}</button>
          <button
            type="button"
            class="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-50"
            :disabled="!canSubmit"
            data-testid="computer-form-submit"
            @click="submit"
          >{{ editing ? t('computers.form.save') : t('computers.form.create') }}</button>
        </div>
      </div>
    </div>

    <!-- Delete / Close -->
    <ConfirmDialog
      v-if="deleting"
      testid="computer-delete"
      :title="t('computers.deleteDialog.title', { name: deleting.name })"
      :text="t('computers.deleteDialog.text')"
      :confirm="t('computers.delete')"
      danger
      @cancel="store.deleteFor = null"
      @confirm="store.confirmDelete()"
    />
    <ConfirmDialog
      v-if="closing"
      testid="computer-close"
      :title="t('computers.closeDialog.title', { agent: closing.agent?.name ?? '' })"
      :text="t('computers.closeDialog.text')"
      :confirm="t('computers.close')"
      danger
      @cancel="store.closeFor = null"
      @confirm="store.confirmClose()"
    />
    <!-- windows-first-run-792 (design, DEC-009): Restart Your AutoByteus only (its row's menu). -->
    <div v-if="store.ownRestartAsk" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" data-testid="own-restart-overlay" @click.self="store.ownRestartAsk = false" @keydown.esc="store.ownRestartAsk = false">
      <div class="w-full max-w-md rounded-lg bg-white p-6 shadow-xl" role="alertdialog" aria-modal="true" aria-labelledby="own-restart-title" data-testid="own-restart-dialog">
        <h3 id="own-restart-title" class="text-lg font-semibold text-gray-900">{{ t('computers.ownRestartDialog.title') }}</h3>
        <div class="mt-2 space-y-2 text-sm leading-6 text-gray-600">
          <p>{{ t('computers.ownRestartDialog.body') }}</p>
          <p class="text-slate-500">{{ t('computers.ownRestartDialog.time') }}</p>
        </div>
        <div class="mt-6 flex justify-end gap-2">
          <button type="button" class="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="own-restart-cancel" @click="store.ownRestartAsk = false">{{ t('sharedFolders.cancel') }}</button>
          <button type="button" class="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2" data-testid="own-restart-confirm" @click="store.restartYourAutoByteus()">{{ t('computers.restartDialog.confirm') }}</button>
        </div>
      </div>
    </div>
    <!-- Restart the Computer Engine (flow 3.3) -->
    <div v-if="store.restartAsk" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" data-testid="engine-restart-overlay" @click.self="store.restartAsk = false" @keydown.esc="store.restartAsk = false">
      <div class="w-full max-w-md rounded-lg bg-white p-6 shadow-xl" role="alertdialog" aria-modal="true" aria-labelledby="engine-restart-title" data-testid="engine-restart-dialog">
        <h3 id="engine-restart-title" class="text-lg font-semibold text-gray-900">{{ t('computers.restartDialog.title') }}</h3>
        <div class="mt-2 space-y-2 text-sm leading-6 text-gray-600">
          <template v-if="store.agents.length">
            <p>{{ t(store.agents.length === 1 ? 'computers.restartDialog.closes_one' : 'computers.restartDialog.closes_other', { count: store.agents.length }) }}</p>
            <ul class="space-y-1 rounded-lg bg-slate-50 px-3 py-2" data-testid="engine-restart-agents">
              <li v-for="computer in store.agents" :key="computer.id" class="text-slate-800">
                <span class="font-medium">{{ computer.agent?.name }}</span> · <span class="text-slate-600">{{ computer.agent?.conversation }}</span>
              </li>
            </ul>
            <p>{{ t('computers.restartDialog.lost') }}</p>
          </template>
          <p v-if="keptRunning">{{ t('computers.restartDialog.kept') }}</p>
          <p v-if="store.platform === 'windows'" data-testid="engine-restart-own">{{ t('computers.restartDialog.own') }}</p>
          <p class="text-slate-500">{{ t('computers.restartDialog.time') }}</p>
        </div>
        <div class="mt-6 flex justify-end gap-2">
          <button type="button" class="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="engine-restart-cancel" @click="store.restartAsk = false">{{ t('sharedFolders.cancel') }}</button>
          <button type="button" class="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2" data-testid="engine-restart-confirm" @click="store.restartEngine()">{{ t('computers.restartDialog.confirm') }}</button>
        </div>
      </div>
    </div>

  </Teleport>
</template>

<script setup lang="ts">
import { computed, defineComponent, h, nextTick, ref, watch } from 'vue'
import { useLocalization } from '~/composables/useLocalization'
import { firstDownload, useManagedComputersStore } from '~/stores/managedComputersStore'
import { useSharedFoldersStore } from '~/stores/sharedFoldersStore'
import { MAX_RUNNING, type ComputerKind } from '~/prototype/shared-folders/sharedFoldersWorld'

const { t } = useLocalization()
const store = useManagedComputersStore()
const shared = useSharedFoldersStore()
const KINDS: ComputerKind[] = ['plain', 'autobyteus']

const form = ref<{ name: string; kind: ComputerKind; folders: string[]; when: 'now' | 'next' } | null>(null)
const nameInput = ref<HTMLInputElement | null>(null)
const editing = computed(() => store.byId(store.editFor))
const editingRunning = computed(() => editing.value?.state === 'running' || editing.value?.state === 'starting')
const choosable = computed(() => shared.folders.filter((folder) => !folder.missing))

watch(() => [store.newOpen, store.editFor] as const, async ([newOpen, editFor]) => {
  const computer = store.byId(editFor)
  if (computer) form.value = { name: computer.name, kind: computer.kind, folders: [...(computer.pendingFolders ?? computer.folders)], when: 'next' }
  else if (newOpen) form.value = { name: '', kind: 'plain', folders: [], when: 'next' }
  else { form.value = null; return }
  await nextTick()
  nameInput.value?.focus()
})
const closeForm = () => { store.newOpen = false; store.editFor = null }
const toggleFolder = (name: string) => {
  if (!form.value) return
  form.value.folders = form.value.folders.includes(name) ? form.value.folders.filter((item) => item !== name) : [...form.value.folders, name]
}
const nameProblem = computed(() => (form.value && !editing.value?.own ? store.nameProblem(form.value.name, editing.value?.id ?? null) : null))
const foldersChanged = computed(() => Boolean(editing.value && form.value
  && [...form.value.folders].sort().join('\n') !== [...(editing.value.pendingFolders ?? editing.value.folders)].sort().join('\n')))
const canSubmit = computed(() => Boolean(form.value?.name.trim()) && !nameProblem.value)
function submit() {
  if (!form.value || !canSubmit.value) return
  if (editing.value) void store.saveEdit(editing.value.id, { name: form.value.name, folders: form.value.folders, when: form.value.when })
  else void store.create({ name: form.value.name, kind: form.value.kind, folders: form.value.folders })
}

const deleting = computed(() => store.byId(store.deleteFor))
const closing = computed(() => store.byId(store.closeFor))
const keptRunning = computed(() => store.kept.some((computer) => !computer.own && computer.state === 'running'))

const ConfirmDialog = defineComponent({
  props: { testid: { type: String, required: true }, title: { type: String, required: true }, text: { type: String, required: true }, confirm: { type: String, required: true }, danger: Boolean },
  emits: ['cancel', 'confirm'],
  setup(props, { emit }) {
    const cancel = ref<HTMLButtonElement | null>(null)
    void nextTick(() => cancel.value?.focus())
    return () => h('div', { class: 'fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4', 'data-testid': `${props.testid}-overlay`, onClick: (event: MouseEvent) => { if (event.target === event.currentTarget) emit('cancel') }, onKeydown: (event: KeyboardEvent) => { if (event.key === 'Escape') emit('cancel') } }, [
      h('div', { class: 'w-full max-w-md rounded-lg bg-white p-6 shadow-xl', role: 'alertdialog', 'aria-modal': 'true', 'data-testid': `${props.testid}-dialog` }, [
        h('h3', { class: 'text-lg font-semibold text-gray-900' }, props.title),
        h('p', { class: 'mt-2 text-sm leading-6 text-gray-600' }, props.text),
        h('div', { class: 'mt-6 flex justify-end gap-2' }, [
          h('button', { ref: cancel, type: 'button', class: 'rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500', onClick: () => emit('cancel') }, t('sharedFolders.cancel')),
          h('button', { type: 'button', class: ['rounded-md px-4 py-2 text-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2', props.danger ? 'bg-red-600 hover:bg-red-700 focus-visible:ring-red-500' : 'bg-blue-600 hover:bg-blue-700 focus-visible:ring-blue-500'], 'data-testid': `${props.testid}-confirm`, onClick: () => emit('confirm') }, props.confirm),
        ]),
      ]),
    ])
  },
})
void MAX_RUNNING
</script>
