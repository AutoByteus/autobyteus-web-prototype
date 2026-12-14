import { computed, onMounted } from 'vue';
import type { RunStatusRunRef } from '@autobyteus/collaboration-stream-contracts';
import { useRunHistoryStore } from '~/stores/runHistoryStore';
import { useRunListStore } from '~/stores/runListStore';
import { useHeldRunStates } from '~/composables/useHeldRunStates';
import { displayedRunStatus } from '~/utils/runStatusDisplay';
import { agentOrgRunShowsError, teamRunStatus } from '~/components/workspace/history/workspaceHistoryTeamBranchStatus';
import { AgentStatus } from '~/types/agent/AgentStatus';

const KIND: Record<string, RunStatusRunRef['kind']> = { agent: 'agent', team: 'agent_team', org: 'agent_org' };

/**
 * runs-side-panel-775 (DEC-003): what the Runs button shows while the runs panel is closed. It counts your runs (the Runs
 * view's top-level runs) by the very state their rows show (`RunListRow`): an Agent run's displayed status, a Team run's
 * root status, an Org run's Error or liveness. Running and Error only; no "waiting for you" (no such run state).
 *
 * Design note (U-002 is the architecture's): the reference holds the listed runs on the run-status feed itself while the
 * button is mounted, and reads the history once if nothing has read it yet.
 */
export function useRunsActivity() {
  const runList = useRunListStore();
  const runHistory = useRunHistoryStore();

  useHeldRunStates(() => runList.entries
    .filter((entry) => KIND[entry.kind])
    .map((entry) => ({ kind: KIND[entry.kind], runId: entry.runId }) as RunStatusRunRef));

  onMounted(() => {
    if (runList.entries.length === 0 && !runHistory.loading) void runHistory.fetchTree().catch(() => undefined);
  });

  const shownStates = computed<Array<'running' | 'error' | 'other'>>(() => runList.entries.map((entry: any) => {
    if (entry.kind === 'agent') {
      const status = displayedRunStatus(entry.run?.currentStatus, entry.run?.lastTurnFailed);
      return status === AgentStatus.Running ? 'running' : status === AgentStatus.Error ? 'error' : 'other';
    }
    if (entry.kind === 'team') {
      const status = teamRunStatus(entry.team);
      return status === AgentStatus.Running ? 'running' : status === AgentStatus.Error ? 'error' : 'other';
    }
    if (agentOrgRunShowsError(entry.runId)) return 'error';
    return entry.isActive ? 'running' : 'other';
  }));
  const runningCount = computed(() => shownStates.value.filter((state) => state === 'running').length);
  const failedCount = computed(() => shownStates.value.filter((state) => state === 'error').length);

  return { runningCount, failedCount };
}
