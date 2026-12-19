<template>
  <div class="flex h-full flex-1 flex-col overflow-hidden" data-testid="settings-vault-panel">
    <div class="px-4 pt-4 sm:px-8 sm:pt-6">
      <!-- The menu beside it already says where this is. -->
      <h2 class="sr-only">{{ t('settings.vault.title') }}</h2>
      <div v-if="node.readable" class="-mx-0.5 flex gap-7 overflow-x-auto border-b border-gray-200 px-0.5 pt-0.5" role="tablist" :aria-label="t('settings.vault.title')">
        <button
          v-for="(id, index) in TABS" :id="`vault-tab-${id}`" :key="id" type="button" role="tab" :aria-selected="tab === id" aria-controls="vault-panel" :tabindex="tab === id ? 0 : -1"
          class="whitespace-nowrap border-b-2 bg-transparent px-0 pb-[11px] pt-[3px] text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          :class="tab === id ? 'border-blue-600 text-blue-700' : 'border-transparent text-slate-600 hover:text-slate-900'" :data-testid="`vault-tab-${id}`"
          @click="tab = id" @keydown.right.prevent="move(index, 1)" @keydown.left.prevent="move(index, -1)"
        >{{ t(`settings.vault.tab.${id}`) }}</button>
      </div>
    </div>

    <div v-if="!node.readable" class="mx-4 mt-2 rounded-xl border border-red-200 bg-red-50 p-5 sm:mx-8" role="alert" data-testid="vault-unreadable">
      <h3 class="font-medium text-red-900">{{ t('settings.vault.unreadable') }}</h3>
      <p class="mt-1 text-sm text-red-700">{{ t('settings.vault.unreadableReason') }}</p>
      <button type="button" class="mt-4" :class="secondaryButton" :disabled="checking" @click="checkAgain">{{ checking ? t('settings.vault.checking') : t('settings.vault.retry') }}</button>
    </div>
    <div v-else id="vault-panel" role="tabpanel" :aria-labelledby="`vault-tab-${tab}`" class="flex flex-1 flex-col overflow-auto px-4 pb-6 pt-5 sm:px-8 sm:pb-8">
      <template v-if="tab === 'keys'">
        <div v-if="runtime.loading.value" class="flex items-center justify-center gap-3 py-8" role="status"><div class="h-7 w-7 animate-spin rounded-full border-b-2 border-blue-600"></div><span class="text-sm text-gray-600">{{ t('settings.vault.loading') }}</span></div>
        <VaultKeysTab v-else :key="keysKey" :runtime="runtime" :initial="provider" @open-sharing="tab = 'sharing'" />
      </template>
      <VaultSharingTab v-else-if="tab === 'sharing'" />
      <VaultOtherSecretsTab v-else @open="openSecret" />
    </div>

    <div v-if="message" class="fixed bottom-4 right-4 z-40 max-w-sm rounded-lg p-4 text-sm shadow-lg" :class="message.type === 'success' ? 'bg-green-100 text-green-800' : message.type === 'warning' ? 'bg-amber-100 text-amber-900' : 'bg-red-100 text-red-800'" :role="message.type === 'error' ? 'alert' : 'status'" data-testid="vault-toast">{{ message.message }}</div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useVault } from '~/composables/settings/useVault'
import { useProviderApiKeySectionRuntime } from '~/components/settings/providerApiKey/useProviderApiKeySectionRuntime'
import VaultKeysTab from './VaultKeysTab.vue'
import VaultOtherSecretsTab from './VaultOtherSecretsTab.vue'
import VaultSharingTab from './VaultSharingTab.vue'
import { secondaryButton } from './vaultStyles'

/**
 * Settings → Key Vault (takes the place of API Keys). API keys: every provider and service with its labelled keys, its models, custom
 * providers. Other secrets: what else this node keeps, read only. Sharing: whose keys this node uses, and sharing its own.
 */
/** First what the key vault contains, then who uses it. */
const TABS = ['keys', 'other', 'sharing'] as const
type Tab = typeof TABS[number]
const route = useRoute()
const { t, node, toast, checking, checkAgain } = useVault()
const runtime = useProviderApiKeySectionRuntime()
const queryTab = () => (TABS as readonly string[]).includes(String(route.query.tab)) ? route.query.tab as Tab : 'keys'
const tab = ref<Tab>(queryTab())
const provider = ref(String(route.query.provider ?? ''))
const keysKey = ref(0)
watch(() => [route.query.tab, route.query.provider], () => { tab.value = queryTab(); provider.value = String(route.query.provider ?? ''); keysKey.value += 1 })
const message = computed(() => toast.value ?? runtime.notification.value)
const move = (index: number, step: number) => { tab.value = TABS[(index + step + TABS.length) % TABS.length]!; document.getElementById(`vault-tab-${tab.value}`)?.focus() }
const openSecret = (kind: string) => { if (kind === 'custom') tab.value = 'keys' }
onMounted(() => { void runtime.initialize() })
</script>
