<template>
  <div id="app">
    <AppLocalizationGate>
      <!-- Conditionally display server status overlays in Electron environment -->
      <!-- windows-first-run-792 (design): the Windows app shows its own setup and start screen instead. -->
      <WindowsSetup v-if="isWindowsApp" />
      <template v-else-if="isEmbeddedWindow">
        <ServerLoading />
        <ServerShutdown />
      </template>

      <NotificationCenter v-if="showsNotifications" />
      <UiErrorPanel v-if="config.public.showDebugErrorPanel" />
      <ToastContainer />
      <SkillNameConflictDialog />

      <!-- windows-own-desktop-792 (design): the Windows app's folder picker keeps only shared folders. -->
      <WindowsFolderPick v-if="isWindowsApp" />

      <NuxtLayout v-if="isAppReady">
        <NuxtPage />
      </NuxtLayout>
    </AppLocalizationGate>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useServerStore } from '~/stores/serverStore'
import { useWindowNodeContextStore } from '~/stores/windowNodeContextStore'
import ServerLoading from '~/components/server/ServerLoading.vue'
import ServerShutdown from '~/components/server/ServerShutdown.vue'
import WindowsSetup from '~/components/server/WindowsSetup.vue'
import WindowsFolderPick from '~/components/windows/WindowsFolderPick.vue'
import { useWindowsSetupStore } from '~/stores/windowsSetupStore'
import { isWindowsAppFrame } from '~/prototype/windows-pc/windowsPcWorld'
import AppLocalizationGate from '~/components/app/AppLocalizationGate.vue'
import NotificationCenter from '~/components/notifications/NotificationCenter.vue'
import UiErrorPanel from '~/components/ui/UiErrorPanel.vue'
import ToastContainer from '~/components/common/ToastContainer.vue'
import SkillNameConflictDialog from '~/components/skills/SkillNameConflictDialog.vue'
import { ServerStatus } from '~/types/serverStatus'
import { useAgentPackageDefinitionChangeFeed } from '~/composables/agentPackages/useAgentPackageDefinitionChangeFeed'
import { useUpdateNotificationChangeFeed } from '~/composables/notifications/useUpdateNotificationChangeFeed'
import { isFeatureAvailableInRuntime } from '~/utils/mobileFeatureGates'

const config = useRuntimeConfig()
const serverStore = useServerStore()
const windowNodeContextStore = useWindowNodeContextStore()
const isEmbeddedWindow = computed(() => windowNodeContextStore.isEmbeddedWindow)
// windows-first-run-792 (design): in the Windows app, AutoByteus is ready when its own Linux answers (setup done, started).
const isWindowsApp = isWindowsAppFrame()
const windowsSetup = useWindowsSetupStore()
const isAppReady = computed(() =>
  (!isEmbeddedWindow.value || serverStore.status === ServerStatus.RUNNING)
  // windows-sr014-792: Restart WSL and AutoByteus covers the page and keeps it, so the user returns to where they were.
  && (!isWindowsApp || windowsSetup.isReady || windowsSetup.phase === 'restarting_wsl')
)
// Agents, Teams, Orgs, packages and the `@` menus follow agent package definition changes without a page reload.
useAgentPackageDefinitionChangeFeed(isAppReady)
// Update notifications live where Settings does (desktop and browser windows, not the mobile client).
const showsNotifications = computed(() => isFeatureAvailableInRuntime('desktopSettings'))
useUpdateNotificationChangeFeed(computed(() => isAppReady.value && showsNotifications.value))
</script>

<style lang="css">
  @tailwind base;
  @tailwind components;
  @tailwind utilities;
  #app {
    @apply min-h-screen font-sans;
  }
</style>
