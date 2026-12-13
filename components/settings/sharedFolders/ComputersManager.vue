<template>
  <!-- shared-folders-808 (design, SR-008 flow part 5): Computers you manage, on the Computer Engine's card beside Shared
       folders. Kept computers are the user's (Open, Start/Stop, Edit, Delete); agents' temporary computers can be opened,
       closed. On Windows, "Your AutoByteus" is the computer this app uses (no Stop, no Delete). -->
  <section id="managed-computers" class="scroll-mt-6" data-testid="managed-computers">
    <div class="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
      <div class="min-w-0">
        <h3 class="text-base font-semibold text-gray-900">{{ t('computers.title') }}</h3>
        <p class="mt-0.5 text-sm text-gray-500">{{ t('computers.description') }}</p>
      </div>
      <button
        type="button"
        class="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
        :disabled="store.keptFull || store.phase !== 'idle'"
        data-testid="computers-new"
        @click="store.newOpen = true"
      >
        <svg class="h-4 w-4 text-slate-500" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 4.5v11M4.5 10h11" stroke-linecap="round" /></svg>
        {{ t('computers.new') }}
      </button>
    </div>
    <p v-if="store.keptFull" class="mt-2 text-sm text-slate-500" data-testid="computers-kept-full">{{ t('computers.keptFull', { max: MAX_KEPT }) }}</p>

    <!-- The engine restarting (Restart now) -->
    <p v-if="store.phase === 'restarting'" class="mt-4 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700" role="status" data-testid="computers-restarting">
      <span class="h-3.5 w-3.5 flex-shrink-0 animate-spin rounded-full border-2 border-slate-200 border-t-slate-500 motion-reduce:animate-none" aria-hidden="true" />
      {{ t('computers.restarting') }}
    </p>

    <ul v-if="store.computers.length" class="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-200" data-testid="computers-list">
      <!-- One list (flow 5.1): running first, then stopped, each by name. An agent's temporary computer is told apart by
           its name and the Temporary tag, and has Open and Close only (DEC-026). -->
      <li
        v-for="computer in ordered"
        :key="computer.id"
        class="computer-row flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3 sm:flex-nowrap"
        :class="{ 'is-recent': computer.id === store.recentId }"
        :data-testid="`computer-row-${computer.id}`"
      >
        <ComputerIcon :kind="computer.kind" :muted="!computer.kept" />
        <div class="min-w-0 flex-1 basis-48">
          <div class="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
            <span class="text-sm font-semibold text-slate-900 sm:truncate">{{ nameOf(computer) }}</span>
            <span v-if="!computer.kept" class="rounded border border-slate-200 px-1.5 py-px text-[0.6875rem] font-medium text-slate-500" :data-testid="`computer-temporary-${computer.id}`">{{ t('computers.temporary') }}</span>
            <StateLabel :state="computer.state" :testid="`computer-state-${computer.id}`" />
          </div>
          <template v-if="computer.kept">
            <p class="mt-0.5 text-xs text-slate-500 [overflow-wrap:anywhere]">{{ kindLabel(computer.kind) }} · {{ computer.own ? t('computers.ownLine') : foldersLine(computer.folders) }}</p>
            <!-- windows-first-run-792 (design): what This PC showed, now on the row: version, disk used and the drive. -->
            <p v-if="computer.own" class="mt-0.5 text-xs text-slate-500 tabular-nums" :data-testid="`computer-own-detail-${computer.id}`">{{ t('computers.ownDetail', ownDetail) }}</p>
            <p v-if="computer.own && computer.folders.length" class="mt-0.5 text-xs text-slate-500">{{ foldersLine(computer.folders) }}</p>
            <p v-if="missingOf(computer).length && computer.state === 'stopped'" class="mt-1 text-xs text-amber-800" :data-testid="`computer-missing-${computer.id}`">
              {{ t('computers.startsWithout', { names: missingOf(computer).join(', ') }) }}
            </p>
            <p v-if="computer.pendingFolders" class="mt-1 flex items-center gap-1 text-xs text-blue-800" :data-testid="`computer-pending-${computer.id}`">
              <svg class="h-3.5 w-3.5 flex-shrink-0 text-blue-500" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="7" /><path d="M10 6.5V10l2.5 1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
              {{ computer.own ? t('computers.pendingOwn') : t('computers.pending') }}
            </p>
            <p v-if="computer.newRelease && computer.state === 'stopped' && store.download?.id !== computer.id" class="mt-1 text-xs text-slate-600" :data-testid="`computer-release-${computer.id}`">
              {{ t('computers.newRelease', { version: computer.newRelease }) }}
            </p>
            <DownloadLine v-if="store.download?.id === computer.id" />
            <p v-if="store.note?.id === computer.id" class="mt-1 text-xs text-slate-600" :data-testid="`computer-note-${computer.id}`">{{ noteText(store.note.kind) }}</p>
          </template>
          <p v-else class="mt-0.5 truncate text-xs text-slate-500" :title="computer.agent?.conversation">{{ computer.agent?.conversation }}</p>
        </div>
        <div class="flex flex-shrink-0 items-center gap-2 max-sm:w-full max-sm:pl-12">
          <RowButton :label="t('computers.open')" :testid="`computer-open-${computer.id}`" :disabled="computer.kept && (computer.state === 'stopping' || store.phase !== 'idle')" @click="store.open(computer.id)" />
          <template v-if="!computer.kept">
            <RowButton :label="t('computers.close')" :testid="`computer-close-${computer.id}`" @click="store.closeFor = computer.id" />
            <span class="w-8 flex-shrink-0 max-sm:hidden" aria-hidden="true" />
          </template>
          <template v-else>
            <template v-if="!computer.own">
              <RowButton v-if="computer.state === 'running'" :label="t('computers.stop')" :testid="`computer-stop-${computer.id}`" @click="store.stopComputer(computer.id)" />
              <RowButton v-else :label="t('computers.start')" :testid="`computer-start-${computer.id}`" :disabled="busy(computer)" @click="store.startComputer(computer.id)" />
            </template>
            <div class="max-sm:ml-auto">
              <RowMenu
                :label="t('computers.more', { name: computer.name })"
                :testid="`computer-${computer.id}`"
                :note="computer.own ? t('computers.ownMenuNote') : undefined"
                :footnote="computer.own ? t('computers.ownRemoveNote') : undefined"
                :items="computer.own
                  ? [
                    { id: 'edit', label: t('computers.editFolders'), run: () => (store.editFor = computer.id) },
                    { id: 'restart', label: t('computers.ownRestart'), run: () => (store.ownRestartAsk = true) },
                  ]
                  : [
                    ...(computer.kind === 'autobyteus' ? [{ id: 'open-autobyteus', label: t('computers.openAutobyteus'), run: () => openAutobyteus(computer.id) }] : []),
                    { id: 'edit', label: t('computers.edit'), run: () => (store.editFor = computer.id) },
                    { id: 'delete', label: t('computers.delete'), danger: true, run: () => (store.deleteFor = computer.id) },
                  ]"
              />
            </div>
          </template>
        </div>
      </li>
    </ul>

    <!-- No computer yet (flow 5.1) -->
    <div v-else-if="store.phase === 'idle'" class="mt-4 rounded-xl border border-dashed border-slate-300 px-6 py-8 text-center" data-testid="computers-empty">
      <p class="mx-auto max-w-md text-sm leading-6 text-slate-600">{{ t('computers.empty') }}</p>
    </div>

    <ComputerDialogs />
  </section>
