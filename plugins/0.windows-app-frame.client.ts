// windows-first-run-792 (design): inside a simulated computer, the app window is an iframe: `autobyteus-windows-app` on the
// Windows PC, `autobyteus-desktop-app` on the Mac and Linux desktops (round 2). It is the desktop app's own window (context
// electron_internal), without changing the starting state of any other tab: the starting-state keys are answered for this
// frame only. A fresh Windows setup starts with no runs ("empty") and an empty Shared folders list; a computer set up
// earlier shows the usual example data. On Windows the app runs in Your AutoByteus, so the Computer Engine is the Windows
// one of shared-folders-808 (`computerEngine: windows`, "Needed on Windows") and the Computers list starts with the Your
// AutoByteus row (`managedComputers: windows`). On the Mac and Linux, `hostOs` and `computerEngine` come from the desktop.
import { APP_FRAME_NAME, readPcState, windowsNodeFrameEntry, wslNetworkingOf } from '~/prototype/windows-pc/windowsPcWorld'
import { DESKTOP_FRAME_NAME, readHostState } from '~/prototype/computers/hostComputer'

export default defineNuxtPlugin({
  name: 'windows-app-frame',
  enforce: 'pre',
  setup() {
    // windows-sr014-792: a window of the Windows app on another node (Nodes → Open) is the desktop's external window,
    // bound to that node's entry; it runs on the same Windows PC.
    const nodeEntry = windowsNodeFrameEntry()
    const windows = window.name === APP_FRAME_NAME || nodeEntry !== null
    const desktop = window.name === DESKTOP_FRAME_NAME
    if (!windows && !desktop) return
    const original = Storage.prototype.getItem
    Storage.prototype.getItem = function getItem(this: Storage, key: string) {
      if (this === window.localStorage) {
        if (key === 'autobyteus.prototype.context') return nodeEntry ? 'electron_external' : 'electron_internal'
        if (key === 'autobyteus.prototype.windowEntry' && nodeEntry) return nodeEntry
        // windows-sr014-792 (DEC-020): a technical user's PC also runs a Docker node ("docker", Docker 8001 on this PC).
        if (key === 'autobyteus.prototype.scenario') return windows && readPcState()?.freshInstall ? 'empty' : windows && readPcState()?.dockerNode ? 'nodes_user' : 'populated'
        if (windows) {
          if (key === 'autobyteus.prototype.hostOs') return ''
          if (key === 'autobyteus.prototype.computerEngine') return 'windows'
          if (key === 'autobyteus.prototype.managedComputers') return 'windows'
          // windows-sr014-792 (DS-B12): the networking WSL runs in; mirrored reports the PC's Wi-Fi, not allowed yet.
          if (key === 'autobyteus.prototype.wslNetworking') return wslNetworkingOf(readPcState())
          if (key === 'autobyteus.prototype.phonePairing') return 'wifi_ask'
          if (key === 'autobyteus.prototype.sharedFolders') return readPcState()?.freshInstall ? 'empty' : ''
          // windows-own-desktop-792 (DEC-018): Your AutoByteus has its own desktop (the node desktop), as a Docker node does.
          if (key === 'autobyteus.prototype.computers') return readPcState()?.freshInstall ? 'windows_own' : 'windows_own_computer'
        } else {
          if (key === 'autobyteus.prototype.hostOs') return readHostState()?.os ?? 'mac'
          if (key === 'autobyteus.prototype.computerEngine') return readHostState()?.engine ?? ''
          if (key === 'autobyteus.prototype.managedComputers') return ''
        }
      }
      return original.call(this, key)
    }
  },
})
