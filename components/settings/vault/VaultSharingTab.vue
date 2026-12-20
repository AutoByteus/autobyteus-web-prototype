<template>
  <div class="flex max-w-3xl flex-col gap-6" data-testid="vault-sharing">
    <!-- Connected: the other node, then this node's own keys -->
    <template v-if="connected">
      <div v-if="leaving" :class="amberBox" role="alert" data-testid="vault-disconnect-confirm">
        <p class="font-medium">{{ t('settings.vault.disconnect.question', { node: vaultName }) }}</p>
        <p class="mt-1">{{ t('settings.vault.disconnect.note') }}</p>
        <div class="mt-3 flex flex-wrap gap-2"><button type="button" :class="dangerButton" :disabled="busy" data-testid="vault-disconnect-yes" @click="leave">{{ t('settings.vault.disconnect') }}</button><button type="button" :class="secondaryButton" @click="leaving = false">{{ t('settings.vault.cancel') }}</button></div>
      </div>
      <div v-else-if="connecting" class="rounded-lg border border-gray-200 px-4 py-4"><VaultConnectForm @close="connecting = false" /></div>
      <VaultConnectionLine v-else>
        <template v-if="access && vaultNode" #facts>{{ t(`settings.vault.access.right.${access.right}`) }} · {{ access.range === 'all' ? t('settings.vault.access.rangeAll') : names(access.range) }}</template>
        <button type="button" :class="secondaryButton" data-testid="vault-edit-connection" @click="connecting = true">{{ t('settings.vault.connect.change') }}</button>
        <button type="button" :class="secondaryButton" :disabled="busy" data-testid="vault-disconnect" @click="leaving = true">{{ t('settings.vault.disconnect') }}</button>
      </VaultConnectionLine>
      <p v-if="missing.length && !leaving" :class="amberBox" data-testid="vault-missing">{{ t('settings.vault.connect.missing', { node: vaultName, providers: names(missing) }) }}</p>
      <VaultOwnKeys v-if="hasOwnKeys" />
      <p class="text-sm text-gray-500" data-testid="vault-share-not-available">{{ t('settings.vault.share.notWhileConnected') }}</p>
    </template>

    <template v-else>
      <div class="divide-y divide-gray-100 rounded-lg border border-gray-200">
        <div class="px-4 py-3">
          <div class="flex min-h-9 items-center justify-between gap-4">
            <h3 id="vault-share-title" class="text-sm font-medium text-gray-900">{{ t('settings.vault.share.title') }}</h3>
            <button type="button" role="switch" :aria-checked="node.sharing" aria-labelledby="vault-share-title" :disabled="busy" class="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1 disabled:opacity-60" :class="node.sharing ? 'bg-blue-600' : 'bg-slate-300'" data-testid="vault-share-switch" @click="toggle">
              <span aria-hidden="true" class="inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform" :class="node.sharing ? 'translate-x-5' : 'translate-x-0.5'" />
            </button>
          </div>
          <div v-if="confirming" class="mb-1 mt-2" :class="amberBox" role="alert" data-testid="vault-share-off-confirm">
            <p class="font-medium">{{ t('settings.vault.share.offQuestion') }}</p>
            <p class="mt-1">{{ t('settings.vault.share.offNote') }}</p>
            <div class="mt-3 flex gap-2"><button type="button" :class="dangerButton" :disabled="busy" data-testid="vault-share-off-yes" @click="turnOff">{{ t('settings.vault.share.turnOff') }}</button><button type="button" :class="secondaryButton" @click="confirming = false">{{ t('settings.vault.cancel') }}</button></div>
          </div>
        </div>
        <div v-if="!node.sharing" class="px-4 py-3">
          <div class="flex min-h-9 items-center justify-between gap-4">
            <h3 class="text-sm font-medium text-gray-900">{{ t('settings.vault.connect.title') }}</h3>
            <button v-if="!connecting" type="button" :class="secondaryButton" :aria-label="t('settings.vault.connect.title')" data-testid="vault-open-connect" @click="connecting = true">{{ t('settings.vault.connect.connect') }}</button>
          </div>
          <VaultConnectForm v-if="connecting" class="mb-1 mt-1" @close="connecting = false" />
        </div>
      </div>

      <template v-if="node.sharing">
        <section data-testid="vault-addresses">
          <h3 class="text-sm font-semibold text-gray-900">{{ t('settings.vault.address.title') }}</h3>
          <ul class="mt-2 divide-y divide-gray-100 rounded-lg border border-gray-200">
            <li v-for="entry in node.addresses" :key="entry.address" class="flex items-center justify-between gap-3 px-4 py-2.5" :data-testid="`vault-address-${entry.reach}`">
              <template v-if="entry.reach === 'local-network' && !node.localNetwork?.allowed">
                <!-- The node would refuse a connection there, so first the owner allows this network. -->
                <div class="min-w-0"><p class="text-xs text-gray-500">{{ t(`settings.vault.address.reach.${entry.reach}`) }}</p><p id="vault-local-network-ask" class="text-sm text-gray-900">{{ t('settings.vault.address.allowQuestion') }}</p><p id="vault-local-network-note" class="text-sm text-gray-600">{{ t('settings.vault.address.allowNote') }}</p></div>
                <button type="button" :class="secondaryButton" :disabled="busy" aria-describedby="vault-local-network-ask vault-local-network-note" data-testid="vault-allow-local-network" @click="allow($event)">{{ t('settings.vault.address.allow') }}</button>
              </template>
              <template v-else>
                <div class="min-w-0"><p class="text-xs text-gray-500">{{ t(`settings.vault.address.reach.${entry.reach}`) }}</p><p class="break-all font-mono text-sm text-gray-900 max-sm:text-xs max-sm:leading-5 max-sm:tracking-tight">{{ entry.address }}</p></div>
                <VaultCopy :value="entry.address" :label="t('settings.vault.copyAria', { what: entry.address })" />
              </template>
            </li>
          </ul>
          <p v-if="node.noOtherComputers" class="mt-2 text-sm text-gray-600" data-testid="vault-address-note">{{ t(`settings.vault.address.only.${node.noOtherComputers}`, { port }) }}</p>
        </section>
        <VaultAccessKeys />
        <p class="text-sm text-gray-500" data-testid="vault-connect-not-available">{{ t('settings.vault.connect.notWhileSharing') }}</p>
      </template>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useVault } from '~/composables/settings/useVault'
