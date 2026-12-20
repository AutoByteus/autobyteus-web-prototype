<template>
  <div class="flex h-full flex-1 flex-col overflow-hidden" data-testid="settings-vault-panel">
    <!-- A provider or owner opened as its own page: the bar has the way back; without the bar (768 to 1023 px) it is here. -->
    <div v-if="step && !bar" class="px-4 pt-4 sm:px-8">
      <button type="button" class="-ml-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="vault-back" @click="step.up()"><Icon icon="heroicons:arrow-left-20-solid" class="h-5 w-5" aria-hidden="true" />{{ step.parent }}</button>
    </div>
    <div v-show="!step" class="px-4 pt-4 max-md:px-2 max-md:pt-0 sm:px-8 sm:pt-6">
      <!-- The menu beside it already says where this is. -->
      <h2 class="sr-only">{{ t('settings.vault.title') }}</h2>
      <div v-if="node.readable" class="-mx-0.5 flex gap-7 overflow-x-auto border-b border-gray-200 px-0.5 pt-0.5" role="tablist" :aria-label="t('settings.vault.title')">
        <button
          v-for="(id, index) in TABS" :id="`vault-tab-${id}`" :key="id" type="button" role="tab" :aria-selected="tab === id" aria-controls="vault-panel" :tabindex="tab === id ? 0 : -1"
          class="whitespace-nowrap border-b-2 bg-transparent px-0 pb-[11px] pt-[3px] max-lg:pb-3 max-lg:pt-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          :class="tab === id ? 'border-blue-600 text-blue-700' : 'border-transparent text-slate-600 hover:text-slate-900'" :data-testid="`vault-tab-${id}`"
          @click="choose(id)" @keydown.right.prevent="move(index, 1)" @keydown.left.prevent="move(index, -1)"
        >{{ t(`settings.vault.tab.${id}`) }}</button>
      </div>
    </div>

    <div v-if="!node.readable" class="mx-4 mt-2 rounded-xl border border-red-200 bg-red-50 p-5 sm:mx-8" role="alert" data-testid="vault-unreadable">
      <h3 class="font-medium text-red-900">{{ t('settings.vault.unreadable') }}</h3>
      <p class="mt-1 text-sm text-red-700">{{ t('settings.vault.unreadableReason') }}</p>
      <button type="button" class="mt-4" :class="secondaryButton" :disabled="checking" @click="checkAgain">{{ checking ? t('settings.vault.checking') : t('settings.vault.retry') }}</button>
    </div>
    <div v-else id="vault-panel" role="tabpanel" :aria-labelledby="`vault-tab-${tab}`" class="flex flex-1 flex-col overflow-auto px-4 pb-6 pt-5 max-md:px-2 sm:px-8 sm:pb-8" :class="step ? 'max-lg:pt-3' : ''">
      <template v-if="tab === 'keys'">
        <div v-if="runtime.loading.value" class="flex items-center justify-center gap-3 py-8" role="status"><div class="h-7 w-7 animate-spin rounded-full border-b-2 border-blue-600"></div><span class="text-sm text-gray-600">{{ t('settings.vault.loading') }}</span></div>
        <VaultKeysTab v-else :runtime="runtime" @open-sharing="choose('sharing')" />
      </template>
      <VaultSharingTab v-else-if="tab === 'sharing'" />
      <VaultOtherSecretsTab v-else />
    </div>

    <div v-if="message" class="fixed bottom-4 right-4 z-40 max-w-sm rounded-lg p-4 max-md:left-4 text-sm shadow-lg" :class="message.type === 'success' ? 'bg-green-100 text-green-800' : message.type === 'warning' ? 'bg-amber-100 text-amber-900' : 'bg-red-100 text-red-800'" :role="message.type === 'error' ? 'alert' : 'status'" data-testid="vault-toast">{{ message.message }}</div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import { useSettingsBar, useSettingsLayout } from '~/composables/settings/useSettingsBar'
import { useVault } from '~/composables/settings/useVault'
import { useProviderApiKeySectionRuntime } from '~/components/settings/providerApiKey/useProviderApiKeySectionRuntime'
import VaultKeysTab from './VaultKeysTab.vue'
import VaultOtherSecretsTab from './VaultOtherSecretsTab.vue'
import VaultSharingTab from './VaultSharingTab.vue'
import { secondaryButton } from './vaultStyles'

/**
 * Settings → Key Vault (takes the place of API Keys). API keys: every provider and service with its labelled keys, its models, custom
 * providers. Others: the secrets of this node's applications, MCP servers, integrations and custom providers. Sharing: whose keys this node uses, and sharing its own.
 */
/** First what the key vault contains, then who uses it. */
const TABS = ['keys', 'other', 'sharing'] as const
type Tab = typeof TABS[number]
const route = useRoute()
const router = useRouter()
const { step } = useSettingsBar()
const { bar, stacked } = useSettingsLayout()
const { t, node, toast, checking, checkAgain } = useVault()
const runtime = useProviderApiKeySectionRuntime()
const queryTab = () => (TABS as readonly string[]).includes(String(route.query.tab)) ? route.query.tab as Tab : 'keys'
const tab = ref<Tab>(queryTab())
watch(() => [route.query.tab, route.query.provider, route.query.owner], () => { if (route.path === '/settings') tab.value = queryTab() })
/** Stacked, the address follows the tab, so that Back from an entry leads to the list it was opened from. */
const choose = (id: Tab) => { tab.value = id; if (stacked.value) void router.replace({ path: '/settings', query: { section: 'vault', ...(id === 'keys' ? {} : { tab: id }) } }) }
const message = computed(() => toast.value ?? runtime.notification.value)
const move = (index: number, by: number) => { choose(TABS[(index + by + TABS.length) % TABS.length]!); document.getElementById(`vault-tab-${tab.value}`)?.focus() }
/** The keyboard opened over the page: the field that is typed in stays in sight, with its button. */
const showField = () => { const at = document.activeElement; if (stacked.value && at instanceof HTMLInputElement && at.closest('#vault-panel')) at.scrollIntoView({ block: 'center' }) }
onMounted(() => { void runtime.initialize(); window.visualViewport?.addEventListener('resize', showField) })
onBeforeUnmount(() => window.visualViewport?.removeEventListener('resize', showField))
</script>
