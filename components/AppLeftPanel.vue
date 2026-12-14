<template>
  <!-- runs-side-panel-775: the menu with full names, in its own column (REQ-001). It never shares its height with the
       runs: the runs live in the runs panel beside it, opened by the Runs button right under Chat (DEC-007). Only the
       menu's own list scrolls, and only when the window is shorter than the whole menu (DEC-006). -->
  <div data-test="left-menu-names" class="flex h-full w-56 flex-col border-r border-gray-200 bg-white text-gray-800">
    <nav
      data-test="app-left-panel-primary-nav"
      class="min-h-0 flex-1 overflow-y-auto px-2 py-3"
      :aria-label="$t('shell.components.AppLeftPanel.primary_navigation')"
    >
      <ul class="space-y-1">
        <template v-for="item in primaryNavItems" :key="item.key">
          <li>
            <div class="relative">
              <button
                type="button"
                class="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
                :class="[
                  item.key === 'chat' ? 'pr-12' : '',
                  isNavRowActive(item.key)
                    ? 'bg-gray-100 text-gray-900'
                    : 'text-gray-700 hover:bg-gray-100',
                ]"
                :data-test="item.key === 'chat' ? 'app-left-panel-chat' : undefined"
                :data-nav-key="item.key"
                @click="navigateToPrimary(item.key)"
              >
                <svg
                  v-if="item.icon === SHELL_NODES_NETWORK_ICON"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="h-4 w-4 flex-shrink-0"
                  aria-hidden="true"
                  data-testid="nodes-network-icon"
                >
                  <rect x="9" y="3" width="6" height="6" rx="1.5" />
                  <rect x="4" y="15" width="6" height="6" rx="1.5" />
                  <rect x="14" y="15" width="6" height="6" rx="1.5" />
                  <path d="M12 9v3" />
                  <path d="M7 15v-1a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1" />
                </svg>
                <Icon v-else :icon="item.icon" class="h-4 w-4 flex-shrink-0" />
                <span class="truncate">{{ t(item.labelKey) }}</span>
              </button>

              <button
                v-if="item.key === 'chat'"
                type="button"
                data-test="app-left-panel-new-chat"
                class="absolute right-1.5 top-1/2 inline-flex -translate-y-1/2 rounded-md p-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                :title="$t('shell.components.AppLeftPanel.new_chat')"
                :aria-label="$t('shell.components.AppLeftPanel.new_chat')"
                :class="isNavRowActive(item.key)
                  ? 'text-gray-500 hover:bg-gray-200 hover:text-gray-700'
                  : 'text-gray-400 hover:bg-gray-100 hover:text-gray-600'"
                @click.stop="startNewChat"
              >
                <Icon icon="heroicons:pencil-square" class="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
              </button>
            </div>

            <!-- Kept New chats with typed text, directly under the Chat row (REQ-002). -->
            <ChatDraftRows v-if="item.key === 'chat'" @open="openChatDraft" />
            <!-- application-full-mode-exit-732: running applications directly under the Applications row (REQ-005). -->
            <RunningApplicationRows v-if="item.key === 'applications'" />
          </li>
          <!-- runs-side-panel-775 (DEC-007): Runs right under Chat (and its Draft rows). -->
          <li v-if="item.key === 'chat'">
            <RunsMenuButton variant="names" :expanded="runsPanelOpen" @toggle="onRunsToggle" />
          </li>
        </template>
      </ul>
    </nav>

    <footer class="flex-shrink-0 bg-white p-2">
      <!-- Waiting updates show as a pill on the right of the Settings row. -->
      <div v-if="showSettingsNavigation" class="flex items-center gap-1.5">
        <button
          type="button"
          class="flex min-w-0 flex-1 items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
          :class="isSettingsActive
            ? 'bg-gray-100 text-gray-900'
            : 'text-gray-700 hover:bg-gray-100'"
          data-nav-key="settings"
          @click="navigateToSettings"
        >
          <Icon icon="heroicons:cog-6-tooth" class="h-4 w-4 flex-shrink-0" />
          <span class="truncate">{{ $t('shell.navigation.settings') }}</span>
        </button>
        <SidebarNotificationsEntry variant="inline" />
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useAgentSelectionStore } from '~/stores/agentSelectionStore';
import { computed, nextTick, onMounted } from 'vue';
import { Icon } from '@iconify/vue';
import { useRoute, useRouter, type RouteLocationRaw } from 'vue-router';
import RunsMenuButton from '~/components/layout/RunsMenuButton.vue';
import { useRunsPanel } from '~/composables/useRunsPanel';
import SidebarNotificationsEntry from '~/components/layout/SidebarNotificationsEntry.vue';
import {
  SHELL_NODES_NETWORK_ICON,
  useShellPrimaryNavigation,
  type ShellPrimaryNavKey,
} from '~/composables/useShellPrimaryNavigation';
import { isFeatureAvailableInRuntime } from '~/utils/mobileFeatureGates';
import { useRunStart } from '~/composables/runSettings/useRunStart';
import { useChatDraftRows } from '~/composables/chat/useChatDraftRows';
import ChatDraftRows from '~/components/chat/ChatDraftRows.vue';
import RunningApplicationRows from '~/components/applications/RunningApplicationRows.vue';
import { useAppLayoutStore } from '~/stores/appLayoutStore';

