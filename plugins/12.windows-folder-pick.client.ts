// windows-own-desktop-792 (design, DEC-017): in the Windows app, the desktop's folder dialog keeps only shared folders
// (stores/windowsFolderPickStore.ts). Every picker of the window asks this one dialog, so each gets the same refusal.
// windows-sr014-792 (B.12 item 5): only in the Windows app's own window (Your AutoByteus); a window on another node keeps
// today's dialog. Nodes → Open opens such a window on the simulated PC (pages/windows/pc.vue).
import { isWindowsAppFrame, pcBridge, readPcState, windowsNodeFrameEntry } from '~/prototype/windows-pc/windowsPcWorld'
import { useManagedComputersStore } from '~/stores/managedComputersStore'
import { useNodeStore } from '~/stores/nodeStore'
import { useWindowsFolderPickStore } from '~/stores/windowsFolderPickStore'

export default defineNuxtPlugin(() => {
  const api = window.electronAPI
  if (!api || (!isWindowsAppFrame() && windowsNodeFrameEntry() === null)) return
  const todays = api.showFolderDialog.bind(api)
  api.showFolderDialog = () => (useManagedComputersStore().yourAutoByteusWindow ? useWindowsFolderPickStore().request() : todays())
  api.openNodeWindow = async (entryId: string) => {
    const name = useNodeStore().getEntryById(entryId)?.name ?? entryId
    pcBridge()?.openNodeWindow(entryId, name)
    return { windowId: 2, created: true }
  }
  // windows-sr014-792 (DS-B12, C-W5): what .wslconfig asks for (`your-autobyteus:get-info`), and Restart WSL and
  // AutoByteus (`your-autobyteus:restart-wsl`), both answered by the simulated PC. `wslRestartTried` stands in for the
  // desktop remembering that it restarted WSL for mirrored networking.
  const extra = api as unknown as Record<string, unknown>
  extra.getYourAutoByteusInfo = async () => {
    const pc = readPcState()
    return { version: pc?.version ?? '', drive: pc?.drive ?? '', diskBytes: 9_200_000_000, wslNetworkingRequested: pc?.wslNetworkingRequested ?? 'nat', wslRestartTried: !!pc?.wslRestartTried }
  }
  extra.restartWsl = async () => {
    await pcBridge()?.restartWsl()
    return { ok: true }
  }
})
