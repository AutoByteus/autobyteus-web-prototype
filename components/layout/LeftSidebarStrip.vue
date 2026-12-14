<template>
  <div
    data-test="workspace-left-navigation-strip"
    role="navigation"
    :aria-label="$t('shell.workspaceSurfaces.navigationDrawerTitle')"
    data-test-menu="icons"
    :class="stripClasses"
  >
    <!-- runs-side-panel-775: the icon menu beside the open runs panel and in narrow windows (DEC-002, DEC-005). Every
         icon opens its page at once; Runs opens and closes the runs panel. Only this list scrolls, and only when the
         window is shorter than the whole menu (DEC-006). When the icons do not fit at their normal spacing they sit closer
         first (REQ-010); only when they do not fit even then does the list scroll. -->
    <div
      ref="listRef"
      data-test="left-menu-icons-list"
      class="flex min-h-0 flex-1 flex-col items-center"
      :class="[listCompact ? 'space-y-1' : 'space-y-2', listOverflows ? 'overflow-y-auto' : '']"
    >
      <template v-for="item in primaryNavItems" :key="item.key">
      <button
        type="button"
        class="group relative rounded-md p-2 transition-colors hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        :class="isNavRowActive(item.key) ? 'bg-gray-100 text-gray-900' : ''"
        :data-nav-key="item.key"
        :title="item.key === 'applications' && runningNames ? t('applications.fullMode.stripTooltip', { names: runningNames }) : t(item.labelKey)"
        :aria-label="item.key === 'applications' && runningNames ? t('applications.fullMode.stripTooltip', { names: runningNames }) : t(item.labelKey)"
        @click="handlePrimaryClick(item.key)"
      >
        <svg
          v-if="item.key === 'nodes'"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="h-5 w-5"
          aria-hidden="true"
          data-testid="nodes-network-icon"
        >
          <rect x="9" y="3" width="6" height="6" rx="1.5" />
          <rect x="4" y="15" width="6" height="6" rx="1.5" />
          <rect x="14" y="15" width="6" height="6" rx="1.5" />
          <path d="M12 9v3" />
          <path d="M7 15v-1a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1" />
        </svg>
        <Icon v-else :icon="item.icon" class="h-5 w-5" />
        <!-- application-full-mode-exit-732: a running application marks the Applications icon (REQ-005). -->
        <span
          v-if="item.key === 'applications' && runningNames"
          data-test="strip-applications-running-dot"
          class="absolute right-1 top-1 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white"
          aria-hidden="true"
        ></span>

        <div class="absolute left-full ml-2 whitespace-nowrap rounded bg-gray-900 px-2 py-1 text-xs text-white opacity-0 invisible transition-all group-hover:opacity-100 group-hover:visible z-50">
          {{ item.key === 'applications' && runningNames ? t('applications.fullMode.stripTooltip', { names: runningNames }) : t(item.labelKey) }}
        </div>
      </button>
      <!-- runs-side-panel-775 (DEC-008): each kept Draft has a small entry right under Chat, as the shown application
           has its tile under Applications; it reopens the draft. A Draft is reopened only from the menu. -->
      <template v-if="item.key === 'chat'">
        <button
          v-for="draft in draftRows"
          :key="draft.id"
          type="button"
          data-test="strip-chat-draft"
          :data-draft-id="draft.id"
          class="group relative flex items-center justify-center rounded-md p-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          :class="draft.selected ? 'bg-gray-100 text-gray-900' : 'text-gray-400 hover:bg-gray-100 hover:text-gray-600'"
          :aria-current="draft.selected ? 'page' : undefined"
          :aria-label="draft.accessibleName"
          :title="draft.tooltip"
          @click="openChatDraft(draft.id)"
        >
          <Icon icon="heroicons:document-text" class="h-4 w-4" aria-hidden="true" />
          <div class="pointer-events-none absolute left-full z-50 ml-2 max-w-[16rem] truncate whitespace-nowrap rounded bg-gray-900 px-2 py-1 text-xs text-white opacity-0 invisible transition-all group-hover:visible group-hover:opacity-100" aria-hidden="true">
            {{ draft.preview || t('shell.components.AppLeftPanel.draft_empty') }}
          </div>
        </button>
        <!-- runs-side-panel-775 (DEC-007): Runs right under Chat. -->
        <RunsMenuButton variant="icon" :expanded="runsExpanded" @toggle="onRunsToggle" />
      </template>
      <!-- application-header-and-links-749: the application on screen has its tile right under Applications. The tile
           opens AutoByteus's controls for it (the menu also names it), because
           there is no bar above the application any more. -->
      <ApplicationControlsMenu
        v-if="item.key === 'applications' && shownApplication && !shownStopping"
        :application="shownApplication"
        variant="strip"
        @open-change="stripMenuOpen = $event"
      >
        <template #trigger="{ toggle, setRef, aria }">
          <button
            :ref="setRef"
            type="button"
            data-test="strip-shown-application"
            data-full-screen-return
            class="group relative flex items-center justify-center rounded-md p-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            :class="stripMenuOpen ? 'bg-gray-200' : 'hover:bg-gray-100'"
            v-bind="aria"
            :title="t('applications.fullMode.stripTileTitle', { name: shownApplication.name })"
            :aria-label="t('applications.fullMode.stripTileTitle', { name: shownApplication.name })"
            @click.stop="toggle"
          >
            <ApplicationIconTile :application="shownApplication" size="bar" />
          </button>
        </template>
      </ApplicationControlsMenu>
      </template>

    </div>

    <div v-if="showSettingsNavigation" class="mt-2 flex flex-shrink-0 flex-col items-center">
      <!-- Waiting updates: an icon with a count badge, above Settings. -->
      <SidebarNotificationsEntry variant="strip" />
      <button
        type="button"
        class="group relative rounded-md p-2 transition-colors hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        :class="isSettingsActive ? 'bg-gray-100 text-gray-900' : ''"
        data-nav-key="settings"
        :title="$t('shell.components.layout.LeftSidebarStrip.settings')"
        :aria-label="$t('shell.navigation.settings')"
        @click="handleSettingsClick"
      >
        <Icon icon="heroicons:cog-6-tooth" class="h-5 w-5" />

        <div class="absolute left-full ml-2 whitespace-nowrap rounded bg-gray-900 px-2 py-1 text-xs text-white opacity-0 invisible transition-all group-hover:opacity-100 group-hover:visible z-50">
          {{ $t('shell.navigation.settings') }}
        </div>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue';
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRoute, useRouter, type RouteLocationRaw } from 'vue-router';
import ApplicationControlsMenu from '~/components/applications/fullMode/ApplicationControlsMenu.vue';
import ApplicationIconTile from '~/components/applications/ApplicationIconTile.vue';
import { useAppLayoutStore } from '~/stores/appLayoutStore';
import { useApplicationRunsStore } from '~/stores/applicationRunsStore';
import { useAgentSelectionStore } from '~/stores/agentSelectionStore';
import SidebarNotificationsEntry from '~/components/layout/SidebarNotificationsEntry.vue';
import RunsMenuButton from '~/components/layout/RunsMenuButton.vue';
import { rememberDrawerTrigger } from '~/composables/useAccessibleDrawer';
import { useRunsPanel } from '~/composables/useRunsPanel';
import { useRunStart } from '~/composables/runSettings/useRunStart';
import { useChatDraftRows } from '~/composables/chat/useChatDraftRows';
import { useShellPrimaryNavigation, type ShellPrimaryNavKey } from '~/composables/useShellPrimaryNavigation';
import { isFeatureAvailableInRuntime } from '~/utils/mobileFeatureGates';

