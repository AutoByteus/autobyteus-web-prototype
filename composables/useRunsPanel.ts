import { computed, ref, watch } from 'vue';

/**
 * runs-side-panel-775: the runs panel beside the menu.
 *
 * - Docked (wide windows): open until the user closes it with the Runs button, remembered across restarts, open on
 *   first start (DEC-001).
 * - Over the content (narrow windows, DEC-005): a drawer opened by the Runs button; choosing a run, Escape or a click
 *   outside closes it. Not remembered.
 *
 * The menu beside the open docked panel is the icon menu (DEC-002 (b)). A design seed
 * `autobyteus.prototype.runsPanelMenu=names` shows the comparison variant (a): full names beside the open panel.
 */
export const RUNS_PANEL_OPEN_STORAGE_KEY = 'autobyteus.leftPanel.runsPanelOpen';
const MENU_VARIANT_SEED_KEY = 'autobyteus.prototype.runsPanelMenu';

const storage = (): Storage | null => (typeof window !== 'undefined' && window.localStorage ? window.localStorage : null);

const readOpen = (): boolean => storage()?.getItem(RUNS_PANEL_OPEN_STORAGE_KEY) !== 'false';

const runsPanelOpen = ref(readOpen());
const runsDrawerOpen = ref(false);
const menuVariant = ref<'icons' | 'names'>(storage()?.getItem(MENU_VARIANT_SEED_KEY) === 'names' ? 'names' : 'icons');

watch(runsPanelOpen, (open) => {
  storage()?.setItem(RUNS_PANEL_OPEN_STORAGE_KEY, open ? 'true' : 'false');
});

export function useRunsPanel() {
  const setRunsPanelOpen = (open: boolean): void => {
    runsPanelOpen.value = open;
  };
  const toggleRunsPanel = (): void => {
    runsPanelOpen.value = !runsPanelOpen.value;
  };
  const openRunsDrawer = (): void => {
    runsDrawerOpen.value = true;
  };
  const closeRunsDrawer = (): void => {
    runsDrawerOpen.value = false;
  };
  const toggleRunsDrawer = (): void => {
    runsDrawerOpen.value = !runsDrawerOpen.value;
  };
  /** Docked: the icon menu beside the open panel, full names while it is closed (variant (a): names always). */
  const menuShowsIcons = computed(() => runsPanelOpen.value && menuVariant.value === 'icons');

  return {
    runsPanelOpen,
    runsDrawerOpen,
    menuVariant,
    menuShowsIcons,
    setRunsPanelOpen,
    toggleRunsPanel,
    openRunsDrawer,
    closeRunsDrawer,
    toggleRunsDrawer,
  };
}
