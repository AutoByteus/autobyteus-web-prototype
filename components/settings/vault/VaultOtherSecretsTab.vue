<template>
  <p v-if="!owner" class="py-8 text-center text-sm text-gray-500" data-testid="vault-other-secrets">{{ t('settings.vault.other.none') }}</p>
  <!-- The same as API keys: at the left what has secrets, at the right the chosen one. -->
  <div v-else class="flex flex-1 flex-col items-stretch gap-4 lg:flex-row lg:gap-6" data-testid="vault-other-secrets">
    <VaultSideMenu :groups="groups" :selected="idOf(owner)" :label="t('settings.vault.tab.other')" testid="vault-owner" data-testid="vault-owners" @select="selected = $event" />
    <section :key="idOf(owner)" class="vault-secrets min-w-0 flex-1" aria-labelledby="vault-owner-name" data-testid="vault-owner-detail">
      <!-- As Add key beside a provider's name. A stored Claude sign-in has no page and is not changed here. -->
      <div class="flex min-h-11 flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <h3 id="vault-owner-name" class="min-w-0 break-words text-lg font-semibold text-gray-900">{{ owner.kind === 'claude' ? t('settings.vault.other.claudeToken') : owner.name }}</h3>
        <!-- One arrow; its words are the tooltip and the name for screen readers. -->
        <NuxtLink v-if="owner.kind !== 'claude'" :to="linkOf(owner)" class="vault-open flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gray-50 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" :title="t(`settings.vault.other.open.${owner.kind}`)" :aria-label="t(`settings.vault.other.open.${owner.kind}`)" data-testid="vault-owner-link"><Icon icon="heroicons:arrow-up-right" class="h-4 w-4" aria-hidden="true" /></NuxtLink>
      </div>
      <p v-if="owner.kind === 'claude'" class="pt-3 text-sm text-gray-700">{{ t('settings.vault.other.claudeNote') }}</p>
      <div v-else class="space-y-3 pt-4"><VaultSecretRow v-for="secret in owner.secrets" :key="secret.field" :owner="owner" :secret="secret" /></div>
      <p class="mt-5 text-xs text-gray-500" data-testid="vault-never-shared">{{ t('settings.vault.other.lead') }}</p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { useVault } from '~/composables/settings/useVault'
import type { SecretOwner } from '~/prototype/vault/vaultWorld'
import VaultSecretRow from './VaultSecretRow.vue'
import VaultSideMenu from './VaultSideMenu.vue'
import type { Dot } from './vaultMenu'

/** The node's other secrets, by kind and then by owner: what exists is decided where the owner is set up, its value can be changed here. */
const { t, node } = useVault()
const KINDS = ['mcp', 'application', 'integration', 'claude'] as const
const idOf = (entry: SecretOwner) => `${entry.kind}-${entry.ownerId}`
/** Green: has a value. Amber: a required one is missing. Gray: nothing set, and nothing required. */
const dotOf = ({ secrets }: SecretOwner): Dot => secrets.some((secret) => secret.required && secret.state !== 'set') ? 'attention' : secrets.every((secret) => secret.state !== 'set') && secrets.length ? 'none' : 'ready'
const groups = computed(() => KINDS.map((kind) => ({
  id: kind, name: t(`settings.vault.other.kind.${kind}`),
  items: node.value.other.filter((entry) => entry.kind === kind).map((entry) => { const dot = dotOf(entry); return { id: idOf(entry), name: kind === 'claude' ? t('settings.vault.other.claudeToken') : entry.name, dot, dotText: t(`settings.vault.other.dot.${dot}`) } }),
})).filter((group) => group.items.length))
const selected = ref('')
/** The chosen one; the first of the menu when the tab opens, or when the chosen one is gone. */
const owner = computed(() => node.value.other.find((entry) => idOf(entry) === selected.value) ?? node.value.other.find((entry) => idOf(entry) === groups.value[0]?.items[0]?.id) ?? null)
const linkOf = ({ kind, ownerId }: SecretOwner) => {
  const id = encodeURIComponent(ownerId)
  return kind === 'mcp' ? `/settings?section=mcp-servers#mcp-server-${id}` : kind === 'application' ? `/applications/${id}` : `/integrations#integration-${id}`
}
</script>

<!-- Ends where the value fields end: Save and the gap before it (VaultSecretRow.vue) -->
<style>
@container (min-width: 34rem) { .vault-open { margin-right: 6.25rem; } }
</style>
