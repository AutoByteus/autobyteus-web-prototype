<template>
  <div class="max-w-3xl" data-testid="vault-other-secrets">
    <p class="mb-4 text-sm text-gray-600">{{ t('settings.vault.other.lead') }}</p>
    <p v-if="!node.other.length" class="rounded-lg border border-dashed border-gray-200 px-4 py-8 text-center text-sm text-gray-500">{{ t('settings.vault.other.none') }}</p>
    <div v-else class="divide-y divide-gray-100 rounded-lg border border-gray-200">
      <section v-for="group in groups" :key="group.kind" class="p-2" :aria-labelledby="`vault-other-${group.kind}`" :data-testid="`vault-other-${group.kind}`">
        <h3 :id="`vault-other-${group.kind}`" class="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-gray-500">{{ t(`settings.vault.other.kind.${group.kind}`) }}</h3>
        <ul>
          <li v-for="secret in group.secrets" :key="secret.id">
            <!-- The whole row opens the place where this secret is set. A stored Claude sign-in has no page: no link, no arrow. -->
            <component
              :is="LINKS[secret.kind] ? NuxtLink : 'div'" class="group flex min-h-11 items-center gap-3 rounded-lg px-3 py-2"
              v-bind="LINKS[secret.kind] ? { to: LINKS[secret.kind], class: 'transition-colors hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500', 'aria-label': spoken(secret), onClick: () => emit('open', secret.kind) } : {}"
              data-testid="vault-other-row"
            >
              <span class="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-3 text-sm">
                <span class="min-w-0 break-words font-medium text-gray-900 sm:w-56">{{ secret.kind === 'claude' ? t('settings.vault.other.claudeToken') : secret.name }}</span>
                <span v-if="secret.field" class="min-w-0 break-all text-gray-500">{{ secret.field }}</span>
              </span>
              <Icon v-if="LINKS[secret.kind]" icon="heroicons:chevron-right-20-solid" class="h-5 w-5 flex-shrink-0 text-gray-400 transition-colors group-hover:text-gray-600" aria-hidden="true" />
            </component>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import { NuxtLink } from '#components'
import { useVault } from '~/composables/settings/useVault'
import type { OtherSecret } from '~/prototype/vault/vaultWorld'

/** What else this node keeps, by kind. Read only: each row leads to the place where it is set. */
const emit = defineEmits<{ (event: 'open', kind: string): void }>()
const { t, node } = useVault()
const LINKS: Record<string, string> = { mcp: '/settings?section=mcp-servers', application: '/applications', github: '/integrations', custom: '/settings?section=vault&provider=custom-team-gateway' }
const groups = computed(() => (['mcp', 'application', 'github', 'custom', 'claude'] as const).map((kind) => ({ kind, secrets: node.value.other.filter((secret) => secret.kind === kind) })).filter((group) => group.secrets.length))
const spoken = (secret: OtherSecret) => [secret.name, secret.field, t(`settings.vault.other.open.${secret.kind}`)].filter(Boolean).join(', ')
</script>
