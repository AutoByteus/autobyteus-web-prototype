// application-full-mode-exit-732 (design, DEC-013): open a run an application started in the normal run view.
// It uses the run list's own opening (runHistory.openRun); the run view then shows it read-only
// (ApplicationOwnedRunNotice). Leaving full mode this way keeps the application running (REQ-002).
import { useRunHistoryStore } from '~/stores/runHistoryStore'

export const useApplicationAgentRunOpening = () => {
  const runHistoryStore = useRunHistoryStore()
  const openRun = async (runId: string): Promise<void> => {
    await navigateTo('/workspace')
    try {
      await runHistoryStore.openRun(runId)
    } catch (error) {
      console.error('Failed to open the application run:', error)
    }
  }
  return { openRun }
}
