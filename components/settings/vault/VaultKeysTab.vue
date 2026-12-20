<template>
  <div class="flex flex-1 flex-col gap-4">
    <VaultConnectionLine v-if="connected" @open-sharing="emit('open-sharing')" />
    <div class="flex flex-1 flex-col items-stretch gap-4 lg:flex-row lg:gap-6">
      <VaultSideMenu :groups="groups" :selected="selected" :label="t('settings.vault.providers')" testid="vault-provider" data-testid="vault-providers" @select="select" />

      <div class="min-w-0 flex-1">
        <div class="flex min-h-11 flex-wrap items-center justify-between gap-3">
          <h3 class="min-w-0 break-words text-lg font-semibold text-gray-900">{{ selectedName }}</h3>
          <div class="flex flex-wrap items-center gap-2">
            <button v-if="isProvider && runtime.canReloadSelectedProvider.value" type="button" :class="secondaryButton" :disabled="runtime.isLoadingModels.value || runtime.isRefreshingModels.value || runtime.isReloadingSelectedProvider.value" @click="runtime.reloadSelectedProvider()">
              <Icon icon="heroicons:arrow-path-20-solid" class="mr-2 h-4 w-4" :class="{ 'animate-spin': runtime.isReloadingSelectedProvider.value }" aria-hidden="true" />{{ runtime.hasUnavailableModelSource.value || runtime.hasStaleModelResult.value ? t('settings.vault.retry') : t('settings.components.settings.ProviderAPIKeyManager.reload_models') }}
            </button>
            <button v-if="summary?.isCustom && !summary.isDraft" type="button" :class="[linkButton, 'text-red-700 hover:text-red-800']" :disabled="runtime.isDeletingCustomProvider.value" data-testid="delete-custom-provider-button" @click="removeCustom">{{ t('settings.components.settings.ProviderAPIKeyManager.remove_custom_provider') }}</button>
            <!-- Add key, from the list of keys below -->
            <div id="vault-header-actions" class="contents"></div>
          </div>
        </div>

        <div class="pt-3" data-testid="vault-detail">
          <div v-if="summary?.isDraft" class="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <CustomProviderEditor
              :draft="runtime.customProviderDraft" :probing="runtime.isProbingCustomProvider.value" :saving="runtime.isSavingCustomProvider.value" :can-probe="runtime.canProbeCustomProvider.value"
              :can-save="runtime.canSaveCustomProvider.value" :is-probe-stale="runtime.isCustomProviderProbeStale.value"
              @update:draft="runtime.updateCustomProviderDraft" @probe="runtime.probeCustomProviderDraft" @save="saveCustom"
            />
            <CustomProviderProbePreview :probe-result="runtime.customProviderProbeResult.value" :error="runtime.customProviderError.value" :is-probe-stale="runtime.isCustomProviderProbeStale.value" />
          </div>
          <template v-else-if="summary?.isCustom">
            <p class="break-all text-sm text-gray-600" data-testid="custom-provider-address">{{ summary.baseUrl }}</p>
            <!-- Its one key: no label, no Add key, no Use. It belongs to this node, also while that is connected. -->
            <div class="vault-secrets mt-4"><VaultSecretRow :key="summary.id" :owner="customOwner!" :secret="customOwner!.secrets[0]!" /></div>
            <p v-if="connected || node.sharing" class="mt-4 text-xs text-gray-500">{{ t('settings.vault.customStays') }}</p>
          </template>
          <VaultOptionKeys v-else-if="selected === 'GEMINI'" kind="gemini" :name="selectedName" />
          <VaultOptionKeys v-else-if="selected === 'WEB_SEARCH'" kind="search" :name="selectedName" />
          <p v-else-if="selected === 'OLLAMA'" class="text-sm text-gray-600" data-testid="vault-ollama">{{ t('settings.vault.ollama') }}</p>
          <template v-else>
            <p v-if="selected === 'LMSTUDIO'" class="mb-3 text-sm text-gray-600">{{ t('settings.vault.lmStudio') }}</p>
            <VaultKeyList :key="selected" :keyring="selected" :name="selectedName" />
          </template>
        </div>

        <ProviderModelSection
          v-if="isProvider && !summary?.isDraft" class="mt-6 border-t border-gray-100 pt-5"
          :llm-models="runtime.selectedProviderLlmModels.value" :audio-models="runtime.selectedProviderAudioModels.value" :image-models="runtime.selectedProviderImageModels.value" :video-models="runtime.selectedProviderVideoModels.value"
          :is-loading="runtime.isLoadingModels.value" :is-refreshing="runtime.isRefreshingModels.value || runtime.isReloadingSelectedProvider.value" :has-successful-payload="runtime.catalogHasSuccessfulPayload.value"
          :has-partial-result="runtime.hasPartialModelResult.value" :has-stale-result="runtime.hasStaleModelResult.value" :has-unavailable-source="runtime.hasUnavailableModelSource.value" :error-message="runtime.modelErrorMessage.value"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { useVault } from '~/composables/settings/useVault'