</template>

<script setup lang="ts">
import { computed, defineComponent, h, nextTick, watch, type PropType } from 'vue'
import { useRouter } from 'vue-router'
import { useComputerFocus } from '~/composables/useComputerFocus'
import { useRightSideTabs } from '~/composables/useRightSideTabs'
import { useActiveContextStore } from '~/stores/activeContextStore'
import { buildAgentRunChatRoute, resolveSelectionRoute } from '~/services/workspace/workspaceNavigationService'
import { useAgentSelectionStore } from '~/stores/agentSelectionStore'
import { useNodeListStore } from '~/stores/nodeListStore'
import { useLocalization } from '~/composables/useLocalization'
import { useManagedComputersStore, type ComputerNote } from '~/stores/managedComputersStore'
import { useSharedFoldersStore } from '~/stores/sharedFoldersStore'
import { MAX_KEPT, MAX_RUNNING, type ComputerKind, type ComputerState, type ManagedComputer } from '~/prototype/shared-folders/sharedFoldersWorld'
import { isWindowsAppFrame, readPcState, USED_GB } from '~/prototype/windows-pc/windowsPcWorld'
import RowMenu from '~/components/settings/sharedFolders/RowMenu.vue'
import ComputerDialogs from '~/components/settings/sharedFolders/ComputerDialogs.vue'