import VaultAccessKeys from './VaultAccessKeys.vue'
import VaultConnectForm from './VaultConnectForm.vue'
import VaultConnectionLine from './VaultConnectionLine.vue'
import VaultCopy from './VaultCopy.vue'
import VaultOwnKeys from './VaultOwnKeys.vue'
import { amberBox, dangerButton, secondaryButton } from './vaultStyles'

/** One screen per state (DEC-024): neither, sharing, or connected. Never two of them at once. */
const { t, node, connected, problem, vaultNode, vaultName, access, busy, names, view, setSharing, allowLocalNetwork, disconnect, notify } = useVault()
const connecting = ref(false)
const confirming = ref(false)
const leaving = ref(false)
watch([connected, () => node.value.sharing], () => { connecting.value = false; confirming.value = false; leaving.value = false })

const port = computed(() => new URL(node.value.addresses[0]?.address ?? 'http://localhost:8001').port)
const hasOwnKeys = computed(() => Object.keys(node.value.keyrings).length > 0)
/** Providers this node has its own key for, but gets none from the other node. */
const missing = computed(() => problem.value || !vaultNode.value ? [] : Object.keys(node.value.keyrings).filter((id) => node.value.keyrings[id]!.inUse && !view(id).inUse && !view(id).choiceRemoved))
/** Asks only when another node may be connected. */
const toggle = () => { if (!node.value.sharing) void setSharing(true); else if (node.value.accessKeys.length) confirming.value = true; else void setSharing(false) }
/** The address takes the place of the question; the focus goes to its Copy. */
const allow = async (event: MouseEvent) => { const row = (event.currentTarget as HTMLElement).closest('li'); if (await allowLocalNetwork()) { await nextTick(); row?.querySelector('button')?.focus() } }
const turnOff = () => setSharing(false)
/** Forgets the access key, which is shown only once where it was made: so it asks first. */
const leave = async () => { const left = vaultName.value; if (await disconnect()) notify(t('settings.vault.disconnect.done', { node: left })) }
</script>
