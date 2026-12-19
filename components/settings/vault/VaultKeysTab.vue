<template>
  <div class="flex flex-1 flex-col gap-4">
    <VaultConnectionLine v-if="connected" @open-sharing="emit('open-sharing')" />
    <div class="flex flex-1 flex-col items-stretch gap-4 lg:flex-row lg:gap-6">
      <nav class="flex max-h-72 w-full flex-shrink-0 flex-col overflow-hidden rounded-xl border border-gray-200 bg-gray-50/50 lg:max-h-none lg:w-64" :aria-label="t('settings.vault.providers')" data-testid="vault-providers">
        <div class="flex-1 overflow-y-auto p-2">
          <template v-for="group in groups" :key="group.id">
            <h3 class="px-3 pb-1.5 pt-2 text-xs font-semibold uppercase tracking-wider text-gray-500" :class="group.id === 'providers' ? '' : 'mt-3'">{{ group.name }}</h3>
            <button
              v-for="item in group.items" :key="item.id" type="button" class="group flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              :class="selected === item.id ? 'bg-white text-blue-700 shadow-sm ring-1 ring-gray-200' : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'"
              :aria-current="selected === item.id ? 'true' : undefined" :data-testid="`vault-provider-${item.id}`" @click="select(item.id)"
            >
              <span class="flex min-w-0 items-center">
                <Icon v-if="item.dot === 'new'" icon="heroicons:plus-20-solid" class="-ml-1 mr-2 h-4 w-4 flex-shrink-0" aria-hidden="true" />
                <span v-else class="mr-3 h-2 w-2 flex-shrink-0 rounded-full" :class="DOTS[item.dot]" aria-hidden="true"></span>
                <span class="truncate text-sm font-medium">{{ item.name }}</span>
                <span v-if="item.dot !== 'new' && item.dot !== 'noKeyNeeded'" class="sr-only">{{ t(`settings.vault.dot.${item.dot}`) }}</span>
              </span>
            </button>
          </template>
        </div>
      </nav>

      <div class="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div class="flex min-h-16 flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-3">
          <h3 class="text-lg font-semibold text-gray-900">{{ selectedName }}</h3>
          <div class="flex flex-wrap items-center gap-2">
            <button v-if="isProvider && runtime.canReloadSelectedProvider.value" type="button" :class="secondaryButton" :disabled="runtime.isLoadingModels.value || runtime.isRefreshingModels.value || runtime.isReloadingSelectedProvider.value" @click="runtime.reloadSelectedProvider()">
              <Icon icon="heroicons:arrow-path-20-solid" class="mr-2 h-4 w-4" :class="{ 'animate-spin': runtime.isReloadingSelectedProvider.value }" aria-hidden="true" />{{ runtime.hasUnavailableModelSource.value || runtime.hasStaleModelResult.value ? t('settings.vault.retry') : t('settings.components.settings.ProviderAPIKeyManager.reload_models') }}
            </button>
            <!-- Add key, from the list of keys below -->
            <div id="vault-header-actions" class="contents"></div>
          </div>
        </div>

        <div class="px-5 py-4" :class="isProvider && !summary?.isDraft ? 'border-b border-gray-100' : ''" data-testid="vault-detail">
          <div v-if="summary?.isDraft" class="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <CustomProviderEditor
              :draft="runtime.customProviderDraft" :probing="runtime.isProbingCustomProvider.value" :saving="runtime.isSavingCustomProvider.value" :can-probe="runtime.canProbeCustomProvider.value"
              :can-save="runtime.canSaveCustomProvider.value" :is-probe-stale="runtime.isCustomProviderProbeStale.value"
              @update:draft="runtime.updateCustomProviderDraft" @probe="runtime.probeCustomProviderDraft" @save="saveCustom"
            />
            <CustomProviderProbePreview :probe-result="runtime.customProviderProbeResult.value" :error="runtime.customProviderError.value" :is-probe-stale="runtime.isCustomProviderProbeStale.value" />
          </div>
          <template v-else-if="summary?.isCustom">
            <CustomProviderDetailsCard :provider="summary" :deleting="runtime.isDeletingCustomProvider.value" @delete="removeCustom" />
            <p v-if="connected || node.sharing" class="mt-3 text-xs text-gray-500">{{ t('settings.vault.customStays') }}</p>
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
          v-if="isProvider && !summary?.isDraft"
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
import CustomProviderDetailsCard from '~/components/settings/providerApiKey/customProvider/CustomProviderDetailsCard.vue'
import CustomProviderProbePreview from '~/components/settings/providerApiKey/customProvider/CustomProviderProbePreview.vue'
import VaultConnectionLine from './VaultConnectionLine.vue'
import VaultKeyList from './VaultKeyList.vue'
import VaultOptionKeys from './VaultOptionKeys.vue'
import { secondaryButton } from './vaultStyles'

