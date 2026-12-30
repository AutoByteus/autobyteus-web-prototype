<template>
  <!-- request-user-action-1016 (design): on the row of the agent that asked, at its end, in the place of the age: the
       hand and the words. The rows above it have the hand alone (WaitingMark). -->
  <span class="inline-flex flex-shrink-0 items-center gap-1 whitespace-nowrap text-xs font-medium leading-5 text-amber-700" data-test="needs-you">
    <Icon icon="heroicons:hand-raised-20-solid" class="needs-you-hand h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
    {{ t('userRequest.waiting') }}
  </span>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { useLocalization } from '~/composables/useLocalization'

const { t } = useLocalization()
</script>

<style scoped>
/* A narrow list gives the hand's place to the title; the words say it. */
@container workspace-history-panel (max-width: 290px) {
  .needs-you-hand { display: none; }
}
</style>
