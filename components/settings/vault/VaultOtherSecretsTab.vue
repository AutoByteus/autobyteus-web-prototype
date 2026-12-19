<template>
  <div class="max-w-3xl" data-testid="vault-other-secrets">
    <p class="mb-4 text-sm text-gray-600">{{ t('settings.vault.other.lead') }}</p>
    <p v-if="!node.other.length" class="rounded-lg border border-dashed border-gray-200 px-4 py-8 text-center text-sm text-gray-500">{{ t('settings.vault.other.none') }}</p>
    <ul v-else class="divide-y divide-gray-100 rounded-lg border border-gray-200">
      <li v-for="secret in node.other" :key="secret.id" class="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3">
        <div class="min-w-0">
          <p class="break-words text-sm font-medium text-gray-900">{{ secret.kind === 'claude' ? t('settings.vault.other.kind.claude') : secret.name }}<span v-if="secret.field" class="font-normal text-gray-500"> · {{ secret.field }}</span></p>
          <p class="text-xs text-gray-500">{{ secret.kind === 'claude' ? t('settings.vault.other.claudeToken') : t(`settings.vault.other.kind.${secret.kind}`) }}</p>
        </div>
        <!-- A stored Claude sign-in has no page of its own -->
        <NuxtLink v-if="LINKS[secret.kind]" :to="LINKS[secret.kind]!" :class="linkButton" :aria-label="`${t(`settings.vault.other.open.${secret.kind}`)}: ${secret.name}`" @click="emit('open', secret.kind)">{{ t(`settings.vault.other.open.${secret.kind}`) }}</NuxtLink>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { useVault } from '~/composables/settings/useVault'
import { linkButton } from './vaultStyles'

const emit = defineEmits<{ (event: 'open', kind: string): void }>()
const { t, node } = useVault()
const LINKS: Record<string, string> = { mcp: '/settings?section=mcp-servers', application: '/applications', github: '/integrations', custom: '/settings?section=vault&provider=custom-team-gateway' }
</script>