const { t } = useLocalization()
const store = useManagedComputersStore()
const folders = useSharedFoldersStore()

/** windows-first-run-792 (design): Your AutoByteus's version, disk used and drive (the simulated PC's, else illustrative). */
const ownDetail = computed(() => {
  const pc = isWindowsAppFrame() ? readPcState() : null
  return { version: pc?.version ?? '1.6.0', gb: USED_GB.toFixed(1), drive: pc?.drive ?? 'D' }
})

/** Open (DEC-027): the conversation view's Computers tab with this computer selected: an agent's computer in its own
 *  conversation, a kept one under Yours. Managing stays here. */
const router = useRouter()
const { openComputer } = useComputerFocus()
const rightTabs = useRightSideTabs()
const activeContext = useActiveContextStore()
const selection = useAgentSelectionStore()
/** A kept computer opens in the conversation the user last had open (the tab lists kept computers in every one), else New chat. */
const lastConversation = () => {
  const type = selection.selectedType
  const runId = selection.selectedRunId
  return runId && (type === 'agent' || type === 'team') ? resolveSelectionRoute({ type, runId }) : '/chat'
}
watch(() => store.goTo?.serial, async () => {
  const target = store.goTo
  if (!target) return
  store.goTo = null
  // The view's tool shell reveals the Computers tab for the request (docked, or the drawer on a narrow window).
  await router.push(target.runId ? buildAgentRunChatRoute(target.runId) : lastConversation())
  // The conversation opens first, so its own default tab does not replace Computers.
  for (let waited = 0; target.runId && activeContext.activeAgentContext?.state.runId !== target.runId && waited < 8000; waited += 100) {
    await new Promise((resolve) => setTimeout(resolve, 100))
  }
  await nextTick()
  await openComputer(target.id, (tab) => rightTabs.selectTabExplicitly(tab))
})

const nameOf = (computer: ManagedComputer) => (computer.kept ? computer.name : t('computers.agentComputer', { agent: computer.agent?.name ?? '' }))
/** Running first (starting and stopping with them), then stopped; each by name. */
const ordered = computed(() => [...store.computers].sort((a, b) =>
  Number(a.state === 'stopped') - Number(b.state === 'stopped') || nameOf(a).localeCompare(nameOf(b))))

/** Open its AutoByteus (DEC-031, flow 5.8): the controlled node's own window, as the Nodes page's Open (openNodeWindow);
 *  a stopped computer starts first. */
const nodeList = useNodeListStore()
const openAutobyteus = async (id: string) => {
  const nodeId = store.byId(id)?.nodeId
  if (!nodeId || !(await store.readyForWindow(id))) return
  await nodeList.openNode(nodeId)
}

