<template>
  <div class="flex flex-col gap-6" data-testid="vault-own-panel">
    <!-- While another node's vault is used: the own keys stay reachable, sharing is not available -->
    <template v-if="connected">
      <div v-if="leaving" :class="amberBox" role="alert" data-testid="vault-use-own-confirm">
        <p class="font-medium">{{ t('settings.vault.own.useThisQuestion') }}</p>
        <p class="mt-1">{{ t('settings.vault.own.useThisNote', { node: vaultName }) }}</p>
        <div class="mt-3 flex flex-wrap gap-2"><button type="button" :class="dangerButton" :disabled="busy" data-testid="vault-use-own-yes" @click="goBack">{{ t('settings.vault.own.useThis') }}</button><button type="button" :class="secondaryButton" @click="leaving = false">{{ t('settings.vault.cancel') }}</button></div>
      </div>
      <div v-else class="flex flex-wrap items-center justify-between gap-3">
        <p class="min-w-0 flex-1 basis-64 text-sm text-gray-700">{{ t('settings.vault.own.notUsed', { node: vaultName }) }}</p>
        <button type="button" :class="secondaryButton" :disabled="busy" data-testid="vault-use-own" @click="leaving = true">{{ t('settings.vault.own.useThis') }}</button>
      </div>
      <VaultOwnKeys />
      <section>
        <h3 class="text-sm font-semibold text-gray-900">{{ t('settings.vault.share.title') }}</h3>
        <p class="mt-1 text-sm text-gray-600" data-testid="vault-share-not-available">{{ t('settings.vault.share.notWhileConnected', { node: vaultName }) }}</p>
      </section>
      <VaultAccessKeys v-if="node.accessKeys.length" />
    </template>

    <template v-else>
      <section>
        <div class="flex items-start justify-between gap-4">
          <div class="min-w-0">
            <h3 id="vault-share-title" class="text-sm font-semibold text-gray-900">{{ t('settings.vault.share.title') }}</h3>
            <p id="vault-share-note" class="mt-0.5 text-sm text-gray-500">{{ t('settings.vault.share.note') }}</p>
          </div>
          <button type="button" role="switch" :aria-checked="node.sharing" aria-labelledby="vault-share-title" aria-describedby="vault-share-note" :disabled="busy" class="relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1 disabled:opacity-60" :class="node.sharing ? 'bg-blue-600' : 'bg-slate-300'" data-testid="vault-share-switch" @click="toggle">
            <span aria-hidden="true" class="inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform" :class="node.sharing ? 'translate-x-5' : 'translate-x-0.5'" />
          </button>
        </div>
        <div v-if="confirming" class="mt-3" :class="amberBox" data-testid="vault-share-off-confirm">
          <p class="font-medium">{{ t('settings.vault.share.offQuestion') }}</p>
          <p class="mt-1">{{ t('settings.vault.share.offNote') }}</p>
          <div class="mt-3 flex gap-2"><button type="button" :class="dangerButton" :disabled="busy" data-testid="vault-share-off-yes" @click="turnOff">{{ t('settings.vault.share.turnOff') }}</button><button type="button" :class="secondaryButton" @click="confirming = false">{{ t('settings.vault.cancel') }}</button></div>
        </div>
      </section>

      <section v-if="node.sharing" data-testid="vault-addresses">
        <h3 class="text-sm font-semibold text-gray-900">{{ t('settings.vault.address.title') }}</h3>
        <ul class="mt-2 divide-y divide-gray-100 rounded-lg border border-gray-200">
          <li v-for="entry in node.addresses" :key="entry.address" class="flex items-center justify-between gap-3 px-4 py-2.5">
            <div class="min-w-0"><p class="text-xs text-gray-500">{{ t(`settings.vault.address.reach.${entry.reach}`) }}</p><p class="break-all font-mono text-sm text-gray-900">{{ entry.address }}</p></div>
            <VaultCopy :value="entry.address" :label="t('settings.vault.copyAria', { what: entry.address })" />
          </li>
        </ul>
        <p v-if="node.noOtherComputers" class="mt-2 text-sm text-gray-600" data-testid="vault-address-note">{{ t(`settings.vault.address.only.${node.noOtherComputers}`, { port: port }) }}<NuxtLink v-if="node.noOtherComputers === 'NO_PRIVATE_NETWORK_OR_HTTPS'" to="/settings?section=extensions#network-providers" class="ml-1" :class="linkButton" data-testid="vault-open-extensions">{{ t('settings.vault.address.openExtensions') }}</NuxtLink></p>
      </section>
      <VaultAccessKeys v-if="node.sharing || node.accessKeys.length" />
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useVault } from '~/composables/settings/useVault'
import VaultAccessKeys from './VaultAccessKeys.vue'
import VaultCopy from './VaultCopy.vue'
import VaultOwnKeys from './VaultOwnKeys.vue'
import { amberBox, dangerButton, linkButton, secondaryButton } from './vaultStyles'

const { t, node, connected, vaultName, busy, setSharing, useOwnVault, notify } = useVault()
const confirming = ref(false)
/** Going back forgets the access key, which is shown only once where it was made. */
const leaving = ref(false)
const port = computed(() => new URL(node.value.addresses[0]?.address ?? 'http://localhost:8001').port)
/** Only a vault that other nodes can use now asks before it stops. */
const toggle = () => { if (!node.value.sharing) void setSharing(true); else if (node.value.accessKeys.length) confirming.value = true; else void setSharing(false) }
const turnOff = async () => { if (await setSharing(false)) confirming.value = false }
const goBack = async () => { if (await useOwnVault()) { leaving.value = false; notify(t('settings.vault.own.usedNow')) } }
</script>
