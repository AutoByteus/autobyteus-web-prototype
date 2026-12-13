/**
 * switch-model-settings-820 (design): a switch made on another screen reaches this one, as the node's change report does
 * (autobyteus-820 REQ-001: every holder of the run's launch hears that it changed).
 *
 * The node is simulated per browser tab, so the reference carries the switch between tabs of the same browser: a
 * "Switch and continue" in one tab (the desktop page or the phone page, /mobile) is heard by every other open tab. The
 * desktop example runs and their phone twins (`mx-tf-…`) are the same runs on the node. Nothing here is visible: the
 * change under review is triggered by the real card in the other tab.
 */
import { DESKTOP_RUN_IDS, PHONE_RUN_PREFIX, phoneRunIdOf, type Launch } from './turnFailureFixture'

const CHANNEL_KEY = 'autobyteus.design.runSwitched'

export type SwitchReport = { runId: string; from: Launch; to: Launch; continued: boolean; at: number }

/** The run's id on both screens (the desktop's example run and its phone twin). */
export const sameRunIds = (runId: string): string[] => {
  const desktop = runId.startsWith(PHONE_RUN_PREFIX) ? runId.replace(PHONE_RUN_PREFIX, 'run-tf-') : runId
  return DESKTOP_RUN_IDS.includes(desktop) ? [desktop, phoneRunIdOf(desktop)] : [runId]
}

/** Tells the other tabs that the node switched this run. */
export const reportSwitch = (report: Omit<SwitchReport, 'at'>): void => {
  try { localStorage.setItem(CHANNEL_KEY, JSON.stringify({ ...report, at: Date.now() })) } catch { /* no storage */ }
}

/** Hears the other tabs' switches. */
export const onSwitchElsewhere = (apply: (report: SwitchReport) => void): void => {
  window.addEventListener('storage', (event) => {
    if (event.key !== CHANNEL_KEY || !event.newValue) return
    try { apply(JSON.parse(event.newValue) as SwitchReport) } catch { /* ignore */ }
  })
}
