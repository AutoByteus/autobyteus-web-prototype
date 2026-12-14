import { useRunHistorySectionLoad as useSourceRunHistorySectionLoad } from '~/prototype/run-section/sourceRunHistorySectionLoad'
import { useRunHistorySectionLoad as usePhoneRunHistorySectionLoad } from '~/prototype/run-section/phoneRunHistorySectionLoad'

export { RUN_HISTORY_REFRESH_INTERVAL_MS } from '~/prototype/run-section/sourceRunHistorySectionLoad'

/**
 * run-section-baseline-refresh-775: the desktop run section loads its history with the source's own code
 * (`prototype/run-section/sourceRunHistorySectionLoad.ts`, byte-identical to 2102e534b9), answered by the synthetic run
 * world (`prototype/run-section/runSectionWorld.mjs`). The phone shell keeps its accepted stand-in (its pin).
 */
export const useRunHistorySectionLoad = (options: { window: () => number | null; polling: () => boolean }) =>
  (typeof window !== 'undefined' && window.location.pathname.startsWith('/mobile')
    ? usePhoneRunHistorySectionLoad(options)
    : useSourceRunHistorySectionLoad(options))
