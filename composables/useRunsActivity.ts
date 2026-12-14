import { computed } from 'vue';
import { useRunHistoryStore } from '~/stores/runHistoryStore';
import { AgentStatus } from '~/types/agent/AgentStatus';

/**
 * runs-side-panel-775 (DEC-003): what the Runs button shows while the runs panel is closed. Counts the listed runs'
 * own states, the same states the rows show: Running, and Error. No "waiting for you" (no such run state).
 */
export function useRunsActivity() {
  const runHistory = useRunHistoryStore();

  const statuses = computed<string[]>(() => runHistory.workspaceGroups.flatMap((workspace) =>
    workspace.agentDefinitions.flatMap((agent) => agent.runs.map((run) => String(run.status ?? '')))));

  const runningCount = computed(() => statuses.value.filter((status) => status === AgentStatus.Running).length);
  const failedCount = computed(() => statuses.value.filter((status) => status === AgentStatus.Error).length);

  return { runningCount, failedCount };
}
