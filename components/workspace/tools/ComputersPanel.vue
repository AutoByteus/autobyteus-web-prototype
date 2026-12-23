<template>
  <div class="computers-panel h-full flex flex-col bg-white">
    <div class="flex-1 overflow-auto">
      <div v-if="hasContent" class="flex flex-col gap-3 p-2">
        <!-- shared-folders-808 (design, flow 5.3): one list of this conversation's computers and the user's kept ones,
             running first, then stopped, each by name; an agent's computer is named after its agent and tagged Temporary. -->
        <template v-for="item in items" :key="item.id">
          <DesktopTile
            v-if="item.state === 'running'"
            :ref="(tile) => setTile(item.id, tile)"
            :target="{ kind: 'computer', computerId: item.id }"
            :label="item.name ?? undefined"
            :tag="item.temporary ? $t('computers.temporary') : undefined"
            @stream-ended="item.temporary ? handleComputerStreamEnded($event) : undefined"
          />
          <StoppedComputerTile
            v-else
            :computer="item.computer"
            :tag="item.temporary ? $t('computers.temporary') : undefined"
            :data-testid="`computers-tile-${item.id}`"
          />
        </template>
        <div
          v-if="computersStatus === 'error'"
          class="flex items-center justify-between gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-500"
          data-testid="computers-error"
        >
          <span>{{ $t('workspace.components.workspace.tools.ComputersPanel.cannot_list_computers') }}</span>
          <button
            class="px-2 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            @click="refreshComputers"
          >
            {{ $t('workspace.components.workspace.tools.ComputersPanel.retry') }}
          </button>
        </div>
        <!-- windows-own-desktop-792 (design, DEC-018): in the Windows app's own window the node's desktop is Your AutoByteus's,
             with its browser (windows-sr014-792: only that window; a window on another node keeps the plain tile). -->
        <DesktopTile
          v-if="availability === 'available'"
          :ref="(tile) => setTile(NODE_TILE, tile)"
          :target="NODE_DESKTOP_TARGET"
          :label="onWindows ? $t('computers.yourAutoByteus') : undefined"
        />
        <div
          v-else-if="availability === 'error'"
          class="flex items-center justify-between gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-500"
          data-testid="node-desktop-error"
        >
          <span>{{ $t('workspace.components.workspace.tools.ComputersPanel.cannot_reach_node') }}</span>
          <button
            class="px-2 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            @click="loadAvailability"
          >
            {{ $t('workspace.components.workspace.tools.ComputersPanel.retry') }}
          </button>
        </div>
      </div>
      <div
        v-else-if="isChecking"
        class="flex items-center justify-center h-full text-sm text-gray-500"
        data-testid="computers-loading"
      >
        {{ $t('workspace.components.workspace.tools.ComputersPanel.checking') }}
      </div>
      <div
        v-else
        class="flex items-center justify-center h-full px-6 text-center text-sm text-gray-500"
        data-testid="computers-empty"
      >
        {{ $t('workspace.components.workspace.tools.ComputersPanel.no_computers') }}
      </div>
    </div>
    <!-- shared-folders-808 (design): the way to the Computer Engine's Shared folders, where computers get the user's files. -->
    <NuxtLink
      v-if="isDesktopApp"
      to="/settings?section=extensions&extension=computer-engine"
      class="flex flex-shrink-0 items-center gap-2 border-t border-gray-200 px-3 py-2.5 text-sm text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
      data-testid="computers-shared-folders-link"
    >
      <svg class="h-4 w-4 text-gray-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2.75 5.75a1.5 1.5 0 0 1 1.5-1.5h3.4l1.6 1.75h6.5a1.5 1.5 0 0 1 1.5 1.5v6.75a1.5 1.5 0 0 1-1.5 1.5H4.25a1.5 1.5 0 0 1-1.5-1.5z" stroke-linejoin="round" /></svg>
      <span class="flex-1">{{ $t('sharedFolders.computersLink') }}</span>
      <svg class="h-4 w-4 text-gray-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m7.5 4.5 5.5 5.5-5.5 5.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, watch } from 'vue';
import DesktopTile from '~/components/workspace/tools/DesktopTile.vue';
import StoppedComputerTile from '~/components/workspace/tools/StoppedComputerTile.vue';
import { useComputerFocus, type ComputerFocusRequest } from '~/composables/useComputerFocus';
import { useNodeDesktopAvailability } from '~/composables/useNodeDesktopAvailability';
import { useRunComputers } from '~/composables/useRunComputers';
import { useActiveContextStore } from '~/stores/activeContextStore';
import { useManagedComputersStore } from '~/stores/managedComputersStore';
import { useLocalization } from '~/composables/useLocalization';
import type { ComputerState, ManagedComputer } from '~/prototype/shared-folders/sharedFoldersWorld';
import { NODE_DESKTOP_TARGET, type DesktopStreamEnd } from '~/utils/desktopStreamClient';