const { t } = useLocalization();
const {
  primaryNavItems,
  resolvePrimaryRoute,
  isPrimaryNavActive,
  ensurePrimaryNavigationReady,
} = useShellPrimaryNavigation();

const route = useRoute();
const router = useRouter();
// runs-side-panel-775: the Runs button opens the runs panel beside the menu. Opening moves focus into the panel (the
// run section then moves it onto the open run's row); with the icon menu beside the open panel, this menu unmounts.
const { runsPanelOpen, toggleRunsPanel } = useRunsPanel();
const onRunsToggle = (): void => {
  const opening = !runsPanelOpen.value;
  toggleRunsPanel();
  void nextTick(() => {
    const target = opening
      ? document.querySelector<HTMLElement>('[data-test="app-left-panel-run-history"]')
      : document.querySelector<HTMLElement>('[data-test="left-menu-runs"]');
    target?.focus({ preventScroll: true });
  });
};

const runStart = useRunStart();
const { rowSelected } = useChatDraftRows();

// While a Draft row is selected, it (not the Chat row) is the selected row (REQ-003).
const isNavRowActive = (key: ShellPrimaryNavKey): boolean =>
  isPrimaryNavActive(key) && !(key === 'chat' && rowSelected.value);

const isSettingsActive = computed(() => route.path.startsWith('/settings'));
const showSettingsNavigation = computed(() => isFeatureAvailableInRuntime('desktopSettings'));

const pushRoute = async (target: RouteLocationRaw): Promise<void> => {
  try {
    await router.push(target);
  } catch (error) {
    console.error('AppLeftPanel navigation error:', error);
  }
};

// New chat starts only through the start intent (DI-001): a fresh draft, then /chat.
const openNewChat = async (): Promise<void> => {
  try {
    await runStart.newChat();
  } catch (error) {
    console.error('AppLeftPanel navigation error:', error);
  }
};

const navigateToPrimary = async (key: ShellPrimaryNavKey): Promise<void> => {
  useAgentSelectionStore().beginSelectionIntent();
  // Chat always opens a fresh New chat; drafts with typed text stay listed (REQ-004).
  if (key === 'chat') {
    await openNewChat();
    return;
  }
  await pushRoute(resolvePrimaryRoute(key));
};

// The pencil on the Chat item always opens a fresh New chat.
const startNewChat = async (): Promise<void> => {
  useAgentSelectionStore().beginSelectionIntent();
  await openNewChat();
};

// A Draft row re-enters its draft (REQ-003). Already on /chat there is no route change to close
// the narrow drawer, so it is closed here.
const openChatDraft = async (draftId: string): Promise<void> => {
  useAgentSelectionStore().beginSelectionIntent();
  try {
    await runStart.openChatDraft(draftId);
  } catch (error) {
    console.error('AppLeftPanel navigation error:', error);
  }
  useAppLayoutStore().closeMobileMenu();
};

const navigateToSettings = async (): Promise<void> => {
  useAgentSelectionStore().beginSelectionIntent();
  await pushRoute('/settings');
};

onMounted(() => {
  void ensurePrimaryNavigationReady().catch(() => undefined);
});
</script>
