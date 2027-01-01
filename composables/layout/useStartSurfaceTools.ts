import { computed, ref, watch, type ComputedRef, type InjectionKey, type Ref } from 'vue'
import { useRightPanel } from '~/composables/useRightPanel'
import { insideBuilder } from '~/utils/builderRuns'
import { knownRunWorkspaceOf } from '~/services/workspace/runWorkspaceChoice'
import type { RunWorkspaceChoice } from '~/types/runSettings/RunWorkspaceChoice'
import type { WorkspaceMetadata } from '~/types/workspace/WorkspaceMetadata'

/**
 * REQ-020: the start surfaces (New chat, the Org launch page) keep the right tools (Files,
 * Terminal, …) behind one small icon. Closed until opened; the choice is remembered, holds across
 * switches, and opening also opens the shared panel, so a run started from the page keeps it.
 */
const readStored = (key: string, first: boolean): boolean => {
  try { return first ? localStorage.getItem(key) !== '0' : localStorage.getItem(key) === '1' } catch { return first }
}
/** The main pages of the Agent Builder (evaluations-927, design) and the App Builder (autobyteus-1083) keep their own choice, and are open at first (REQ-018). */
export type StartToolsOf = 'chat' | 'builder' | 'apps'
const KEYS: Record<StartToolsOf, string> = { chat: 'autobyteus.chat.startToolsOpen', builder: 'autobyteus.agentBuilder.toolsOpen', apps: 'autobyteus.appBuilder.toolsOpen' }
const stored: Record<StartToolsOf, Ref<boolean>> = { chat: ref(readStored(KEYS.chat, false)), builder: ref(readStored(KEYS.builder, true)), apps: ref(readStored(KEYS.apps, true)) }

export function useStartSurfaceTools(of: StartToolsOf = 'chat') {
  const { isRightPanelVisible, setRightPanelVisible } = useRightPanel()
  const startToolsOpen = stored[of]
  const writeStored = (open: boolean) => {
    startToolsOpen.value = open
    try { localStorage.setItem(KEYS[of], open ? '1' : '0') } catch { /* private mode */ }
  }
  const toolsOpen = computed(() => startToolsOpen.value && isRightPanelVisible.value)
  // The panel's own close button hides the shared panel; the start surface remembers it closed.
  watch(isRightPanelVisible, (visible) => { if (!visible && startToolsOpen.value && (insideBuilder.value ?? 'chat') === of) writeStored(false) })
  const openTools = () => {
    writeStored(true)
    setRightPanelVisible(true)
  }
  const closeTools = () => writeStored(false)
  return { toolsOpen, startToolsOpen, writeStored, openTools, closeTools }
}

/** The workspace Files and Terminal use on a start surface: the one chosen there. */
export type StartSurfaceWorkspace = Readonly<{ workspaceId: string | null; workspaceMetadata: WorkspaceMetadata | null }>
export const START_SURFACE_WORKSPACE: InjectionKey<ComputedRef<StartSurfaceWorkspace | null>> = Symbol('startSurfaceWorkspace')

/** Read-only: a typed folder that is not a known workspace yet has no files to show. */
export const startSurfaceWorkspaceOf = (choice: RunWorkspaceChoice | null | undefined): StartSurfaceWorkspace =>
  knownRunWorkspaceOf(choice)

/** What a start surface knows of the tools beside it (evaluations-927, design). */
export interface StartSurfaceSide {
  /** What the docked tools take from the window; 0 when they are not beside the page. */
  width: Ref<number>
  /** There is no room beside the page: the tools open over it. */
  over: Ref<boolean>
  /** They are open over the page now. */
  drawer: Ref<boolean>
  open: () => void
  closeDrawer: () => void
}
export const START_SURFACE_SIDE: InjectionKey<StartSurfaceSide> = Symbol('startSurfaceSide')
