<template>
  <!-- request-user-action-1016 (design): the place at the end of a question's line: "optional", or "Please answer" once he
       sent without an answer. A question that needs one keeps the place free, so nothing on the card moves. -->
  <span v-if="optional" class="flex-shrink-0 whitespace-nowrap text-xs text-gray-500">{{ t('userRequest.optional') }}</span>
  <span v-else :id="id" class="flex-shrink-0 whitespace-nowrap text-xs font-medium text-red-600" :class="{ invisible: !missing }" :data-testid="missing ? 'user-request-missing' : undefined">{{ t('userRequest.missing') }}</span>
</template>

<script setup lang="ts">
import { useLocalization } from '~/composables/useLocalization';

defineProps<{ id: string; optional: boolean; missing: boolean }>();
const { t } = useLocalization();
</script>