const { t } = useLocalization();
// application-full-mode-exit-732: the names of the running applications, for the Applications icon's dot and tooltip.
const applicationRuns = useApplicationRunsStore();
const runningNames = computed(() => applicationRuns.runningIds
  .map((id) => applicationRuns.applicationOf(id)?.name)
  .filter(Boolean)
  .join(', '));
// application-header-and-links-749: the application on screen, for its tile and controls under Applications.
const shownApplication = computed(() => (applicationRuns.frontId ? applicationRuns.applicationOf(applicationRuns.frontId) : null));
const stripMenuOpen = ref(false);
// While the application stops, its tile goes (nothing can be done; the Stop dialog shows "Stopping…").
const shownStopping = computed(() => Boolean(applicationRuns.frontId) && applicationRuns.statusOf(applicationRuns.frontId!) === 'stopping');
const {
  primaryNavItems,
  resolvePrimaryRoute,
  isPrimaryNavActive,
  ensurePrimaryNavigationReady,
} = useShellPrimaryNavigation();

const props = defineProps<{
  /** Narrow window: Runs opens the runs panel over the content (DEC-005). */
  narrow: boolean
}>();

const route = useRoute();
const router = useRouter();
const appLayoutStore = useAppLayoutStore();
const runStart = useRunStart();
const { rows: draftRows, rowSelected } = useChatDraftRows();
const { runsPanelOpen, runsDrawerOpen, toggleRunsPanel, toggleRunsDrawer } = useRunsPanel();

