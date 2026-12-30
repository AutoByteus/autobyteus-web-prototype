<template>
  <!-- request-user-action-1016 (design): his answer did not arrive, or nobody knows whether it did. -->
  <p class="flex items-start gap-1.5 text-sm text-amber-800" role="alert" data-testid="user-request-failed">
    <Icon icon="heroicons:exclamation-triangle-20-solid" class="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-500" aria-hidden="true" />
    <span class="min-w-0">{{ t(failed === 'not_sent' ? 'userRequest.notSent' : 'userRequest.unknown') }}</span>
  </p>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue';
import { useLocalization } from '~/composables/useLocalization';

defineProps<{ failed: 'not_sent' | 'unknown' }>();
const { t } = useLocalization();
</script>
