<template>
  <div class="isolate flex h-screen h-[100dvh] flex-col">
    <div class="relative flex flex-1 flex-row overflow-hidden">
      <!-- runs-side-panel-775: the left side is two columns. The menu is always there (REQ-001): full names, or the icon
           menu beside the open runs panel and in narrow windows (DEC-002, DEC-005). The runs panel sits beside the menu
           (docked) or, in a narrow window, opens over the content. -->
      <template v-if="!isApplicationImmersive">
        <LeftSidebarStrip v-if="showMenuIcons" :narrow="leftNarrow" />
        <AppLeftPanel v-else />

        <template v-if="showRunsDocked">
          <aside
            data-test="left-runs-panel"
            class="flex h-full flex-shrink-0 flex-col bg-white"
            :style="{ width: `${leftPanelWidth}px` }"
          >
            <div class="min-h-0 flex-1 overflow-hidden">
              <LeftRunsPanel />
            </div>
          </aside>
          <div class="left-panel-drag-handle" data-test="left-runs-panel-resize-handle" @mousedown="initDragLeftPanel"></div>
        </template>

        <div
          v-if="showRunsDrawer"
          data-test="left-runs-drawer-backdrop"
          class="fixed inset-y-0 right-0 left-[50px] bg-black/30"
          :style="{ zIndex: runsDrawerBackdropZIndex }"
          aria-hidden="true"
          @click="closeRunsDrawer"
        ></div>
        <aside
          v-if="showRunsDrawer"
          ref="runsDrawerRef"
          role="dialog"
          :aria-modal="runsDrawerIsTopmost ? 'true' : undefined"
          :aria-label="$t('shell.runsPanel.button')"
          tabindex="-1"
          data-test="left-runs-drawer"
          class="fixed inset-y-0 left-[50px] flex flex-col bg-white shadow-2xl outline-none"
          :style="{ width: `min(${leftPanelWidth}px, calc(100vw - 50px))`, zIndex: runsDrawerZIndex }"
        >
          <div class="min-h-0 flex-1 overflow-hidden">
            <LeftRunsPanel @run-chosen="closeRunsDrawer" />
          </div>
        </aside>
      </template>

      <main :class="mainContentClasses">
        <slot></slot>
        <!-- application-full-mode-exit-732: the entered application and the kept application pages live here, over the
             routed page in the main area, beside the navigation (founder round 3); Full screen hides the navigation. -->
        <ClientOnly><ApplicationFullModeHost /></ClientOnly>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import AppLeftPanel from '@/components/AppLeftPanel.vue'
import LeftSidebarStrip from '~/components/layout/LeftSidebarStrip.vue'
import LeftRunsPanel from '~/components/layout/LeftRunsPanel.vue'
import ApplicationFullModeHost from '~/components/applications/fullMode/ApplicationFullModeHost.vue'
import { computed, provide, ref, watch } from 'vue'
import { useAppLayoutStore } from '~/stores/appLayoutStore'
import { useApplicationRunsStore } from '~/stores/applicationRunsStore'
import { useRoute } from 'vue-router'
import { useLeftPanel } from '~/composables/useLeftPanel'
import { useRunsPanel } from '~/composables/useRunsPanel'
import { useAccessibleDrawer } from '~/composables/useAccessibleDrawer'
import {
  RESPONSIVE_WORKSPACE_SHELL_KEY,
  useResponsiveWorkspaceShell,
} from '~/composables/layout/useResponsiveWorkspaceShell'

const appLayoutStore = useAppLayoutStore()
const route = useRoute()
const { initDragLeftPanel, leftPanelWidth } = useLeftPanel()
const { runsPanelOpen, runsDrawerOpen, menuShowsIcons, closeRunsDrawer } = useRunsPanel()
const runsDrawerRef = ref<HTMLElement | null>(null)
const { responsiveWorkspaceShellState } = useResponsiveWorkspaceShell()
provide(RESPONSIVE_WORKSPACE_SHELL_KEY, responsiveWorkspaceShellState)

// application-full-mode-exit-732 (founder round 3): an entered application stays beside the AutoByteus navigation; only
// Full screen hides it, and the bar above the application is then the way back.
const applicationRuns = useApplicationRunsStore()
const isApplicationImmersive = computed(
  () => appLayoutStore.hostShellPresentation === 'application_immersive'
    || (applicationRuns.frontId !== null && applicationRuns.fullScreen),
)

// runs-side-panel-775: one capacity authority decides whether the left side docks; when it cannot (a narrow window),
// the menu is the icon menu and the runs panel opens over the content (DEC-005).
const leftNarrow = computed(() => responsiveWorkspaceShellState.value.leftPanel.presentation === 'strip')
const showMenuIcons = computed(() => leftNarrow.value || menuShowsIcons.value)
const showRunsDocked = computed(() => !leftNarrow.value && runsPanelOpen.value)
const showRunsDrawer = computed(() => !isApplicationImmersive.value && leftNarrow.value && runsDrawerOpen.value)

const { drawerLayer: runsDrawerLayer } = useAccessibleDrawer({
  isOpen: showRunsDrawer,
  drawerRef: runsDrawerRef,
  onRequestClose: () => closeRunsDrawer(),
  returnFocusTarget: () => document.querySelector<HTMLElement>('[data-test="workspace-left-navigation-strip"] [data-test="left-menu-runs"]'),
})
const runsDrawerBackdropZIndex = runsDrawerLayer.backdropZIndex
const runsDrawerZIndex = runsDrawerLayer.drawerZIndex
const runsDrawerIsTopmost = runsDrawerLayer.isTopmost

const mainContentClasses = computed(() => [
  // Keep the main content shrink-safe; only transient drawers/backdrops use
  // the root overlay layer while closed strips remain normal flow items.
  'relative flex-1 min-w-0 overflow-hidden w-full',
  isApplicationImmersive.value ? 'bg-slate-950' : 'bg-blue-50',
])

watch(
  () => route.fullPath,
  () => {
    appLayoutStore.closeMobileMenu()
    closeRunsDrawer()
  },
)

watch(
  isApplicationImmersive,
  (immersive) => {
    if (immersive) {
      appLayoutStore.closeMobileMenu()
      closeRunsDrawer()
    }
  },
  { immediate: true },
)

watch(leftNarrow, (narrow) => {
  if (!narrow) closeRunsDrawer()
})
</script>

<style>
html, body, #__nuxt {
  height: 100%;
}

.left-panel-drag-handle {
  width: 6px;
  background-color: #d1d5db;
  cursor: col-resize;
  transition: background-color 0.2s ease;
  position: relative;
  z-index: 10;
  margin-left: -3px;
}

.left-panel-drag-handle:hover {
  background-color: #9ca3af;
}

.left-panel-drag-handle:active {
  background-color: #6b7280;
}
</style>
