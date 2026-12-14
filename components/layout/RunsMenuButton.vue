<template>
  <!-- runs-side-panel-775: the Runs button, right under Chat in both menus (DEC-007). It opens and closes the runs
       panel beside the menu (docked), or the runs panel over the content in a narrow window (DEC-005). While the panel
       is closed, a dot on its icon says a run is running (the rows' own Running dot: blue, pulsing) or, with none
       running, that one failed (the rows' Error red) (DEC-003). Green is Idle in the rows, so it is not used here. Lit while a run is shown (REQ-006). -->
  <button
    type="button"
    data-test="left-menu-runs"
    data-nav-key="runs"
    :aria-expanded="expanded ? 'true' : 'false'"
    :aria-label="accessibleName"
    :title="tooltip"
    :class="variant === 'names' ? namesClasses : iconClasses"
    @click="emit('toggle', $event)"
  >
    <span class="relative inline-flex flex-shrink-0">
      <Icon icon="ph:tree-view" :class="variant === 'names' ? 'h-4 w-4' : 'h-5 w-5'" aria-hidden="true" />
      <span
        v-if="signal"
        data-test="left-menu-runs-signal"
        :data-signal="signal"
        class="absolute h-2 w-2 rounded-full ring-2"
        :class="[
          signal === 'running' ? 'bg-blue-500 motion-safe:animate-pulse' : 'bg-red-500',
          variant === 'names' ? '-right-1 -top-1' : '-right-0.5 -top-0.5',
          lit ? 'ring-gray-100' : 'ring-white',
        ]"
        aria-hidden="true"
      ></span>
    </span>
    <template v-if="variant === 'names'">
      <span class="min-w-0 flex-1 truncate">{{ t('shell.runsPanel.button') }}</span>
      <Icon
        :icon="expanded ? 'heroicons:chevron-left-20-solid' : 'heroicons:chevron-right-20-solid'"
        class="h-4 w-4 flex-shrink-0 text-gray-400"
        aria-hidden="true"
      />
    </template>
    <div
      v-else
      class="pointer-events-none absolute left-full z-50 ml-2 whitespace-nowrap rounded bg-gray-900 px-2 py-1 text-xs text-white opacity-0 invisible transition-all group-hover:visible group-hover:opacity-100"
      aria-hidden="true"
    >{{ tooltip }}</div>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { Icon } from '@iconify/vue';
import { useRunsActivity } from '~/composables/useRunsActivity';
import { useShellPrimaryNavigation } from '~/composables/useShellPrimaryNavigation';

const props = defineProps<{
  variant: 'names' | 'icon'
  expanded: boolean
}>();
const emit = defineEmits<{ (event: 'toggle', payload: MouseEvent): void }>();

const { t } = useLocalization();
const { runningCount, failedCount } = useRunsActivity();
const { isWorkspacesActive } = useShellPrimaryNavigation();

// Lit as a page is: while the centre shows a run (as today's run entry). Open or closed is aria-expanded, and the panel itself.
const lit = computed(() => isWorkspacesActive.value);
// Only while the panel is closed: with it open, the rows show their own states.
const signal = computed<'running' | 'failed' | null>(() => {
  if (props.expanded) return null;
  if (runningCount.value > 0) return 'running';
  if (failedCount.value > 0) return 'failed';
  return null;
});
const signalText = computed(() => {
  if (signal.value === 'running') return t('shell.runsPanel.running', { count: runningCount.value });
  if (signal.value === 'failed') return t('shell.runsPanel.failed', { count: failedCount.value });
  return '';
});
const tooltip = computed(() => {
  const action = props.expanded ? t('shell.runsPanel.hide') : t('shell.runsPanel.show');
  return signalText.value ? `${action} · ${signalText.value}` : action;
});
const accessibleName = computed(() => (signalText.value
  ? `${t('shell.runsPanel.button')}, ${signalText.value}`
  : t('shell.runsPanel.button')));

const namesClasses = computed(() => [
  'flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500',
  lit.value ? 'bg-gray-100 text-gray-900' : 'text-gray-700 hover:bg-gray-100',
]);
const iconClasses = computed(() => [
  'group relative rounded-md p-2 transition-colors hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
  lit.value ? 'bg-gray-100 text-gray-900' : '',
]);
</script>
