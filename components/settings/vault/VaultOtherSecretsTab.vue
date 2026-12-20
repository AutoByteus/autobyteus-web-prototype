<template>
  <div class="vault-others max-w-3xl" data-testid="vault-other-secrets">
    <p class="mb-5 text-sm text-gray-600">{{ t('settings.vault.other.lead') }}</p>
    <p v-if="!node.other.length" class="rounded-lg border border-dashed border-gray-200 px-4 py-8 text-center text-sm text-gray-500">{{ t('settings.vault.other.none') }}</p>
    <div v-else class="space-y-6">
      <section v-for="group in groups" :key="group.kind" :aria-labelledby="`vault-other-${group.kind}`" :data-testid="`vault-other-${group.kind}`">
        <h3 :id="`vault-other-${group.kind}`" class="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">{{ t(`settings.vault.other.kind.${group.kind}`) }}</h3>
        <!-- A stored Claude sign-in has no page and is not changed here: one plain line. -->
        <p v-if="group.kind === 'claude'" class="rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-700">{{ t('settings.vault.other.claudeToken') }}</p>
        <ul v-else class="space-y-3">
          <!-- One box per owner, so each secret plainly belongs to the name above it. The name opens the place where it is set up. -->
          <li v-for="owner in group.owners" :key="owner.ownerId" class="rounded-lg border border-gray-200 px-4 py-3" :data-testid="`vault-owner-${owner.ownerId}`">
            <h4 class="mb-2">
              <NuxtLink :to="linkOf(owner)" class="group inline-flex max-w-full items-center gap-0.5 rounded text-sm font-semibold text-gray-900 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2" data-testid="vault-owner-link">
                <span class="min-w-0 break-words">{{ owner.name }}</span>
                <Icon icon="heroicons:chevron-right-20-solid" class="h-5 w-5 flex-shrink-0 text-gray-400 group-hover:text-blue-700" aria-hidden="true" />
              </NuxtLink>
            </h4>
            <div class="space-y-3"><VaultOtherSecretRow v-for="secret in owner.secrets" :key="secret.field" :owner="owner" :secret="secret" /></div>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import { useVault } from '~/composables/settings/useVault'
import type { SecretOwner } from '~/prototype/vault/vaultWorld'
import VaultOtherSecretRow from './VaultOtherSecretRow.vue'

/** The node's other secrets, by kind and then by owner: what exists is decided where the owner is set up, its value can be changed here. */
const { t, node } = useVault()
const KINDS = ['mcp', 'application', 'integration', 'custom', 'claude'] as const
const groups = computed(() => KINDS.map((kind) => ({ kind, owners: node.value.other.filter((owner) => owner.kind === kind) })).filter((group) => group.owners.length))
const linkOf = ({ kind, ownerId }: SecretOwner) => {
  const id = encodeURIComponent(ownerId)
  return kind === 'mcp' ? `/settings?section=mcp-servers#mcp-server-${id}` : kind === 'application' ? `/applications/${id}` : kind === 'integration' ? `/integrations#integration-${id}` : `/settings?section=vault&provider=${id}`
}
</script>

<!-- By the width of the tab, like the rows of API keys. Wide: name, value, Save, and the place of Save stays free, so no field changes its
     width. Narrow: one under the other, and Save only takes a place while it is there. -->
<style>
.vault-others { container-type: inline-size; }
.vault-secret { display: grid; gap: 0.375rem; align-items: start; }
.vault-secret-save { justify-self: start; min-width: 5.5rem; }
.vault-secret-save:empty { display: none; }
@container (min-width: 34rem) {
  .vault-secret { grid-template-columns: 13rem minmax(0, 1fr) 5.5rem; column-gap: 0.75rem; }
  .vault-secret-name { padding-top: 0.5rem; }
  .vault-secret-save:empty { display: block; }
}
</style>