// While a Draft is open, its entry (not Chat) is the selected one (as in the menu with names).
const isNavRowActive = (key: ShellPrimaryNavKey): boolean =>
  isPrimaryNavActive(key) && !(key === 'chat' && rowSelected.value);

const runsExpanded = computed(() => (props.narrow ? runsDrawerOpen.value : runsPanelOpen.value));

const stripClasses = computed(() =>
  'relative flex h-full w-[50px] flex-none flex-col items-center border-r border-gray-200 bg-white py-4 text-gray-500',
);

const isSettingsActive = computed(() => route.path.startsWith('/settings'));
const showSettingsNavigation = computed(() => isFeatureAvailableInRuntime('desktopSettings'));

// The icons sit closer when they do not fit at their normal 8 px spacing, and the list scrolls only when they do not fit
// at 4 px either (DEC-006, REQ-010). Measured from the icons' own heights, so the spacing never decides itself. Without
// a scroll the list does not clip, so the icons' name tips show beside the strip.
const listRef = ref<HTMLElement | null>(null);
const listCompact = ref(false);
const listOverflows = ref(false);
let resizeObserver: ResizeObserver | null = null;
let mutationObserver: MutationObserver | null = null;
const measure = (): void => {
  const el = listRef.value;
  if (!el) return;
  const items = Array.from(el.children) as HTMLElement[];
  const itemsHeight = items.reduce((sum, item) => sum + item.offsetHeight, 0);
  const gaps = Math.max(items.length - 1, 0);
  listCompact.value = itemsHeight + gaps * 8 > el.clientHeight + 1;
  listOverflows.value = itemsHeight + gaps * 4 > el.clientHeight + 1;
};

const pushRoute = async (target: RouteLocationRaw): Promise<void> => {
  try {
    await router.push(target);
  } catch (error) {
    console.error('LeftSidebarStrip navigation error:', error);
  }
};

// runs-side-panel-775: the Runs button. Docked: opens or closes the panel beside the menu; opening moves focus into
// it, closing (the menu then shows full names) moves focus to that menu's Runs button. Narrow: opens the panel over the
// content; the drawer returns focus here when it closes.
const onRunsToggle = (event: MouseEvent): void => {
  if (props.narrow) {
    if (!runsDrawerOpen.value) rememberDrawerTrigger(event.currentTarget);
    toggleRunsDrawer();
    return;
  }
  const opening = !runsPanelOpen.value;
  toggleRunsPanel();
  void nextTick(() => {
    const target = opening
      ? document.querySelector<HTMLElement>('[data-test="app-left-panel-run-history"]')
      : document.querySelector<HTMLElement>('[data-test="left-menu-runs"]');
    target?.focus({ preventScroll: true });
  });
};

// Every page icon opens its page at once: the strip is the menu (REQ-001). Chat opens a fresh New chat, as in the menu
// with names.
const handlePrimaryClick = async (key: ShellPrimaryNavKey): Promise<void> => {
  useAgentSelectionStore().beginSelectionIntent();
  if (key === 'chat') {
    try {
      await runStart.newChat();
    } catch (error) {
      console.error('LeftSidebarStrip navigation error:', error);
    }
    return;
  }
  await pushRoute(resolvePrimaryRoute(key));
};

const openChatDraft = async (draftId: string): Promise<void> => {
  useAgentSelectionStore().beginSelectionIntent();
  try {
    await runStart.openChatDraft(draftId);
  } catch (error) {
    console.error('LeftSidebarStrip navigation error:', error);
  }
  appLayoutStore.closeMobileMenu();
};

const handleSettingsClick = async (): Promise<void> => {
  useAgentSelectionStore().beginSelectionIntent();
  await pushRoute('/settings');
};

onMounted(() => {
  void ensurePrimaryNavigationReady().catch(() => undefined);
  measure();
  if (typeof ResizeObserver !== 'undefined' && listRef.value) {
    resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(listRef.value);
  }
  if (typeof MutationObserver !== 'undefined' && listRef.value) {
    // A Draft icon or the shown application's tile comes and goes.
    mutationObserver = new MutationObserver(() => void nextTick(measure));
    mutationObserver.observe(listRef.value, { childList: true });
  }
});
onBeforeUnmount(() => {
  resizeObserver?.disconnect();
  mutationObserver?.disconnect();
});
</script>