const props = defineProps<{ runtime: ReturnType<typeof useProviderApiKeySectionRuntime>; initial?: string }>()
const emit = defineEmits<{ (event: 'open-sharing'): void }>()
const { t, node, connected, view, testKeysShown, keyringName } = useVault()

type Dot = 'ready' | 'attention' | 'none' | 'unknown' | 'notIncluded' | 'noKeyNeeded' | 'new'
/** Ollama needs no key: its name stays aligned, without a dot. */
const DOTS: Record<string, string> = { ready: 'bg-green-500', attention: 'bg-amber-500', none: 'bg-gray-300', unknown: 'bg-gray-300', notIncluded: 'bg-gray-300' }
const SERVICES = ['SERPER', 'SERPAPI', 'VERTEX_AI_SEARCH']
const GEMINI_KEYS = ['GEMINI_AI_STUDIO', 'GEMINI_VERTEX_EXPRESS']
const ringDot = (id: string): Dot => { const ring = view(id); return ring.unknown ? 'unknown' : ring.notIncluded ? 'notIncluded' : ring.inUse ? 'ready' : ring.keys.length || ring.choiceRemoved ? 'attention' : 'none' }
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

const groups = computed(() => [
  { id: 'providers', name: t('settings.vault.providers'), items: props.runtime.allProvidersWithModels.value.map((item) => ({ id: item.id, name: item.label, dot: dotOf(item) })) },
  { id: 'services', name: t('settings.vault.services'), items: [{ id: 'WEB_SEARCH', name: t('settings.vault.webSearch'), dot: optionsDot(node.value.searchService, SERVICES) }] },
  ...(testKeysShown.value ? [{ id: 'tests', name: t('settings.vault.testKeys'), items: ['TEST_GITHUB', 'TEST_TAVILY'].map((id) => ({ id, name: keyringName(id), dot: ringDot(id) })) }] : []),
])
/** Opens on the provider a link named, otherwise on the first one that has keys. */
const firstId = () => props.runtime.allProvidersWithModels.value.find((item) => !item.isDraft && !item.isCustom && ['ready', 'attention'].includes(dotOf(item)))?.id ?? props.runtime.allProvidersWithModels.value[0]?.id ?? ''
const selected = ref(props.initial && groups.value.some((group) => group.items.some((item) => item.id === props.initial)) ? props.initial : SERVICES.includes(props.initial ?? '') ? 'WEB_SEARCH' : props.initial?.startsWith('GEMINI') ? 'GEMINI' : firstId())
const summary = computed(() => props.runtime.allProvidersWithModels.value.find((item) => item.id === selected.value) ?? null)
const isProvider = computed(() => summary.value !== null)
const selectedName = computed(() => groups.value.flatMap((group) => group.items).find((item) => item.id === selected.value)?.name ?? '')
const select = (id: string) => { selected.value = id; if (props.runtime.allProvidersWithModels.value.some((item) => item.id === id)) void props.runtime.selectProvider(id) }
if (summary.value) void props.runtime.selectProvider(selected.value)
const saveCustom = async () => { await props.runtime.saveCustomProviderDraft(); if (props.runtime.selectedProviderId.value) selected.value = props.runtime.selectedProviderId.value }
const removeCustom = async () => { await props.runtime.deleteCustomProvider(selected.value); if (!summary.value) select(firstId()) }
</script>
