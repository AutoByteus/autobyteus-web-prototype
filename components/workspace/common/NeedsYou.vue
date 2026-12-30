<template>
  <!-- request-user-action-1016 (design): on the row of the agent that asked, at its end, in the place of the age. The
       words say it alone; a folded row that hides such an agent has the hand (WaitingMark). -->
  <span class="flex-shrink-0 whitespace-nowrap text-xs font-medium leading-5 text-amber-700" data-test="needs-you">{{ t('userRequest.waiting') }}</span>
</template>

<script setup lang="ts">
import { useLocalization } from '~/composables/useLocalization'

const { t } = useLocalization()
</script>