const kindLabel = (kind: ComputerKind) => (kind === 'plain' ? t('computers.kind.plain') : t('computers.kind.autobyteus'))
const foldersLine = (names: string[]) => (names.length ? names.join(', ') : t('computers.noFolders'))
/** A kept computer's folder that is missing on disk: it starts without it and says so (UC-017). */
const missingOf = (computer: ManagedComputer) => computer.folders.filter((name) => folders.added.some((folder) => folder.name === name && folder.missing))
const busy = (computer: ManagedComputer) => computer.state === 'starting' || computer.state === 'stopping' || store.phase !== 'idle'
const noteText = (kind: ComputerNote['kind']) => t(`computers.note.${kind}`, { max: MAX_RUNNING })

const RowButton = defineComponent({
  props: { label: { type: String, required: true }, testid: { type: String, required: true }, disabled: Boolean, title: { type: String, default: undefined } },
  emits: ['click'],
  setup(props, { emit }) {
    return () => h('button', {
      type: 'button', disabled: props.disabled, title: props.title, 'data-testid': props.testid,
      class: 'min-w-[4.25rem] flex-shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50',
      onClick: () => emit('click'),
    }, props.label)
  },
})

const StateLabel = defineComponent({
  props: { state: { type: String as PropType<ComputerState>, required: true }, testid: { type: String, required: true } },
  setup(props) {
    return () => {
      const style = { running: ['bg-green-50 text-green-700', 'bg-green-500'], stopped: ['bg-slate-100 text-slate-600', 'bg-slate-400'], starting: ['bg-blue-50 text-blue-700', 'bg-blue-500'], stopping: ['bg-slate-100 text-slate-600', 'bg-slate-400'] }[props.state]
      return h('span', { class: `inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ${style[0]}`, 'data-testid': props.testid }, [
        h('span', { class: `h-1.5 w-1.5 rounded-full ${style[1]}`, 'aria-hidden': 'true' }),
        t(`computers.state.${props.state}`),
      ])
    }
  },
})

const ComputerIcon = defineComponent({
  props: { kind: { type: String as PropType<ComputerKind>, required: true }, muted: Boolean },
  setup(props) {
    return () => h('span', { class: ['flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg', props.muted ? 'bg-slate-100 text-slate-500' : 'bg-indigo-50 text-indigo-600'], 'aria-hidden': 'true' }, [
      h('svg', { class: 'h-5 w-5', viewBox: '0 0 20 20', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6' }, [
        h('rect', { x: 2.75, y: 3.75, width: 14.5, height: 9.5, rx: 1.5 }),
        h('path', { d: 'M7 16.25h6M10 13.25v3', 'stroke-linecap': 'round' }),
        props.kind === 'autobyteus' ? h('path', { d: 'M8 10.5 10 6l2 4.5M8.7 9h2.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }) : null,
      ]),
    ])
  },
})

/** The first computer of a kind downloads its desktop once, with progress (flow 5.2). */
const DownloadLine = defineComponent({
  setup() {
    return () => {
      const download = store.download!
      const percent = Math.round((download.doneGb / download.totalGb) * 100)
      return h('div', { class: 'mt-2 max-w-sm', role: 'status', 'data-testid': 'computer-download' }, [
        h('p', { class: 'text-xs text-slate-600' }, t(`computers.download.${download.what}`, { version: download.version ?? '', done: download.doneGb.toFixed(1), total: download.totalGb.toFixed(1), minutes: download.minutesLeft })),
        h('div', { class: 'mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100', role: 'progressbar', 'aria-valuenow': percent, 'aria-valuemin': 0, 'aria-valuemax': 100 }, [
          h('div', { class: 'h-full rounded-full bg-blue-600 transition-[width] duration-500', style: { width: `${percent}%` } }),
        ]),
        download.what === 'release' ? null : h('p', { class: 'mt-1 text-xs text-slate-500' }, t('computers.downloadOnce')),
      ])
    }
  },
})
</script>

<style>
.computer-row.is-recent { animation: shared-folder-arrive 2.4s ease-out; }
@media (prefers-reduced-motion: reduce) { .computer-row.is-recent { animation: none; } }
</style>
