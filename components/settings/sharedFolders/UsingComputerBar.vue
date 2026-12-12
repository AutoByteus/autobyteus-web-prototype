<template>
  <!-- shared-folders-808 (design, DEC-031): after Switch to it, this window uses that computer's AutoByteus (its agents,
       conversations and settings). One quiet line at the top says whose AutoByteus it is, with the way back. -->
  <div
    v-if="computer"
    class="flex flex-shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-b border-indigo-100 bg-indigo-50 px-4 py-2 text-sm text-indigo-900"
    role="status"
    data-testid="using-computer-bar"
  >
    <svg class="h-4 w-4 flex-shrink-0 text-indigo-500" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2.75" y="3.75" width="14.5" height="10" rx="1.5" /><path d="M7 16.5h6M10 13.75v2.75" stroke-linecap="round" /></svg>
    <span class="min-w-0 flex-1">{{ t('computers.using.line', { name: computer.name }) }}</span>
    <button
      type="button"
      class="rounded-md px-2 py-0.5 font-medium text-indigo-700 hover:bg-indigo-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
      data-testid="using-computer-back"
      @click="store.usingId = null"
    >{{ t('computers.using.back') }}</button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLocalization } from '~/composables/useLocalization'
import { useManagedComputersStore } from '~/stores/managedComputersStore'

const { t } = useLocalization()
const store = useManagedComputersStore()
const computer = computed(() => (store.usingId ? store.byId(store.usingId) ?? null : null))
</script>
