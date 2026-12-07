// application-header-and-links-749: the actions of AutoByteus's controls for the application on screen. The bar above the
// application is gone (founder: one header, the application's own); the same actions now sit in the application's
// navigation row, its strip tile and, in Full screen, the strip at the window's top edge. One place runs them.
import { nextTick } from 'vue'
import { useAppLayoutStore } from '~/stores/appLayoutStore'
import { useApplicationRunsStore } from '~/stores/applicationRunsStore'

export type ApplicationControlAction = 'activity' | 'configure' | 'reload' | 'stop' | 'fullScreen' | 'exitFullScreen' | 'back'

/** The element that gets focus back when Full screen ends (the Full screen button in the row, or the strip tile). */
const focusFullScreenReturn = (): void => {
  void nextTick(() => {
    const target = document.querySelector<HTMLElement>('[data-full-screen-return]')
    target?.focus()
  })
}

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
    else if (action === 'fullScreen') {
      // Round 2 (founder: "after maximize how do i get out?"): Full screen is the screen's own full screen, so the
      // pointer stops at the screen's top edge (the strip) and Esc always leaves it, even with focus in the page. If the
      // window refuses it, the application still fills the window.
      void document.documentElement.requestFullscreen?.().catch(() => undefined)
      runs.setFullScreen(true)
      focusApplicationPage(id)
    }
    else if (action === 'exitFullScreen') { runs.setFullScreen(false); focusFullScreenReturn() }
    else void navigateTo(runs.returnTo)
  }
  return { run }
}
