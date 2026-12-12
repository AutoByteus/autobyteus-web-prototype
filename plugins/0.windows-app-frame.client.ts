// windows-first-run-792 (design): inside a simulated computer, the app window is an iframe: `autobyteus-windows-app` on the
// Windows PC, `autobyteus-desktop-app` on the Mac and Linux desktops (round 2). It is the desktop app's own window (context
// electron_internal), without changing the starting state of any other tab: the starting-state keys are answered for this
// frame only. A fresh Windows setup starts with no runs ("empty"); a computer set up earlier shows the usual example data.
// `hostOs` and `computerEngine` tell the simulated node which computer it runs on and whether its Computer Engine is on.
import { APP_FRAME_NAME, readPcState } from '~/prototype/windows-pc/windowsPcWorld'
import { DESKTOP_FRAME_NAME, readHostState } from '~/prototype/computers/hostComputer'

export default defineNuxtPlugin({
  name: 'windows-app-frame',
  enforce: 'pre',
  setup() {
    const windows = window.name === APP_FRAME_NAME
    const desktop = window.name === DESKTOP_FRAME_NAME
    if (!windows && !desktop) return
    const original = Storage.prototype.getItem
    Storage.prototype.getItem = function getItem(this: Storage, key: string) {
      if (this === window.localStorage) {
        if (key === 'autobyteus.prototype.context') return 'electron_internal'
        if (key === 'autobyteus.prototype.scenario') return windows && readPcState()?.freshInstall ? 'empty' : 'populated'
        if (key === 'autobyteus.prototype.hostOs') return windows ? 'windows' : readHostState()?.os ?? 'mac'
        if (key === 'autobyteus.prototype.computerEngine') return windows ? '' : readHostState()?.engine ?? ''
      }
      return original.call(this, key)
    }
  },
})
