import {
  computed,
  inject,
  type ComputedRef,
  type InjectionKey,
  type Ref,
} from 'vue'
import { useLeftPanel } from '~/composables/useLeftPanel'
import { useRightPanel } from '~/composables/useRightPanel'
import { useRunsPanel } from '~/composables/useRunsPanel'
import { useResponsiveElementRect } from '~/composables/layout/useResponsiveElementRect'
import {
  LEFT_MENU_NAMES_WIDTH_PX,
  LEFT_PANEL_RESIZE_HANDLE_WIDTH_PX,
  LEFT_PANEL_STRIP_WIDTH_PX,
  resolveResponsiveWorkspaceShellState,
  type ResponsiveWorkspaceShellState,
} from '~/utils/layout/responsiveLayoutPolicy'

export type ResponsiveWorkspaceShellStateRef = Readonly<Ref<ResponsiveWorkspaceShellState>>

export const RESPONSIVE_WORKSPACE_SHELL_KEY: InjectionKey<ResponsiveWorkspaceShellStateRef> =
  Symbol('responsiveWorkspaceShell')

export function useResponsiveWorkspaceShell(): {
  responsiveWorkspaceShellState: ComputedRef<ResponsiveWorkspaceShellState>
} {
  const { rect: viewportRect } = useResponsiveElementRect()
  const { isLeftPanelVisible, leftPanelWidth } = useLeftPanel()
  const { isRightPanelVisible, preferredRightPanelWidth, rightPanelResizeIntent } = useRightPanel()
  const { runsPanelOpen, menuVariant } = useRunsPanel()
  // runs-side-panel-775: menu (icons beside the open panel, else names) plus the open runs panel; the policy adds the
  // width handle for a docked left side.
  const leftColumnsWidth = computed(() => {
    const menu = runsPanelOpen.value && menuVariant.value === 'icons' ? LEFT_PANEL_STRIP_WIDTH_PX : LEFT_MENU_NAMES_WIDTH_PX
    return runsPanelOpen.value ? menu + leftPanelWidth.value : menu - LEFT_PANEL_RESIZE_HANDLE_WIDTH_PX
  })

  const responsiveWorkspaceShellState = computed(() => resolveResponsiveWorkspaceShellState({
    viewportWidth: viewportRect.value.width,
    viewportHeight: viewportRect.value.height,
    leftPanelPreference: isLeftPanelVisible.value ? 'visible' : 'hidden-by-user',
    leftPanelPreferredWidth: leftPanelWidth.value,
    leftColumnsWidth: leftColumnsWidth.value,
    rightPanelPreference: isRightPanelVisible.value ? 'visible' : 'hidden-by-user',
    rightPanelPreferredWidth: preferredRightPanelWidth.value,
    rightPanelResizeIntent: rightPanelResizeIntent.value,
  }))

  return {
    responsiveWorkspaceShellState,
  }
}

export function useResponsiveWorkspaceShellState(): ResponsiveWorkspaceShellStateRef {
  const responsiveWorkspaceShellState = inject(RESPONSIVE_WORKSPACE_SHELL_KEY)

  if (!responsiveWorkspaceShellState) {
    throw new Error('useResponsiveWorkspaceShellState must be used below the default layout provider')
  }

  return responsiveWorkspaceShellState
}
