<template>
  <!-- request-user-action-1016 (design): the agent waits for the user; that says more than Idle. -->
  <div v-if="waiting" class="flex flex-shrink-0 items-center" data-test="agent-status-waiting">
    <Icon icon="heroicons:hand-raised-20-solid" class="h-4 w-4 text-amber-500" aria-hidden="true" />
    <span class="ml-1.5 whitespace-nowrap text-sm font-medium text-amber-700">{{ t('userRequest.waiting') }}</span>
  </div>
  <div v-else :class="containerClasses" :title="`Agent Status: ${visuals.text}`">
    <div :class="dotClasses"></div>
    <span :class="textClasses">{{ visuals.text }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed, toRefs } from 'vue';
import { Icon } from '@iconify/vue';
import { useLocalization } from '~/composables/useLocalization';
import { useStatusVisuals } from '~/composables/useStatusVisuals';

const props = withDefaults(defineProps<{
  status: string;
  variant?: 'default' | 'compact';
  waiting?: boolean;
}>(), {
  variant: 'default',
  waiting: false,
});

const { t } = useLocalization();
const { status, variant } = toRefs(props);
const { visuals } = useStatusVisuals(status);

const containerClasses = computed(() => {
  return variant.value === 'compact'
    ? 'flex items-center gap-1.5'
    : 'flex items-center space-x-2';
});

const dotClasses = computed(() => {
  return [
    variant.value === 'compact' ? 'h-2.5 w-2.5' : 'h-3 w-3',
    'rounded-full transition-colors duration-300',
    visuals.value.colorClass,
  ];
});

const textClasses = computed(() => {
  return variant.value === 'compact'
    ? 'text-xs text-gray-500 font-medium'
    : 'text-sm text-gray-600 font-medium';
});
</script>