import type { useProviderApiKeySectionRuntime } from '~/components/settings/providerApiKey/useProviderApiKeySectionRuntime'
import ProviderModelSection from '~/components/settings/providerApiKey/ProviderModelSection.vue'
import CustomProviderEditor from '~/components/settings/providerApiKey/customProvider/CustomProviderEditor.vue'
import CustomProviderProbePreview from '~/components/settings/providerApiKey/customProvider/CustomProviderProbePreview.vue'
import VaultConnectionLine from './VaultConnectionLine.vue'
import VaultKeyList from './VaultKeyList.vue'
import VaultOptionKeys from './VaultOptionKeys.vue'
import VaultSecretRow from './VaultSecretRow.vue'
import VaultSideMenu from './VaultSideMenu.vue'
import type { SecretOwner } from '~/prototype/vault/vaultWorld'
import type { Dot } from './vaultMenu'
import { linkButton, secondaryButton } from './vaultStyles'

const props = defineProps<{ runtime: ReturnType<typeof useProviderApiKeySectionRuntime>; initial?: string }>()
const emit = defineEmits<{ (event: 'open-sharing'): void }>()
const { t, node, connected, view, testKeysShown, keyringName } = useVault()

const SERVICES = ['SERPER', 'SERPAPI', 'VERTEX_AI_SEARCH']
const GEMINI_KEYS = ['GEMINI_AI_STUDIO', 'GEMINI_VERTEX_EXPRESS']
const ringDot = (id: string): Dot => { const ring = view(id); return ring.unknown ? 'unknown' : ring.inUse ? 'ready' : ring.keys.length || ring.choiceRemoved ? 'attention' : 'none' }
/** Gemini and Web search work with the active option's key; keys without that are "needs you", never "no key". */
const optionsDot = (active: string | null, ids: string[]): Dot => {
  const dots = ids.map(ringDot)
  if (active && ringDot(active) === 'ready') return 'ready'
  return dots.some((dot) => dot === 'ready' || dot === 'attention') ? 'attention' : active ? ringDot(active) : dots.every((dot) => dot === dots[0]) ? dots[0]! : 'none'
}
const geminiDot = (): Dot => {
  const mode = node.value.geminiMode
  return mode === 'VERTEX_PROJECT' ? 'ready' : optionsDot(mode, GEMINI_KEYS)
}
const dotOf = (item: { id: string; isCustom: boolean; isDraft?: boolean }): Dot => item.isDraft ? 'new' : item.isCustom ? 'ready' : item.id === 'OLLAMA' ? 'noKeyNeeded' : item.id === 'GEMINI' ? geminiDot() : ringDot(item.id)

/** Ollama needs no key: no dot, no words. */
const entry = (id: string, name: string, dot: Dot) => ({ id, name, dot, dotText: ['new', 'noKeyNeeded'].includes(dot) ? undefined : t(`settings.vault.dot.${dot}`) })
const groups = computed(() => [
  { id: 'providers', name: t('settings.vault.providers'), items: props.runtime.allProvidersWithModels.value.map((item) => entry(item.id, item.label, dotOf(item))) },
  { id: 'services', name: t('settings.vault.services'), items: [entry('WEB_SEARCH', t('settings.vault.webSearch'), optionsDot(node.value.searchService, SERVICES))] },
  ...(testKeysShown.value ? [{ id: 'tests', name: t('settings.vault.testKeys'), items: ['TEST_GITHUB', 'TEST_TAVILY'].map((id) => entry(id, keyringName(id), ringDot(id))) }] : []),
])
/** Opens on the provider a link named, otherwise on the first one that has keys. */
const firstId = () => props.runtime.allProvidersWithModels.value.find((item) => !item.isDraft && !item.isCustom && ['ready', 'attention'].includes(dotOf(item)))?.id ?? props.runtime.allProvidersWithModels.value[0]?.id ?? ''
const selected = ref(props.initial && groups.value.some((group) => group.items.some((item) => item.id === props.initial)) ? props.initial : SERVICES.includes(props.initial ?? '') ? 'WEB_SEARCH' : props.initial?.startsWith('GEMINI') ? 'GEMINI' : firstId())
const summary = computed(() => props.runtime.allProvidersWithModels.value.find((item) => item.id === selected.value) ?? null)
/** A custom provider can't be saved without a key, so there always is one. */
const customOwner = computed<SecretOwner | null>(() => summary.value?.isCustom ? { kind: 'custom', ownerId: summary.value.id, name: summary.value.name, address: summary.value.baseUrl ?? '', secrets: [{ field: 'apiKey', label: null, state: 'set', required: false }] } : null)
const isProvider = computed(() => summary.value !== null)
const selectedName = computed(() => groups.value.flatMap((group) => group.items).find((item) => item.id === selected.value)?.name ?? '')
const select = (id: string) => { selected.value = id; if (props.runtime.allProvidersWithModels.value.some((item) => item.id === id)) void props.runtime.selectProvider(id) }
if (summary.value) void props.runtime.selectProvider(selected.value)
const saveCustom = async () => { await props.runtime.saveCustomProviderDraft(); if (props.runtime.selectedProviderId.value) selected.value = props.runtime.selectedProviderId.value }
const removeCustom = async () => { await props.runtime.deleteCustomProvider(selected.value); if (!summary.value) select(firstId()) }
</script>
