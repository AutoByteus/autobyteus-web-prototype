<template>
  <li class="nr relative transition-colors duration-700 focus:outline-none" tabindex="-1" :class="store.flashKey === row.key ? 'bg-blue-50/70' : ''" :data-testid="`node-row-${row.key}`">
    <div class="nr-grid px-5 py-3">
      <!-- who: status dot, name (click to rename), address -->
      <div class="nr-name flex min-w-0 items-start gap-2.5">
        <span class="nr-line w-3 flex-shrink-0 justify-center" role="img" :aria-label="dotLabel" :title="dotLabel" :data-testid="`node-dot-${row.key}`">
          <span v-if="view.checking" class="inline-block h-3 w-3 animate-spin rounded-full border-2 border-slate-200 border-t-slate-500 motion-reduce:animate-none" />
          <span v-else class="inline-block h-2 w-2 rounded-full" :class="dotClass" />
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
            <div v-if="!row.isEmbedded" class="flex min-w-0 flex-wrap items-center gap-x-2">
              <button
                type="button"
                class="nr-line group -mx-1.5 max-w-[calc(100%+0.75rem)] gap-1.5 rounded-md px-1.5 text-left text-base font-semibold text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                :title="t(k('row.rename'))"
                :aria-label="`${t(k('row.rename'))}: ${row.name}`"
                :data-testid="`node-name-${row.key}`"
                @click="startRename"
              >
                <span class="truncate">{{ row.name }}</span>
                <svg class="-mr-5 h-3.5 w-3.5 flex-shrink-0 text-slate-400 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m13.5 4.5 2 2M4 16l.7-3.1L13.8 3.8a1.4 1.4 0 0 1 2 0l.4.4a1.4 1.4 0 0 1 0 2l-9.1 9.1L4 16Z" stroke-linecap="round" stroke-linejoin="round" /></svg>
              </button>
              <!-- a computer (shared-folders-808, DEC-031): in plain words, with its state while it is not running; Open starts it -->
              <span v-if="isComputer" class="nr-line whitespace-nowrap text-sm text-slate-500"><span :data-testid="`node-sandbox-label-${row.key}`">{{ t(k('row.sandboxLabel')) }}</span><span v-if="computerState" class="mx-1.5 text-slate-300" aria-hidden="true">·</span><span v-if="computerState" :data-testid="`node-computer-state-${row.key}`">{{ t(`computers.state.${computerState}`) }}</span></span>
            </div>
            <p v-else class="nr-line text-base font-semibold text-slate-900" :data-testid="`node-name-${row.key}`"><span class="truncate">{{ row.name }}</span></p>
            <p class="nr-under break-all font-mono text-xs leading-5 text-slate-500" :data-testid="`node-url-${row.key}`">{{ shownUrl }}</p>
          </template>
        </div>
      </div>

      <!-- Controlled nodes: what control gives (the server's version, its automatic update). Paired nodes: whose node it is. -->
      <template v-if="ownerActions">
        <div class="nr-cell nr-version" :data-testid="`node-control-${row.key}`">
          <span class="nr-label">{{ t('nodes.row.columns.version') }}</span>
          <NodeServerUpdate v-if="serverAsked" :row="row" part="cell" />
          <span v-else class="nr-line text-slate-400" aria-hidden="true">–</span>
        </div>
        <div v-if="autoUpdates.supported()" class="nr-cell nr-auto">
          <span class="nr-label">{{ t('nodes.row.columns.auto') }}</span>
          <NodeServerUpdate v-if="serverAsked" :row="row" part="auto" />
        </div>
      </template>
      <p v-else class="nr-cell nr-owner" :data-testid="`node-control-${row.key}`">
        <span class="nr-label">{{ t('nodes.row.columns.owner') }}</span>
        <span v-if="ownerText" class="nr-line min-w-0 break-words text-slate-900" :data-testid="`node-owner-${row.key}`">{{ ownerText }}</span>
        <span v-else class="nr-line text-slate-400"><span aria-hidden="true">–</span><span class="sr-only">{{ t('nodes.row.owner.unknown') }}</span></span>
      </p>

      <!-- pairing, and what pairing gives (the agents). In Paired nodes every row is paired: only the agents, and only a problem in words -->
      <div class="nr-cell nr-pairing" :data-testid="`node-paired-${row.key}`">
        <span class="nr-label">{{ t(ownerActions ? 'nodes.row.columns.pairing' : 'nodes.row.columns.agents') }}</span>
        <div class="min-w-0">
          <p v-if="unpairing || (paired && ownerActions)" class="nr-line gap-x-3 text-slate-900">
            <span v-if="unpairing" class="inline-flex items-center gap-2 text-slate-600" role="status"><span class="h-3 w-3 animate-spin rounded-full border-2 border-slate-200 border-t-slate-500 motion-reduce:animate-none" aria-hidden="true" />{{ t('nodes.privateNetwork.unpairing') }}</span>
            <template v-else>
              <span :title="pairedTitle" :data-testid="`node-paired-mark-${row.key}`">{{ t('nodes.privateNetwork.paired') }}</span>
              <button v-if="!unpairAsk" type="button" class="nr-link nr-link--quiet" :aria-label="t('nodes.row.unpairLabel', { name: row.name })" :data-testid="`node-unpair-${row.key}`" @click="askUnpair">{{ t('nodes.privateNetwork.unpair') }}</button>
            </template>
          </p>
          <template v-else-if="legacy">
            <p class="nr-line gap-1.5 text-amber-700" :data-testid="`node-legacy-${row.key}`"><span class="mt-[0.6875rem] h-1.5 w-1.5 flex-shrink-0 self-start rounded-full bg-amber-500" aria-hidden="true" /><span class="py-1" :data-testid="`node-legacy-mark-${row.key}`">{{ t('nodes.pairAgain.mark') }}</span></p>
            <p class="nr-line nr-line--second gap-x-3">
              <template v-if="legacy.phase === 'waiting'">
                <span class="inline-flex items-center gap-2 text-slate-600" role="status"><span class="h-3 w-3 animate-spin rounded-full border-2 border-slate-200 border-t-slate-500 motion-reduce:animate-none" aria-hidden="true" />{{ t('nodes.pairAgain.waiting') }}</span>
                <button type="button" class="nr-link nr-link--quiet" :data-testid="`node-legacy-cancel-${row.key}`" @click="cancelPairAgain">{{ t('nodes.privateNetwork.cancel') }}</button>
              </template>
              <span v-else-if="legacy.phase === 'pairing'" class="inline-flex items-center gap-2 text-slate-600" role="status" :data-testid="`node-pairing-${row.key}`"><span class="h-3 w-3 animate-spin rounded-full border-2 border-slate-200 border-t-slate-500 motion-reduce:animate-none" aria-hidden="true" />{{ t('nodes.privateNetwork.found.pairing') }}</span>
              <span v-else-if="legacyOlder" class="text-slate-600" :data-testid="`node-legacy-older-${row.key}`">{{ t('nodes.pairAgain.older', { name: row.name }) }}</span>
              <button
                v-else
                type="button"
                class="nr-link"
                :title="view.reachable !== true && !view.checking ? t(k('row.unreachableSwitch'), { name: row.name }) : undefined"
                :aria-label="t('nodes.pairAgain.label', { name: row.name })"
                :disabled="view.checking || view.reachable !== true"
                :data-testid="`node-pair-again-${row.key}`"
                @click="pairAgainRow"
              >{{ t('nodes.pairAgain.button') }}</button>
            </p>
          </template>
          <p v-else-if="!paired" class="nr-line gap-x-3 text-slate-500">
            <span v-if="pairingHere" class="inline-flex items-center gap-2 text-slate-600" role="status" :data-testid="`node-pairing-${row.key}`"><span class="h-3 w-3 animate-spin rounded-full border-2 border-slate-200 border-t-slate-500 motion-reduce:animate-none" aria-hidden="true" />{{ t('nodes.privateNetwork.found.pairing') }}</span>
            <template v-else>
              <span :data-testid="`node-unpaired-mark-${row.key}`">{{ t('nodes.row.notPaired') }}</span>
              <button
                v-if="row.nodeId && !needsConnecting"
                type="button"
                class="nr-link"
                :title="switchDisabled && !view.checking ? t(k('row.unreachableSwitch'), { name: row.name }) : t('nodes.privateNetwork.pairedLine')"
                :aria-label="t('nodes.privateNetwork.pairRowLabel', { name: row.name })"
                :disabled="switchDisabled"
                :data-testid="`node-pair-${row.key}`"
                @click="pairRow"
              >{{ t('nodes.privateNetwork.pairRow') }}</button>
            </template>
          </p>
          <!-- what the paired node shares; opens the list and the connection details -->
          <button v-if="showDetails && !(unpairAsk && ownerActions)" type="button" class="nr-offer" :class="{ 'nr-offer--first': !ownerActions }" :aria-expanded="expanded" :title="offerNames || undefined" :data-testid="`node-offer-${row.key}-toggle`" @click="expanded = !expanded">
            <span :data-testid="`node-offer-${row.key}-summary`">{{ offerText }}</span>&nbsp;<svg class="inline-block h-3.5 w-3.5 text-slate-400 transition-transform" :class="expanded ? 'rotate-90' : ''" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m7.5 4.5 5.5 5.5-5.5 5.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </button>
        </div>
      </div>

      <!-- controlled-paired-nodes-950: what he can do with the node, in words, in one place in both lists -->
      <div class="nr-actions">
        <template v-if="ownerActions">
          <button
            v-if="store.canOpen(row.key)"
            type="button"
            class="nr-link"
            :title="t(k('row.openNode'), { name: row.name })"
            :aria-label="t(k('row.openNode'), { name: row.name })"
            :data-testid="`node-open-${row.key}`"
            @click="openRow"
          >{{ t('nodes.row.open') }}</button>
          <!-- not on a computer made here: the app would add it again; Delete in Computers ends it and takes the row away (PD-16) -->
          <button
            v-if="!row.isEmbedded && !madeHere"
            type="button"
            class="nr-link nr-link--quiet nr-last"
            :title="t(k('row.removeNode'), { name: row.name })"
            :aria-label="t(k('row.removeNode'), { name: row.name })"
            :data-testid="`node-remove-${row.key}`"
            @click="dialog.request('remove', row.key)"
          >{{ t('nodes.row.remove') }}</button>
        </template>
        <template v-else>
          <button v-if="canTakeControl" type="button" class="nr-link" :aria-expanded="takingControl" :aria-label="t('nodes.takeControl.label', { name: row.name })" :data-testid="`node-take-control-open-${row.key}`" @click="openTakeControl">{{ t('nodes.sections.control') }}</button>
          <button v-if="canUnpairHere" type="button" class="nr-link nr-link--quiet nr-last" :aria-expanded="unpairAsk" :aria-label="t('nodes.row.unpairLabel', { name: row.name })" :data-testid="`node-unpair-${row.key}`" @click="askUnpair">{{ t('nodes.privateNetwork.unpair') }}</button>
        </template>
      </div>

      <!-- Unpair: asked right under the pairing; one short sentence a line -->
      <div v-if="unpairAsk && (paired || canUnpairHere)" class="nr-question text-sm" role="alertdialog" :aria-labelledby="`node-unpair-title-${row.key}`" :aria-describedby="`node-unpair-text-${row.key}`" :data-testid="`node-unpair-confirm-${row.key}`" @keydown.esc.prevent="cancelUnpair">
        <p :id="`node-unpair-title-${row.key}`" class="nr-line font-medium text-slate-900">{{ t(k('dialog.offTitle'), { name: row.name }) }}</p>
        <div :id="`node-unpair-text-${row.key}`" class="leading-5 text-slate-600">
          <p>{{ t(legacy ? 'nodes.change.removeEntry' : 'nodes.change.endsPairing') }}</p>
          <p>{{ !ownerActions ? t('nodes.change.undoUnpairPaired', { name: row.name }) : t(needsConnecting ? 'nodes.change.staysNeedsConnecting' : view.reachable === false ? 'nodes.change.staysNoAnswer' : 'nodes.change.staysControlled') }}</p>
        </div>
        <div class="mt-2 flex gap-2">
          <button type="button" class="h-8 rounded-md bg-red-600 px-3 text-sm font-medium text-white hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-1" :data-testid="`node-unpair-yes-${row.key}`" @click="unpair">{{ t('nodes.privateNetwork.unpair') }}</button>
          <button ref="unpairCancel" type="button" class="h-8 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" @click="cancelUnpair">{{ t('nodes.privateNetwork.cancel') }}</button>
        </div>
      </div>

      <!-- notes: one form for every one of them, and only when there is something to say -->
      <div class="nr-notes space-y-1.5 empty:hidden" aria-live="polite">
        <!-- this row came from Paired nodes; said once, until the page is left or its pairing changes -->
        <NodeRowNote v-if="movedHere && !unpairAsk" tone="ok" role="status" :data-testid="`node-moved-${row.key}`">{{ t('nodes.row.moved', { name: row.name }) }}</NodeRowNote>
        <NodeAccessNotice v-if="needsConnecting" :row="row" />
        <p v-if="view.checking && slowCheck" class="text-sm leading-5 text-slate-500" :data-testid="`node-line-${row.key}`">{{ t(k('row.checkingLine'), { name: row.name }) }}</p>
        <NodeRowNote v-else-if="!view.checking && shownLine && !legacy" :tone="lineTone" :data-testid="`node-line-${row.key}`"><span v-if="lineHead" class="font-medium">{{ lineHead }}</span>{{ lineHead ? ' ' : '' }}<span :class="lineHead ? 'text-slate-600' : ''">{{ lineText }}</span><template v-if="shownLine.fix" #action>&ensp;<button type="button" class="nr-link" :data-testid="`node-fix-${row.key}`" @click="runFix">{{ lineFixLabel }}</button></template></NodeRowNote>
        <NodeRowNote v-if="paired && privateMark?.via === 'network' && providerOn === false && shownLine?.kind !== 'unreachable'" tone="warn" :data-testid="`node-provider-off-${row.key}`">{{ t('nodes.privateNetwork.rowNotOn', { name: providerName }) }}</NodeRowNote>
        <template v-if="serverAsked"><NodeServerUpdate :row="row" part="notice" /><NodeServerUpdate :row="row" part="autoNote" /></template>
        <!-- private-network-661 (F-5): Pair again with someone else's node over the local network asks first -->
        <LocalAllowPrompt v-if="askLocal" @allowed="askLocal = false; pairAgainTeammate()" @cancel="askLocal = false" />
        <NodeTakeControl v-if="canTakeControl && takingControl" :row="row" @close="cancelTakeControl" />
      </div>

      <!-- details: the full offer list, then the connection details -->
      <div v-if="showDetails && expanded" class="nr-details" :data-testid="`node-details-${row.key}`">
        <RemoteCollaborationOfferList v-if="(view.offers ?? []).length" :entries="view.offers ?? []" :test-id="`node-offer-${row.key}-list`" />
        <div :class="(view.offers ?? []).length ? 'mt-4' : ''">
          <NodeConnectionDetails ref="details" :row="row" :over="privateMark?.via === 'network' ? providerName : ''" @guide="emit('guide')" />
        </div>
      </div>
    </div>
  </li>
</template>

<style scoped>
/* controlled-paired-nodes-950: the columns stand in NodeList.vue (one set for both lists and their headings), by the width of the
   card, not the window. Below that width the cells stack, each with its label. */
.nr-grid { display: grid; align-items: start; row-gap: 0.25rem; grid-template-columns: minmax(0, 1fr) auto; column-gap: 0.75rem; }
.nr-name { grid-column: 1; }
/* the actions stand beside the name only: a long name takes a second line, and what is under it has the whole width */
.nr-name :deep(.truncate) { white-space: normal; overflow-wrap: anywhere; }
.nr-under { margin-right: -7rem; }
.nr-cell.nr-auto:not(:has(button)) { display: none; }
.nr-actions { grid-column: 2; grid-row: 1; display: flex; column-gap: 1rem; }
.nr-cell { grid-column: 1 / -1; display: flex; min-width: 0; gap: 0.5rem; padding-left: 1.375rem; font-size: 0.875rem; line-height: 1.25rem; }
.nr-label { display: flex; width: 5rem; flex-shrink: 0; align-items: center; height: 1.75rem; font-size: 0.75rem; color: #94a3b8; }
.nr-question { grid-column: 1 / -1; padding: 0.25rem 0 0.25rem 1.375rem; }
.nr-notes, .nr-details { grid-column: 1 / -1; padding: 0.125rem 0 0.25rem 1.375rem; }
.nr-details { margin-top: 0.5rem; }
.nr-offer { display: block; max-width: 100%; line-height: 1.25rem; text-align: left; border-radius: 0.25rem; color: #64748b; }
.nr-offer--first { padding: 0.25rem 0; }
.nr-offer:hover { color: #0f172a; }
.nr-offer:focus-visible { outline: none; box-shadow: 0 0 0 2px #3b82f6; }
@container (min-width: 44rem) {
  .nr-grid { grid-template-columns: var(--nr-columns); column-gap: var(--nr-gap); row-gap: 0; }
  .nr-name :deep(.truncate) { white-space: nowrap; }
  .nr-under { margin-right: 0; }
  .nr-cell, .nr-cell.nr-auto:not(:has(button)) { display: block; padding: 0; }
  .nr-version :deep(.nr-link) { white-space: nowrap; }
  .nr-label { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; }
  .nr-version { grid-column: 2; }
  .nr-auto { grid-column: 3; }
  .nr-owner { grid-column: 2 / span 2; }
  .nr-pairing { grid-column: 4; }
  /* the question stands right under the pairing's first line, beside the name's second */
  .nr-name, .nr-version { grid-row: 1 / span 2; }
  .nr-question { grid-column: 4 / -1; grid-row: 2; padding: 0 0 0.25rem; }
  .nr-notes { grid-row: 3; }
  .nr-details { grid-row: 4; }
  /* two places, the same in every row of both lists: what he does with the node, then what ends it */
  .nr-actions { grid-column: 5; display: grid; grid-template-columns: var(--nr-actions); }
  .nr-last { grid-column: 2; justify-self: start; }
  .nr-notes, .nr-details { padding-top: 0.375rem; }
}
</style>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import NodeTakeControl from '~/components/settings/nodes/NodeTakeControl.vue'
import NodeAccessNotice from '~/components/settings/nodes/NodeAccessNotice.vue'
import LocalAllowPrompt from '~/components/settings/nodes/LocalAllowPrompt.vue'
import NodeRowNote from '~/components/settings/nodes/NodeRowNote.vue'
import NodeConnectionDetails from '~/components/settings/nodes/NodeConnectionDetails.vue'
import NodeServerUpdate from '~/components/settings/nodes/NodeServerUpdate.vue'
import RemoteCollaborationOfferList from '~/components/settings/RemoteCollaborationOfferList.vue'
import { useLocalization } from '~/composables/useLocalization'
import { useNodeAccessStore } from '~/stores/nodeAccessStore'
import { useNodeAutoUpdateStore } from '~/stores/nodeAutoUpdateStore'
import { useNodeChangeDialogStore } from '~/stores/nodeChangeDialogStore'
import { useNodeListStore } from '~/stores/nodeListStore'
import { useManagedComputersStore } from '~/stores/managedComputersStore'
import { useWindowNodeContextStore } from '~/stores/windowNodeContextStore'
import type { NodeRow } from '~/stores/nodeRowStatus'
import { useNodeServerUpdateStore } from '~/stores/nodeServerUpdateStore'
import { useExtensionsStore } from '~/stores/extensionsStore'
import { usePrivateNetworkNodesStore } from '~/stores/privateNetworkNodesStore'
import { useRemoteCollaborationStore } from '~/stores/remoteCollaborationStore'
import { extensionTextOf } from '~/types/extensions'
import { causeText, failureText, NODES_PAGE_KEY } from '~/utils/nodeConnectionErrorText'

/**
 * One node (UIS-002; extensions-ui-516 pairing-contract §9; controlled-paired-nodes-950): dot, name (click to rename), address;
 * its server version, updates and pairing, or whose it is; Open and Remove, or Control and Unpair; notes; details.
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

// ---- controlled-paired-nodes-950: the list says whether he controls the node; the row says what only this node has
const autoUpdates = useNodeAutoUpdateStore()
/** Whose node, only when it is known: in this app's list or by its record the user's own, else the record's account. A request and
 *  Accept alone do not say whose it is: then nothing is said. */
const recordRole = computed(() => privateMark.value?.role ?? legacy.value?.role ?? 'own')
const teammateAccount = computed(() => network.othersAccount(props.row.peer?.account))
const ownAccount = computed(() => Boolean(props.row.peer?.account) && !teammateAccount.value)
const ownerText = computed(() => recordRole.value === 'own' || ownAccount.value ? t('nodes.row.owner.you') : teammateAccount.value ?? '')
/** Control on a paired row, in desktop windows (access codes): unless its account is known to be another person's. That needs the
 *  owner's own account, known only while his private network is on; until the network was read, nothing is offered that then goes. */
const canTakeControl = computed(() => !ownerActions.value && access.supported()
  && !(recordRole.value === 'teammate' && teammateAccount.value && (network.ownerAccount || !network.known)))
const takingControl = ref(false)
const openTakeControl = (): void => { unpairAsk.value = false; takingControl.value = true }
const cancelTakeControl = async (): Promise<void> => {
  takingControl.value = false
  await nextTick()
  document.querySelector<HTMLElement>(`[data-testid="node-take-control-open-${props.row.key}"]`)?.focus()
}
const movedHere = computed(() => Boolean(store.movedFromPaired[props.row.key]) && paired.value && !unpairing.value)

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
const askUnpair = async (): Promise<void> => { takingControl.value = false; unpairAsk.value = true; await nextTick(); unpairCancel.value?.focus() }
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
/** A check that takes longer than a moment says how long it may take; until then the turning dot is enough. */
const slowCheck = ref(false)
let slowTimer: ReturnType<typeof setTimeout> | undefined
watch(() => view.value.checking, (checking) => {
  clearTimeout(slowTimer)
  slowCheck.value = false
  if (checking) slowTimer = setTimeout(() => { slowCheck.value = true }, 3_000)
}, { immediate: true })
onBeforeUnmount(() => clearTimeout(slowTimer))
const collaborating = computed(() => Boolean(props.row.peer))
const paired = computed(() => !legacy.value && (collaborating.value || Boolean(privateMark.value)))
/** Unpair at the end of a row in Paired nodes, also when it was paired before the update: else a row whose node is gone could never leave (PD-15). */
const canUnpairHere = computed(() => !ownerActions.value && !unpairing.value && (paired.value || (Boolean(legacy.value) && !legacy.value!.phase)))
const showDetails = computed(() => paired.value && collaborating.value && !view.value.checking)
const expanded = computed({ get: () => Boolean(store.expanded[props.row.key]), set: (value: boolean) => { store.expanded[props.row.key] = value } })
const shownUrl = computed(() => (props.row.windowAddress ?? props.row.peer?.address ?? '').replace(/^https?:\/\//, ''))

/** What the paired node shares ("7 Agents · 2 Agent Teams"), as the button that opens the list and the connection details. */
const OFFER = 'settings.components.settings.RemoteCollaboration.offer.'
const offerText = computed(() => {
  const offers = view.value.offers
  if (offers === null) return t(k('detail.connection'))
  const agents = offers.filter((entry) => entry.kind === 'agent').length
  const teams = offers.length - agents
  return [agents && (agents === 1 ? t(`${OFFER}agentOne`) : t(`${OFFER}agentsCount`, { count: agents })),
    teams && (teams === 1 ? t(`${OFFER}teamOne`) : t(`${OFFER}teamsCount`, { count: teams }))].filter(Boolean).join(' · ') || t('nodes.row.noAgents')
})
const offerNames = computed(() => (view.value.offers ?? []).map((entry) => entry.name).sort((a, b) => a.localeCompare(b)).join(', '))
const pairedTitle = computed(() => privateMark.value?.via === 'network' ? t('nodes.row.pairedOver', { name: providerName.value }) : t('nodes.privateNetwork.pairedLine'))

/** own-vpn-736 (design, C5; autobyteus-737 AC-017): a peer paired over a provider that is not on cannot be reached. */
const providerOff = computed(() => privateMark.value?.via === 'network' && providerOn.value === false)
/** shared-folders-808 (design, DEC-031): this node is a computer the user made With AutoByteus; stopped or starting shows here. */
const managedComputers = useManagedComputersStore()
const computer = computed(() => props.row.nodeId ? managedComputers.computers.find((item) => item.nodeId === props.row.nodeId) ?? null : null)
/** This computer's own window knows the computers made here; another node's window does not, and has Remove as usual. */
const windowContext = useWindowNodeContextStore()
const madeHere = computed(() => Boolean(computer.value) && windowContext.isEmbeddedWindow)
const isComputer = computed(() => Boolean(computer.value || props.row.peer?.sandbox))
const computerState = computed(() => computer.value && computer.value.state !== 'running' ? computer.value.state : null)
const openRow = async () => {
  if (computer.value && !(await managedComputers.readyForWindow(computer.value.id))) return
  await store.openNode(props.row.key)
}
const dotClass = computed(() => computerState.value ? 'bg-slate-300' : view.value.different ? 'bg-red-500'
  : providerOff.value ? 'border-[1.5px] border-slate-400 bg-white'
  : view.value.reachable === true ? 'bg-emerald-500'
    : view.value.reachable === false ? 'border-[1.5px] border-slate-400 bg-white' : 'bg-slate-300')
const dotLabel = computed(() => computerState.value ? t(`computers.state.${computerState.value}`) : view.value.checking ? t(k('row.checking'))
  : view.value.reachable === true && !view.value.different && !providerOff.value ? t(k('row.reachable')) : t(k('row.notReachable')))

const switchDisabled = computed(() => !props.row.nodeId || view.value.checking || dialog.preparing === props.row.key
  // A node that does not answer cannot be set up; turning collaboration off stays possible.
  || (!collaborating.value && view.value.reachable !== true))

/** PD-11: while Pair, Unpair or Remove runs, what the two nodes know changes one after the other; the row draws no note from that. */
const pairingChanges = computed(() => unpairing.value || pairingHere.value || (dialog.plan?.phase === 'running' && dialog.plan.target.rowKey === props.row.key))
/** "Agents here can't work with it yet" says what "Not paired" and Pair already say. */
const shownLine = computed(() => !pairingChanges.value && view.value.line && view.value.line.kind !== 'agentsOff' ? view.value.line : null)
const lineTone = computed(() => view.value.line?.tone === 'error' ? 'error' : view.value.line?.tone === 'warn' ? 'warn' : 'info')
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
