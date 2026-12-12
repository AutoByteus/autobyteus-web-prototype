<template>
  <!-- shared-folders-808 (design, flow 5.3): a computer that is not running, in the Computers tab's list. It is
       the size of a running computer's tile so the list stays even: the same header (name, grey dot, no screen
       controls) over an "off" screen with Stopped and Start. Start turns it on in place; while it starts the screen
       says Starting… (with its download when it has one), then the running tile takes its place. -->
  <div class="stopped-tile flex flex-col" data-testid="stopped-computer-tile" :data-computer="computer.id">
    <!-- Laid out like DesktopTile's header; the controls are held invisible so it wraps, and so measures, the same. -->
    <div class="flex flex-wrap items-center justify-between gap-y-2 border-b border-gray-200 bg-gray-100 px-3 py-2">
      <div class="mr-2 flex min-w-[9rem] flex-1 items-center">
        <div class="mr-2 h-3 w-3 flex-shrink-0 rounded-full" :class="starting ? 'bg-yellow-500' : 'bg-gray-400'"></div>
        <div class="min-w-0">
          <div class="break-words text-sm font-medium">{{ computer.name }}</div>
          <div class="truncate text-[0.6875rem] text-gray-500"><span v-if="tag" class="mr-1 rounded border border-gray-300 px-1 font-medium">{{ tag }}</span>{{ t(`computers.state.${computer.state}`) }}</div>
        </div>
      </div>
      <div class="invisible ml-auto flex flex-shrink-0 items-center space-x-2 whitespace-nowrap" aria-hidden="true">
        <span class="rounded px-2 py-1 text-xs">{{ t('workspace.components.workspace.tools.DesktopTile.disconnect') }}</span>
        <span class="rounded px-2 py-1 text-xs"><span class="block h-4 w-4" /></span>
        <span class="rounded px-2 py-1 text-xs">{{ t('workspace.components.workspace.tools.DesktopTile.view_only') }}</span>
      </div>
    </div>
    <div class="off-screen relative flex flex-col items-center justify-center gap-3 px-4 text-center">
      <template v-if="starting">
        <svg class="h-6 w-6 animate-spin text-gray-400 motion-reduce:animate-none" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
        <p class="text-sm text-gray-300" role="status">{{ t('computers.state.starting') }}</p>
        <p v-if="download" class="max-w-[18rem] text-xs text-gray-400" :data-testid="`stopped-tile-download-${computer.id}`">
          {{ t(`computers.download.${download.what}`, { version: download.version ?? '', done: download.doneGb.toFixed(1), total: download.totalGb.toFixed(1), minutes: download.minutesLeft }) }}
        </p>
      </template>
      <template v-else>
        <p class="text-sm font-medium text-gray-300">{{ t('computers.state.stopped') }}</p>
        <button
          type="button"
          class="rounded-md bg-white px-4 py-1.5 text-sm font-semibold text-gray-900 hover:bg-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:opacity-50"
          :disabled="store.phase !== 'idle' || computer.state === 'stopping'"
          :data-testid="`stopped-tile-start-${computer.id}`"
          @click="store.startComputer(computer.id)"
        >{{ t('computers.start') }}</button>
        <p v-if="store.note?.id === computer.id && store.note.kind === 'runningFull'" class="max-w-[18rem] text-xs text-gray-400">
          {{ t('computers.note.runningFull', { max: MAX_RUNNING }) }}
        </p>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLocalization } from '~/composables/useLocalization'
import { useManagedComputersStore } from '~/stores/managedComputersStore'
import { MAX_RUNNING, type ManagedComputer } from '~/prototype/shared-folders/sharedFoldersWorld'

const props = defineProps<{ computer: ManagedComputer; tag?: string }>()
const { t } = useLocalization()
const store = useManagedComputersStore()
const starting = computed(() => props.computer.state === 'starting')
const download = computed(() => (store.download?.id === props.computer.id ? store.download : null))
</script>

<style scoped>
/* The size of DesktopTile (.vnc-tile / .vnc-screen), so a stopped computer takes a running one's place. */
.stopped-tile {
  background-color: #000;
  overflow: hidden;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  min-height: 220px;
}
.off-screen {
  background-color: #000;
  flex: 0 0 auto;
  aspect-ratio: 16 / 9;
  min-height: 200px;
}
</style>
