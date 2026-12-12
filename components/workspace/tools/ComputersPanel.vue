<template>
  <div class="computers-panel h-full flex flex-col bg-white">
    <div class="flex-1 overflow-auto">
      <div v-if="hasContent" class="flex flex-col gap-3 p-2">
        <!-- shared-folders-808 (design, DEC-027): with kept computers, the tab has two groups. -->
        <h3 v-if="grouped && runId" class="px-1 pt-1 text-xs font-semibold uppercase tracking-wide text-gray-500" data-testid="computers-group-conversation">
          {{ $t('computers.tab.conversation') }}
        </h3>
        <p v-if="grouped && runId && computersStatus !== 'loading' && computers.length === 0" class="px-1 text-sm text-gray-500">
          {{ $t('computers.tab.none') }}
        </p>
        <template v-for="computer in computers" :key="computer.computerId">
          <DesktopTile
            v-if="computer.state === 'ready'"
            :ref="(tile) => setTile(computer.computerId, tile)"
            :target="{ kind: 'computer', computerId: computer.computerId }"
            @stream-ended="handleComputerStreamEnded"
          />
          <div
            v-else
            class="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-100 px-3 py-2"
            data-testid="computer-starting"
          >
            <div class="h-3 w-3 flex-shrink-0 rounded-full bg-yellow-500"></div>
            <div class="min-w-0">
              <div class="truncate text-sm font-medium">
                {{ $t('workspace.components.workspace.tools.DesktopTile.computer_title', { computerId: computer.computerId }) }}
              </div>
              <div class="truncate text-[0.6875rem] text-gray-500">
                {{ $t('workspace.components.workspace.tools.ComputersPanel.starting') }}
              </div>
            </div>
          </div>
        </template>
        <template v-if="grouped">
          <h3 class="px-1 pt-1 text-xs font-semibold uppercase tracking-wide text-gray-500" data-testid="computers-group-yours">
            {{ $t('computers.tab.yours') }}
          </h3>
          <template v-for="computer in yours" :key="computer.id">
            <DesktopTile
              v-if="computer.state === 'running'"
              :ref="(tile) => setTile(computer.id, tile)"
              :target="{ kind: 'computer', computerId: computer.id }"
              :label="computer.name"
            />
            <div
              v-else
              class="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2"
              :data-testid="`computers-yours-${computer.id}`"
            >
              <div class="h-3 w-3 flex-shrink-0 rounded-full" :class="computer.state === 'stopped' ? 'bg-gray-300' : 'bg-yellow-500'"></div>
              <div class="min-w-0">
                <div class="truncate text-sm font-medium text-gray-800">{{ computer.name }}</div>
                <div class="truncate text-[0.6875rem] text-gray-500">{{ $t(`computers.state.${computer.state}`) }}</div>
              </div>
            </div>
          </template>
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
        <DesktopTile v-if="availability === 'available'" :target="NODE_DESKTOP_TARGET" />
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
import { useComputerFocus, type ComputerFocusRequest } from '~/composables/useComputerFocus';
import { useNodeDesktopAvailability } from '~/composables/useNodeDesktopAvailability';
import { useRunComputers } from '~/composables/useRunComputers';
import { useActiveContextStore } from '~/stores/activeContextStore';
import { useManagedComputersStore } from '~/stores/managedComputersStore';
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

/** shared-folders-808 (design, DEC-027): "Yours", the kept computers, below "This conversation"; alone with no conversation open. */
const managedComputers = useManagedComputersStore();
const yours = computed(() => (isDesktopApp ? managedComputers.kept : []));
const grouped = computed(() => yours.value.length > 0);

const tiles = new Map<string, TileHandle>();
const setTile = (computerId: string, tile: unknown) => {
  if (tile) tiles.set(computerId, tile as TileHandle);
  else tiles.delete(computerId);
};

const hasContent = computed(() => computers.value.length > 0 || grouped.value || computersStatus.value === 'error'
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

watch([focusRequest, computers, computersStatus, yours], () => { void takeFocusRequest(focusRequest.value); }, { immediate: true });
</script>
