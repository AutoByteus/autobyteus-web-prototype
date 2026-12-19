import { useGoToComputer } from '~/composables/useGoToComputer'
import { useManagedComputersStore } from '~/stores/managedComputersStore'

/**
 * Agent Runtimes' "Open its screen" in the Windows app's own window (the source's composable of this name). The design's
 * accepted Computers tab (windows-own-desktop-792) shows Your AutoByteus as its own tile, so this opens that one.
 */
export function useOpenNodeDesktop() {
  const computers = useManagedComputersStore()
  const goToComputer = useGoToComputer()
  return async () => {
    const own = computers.computers.find((computer) => computer.own)
    if (own) await goToComputer({ id: own.id, runId: null })
  }
}
