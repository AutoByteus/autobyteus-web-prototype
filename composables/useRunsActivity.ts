import { computed, onMounted } from 'vue';
import type { RunStatusRunRef } from '@autobyteus/collaboration-stream-contracts';
import { useRunHistoryStore } from '~/stores/runHistoryStore';
import { useRunListStore } from '~/stores/runListStore';
import { useRunStatusStore } from '~/stores/runStatusStore';
import { useHeldRunStates } from '~/composables/useHeldRunStates';

const KIND: Record<string, RunStatusRunRef['kind']> = { agent: 'agent', team: 'agent_team', org: 'agent_org' };

/**
 * runs-side-panel-775 (DEC-003): what the Runs button shows while the runs panel is closed. It reads the user's listed
 * runs' own states from the run-status feed, the same states their rows show: Running, and Error (a live Error, or a
 * stopped run whose latest turn failed and is still open). No "waiting for you": no such run state exists.
 *
 * Design note (U-002 is the architecture's): the reference holds the listed runs itself while the button is mounted and
 * reads the history once if nothing has read it yet.
 */
export function useRunsActivity() {
  const runList = useRunListStore();
  const runStatus = useRunStatusStore();
  const runHistory = useRunHistoryStore();

  const refs = computed<RunStatusRunRef[]>(() => runList.entries
    .filter((entry) => KIND[entry.kind])
    .map((entry) => ({ kind: KIND[entry.kind], runId: entry.runId }) as RunStatusRunRef));
  useHeldRunStates(() => refs.value);

  onMounted(() => {
    if (runList.entries.length === 0 && !runHistory.loading) void runHistory.fetchTree().catch(() => undefined);
  });

  const states = computed(() => refs.value.map((ref) => runStatus.runStateOf(ref)).filter(Boolean));
  const runningCount = computed(() => states.value.filter((state) => state!.status === 'running').length);
  const failedCount = computed(() => states.value.filter((state) => state!.status === 'error'
    || (state!.status === 'offline' && state!.lastTurnFailed)).length);

  return { runningCount, failedCount };
}