/**
 * The Computers tab (autobyteus-739 DS-004): a tile per computer of the viewed run, above the node desktop tile when
 * the node has one. The two sources are independent: a Mac node has no node desktop but its runs have computers.
 */
type TileHandle = { focus: () => void };

const activeContextStore = useActiveContextStore();
const { availability, reload: loadAvailability } = useNodeDesktopAvailability();
const runId = computed(() => activeContextStore.activeAgentContext?.state.runId ?? null);
const { computers, status: computersStatus, refresh: refreshComputers } = useRunComputers(() => runId.value);
const { focusRequest, settleFocusRequest } = useComputerFocus();
/** shared-folders-808 (design): Shared folders are managed in the desktop app (Settings → Extensions). */
const isDesktopApp = typeof window !== 'undefined' && Boolean(window.electronAPI);

/** shared-folders-808 (design, flow 5.3): the kept computers join this conversation's computers in one list. */
const managedComputers = useManagedComputersStore();
const { t } = useLocalization();
/** windows-own-desktop-792 (DEC-018): in the Windows app's own window, Your AutoByteus is the node desktop tile, not a
 *  computer tile (windows-sr014-792: that window only). Your AutoByteus is never one of the engine's computers. */
const onWindows = computed(() => managedComputers.yourAutoByteusWindow);
const NODE_TILE = 'node-desktop';
// evaluations-927 (design): the Agent Builder's two show in the reference's plain browser window too.
const yours = computed(() => managedComputers.kept.filter((computer) => (isDesktopApp && !computer.own) || computer.forEvaluations));
const firstRank = new Map<string, number>();
type Item = { id: string; name: string | null; state: ComputerState; temporary: boolean; computer: ManagedComputer };
const items = computed<Item[]>(() => {
  const run = computers.value.map((listed): Item => {
    const agent = managedComputers.byId(listed.computerId)?.agent?.name;
    const name = agent ? t('computers.agentComputer', { agent }) : null;
    const state: ComputerState = listed.state === 'ready' ? 'running' : 'starting';
    const shown = name ?? t('workspace.components.workspace.tools.DesktopTile.computer_title', { computerId: listed.computerId });
    return { id: listed.computerId, name, state, temporary: true, computer: { id: listed.computerId, name: shown, kind: 'plain', kept: false, state, folders: [] } };
  });
  const kept = yours.value.map((computer): Item => ({ id: computer.id, name: computer.name, state: computer.state, temporary: false, computer }));
  // Each computer keeps the place it had when it first showed, so Start turns it on in place.
  for (const item of [...run, ...kept]) if (!firstRank.has(item.id)) firstRank.set(item.id, Number(item.state === 'stopped'));
  return [...run, ...kept].sort((a, b) => firstRank.get(a.id)! - firstRank.get(b.id)!
    || (a.name ?? a.id).localeCompare(b.name ?? b.id));
});

const tiles = new Map<string, TileHandle>();
const setTile = (computerId: string, tile: unknown) => {
  if (tile) tiles.set(computerId, tile as TileHandle);
  else tiles.delete(computerId);
};

const hasContent = computed(() => items.value.length > 0 || computersStatus.value === 'error'
  || availability.value === 'available' || availability.value === 'error');
const isChecking = computed(() => computersStatus.value === 'loading' || availability.value === 'loading');

/** A computer tile's stream ended as gone (4404) or disconnected (4502): the computer may have been removed. */
const handleComputerStreamEnded = (end: DesktopStreamEnd) => {
  if (end.state === 'gone' || end.state === 'disconnected') void refreshComputers();
};

/** The serial of the request already asked again for (a computer created a moment ago may not be listed yet). */
let reaskedFor: number | null = null;

const takeFocusRequest = async (request: ComputerFocusRequest | null) => {
  if (!request) return;
  // Open on the Your AutoByteus row (Windows): its screen is the node desktop tile.
  if (onWindows.value && managedComputers.byId(request.computerId)?.own) {
    if (availability.value !== 'available') return;
    settleFocusRequest(request);
    await nextTick();
    tiles.get(NODE_TILE)?.focus();
    return;
  }
  const kept = yours.value.find((listed) => listed.id === request.computerId);
  if (kept) {
    if (kept.state !== 'running') return;
    settleFocusRequest(request);
    await nextTick();
    tiles.get(kept.id)?.focus();
    return;
  }
  if (computersStatus.value === 'loading') return;
  const computer = computers.value.find((listed) => listed.computerId === request.computerId);
  if (computer?.state === 'starting') return;
  if (computer) {
    settleFocusRequest(request);
    await nextTick();
    tiles.get(computer.computerId)?.focus();
    return;
  }
  if (reaskedFor !== request.serial) {
    reaskedFor = request.serial;
    await refreshComputers();
    return;
  }
  // Not on this node (any more): its tile cannot be shown.
  settleFocusRequest(request);
};

watch([focusRequest, computers, computersStatus, yours, availability], () => { void takeFocusRequest(focusRequest.value); }, { immediate: true });
</script>
