// application-header-and-links-749: the actions of AutoByteus's controls for the application on screen. The bar above the
// application is gone (founder: one header, the application's own); the same actions now sit in the application's
// navigation row and its strip tile. Full screen has no AutoByteus control at all (founder round 2: Esc leaves it, and
// everything else is in the normal view). One place runs them.
import { nextTick } from 'vue'
import { useAppLayoutStore } from '~/stores/appLayoutStore'
import { useApplicationRunsStore } from '~/stores/applicationRunsStore'

export type ApplicationControlAction = 'activity' | 'configure' | 'reload' | 'stop' | 'fullScreen'

/** The application's page gets focus when Full screen starts, so the keyboard stays in the application. */
const focusApplicationPage = (id: string): void => {
  void nextTick(() => {
    document.querySelector<HTMLIFrameElement>(`[data-kept-application-id="${id}"] iframe`)?.focus()
  })
}

export function useApplicationControls() {
  const runs = useApplicationRunsStore()
  const appLayoutStore = useAppLayoutStore()
  const run = (id: string, action: ApplicationControlAction): void => {
    // In a narrow window the controls are in the navigation drawer; it closes so the result (a side panel, Full screen,
    // the Stop dialog) is in view.
    appLayoutStore.closeMobileMenu()
    if (action === 'activity') runs.sidePanel = 'activity'
    else if (action === 'configure') runs.sidePanel = 'configure'
    else if (action === 'reload') runs.reloadPage(id)
    else if (action === 'stop') runs.askStop(id)
    else {
      // Full screen is the screen's own full screen (founder rounds 1-2): the application alone on the whole screen, and
      // Esc, the screen's own way out, always leaves it, even with focus in the application's page. AutoByteus puts no
      // control over it. If the screen refuses full screen, nothing changes (a full window without a way out is worse).
      const request = document.documentElement.requestFullscreen?.()
      if (!request) return
      void request.then(() => { runs.setFullScreen(true); focusApplicationPage(id) }).catch(() => undefined)
    }
  }
  return { run }
}
