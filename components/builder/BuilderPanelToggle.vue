<template>
  <button
    type="button"
    class="rounded-md p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
    :title="t('agentBuilder.list.title')"
    :aria-label="t('agentBuilder.list.title')"
    :aria-expanded="open ? 'true' : 'false'"
    data-testid="builder-panel-toggle"
  >
    <!-- The app's panel button (StartSurfaceToolsToggle.vue, RightSideTabs.vue). -->
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M15 3v18" /></svg>
  </button>
</template>

<script setup lang="ts">
import { useLocalization } from '~/composables/useLocalization'

defineProps<{ open: boolean }>()
const { t } = useLocalization()
</script>
