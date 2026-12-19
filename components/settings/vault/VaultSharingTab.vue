<template>
  <div class="flex max-w-3xl flex-col gap-5" data-testid="vault-sharing">
    <div class="flex flex-wrap items-center gap-3">
      <span class="text-sm font-medium text-gray-900">{{ t('settings.vault.sharing.source') }}</span>
      <VaultChoiceTabs v-model="shown" :options="options" :active="connected ? 'another' : 'own'" :label="t('settings.vault.sharing.source')" />
    </div>
    <VaultOwnPanel v-if="shown === 'own'" />
    <VaultAnotherPanel v-else @show-own="shown = 'own'" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useVault } from '~/composables/settings/useVault'
import VaultAnotherPanel from './VaultAnotherPanel.vue'
import VaultChoiceTabs from './VaultChoiceTabs.vue'
import VaultOwnPanel from './VaultOwnPanel.vue'

const { t, connected } = useVault()
const options = computed(() => [{ id: 'own', name: t('settings.vault.sharing.own') }, { id: 'another', name: t('settings.vault.sharing.another') }])
const shown = ref(connected.value ? 'another' : 'own')
</script>
