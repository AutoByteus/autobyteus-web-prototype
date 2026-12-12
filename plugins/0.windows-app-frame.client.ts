// windows-first-run-792 (design): inside the simulated Windows PC, the app window is an iframe named
// `autobyteus-windows-app`. It is the desktop app's own window (context electron_internal), without changing the
// starting state of any other tab: the two starting-state keys are answered for this frame only. A fresh setup starts
// with no runs ("empty"); a PC set up earlier shows the usual example data ("populated").
import { APP_FRAME_NAME, readPcState } from '~/prototype/windows-pc/windowsPcWorld'

export default defineNuxtPlugin({
  name: 'windows-app-frame',
  enforce: 'pre',
  setup() {
    if (window.name !== APP_FRAME_NAME) return
    const original = Storage.prototype.getItem
    Storage.prototype.getItem = function getItem(this: Storage, key: string) {
      if (this === window.localStorage) {
        if (key === 'autobyteus.prototype.context') return 'electron_internal'
        if (key === 'autobyteus.prototype.scenario') return readPcState()?.freshInstall ? 'empty' : 'populated'
      }
      return original.call(this, key)
    }
  },
})
