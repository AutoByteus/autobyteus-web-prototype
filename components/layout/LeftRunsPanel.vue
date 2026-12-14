<template>
  <!-- runs-side-panel-775: the runs panel beside the menu. It holds the run section as it is (REQ-003, REQ-012): its
       header (view name and View menu) and the chosen view. It mounts each time it appears, so the open run's row is
       revealed (REQ-009). -->
  <section
    data-test="app-left-panel-run-history"
    tabindex="-1"
    class="left-runs-panel h-full bg-white outline-none"
  >
    <RunSectionPanel :run-shown="isWorkspacesActive" @run-selected="onRunSelected" />
  </section>
</template>

<script setup lang="ts">
import { useRoute, useRouter, type RouteLocationRaw } from 'vue-router';
import RunSectionPanel from '~/components/workspace/history/RunSectionPanel.vue';
import { useShellPrimaryNavigation } from '~/composables/useShellPrimaryNavigation';
import { resolveSelectionRoute, type RunSelectionRouteInput } from '~/services/workspace/workspaceNavigationService';

const emit = defineEmits<{ (event: 'run-chosen'): void }>();

const { isWorkspacesActive } = useShellPrimaryNavigation();
const route = useRoute();
const router = useRouter();

const isCurrentRoute = (target: RouteLocationRaw): boolean => {
  if (typeof target === 'string') return route.path === target && Object.keys(route.query).length === 0;
  const location = target as { path?: string; query?: Record<string, unknown> };
  const query = location.query ?? {};
  return route.path === location.path
    && Object.keys(route.query).length === Object.keys(query).length
    && Object.entries(query).every(([key, value]) => route.query[key] === value);
};

// Standalone agent runs open in the chat view; team runs in the workspace Team view. Over the content (narrow), a
// chosen run closes the panel, also when it is the run already shown.
const onRunSelected = async (selection: RunSelectionRouteInput): Promise<void> => {
  emit('run-chosen');
  const target = resolveSelectionRoute(selection);
  if (isCurrentRoute(target)) return;
  try {
    await router.push(target);
  } catch (error) {
    console.error('LeftRunsPanel navigation error:', error);
  }
};
</script>

<style scoped>
/* runs-side-panel-775 (design change): at the top of its own panel, the run section's header has no top rule; the rule
   separated it from the menu above it, which is now beside it. */
.left-runs-panel :deep(.workspace-history-panel > :first-child) {
  border-top-width: 0;
}
</style>
