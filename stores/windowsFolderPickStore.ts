// windows-own-desktop-792 (design, DEC-017, REQ-B12): the folder picker of the Windows app. AutoByteus runs in its own
// Linux, which sees only AutoByteus-Shared and the Shared folders list, so a picked folder is used only when it is one of
// those or inside one; any other folder is refused with a line that says to share it first, and a link to that list.
// Every picker of the window goes through it (workspace, application, skill source, integration import), because they
// all ask the desktop's folder dialog (`electronAPI.showFolderDialog`, wrapped in plugins/12.windows-folder-pick).
// The system picker itself is the design-only stand-in (SystemFolderPicker), here with the Windows PC's folders; the
// refusal shows the Windows path in full (windows-sr014-792). The production picker gives the Linux path to AutoByteus (C-W3).
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { SHARED_ROOT, useWindowsPaths } from '~/prototype/shared-folders/sharedFoldersWorld'
import { useSharedFoldersStore } from '~/stores/sharedFoldersStore'

export type FolderDialogResult = { canceled: boolean; path: string | null }

const inside = (path: string, root: string) => path === root || path.startsWith(`${root}/`)

export const useWindowsFolderPickStore = defineStore('windowsFolderPick', () => {
  useWindowsPaths()
  /** `picking`: the system picker is open; `refused`: AutoByteus's own line about a folder that is not shared. */
  const step = ref<'idle' | 'picking' | 'refused'>('idle')
  const refusedPath = ref<string | null>(null)
  let settle: ((result: FolderDialogResult) => void) | null = null

  const finish = (result: FolderDialogResult) => {
    step.value = 'idle'
    refusedPath.value = null
    const done = settle
    settle = null
    done?.(result)
  }

  /** A shared folder: AutoByteus-Shared, a folder in the list (not missing), or a folder inside one of them. */
  const isShared = (path: string) => inside(path, SHARED_ROOT)
    || useSharedFoldersStore().added.some((folder) => !folder.missing && inside(path, folder.path))

  function request(): Promise<FolderDialogResult> {
    if (settle) finish({ canceled: true, path: null })
    step.value = 'picking'
    return new Promise((resolve) => { settle = resolve })
  }

  function picked(path: string | null) {
    if (!path) { finish({ canceled: true, path: null }); return }
    if (isShared(path)) { finish({ canceled: false, path }); return }
    refusedPath.value = path
    step.value = 'refused'
  }

  /** Choose another folder: the system picker opens again for the same request. */
  function again() {
    refusedPath.value = null
    step.value = 'picking'
  }

  const cancel = () => finish({ canceled: true, path: null })

  return { step, refusedPath, request, picked, again, cancel }
})
