<template>
  <!-- The builder comes with a package from GitHub. Without it, this stands where the user would write. -->
  <section class="rounded-xl border border-gray-200 bg-white px-5 py-4" :aria-label="t('agentBuilder.package.title')" data-testid="builder-package">
    <div class="flex flex-wrap items-center gap-x-6 gap-y-3 sm:flex-nowrap">
      <div class="min-w-0 flex-1">
        <h2 class="text-sm font-semibold text-gray-900">{{ t('agentBuilder.package.title') }}</h2>
        <p class="mt-1 text-[0.8125rem] leading-5 text-gray-600">{{ t('agentBuilder.package.what') }}</p>
      </div>
      <button
        type="button"
        class="inline-flex min-h-9 shrink-0 items-center gap-2 rounded-md bg-blue-600 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-default disabled:opacity-70"
        :disabled="adding"
        data-testid="builder-package-add"
        @click="store.addPackage()"
      >
        <Icon v-if="adding" icon="heroicons:arrow-path" class="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />{{ t(`agentBuilder.package.${adding ? 'adding' : failed ? 'again' : 'add'}`) }}
      </button>
    </div>
    <p v-if="failed" class="mt-3 flex items-start gap-1.5 text-[0.8125rem] leading-5 text-red-700" role="alert" data-testid="builder-package-failed">
      <Icon icon="heroicons:exclamation-circle-20-solid" class="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />{{ t('agentBuilder.package.failed') }}
    </p>
    <!-- The switch is one for all his GitHub packages; nothing to say when it is on already. -->
    <p v-if="!automatic" class="mt-3 border-t border-gray-100 pt-3 text-xs leading-5 text-gray-500" data-testid="builder-package-updates">
      {{ t('agentBuilder.package.updates') }}{{ others ? t('agentBuilder.package.replaces') : '' }}
      <NuxtLink to="/settings?section=server-settings&mode=quick" class="whitespace-nowrap font-medium text-blue-600 hover:underline">{{ t('agentBuilder.package.settings') }}</NuxtLink>
    </p>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { Icon } from '@iconify/vue'
import { useLocalization } from '~/composables/useLocalization'
import { useAgentBuilderStore } from '~/stores/agentBuilderStore'
import { useAgentPackagesStore } from '~/stores/agentPackagesStore'
import { useUpdateAutomationStore } from '~/stores/updateAutomationStore'

const { t } = useLocalization()
const store = useAgentBuilderStore()
const packages = useAgentPackagesStore()
const updates = useUpdateAutomationStore()
const adding = computed(() => store.builderPackage === 'adding')
const failed = computed(() => store.builderPackage === 'failed')
const automatic = computed(() => updates.resolved?.automaticUpdates.agentPackages === true)
/** With other GitHub packages here, the switch also reaches what he changed in them. */
const others = computed(() => packages.agentPackages.some((entry) => entry.sourceKind === 'GITHUB_REPOSITORY'))
onMounted(() => { void updates.ensureResolved(); void packages.fetchAgentPackages().catch(() => undefined) })
</script>
