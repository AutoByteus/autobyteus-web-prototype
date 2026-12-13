// windows-own-desktop-792 (design, DEC-017): in the Windows app, the desktop's folder dialog keeps only shared folders
// (stores/windowsFolderPickStore.ts). Every picker of the window asks this one dialog, so each gets the same refusal.
import { isWindowsAppFrame } from '~/prototype/windows-pc/windowsPcWorld'
import { useWindowsFolderPickStore } from '~/stores/windowsFolderPickStore'

export default defineNuxtPlugin(() => {
  if (!isWindowsAppFrame() || !window.electronAPI) return
  window.electronAPI.showFolderDialog = () => useWindowsFolderPickStore().request()
})
