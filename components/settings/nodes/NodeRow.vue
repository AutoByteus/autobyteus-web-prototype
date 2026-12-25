<template>
  <li class="nr relative transition-colors duration-700 focus:outline-none" tabindex="-1" :class="store.flashKey === row.key ? 'bg-blue-50/70' : 'hover:bg-slate-50/60'" :data-testid="`node-row-${row.key}`">
    <div class="nr-grid px-5 py-3.5">
      <!-- who: status dot, name (click to rename), address -->
      <div class="nr-name flex min-w-0 items-start gap-3">
        <span class="mt-[5px] inline-flex h-3 w-3 flex-shrink-0 items-center justify-center" role="img" :aria-label="dotLabel" :title="dotLabel" :data-testid="`node-dot-${row.key}`">
          <span v-if="view.checking" class="inline-block h-3 w-3 animate-spin rounded-full border-2 border-slate-200 border-t-slate-500" />
          <span v-else class="inline-block h-2.5 w-2.5 rounded-full" :class="dotClass" />
        </span>
        <div class="min-w-0 flex-1">
          <template v-if="renaming">
            <input
              ref="renameInput"
              v-model="renameDraft"
              type="text"
              class="h-7 w-full max-w-xs rounded-md border border-blue-400 bg-white px-2 text-sm font-semibold text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-100"
              :aria-label="t(k('rename.label'), { name: row.name })"
              :aria-invalid="Boolean(renameError)"
              :data-testid="`node-rename-input-${row.key}`"
              @keydown.enter.prevent="saveRename"
              @keydown.esc.prevent="cancelRename"
              @blur="saveRename"
            >
            <p v-if="renameError" class="mt-1 text-sm text-red-600" role="alert" :data-testid="`node-rename-error-${row.key}`">{{ renameError }}</p>
          </template>
          <template v-else>
            <div v-if="!row.isEmbedded" class="flex flex-wrap items-center gap-x-2">
            <button
              type="button"
              class="group -mx-1.5 inline-flex max-w-full items-center gap-1.5 rounded-md px-1.5 text-left text-sm font-semibold leading-6 text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              :title="t(k('row.rename'))"
              :aria-label="`${t(k('row.rename'))}: ${row.name}`"
              :data-testid="`node-name-${row.key}`"
              @click="startRename"
            >
              <span class="truncate">{{ row.name }}</span>
              <span
                v-if="row.peer?.sandbox"
                class="flex-shrink-0 rounded bg-amber-50 px-1.5 text-[0.6875rem] font-medium leading-5 text-amber-700 ring-1 ring-inset ring-amber-200"
                :data-testid="`node-sandbox-label-${row.key}`"
              >{{ t(k('row.sandboxLabel')) }}</span>
              <svg class="h-3.5 w-3.5 flex-shrink-0 text-slate-400 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m13.5 4.5 2 2M4 16l.7-3.1L13.8 3.8a1.4 1.4 0 0 1 2 0l.4.4a1.4 1.4 0 0 1 0 2l-9.1 9.1L4 16Z" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </button>
            <!-- shared-folders-808 (design, DEC-031): a computer With AutoByteus that is not running says so; Open starts it -->
            <span v-if="computerState" class="text-xs leading-6 text-slate-500" :data-testid="`node-computer-state-${row.key}`">{{ t(`computers.state.${computerState}`) }}</span>
            </div>
            <p v-else class="truncate text-sm font-semibold leading-6 text-slate-900" :data-testid="`node-name-${row.key}`">{{ row.name }}</p>
            <p class="break-all font-mono text-xs leading-4 text-slate-500" :data-testid="`node-url-${row.key}`">{{ shownUrl }}</p>
          </template>
        </div>
      </div>

      <!-- controlled-paired-nodes-950: what this app may do to the node, in words: Open and Remove -->
      <div v-if="ownerActions && (store.canOpen(row.key) || !row.isEmbedded)" class="nr-actions flex items-center gap-1.5">
        <button
          v-if="store.canOpen(row.key)"
          type="button"
          class="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          :title="t(k('row.openNode'), { name: row.name })"
          :aria-label="t(k('row.openNode'), { name: row.name })"
          :data-testid="`node-open-${row.key}`"
          @click="openRow"
        >
          <svg class="h-4 w-4 text-slate-500" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M11 3.5h5.5V9M16.2 3.8 9.5 10.5M8 4.5H5.5A2 2 0 0 0 3.5 6.5v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V12" stroke-linecap="round" stroke-linejoin="round" /></svg>{{ t('nodes.row.open') }}
        </button>
        <button
          v-if="!row.isEmbedded"
          type="button"
          class="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          :title="t(k('row.removeNode'), { name: row.name })"
          :aria-label="t(k('row.removeNode'), { name: row.name })"
          :data-testid="`node-remove-${row.key}`"
          @click="dialog.request('remove', row.key)"
        >
          <svg class="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 6h12M8 6V4.5A1.5 1.5 0 0 1 9.5 3h1A1.5 1.5 0 0 1 12 4.5V6m1.5 0-.6 9a1.5 1.5 0 0 1-1.5 1.4H8.6A1.5 1.5 0 0 1 7.1 15L6.5 6" stroke-linecap="round" stroke-linejoin="round" /></svg>{{ t('nodes.row.remove') }}
        </button>
      </div>

      <!-- controlled-paired-nodes-950: two halves with the same form. Left: control, whose node it is, and what control gives
           (the server's version and updates). Right: pairing, and what pairing gives (the agents). -->
      <div class="nr-control min-w-0" :data-testid="`node-control-${row.key}`">
        <p class="nr-mark">
          <span v-if="controlState" class="nr-chip" :class="CONTROL_CHIP[controlState]" :title="t(`nodes.row.control.${controlState}Help`)" :data-testid="`node-control-mark-${row.key}`"><NodeControlIcon size-class="h-3.5 w-3.5" />{{ t(`nodes.row.control.${controlState}`) }}</span>
          <span v-if="ownerText" class="min-w-0 break-words" :data-testid="`node-owner-${row.key}`">{{ ownerText }}</span>
          <button v-if="canTakeControl && !takingControl" type="button" class="nr-link" :aria-label="t('nodes.takeControl.label', { name: row.name })" :data-testid="`node-take-control-open-${row.key}`" @click="takingControl = true">{{ t('nodes.sections.control') }}</button>
        </p>
        <div class="nr-server"><NodeServerUpdate v-if="serverAsked" :row="row" part="cell" /></div>
      </div>

      <div class="nr-pairing min-w-0" :data-testid="`node-paired-${row.key}`">
        <p v-if="paired" class="nr-mark">
          <span class="nr-chip bg-emerald-50 text-emerald-700" :title="t('nodes.privateNetwork.pairedLine')" :data-testid="`node-paired-mark-${row.key}`"><RemoteCollaborationIcon size-class="h-3.5 w-3.5" />{{ t('nodes.privateNetwork.paired') }}</span>
          <span v-if="privateMark?.via === 'network'" :data-testid="`node-private-${row.key}`">{{ t('nodes.row.over', { name: providerName }) }}</span>
          <span v-if="privateMark?.via === 'network' && providerOn === false" class="nr-chip bg-amber-50 text-amber-800" :data-testid="`node-provider-off-${row.key}`">{{ t('nodes.privateNetwork.rowNotOn', { name: providerName }) }}</span>
          <button v-if="!unpairAsk && !unpairing" type="button" class="nr-link" :aria-label="t('nodes.row.unpairLabel', { name: row.name })" :data-testid="`node-unpair-${row.key}`" @click="askUnpair">{{ t('nodes.privateNetwork.unpair') }}</button>
          <span v-if="unpairing" class="inline-flex items-center gap-1.5" role="status"><span class="h-3 w-3 animate-spin rounded-full border-2 border-slate-200 border-t-slate-500 motion-reduce:animate-none" aria-hidden="true" />{{ t('nodes.privateNetwork.unpairing') }}</span>
        </p>
        <!-- private-network-661 (D-3, REQ-012): a pairing made before the update; Pair again (own: one click; someone else's: their Accept) -->
        <template v-else-if="legacy">
          <p class="nr-mark" :data-testid="`node-legacy-${row.key}`">
            <span class="nr-chip bg-amber-50 text-amber-800" :data-testid="`node-legacy-mark-${row.key}`">{{ t('nodes.pairAgain.mark') }}</span>
            <template v-if="legacy.phase === 'waiting'">
              <span class="inline-flex items-center gap-1.5 text-slate-600" role="status"><span class="h-3 w-3 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600 motion-reduce:animate-none" aria-hidden="true" />{{ t('nodes.pairAgain.waiting') }}</span>
              <button type="button" class="nr-link" :data-testid="`node-legacy-cancel-${row.key}`" @click="cancelPairAgain">{{ t('nodes.privateNetwork.cancel') }}</button>
            </template>
            <span v-else-if="legacy.phase === 'pairing'" class="inline-flex items-center gap-1.5 text-slate-600" role="status" :data-testid="`node-pairing-${row.key}`"><span class="h-3 w-3 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600 motion-reduce:animate-none" aria-hidden="true" />{{ t('nodes.privateNetwork.found.pairing') }}</span>
            <button
              v-else
              type="button"
              class="nr-button"
              :title="legacyOlder ? t('nodes.pairAgain.older', { name: row.name }) : view.reachable !== true && !view.checking ? t(k('row.unreachableSwitch'), { name: row.name }) : undefined"
              :aria-label="t('nodes.pairAgain.label', { name: row.name })"
              :disabled="legacyOlder || view.checking || view.reachable !== true"
              :data-testid="`node-pair-again-${row.key}`"
              @click="pairAgainRow"
            >{{ t('nodes.pairAgain.button') }}</button>
          </p>
          <p v-if="legacyOlder" class="mt-1 text-xs text-amber-800" :data-testid="`node-legacy-older-${row.key}`">{{ t('nodes.pairAgain.older', { name: row.name }) }}</p>
        </template>
        <p v-else class="nr-mark">
          <span class="nr-chip bg-slate-100 text-slate-600" :data-testid="`node-unpaired-mark-${row.key}`"><RemoteCollaborationIcon size-class="h-3.5 w-3.5" />{{ t('nodes.row.notPaired') }}</span>
          <span v-if="pairingHere" class="inline-flex items-center gap-1.5 text-slate-600" role="status" :data-testid="`node-pairing-${row.key}`"><span class="h-3 w-3 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600 motion-reduce:animate-none" aria-hidden="true" />{{ t('nodes.privateNetwork.found.pairing') }}</span>
          <button
            v-else-if="row.nodeId && !needsConnecting"
            type="button"
            class="nr-button"
            :title="switchDisabled && !view.checking ? t(k('row.unreachableSwitch'), { name: row.name }) : t('nodes.privateNetwork.pairedLine')"
            :aria-label="t('nodes.privateNetwork.pairRowLabel', { name: row.name })"
            :disabled="switchDisabled"
            :data-testid="`node-pair-${row.key}`"
            @click="pairRow"
          >{{ t('nodes.privateNetwork.pairRow') }}</button>
        </p>
        <!-- offer: what the paired node shares; opens the list and the connection details -->
        <RemoteCollaborationOfferToggle
          v-if="showDetails"
          v-model:open="expanded"
          class="mt-1"
          :entries="view.offers ?? []"
          :label="summaryLabel"
          :test-id="`node-offer-${row.key}`"
        />
      </div>
    </div>

    <!-- controlled-paired-nodes-950: this row came from Paired nodes; said once, until the page is left or its pairing changes -->
    <p v-if="movedHere" class="nr-indent-m mr-5 mb-3.5 flex max-w-2xl items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm leading-5 text-emerald-900" role="status" :data-testid="`node-moved-${row.key}`"><NodeNoticeIcon class="mt-0.5" tone="ok" />{{ t('nodes.row.moved', { name: row.name }) }}</p>
    <NodeTakeControl v-if="canTakeControl && takingControl" class="nr-indent-m mr-5 mb-3.5" :row="row" @close="cancelTakeControl" />

    <!-- private-network-661 (F-5): Pair again with someone else's node over the local network asks first -->
    <LocalAllowPrompt v-if="askLocal" class="nr-indent-m mr-5 mb-3.5" @allowed="askLocal = false; pairAgainTeammate()" @cancel="askLocal = false" />
    <!-- Unpair: asked below its row; what ends, what stays, how to undo it (controlled-paired-nodes-950) -->
    <div v-if="unpairAsk && paired" class="nr-indent-m mr-5 mb-3.5 max-w-2xl rounded-lg border border-slate-200 bg-slate-50 px-4 py-3" role="alertdialog" :aria-labelledby="`node-unpair-title-${row.key}`" :data-testid="`node-unpair-confirm-${row.key}`" @keydown.esc.prevent="cancelUnpair">
      <p :id="`node-unpair-title-${row.key}`" class="mb-2 text-sm font-semibold text-slate-900">{{ t(k('dialog.offTitle'), { name: row.name }) }}</p>
      <NodeEndsStays v-bind="unpairFacts" />
      <div class="mt-3 flex justify-end gap-2">
        <button ref="unpairCancel" type="button" class="h-8 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" @click="cancelUnpair">{{ t('nodes.privateNetwork.cancel') }}</button>
        <button type="button" class="h-8 rounded-md bg-red-600 px-3 text-sm font-medium text-white hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-1" :data-testid="`node-unpair-yes-${row.key}`" @click="unpair">{{ t('nodes.privateNetwork.unpair') }}</button>
      </div>
    </div>
    <!-- notices: one shape for the checking line, the fixing line and the server notice -->
    <div v-if="view.checking || (shownLine && !legacy) || serverAsked || needsConnecting" class="nr-indent-p space-y-2 pr-5 pb-3.5 -mt-0.5 empty:hidden" aria-live="polite">
      <NodeAccessNotice v-if="needsConnecting" :row="row" />
      <p v-if="view.checking" class="text-sm leading-5 text-slate-500" :data-testid="`node-line-${row.key}`">
        {{ t(k('row.checkingLine'), { name: row.name }) }}
      </p>
      <div v-else-if="shownLine && !legacy" class="flex flex-wrap items-start justify-between gap-x-3 gap-y-2 rounded-lg border px-3 py-2 text-sm" :class="lineClass" :data-testid="`node-line-${row.key}`">
        <div class="flex min-w-0 flex-1 basis-56 items-start gap-2.5">
          <NodeNoticeIcon class="mt-0.5" :tone="lineTone" />
          <p class="min-w-0 flex-1 leading-5">
            <span v-if="lineHead" class="font-medium">{{ lineHead }}</span>
            {{ ' ' }}{{ lineText }}
          </p>
        </div>
        <button v-if="view.line.fix" type="button" :class="lineButtonClass" :data-testid="`node-fix-${row.key}`" @click="runFix">{{ lineFixLabel }}</button>
      </div>
      <NodeServerUpdate v-if="serverAsked" :row="row" part="notice" />
    </div>

    <!-- details: the full offer list, then the connection details -->
    <div v-if="showDetails && expanded" class="nr-indent-p pr-5 pb-4" :data-testid="`node-details-${row.key}`">
      <div class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <RemoteCollaborationOfferList v-if="(view.offers ?? []).length" :entries="view.offers ?? []" :test-id="`node-offer-${row.key}-list`" />
        <div :class="(view.offers ?? []).length ? 'mt-4 border-t border-slate-100 pt-4' : ''">
          <NodeConnectionDetails ref="details" :row="row" @guide="emit('guide')" />
        </div>
      </div>
    </div>
  </li>
</template>

<style scoped>
/* controlled-paired-nodes-950: one grid per row; the widths are those of the Nodes card, not the window. From 40rem of the card:
   who | actions, then control | pairing, two equal halves in the same place in both lists. Below 40rem the halves stack
   (control, then pairing); below 36rem the actions get a line of their own under the address. */
.nr-grid { display: grid; align-items: start; column-gap: 1.5rem; grid-template-columns: minmax(0, 1fr); grid-template-areas: 'name' 'actions' 'control' 'pairing'; }
.nr-name { grid-area: name; }
.nr-actions { grid-area: actions; margin: 0.625rem 0 0 1.5rem; }
.nr-control { grid-area: control; margin-top: 0.75rem; padding-left: 1.5rem; }
.nr-pairing { grid-area: pairing; margin-top: 0.75rem; padding-left: 1.5rem; }
.nr-server { margin-top: 0.5rem; }
.nr-server:empty { display: none; }
.nr-mark { display: flex; flex-wrap: wrap; align-items: center; gap: 0.25rem 0.625rem; font-size: 0.8125rem; line-height: 1.25rem; color: #475569; }
.nr-chip { margin: 0.125rem 0; display: inline-flex; align-items: center; gap: 0.3125rem; border-radius: 0.375rem; padding: 0.125rem 0.5rem; font-weight: 500; white-space: nowrap; }
.nr-link { margin: 0 -0.25rem; border-radius: 0.25rem; padding: 0 0.25rem; font-weight: 500; color: #1d4ed8; }
.nr-link:hover { text-decoration: underline; text-underline-offset: 2px; }
.nr-link:focus-visible, .nr-button:focus-visible { outline: none; box-shadow: 0 0 0 2px #3b82f6; }
.nr-button { height: 1.75rem; border-radius: 0.375rem; border: 1px solid #cbd5e1; background: #fff; padding: 0 0.75rem; font-weight: 500; color: #334155; box-shadow: 0 1px 2px rgb(0 0 0 / 0.05); }
.nr-button:hover:not(:disabled) { background: #f8fafc; }
.nr-button:disabled { cursor: not-allowed; opacity: 0.5; }
/* autobyteus-661 F-PC-01: the lines under a row (notices, details) are indented to the name by the card's width, not the window's. */
.nr-indent-m { margin-left: 1.25rem; }
.nr-indent-p { padding-left: 1.25rem; }
@container (min-width: 36rem) {
  .nr-grid { grid-template-columns: minmax(0, 1fr) auto; grid-template-areas: 'name actions' 'control control' 'pairing pairing'; }
  .nr-actions { margin: 0; }
  .nr-indent-m { margin-left: 2.75rem; }
  .nr-indent-p { padding-left: 2.75rem; }
}
@container (min-width: 40rem) {
  .nr-grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); grid-template-areas: 'name actions' 'control pairing'; }
  .nr-actions { justify-self: end; }
  .nr-pairing { padding-left: 0; }
}
</style>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import NodeControlIcon from '~/components/settings/nodes/NodeControlIcon.vue'
import NodeEndsStays from '~/components/settings/nodes/NodeEndsStays.vue'
import NodeTakeControl from '~/components/settings/nodes/NodeTakeControl.vue'
import NodeAccessNotice from '~/components/settings/nodes/NodeAccessNotice.vue'
import LocalAllowPrompt from '~/components/settings/nodes/LocalAllowPrompt.vue'
import NodeNoticeIcon from '~/components/settings/nodes/NodeNoticeIcon.vue'
import NodeConnectionDetails from '~/components/settings/nodes/NodeConnectionDetails.vue'
import NodeServerUpdate from '~/components/settings/nodes/NodeServerUpdate.vue'
import RemoteCollaborationIcon from '~/components/settings/nodes/RemoteCollaborationIcon.vue'
import RemoteCollaborationOfferList from '~/components/settings/RemoteCollaborationOfferList.vue'
import RemoteCollaborationOfferToggle from '~/components/settings/RemoteCollaborationOfferToggle.vue'
import { useLocalization } from '~/composables/useLocalization'
import { useNodeAccessStore } from '~/stores/nodeAccessStore'
import { useNodeChangeDialogStore } from '~/stores/nodeChangeDialogStore'
import { useNodeListStore } from '~/stores/nodeListStore'
import { useManagedComputersStore } from '~/stores/managedComputersStore'
import type { NodeRow } from '~/stores/nodeRowStatus'
import { useNodeServerUpdateStore } from '~/stores/nodeServerUpdateStore'
import { useExtensionsStore } from '~/stores/extensionsStore'
import { usePrivateNetworkNodesStore } from '~/stores/privateNetworkNodesStore'
import { useRemoteCollaborationStore } from '~/stores/remoteCollaborationStore'
import { extensionTextOf } from '~/types/extensions'
import { causeText, failureText, NODES_PAGE_KEY } from '~/utils/nodeConnectionErrorText'

/**
 * One node (UIS-002; extensions-ui-516 pairing-contract §9): dot, name (click to rename), address, Pair or the Paired mark
 * with Unpair, Open, Remove; its server version and in-place update (nodes this AutoByteus controls); one line; details.
 */
const props = defineProps<{ row: NodeRow }>()
// The node's server version is an owner read: a node this desktop has no key for, or someone else's, cannot answer it.
const serverAsked = computed(() => !props.row.isEmbedded && !needsConnecting.value && ownerActions.value)
const emit = defineEmits<{ guide: [] }>()

const { t, resolvedLocale } = useLocalization()
const k = (key: string): string => `${NODES_PAGE_KEY}${key}`
const store = useNodeListStore()
const dialog = useNodeChangeDialogStore()
const details = ref<InstanceType<typeof NodeConnectionDetails> | null>(null)

// ---- this desktop's credential for a remote node (autobyteus-437): Needs connecting. Giving up control is Remove
// (extensions-ui-516, founder 2026-11-25: no separate disconnect icon; Unpair is the one control for ending a pairing).
const access = useNodeAccessStore()
onMounted(() => { void access.initialize() })
const accessEntryId = computed(() => (props.row.isEmbedded ? null : props.row.entryIds[0] ?? null))
const needsConnecting = computed(() => Boolean(accessEntryId.value) && access.stateOf(accessEntryId.value!) === 'needs_connecting')

// ---- pairing (pairing-contract §3, §9)
const network = usePrivateNetworkNodesStore()
/** A paired node: how it was paired (over the private network, or by address) and whose it is. */
const privateMark = computed(() => {
  const peer = props.row.peer
  if (!peer || !peer.paired) return null
  return {
    // own-vpn-736 (design, Solution Designer C4): a pair over Your VPN has no machine but records its provider.
    via: peer.machine || peer.provider ? 'network' as const : 'address' as const,
    // CR-T6-006: whose node it is is the pairing record's fact (contract §1), never this desktop's list. A paired record
    // always has it (pairing saves it); only a pair made before node keys has none, and that is `legacy` below, not here.
    role: peer.relation,
    account: peer.account,
  }
})
/** autobyteus-737 (REQ-016): the network provider a peer was paired over, by its extension's name (else its id), and whether it is on. */
const extensions = useExtensionsStore()
const peerProvider = computed(() => (props.row.peer?.provider ? extensions.peerNetworkProvider(props.row.peer.provider) : null))
const providerName = computed(() => {
  const item = peerProvider.value?.item
  return item ? extensionTextOf(item, String(resolvedLocale.value ?? 'en')).name : (props.row.peer?.provider ?? '')
})
const providerOn = computed(() => peerProvider.value?.on ?? null)
/** private-network-661 (D-3, REQ-012): a pairing made before node keys, not paired again yet. */
const legacy = computed(() => {
  const peer = props.row.peer
  const nodeId = props.row.nodeId
  if (!peer || peer.paired || !nodeId) return null
  const phase = network.phases[nodeId]
  return {
    role: props.row.entryIds.length ? 'own' as const : 'teammate' as const,
    phase: dialog.pairing.includes(props.row.key) || phase === 'reaching' ? 'pairing' as const : phase === 'waiting' ? 'waiting' as const : null,
  }
})
/** Open, Remove and the server version: for every node in this desktop's list, whatever its pairing record says (REQ-001). */
const ownerActions = computed(() => props.row.isEmbedded || props.row.entryIds.length > 0)

// ---- controlled-paired-nodes-950: control and pairing, each in its own half of the row
type ControlState = 'controlled' | 'needsConnecting' | 'notControlled'
const CONTROL_CHIP: Record<ControlState, string> = {
  controlled: 'bg-blue-50 text-blue-700', needsConnecting: 'bg-amber-50 text-amber-800', notControlled: 'bg-slate-100 text-slate-600',
}
/** `null` until the desktop said whether it holds the node's access, so no mark is shown that then changes. */
const controlState = computed<ControlState | null>(() => {
  if (!ownerActions.value) return 'notControlled'
  if (props.row.isEmbedded || !access.supported()) return 'controlled'
  const state = access.stateOf(accessEntryId.value!)
  return state === null ? null : state === 'connected' ? 'controlled' : 'needsConnecting'
})
/** Whose node, only when it is known: in this app's list or by its record the user's own, else the record's account. A request and
 *  Accept alone do not say whose it is: then nothing is said. */
const recordRole = computed(() => privateMark.value?.role ?? legacy.value?.role ?? 'own')
const teammateAccount = computed(() => network.othersAccount(props.row.peer?.account))
const ownAccount = computed(() => Boolean(props.row.peer?.account) && !teammateAccount.value)
const ownerText = computed(() => ownerActions.value || recordRole.value === 'own' ? t('nodes.row.owner.you')
  : teammateAccount.value ? t('nodes.row.owner.account', { account: teammateAccount.value })
    : ownAccount.value ? t('nodes.row.owner.yourAccount') : '')
/** Control on a paired row, in desktop windows (access codes): unless its account is known to be another person's. That needs the
 *  owner's own account, known only while his private network is on; until the network was read, nothing is offered that then goes. */
const canTakeControl = computed(() => !ownerActions.value && access.supported()
  && !(recordRole.value === 'teammate' && teammateAccount.value && (network.ownerAccount || !network.known)))
const takingControl = ref(false)
const cancelTakeControl = async (): Promise<void> => {
  takingControl.value = false
  await nextTick()
  document.querySelector<HTMLElement>(`[data-testid="node-take-control-open-${props.row.key}"]`)?.focus()
}
const movedHere = computed(() => Boolean(store.movedFromPaired[props.row.key]) && paired.value && !unpairing.value)

/** What Unpair ends, what stays, and how to undo it. */
const unpairFacts = computed(() => ownerActions.value
  ? { ends: [t('nodes.change.endsPairing')], stays: [t('nodes.change.staysControlled')], undo: t('nodes.change.undoUnpair') }
  : { ends: [t('nodes.change.endsPairing'), t('nodes.change.endsPairedRow')], stays: [t('nodes.change.staysNode')], undo: t('nodes.change.undoUnpairPaired', { name: props.row.name }) })
/** It runs an older AutoByteus than this app: pairing again works once it is updated (REQ-012). */
const serverUpdates = useNodeServerUpdateStore()
const legacyOlder = computed(() => Boolean(legacy.value) && serverUpdates.entries[props.row.key]?.status?.target?.relation === 'newer')
const askLocal = ref(false)
const pairAgainTeammate = (): void => {
  const peer = props.row.peer
  if (!peer || !props.row.nodeId) return
  void network.requestPair({ key: props.row.nodeId, address: peer.address, nodeId: props.row.nodeId, machine: peer.machine, name: props.row.name },
    () => store.askAll()).catch(() => store.askAgain(props.row.key))
}
/** Pair again: own node one click (both sides); someone else's node through their Accept (asks first to allow the local network). */
const pairAgainRow = (): void => {
  if (legacy.value?.role === 'own') { void dialog.pairDirect(props.row.key); return }
  if (network.needsLocalAllow(shownUrl.value)) { askLocal.value = true; return }
  pairAgainTeammate()
}
const cancelPairAgain = (): void => { if (props.row.nodeId) void network.cancel(props.row.nodeId) }
/** Pair (a node this AutoByteus controls): one click, no Accept, no confirmation (pairing-contract §3 case 1). */
const pairingHere = computed(() => dialog.pairing.includes(props.row.key))
const pairRow = (): void => { void dialog.pairDirect(props.row.key) }
const unpairAsk = ref(false)
const unpairing = ref(false)
const unpairCancel = ref<HTMLButtonElement | null>(null)
const askUnpair = async (): Promise<void> => { unpairAsk.value = true; await nextTick(); unpairCancel.value?.focus() }
const cancelUnpair = async (): Promise<void> => {
  unpairAsk.value = false
  await nextTick()
  document.querySelector<HTMLElement>(`[data-testid="node-unpair-${props.row.key}"]`)?.focus()
}
/** Unpair: one confirmation below the row; a controlled node is unpaired on both sides, someone else's on this node (it is told). */
const unpair = async (): Promise<void> => {
  unpairAsk.value = false
  unpairing.value = true
  delete store.movedFromPaired[props.row.key]
  try {
    if (props.row.entryIds.length) await dialog.unpairDirect(props.row.key)
    else { await useRemoteCollaborationStore().unpair(props.row.nodeId!); store.askAll() }
  } catch {
    store.askAgain(props.row.key)
  } finally {
    unpairing.value = false
  }
}

const view = computed(() => store.views[props.row.key]!)
const collaborating = computed(() => Boolean(props.row.peer))
const paired = computed(() => !legacy.value && (collaborating.value || Boolean(privateMark.value)))
const showDetails = computed(() => paired.value && collaborating.value && !view.value.checking)
const expanded = computed({ get: () => Boolean(store.expanded[props.row.key]), set: (value: boolean) => { store.expanded[props.row.key] = value } })
const shownUrl = computed(() => (props.row.windowAddress ?? props.row.peer?.address ?? '').replace(/^https?:\/\//, ''))

const summaryLabel = computed(() => {
  if (view.value.offers === null) return t(k('detail.connection'))
  return view.value.offers.length ? undefined : t(k('detail.emptyOffer'), { name: props.row.name })
})

/** own-vpn-736 (design, C5; autobyteus-737 AC-017): a peer paired over a provider that is not on cannot be reached. */
const providerOff = computed(() => privateMark.value?.via === 'network' && providerOn.value === false)
/** shared-folders-808 (design, DEC-031): this node is a computer the user made With AutoByteus; stopped or starting shows here. */
const managedComputers = useManagedComputersStore()
const computer = computed(() => props.row.nodeId ? managedComputers.computers.find((item) => item.nodeId === props.row.nodeId) ?? null : null)
const computerState = computed(() => computer.value && computer.value.state !== 'running' ? computer.value.state : null)
const openRow = async () => {
  if (computer.value && !(await managedComputers.readyForWindow(computer.value.id))) return
  await store.openNode(props.row.key)
}
const dotClass = computed(() => computerState.value ? 'bg-slate-300' : view.value.different ? 'bg-red-500'
  : providerOff.value ? 'border-2 border-slate-400 bg-white'
  : view.value.reachable === true ? 'bg-emerald-500'
    : view.value.reachable === false ? 'border-2 border-slate-400 bg-white' : 'bg-slate-300')
const dotLabel = computed(() => computerState.value ? t(`computers.state.${computerState.value}`) : view.value.checking ? t(k('row.checking'))
  : view.value.reachable === true && !view.value.different && !providerOff.value ? t(k('row.reachable')) : t(k('row.notReachable')))

const switchDisabled = computed(() => !props.row.nodeId || view.value.checking || dialog.preparing === props.row.key
  // A node that does not answer cannot be set up; turning collaboration off stays possible.
  || (!collaborating.value && view.value.reachable !== true))

/** "Agents here can't work with it yet" says what "Not paired" and Pair already say; "Not reachable" what "Stopped" says. */
const shownLine = computed(() => view.value.line && view.value.line.kind !== 'agentsOff' && !(computerState.value && view.value.line.kind === 'unreachable') ? view.value.line : null)
/** A computer that was stopped answers once it runs: ask it again then. */
watch(computerState, (now, before) => { if (before && !now) store.askAgain(props.row.key) })
const lineTone = computed(() => view.value.line?.tone === 'error' ? 'error' : view.value.line?.tone === 'warn' ? 'warn' : 'info')
const lineClass = computed(() => lineTone.value === 'error' ? 'border-red-200 bg-red-50 text-red-900'
  : lineTone.value === 'warn' ? 'border-amber-200 bg-amber-50 text-amber-900' : 'border-slate-200 bg-slate-50 text-slate-700')
const lineButtonClass = computed(() => `h-7 flex-shrink-0 rounded-md border bg-white px-2.5 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
  lineTone.value === 'error' ? 'border-red-300 text-red-800 hover:bg-red-100'
    : lineTone.value === 'warn' ? 'border-amber-300 text-amber-900 hover:bg-amber-100' : 'border-slate-300 text-slate-700 hover:bg-slate-50'}`)

const lineHead = computed(() => {
  const line = view.value.line
  if (line?.kind === 'unreachable') return t(k('line.unreachableHead'))
  if (line?.kind === 'partial') return t(k('line.partialHead'), { name: props.row.name })
  return ''
})
const lineText = computed(() => {
  const line = view.value.line
  const name = props.row.name
  switch (line?.kind) {
    case 'unreachable': return causeText(t, line.cause, line.host ?? '', undefined, props.row.name)
    case 'partial': return line.error ? failureText(t, line.error, { node: name, name: line.stepName }) : ''
    case 'notRegisteredThere': return t(k('line.notRegisteredThere'), { name })
    case 'notPaired': return t(k('line.notPaired'), { name })
    case 'different': return t(k('line.different'))
    case 'notRegisteredHereInfo': return t(k('line.notRegisteredHere'), { name })
    case 'agentsOff': return t(k('line.agentsOff'), { name })
    default: return ''
  }
})
const FIX_LABEL = { pairAgain: 'line.fixPairAgain', changeAddress: 'line.fixChangeAddress',
  checkAgain: 'line.fixCheckAgain', tryAgain: 'line.fixTryAgain' } as const
const lineFixLabel = computed(() => view.value.line?.fix ? t(k(FIX_LABEL[view.value.line.fix])) : '')

/** Every button that changes another node opens the confirmation first (REQ-706); Check again asks the row again. */
const runFix = async (): Promise<void> => {
  switch (view.value.line?.fix) {
    case 'pairAgain': case 'tryAgain': return dialog.request('finish', props.row.key)
    case 'checkAgain': return store.askAgain(props.row.key)
    case 'changeAddress':
      expanded.value = true
      await nextTick()
      details.value?.startAddress()
  }
}

// ---- rename: click the name, type, Enter or click away (Esc cancels)
const renaming = ref(false)
const renameDraft = ref('')
const renameError = ref('')
const renameInput = ref<HTMLInputElement | null>(null)
let renameSaving = false
const startRename = async (): Promise<void> => {
  renameDraft.value = props.row.name
  renameError.value = ''
  renaming.value = true
  await nextTick()
  renameInput.value?.focus()
  renameInput.value?.select()
}
const cancelRename = (): void => { renameSaving = true; renaming.value = false; renameError.value = ''; renameSaving = false }
const saveRename = async (): Promise<void> => {
  if (renameSaving || !renaming.value) return
  if (renameDraft.value.trim() === props.row.name) { renaming.value = false; renameError.value = ''; return }
  renameSaving = true
  const result = await store.renameNode(props.row.key, renameDraft.value)
  renameSaving = false
  if (result.ok) { renaming.value = false; renameError.value = ''; return }
  renameError.value = result.error === 'taken' ? t(k('rename.errorTaken'), { name: renameDraft.value.trim() })
    : result.failure && result.failure.code !== 'PEER_NAME_INVALID' ? failureText(t, result.failure, { node: props.row.name }) : t(k('rename.errorName'))
}
</script>
