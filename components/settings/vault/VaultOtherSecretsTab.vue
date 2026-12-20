<template>
  <p v-if="!owner" class="py-8 text-center text-sm text-gray-500" data-testid="vault-other-secrets">{{ t('settings.vault.other.none') }}</p>
  <!-- The same as API keys: at the left what has secrets, at the right the chosen one. -->
  <div v-else class="flex flex-1 flex-col items-stretch gap-4 lg:flex-row lg:gap-6" data-testid="vault-other-secrets">
    <VaultSideMenu :groups="groups" :selected="idOf(owner)" :label="t('settings.vault.tab.other')" testid="vault-owner" data-testid="vault-owners" @select="selected = $event" />
    <section :key="idOf(owner)" class="vault-others min-w-0 flex-1" aria-labelledby="vault-owner-name" data-testid="vault-owner-detail">
      <!-- As Add key beside a provider's name. A stored Claude sign-in has no page and is not changed here. -->
      <div class="flex min-h-11 flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <h3 id="vault-owner-name" class="min-w-0 break-words text-lg font-semibold text-gray-900">{{ owner.kind === 'claude' ? t('settings.vault.other.claudeToken') : owner.name }}</h3>
        <NuxtLink v-if="owner.kind !== 'claude'" :to="linkOf(owner)" :class="secondaryButton" data-testid="vault-owner-link">{{ t(`settings.vault.other.open.${owner.kind}`) }}</NuxtLink>
      </div>
      <p v-if="owner.kind === 'claude'" class="pt-3 text-sm text-gray-700">{{ t('settings.vault.other.claudeNote') }}</p>
      <div v-else class="space-y-3 pt-4"><VaultOtherSecretRow v-for="secret in owner.secrets" :key="secret.field" :owner="owner" :secret="secret" /></div>
      <p class="mt-5 text-xs text-gray-500" data-testid="vault-never-shared">{{ t('settings.vault.other.lead') }}</p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useVault } from '~/composables/settings/useVault'
import type { SecretOwner } from '~/prototype/vault/vaultWorld'
import VaultOtherSecretRow from './VaultOtherSecretRow.vue'
import VaultSideMenu from './VaultSideMenu.vue'
import type { Dot } from './vaultMenu'
import { secondaryButton } from './vaultStyles'

/** The node's other secrets, by kind and then by owner: what exists is decided where the owner is set up, its value can be changed here. */
const { t, node } = useVault()
const KINDS = ['mcp', 'application', 'integration', 'custom', 'claude'] as const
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
  return kind === 'mcp' ? `/settings?section=mcp-servers#mcp-server-${id}` : kind === 'application' ? `/applications/${id}` : kind === 'integration' ? `/integrations#integration-${id}` : `/settings?section=vault&provider=${id}`
}
</script>

<!-- By the width of the rows, like the rows of API keys. Wide: name, value, Save, and the place of Save stays free, so no field changes its
     width. Narrow: one under the other, and Save only takes a place while it is there. -->
<style>
.vault-others { container-type: inline-size; }
.vault-secret { display: grid; gap: 0.375rem; align-items: start; }
.vault-secret-save { justify-self: start; min-width: 5.5rem; }
.vault-secret-save:empty { display: none; }
@container (min-width: 34rem) {
  .vault-secret { grid-template-columns: 12rem minmax(0, 1fr) 5.5rem; column-gap: 0.75rem; }
  .vault-secret-name { padding-top: 0.5rem; }
  .vault-secret-save:empty { display: block; }
}
</style>
