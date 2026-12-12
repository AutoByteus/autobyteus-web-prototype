<template>
  <!-- shared-folders-808 (design, SR-008 flow parts 1–6): what core adds to the Computer Engine's card, above the engine's
       own page: Shared folders, then Computers. Only in the desktop app on the node's own computer, with the engine on. -->
  <div class="mb-6 space-y-8 border-b border-gray-100 pb-8" data-testid="computer-engine-panels">
    <p v-if="!onThisComputer" class="flex items-start gap-2 text-sm leading-6 text-slate-500" data-testid="computer-engine-elsewhere">
      <svg class="mt-1 h-4 w-4 flex-shrink-0 text-slate-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10" cy="10" r="7.5" /><path d="M10 9v4.5M10 6.5v.01" stroke-linecap="round" /></svg>
      {{ t('computerEngine.elsewhere', { node: nodeName }) }}
    </p>
    <p v-else-if="!on" class="text-sm text-slate-500" data-testid="computer-engine-off">{{ t('computerEngine.off') }}</p>
    <template v-else>
      <SharedFoldersPanel />
      <ComputersManager />
    </template>
    <!-- Windows (flow 5.11): this app runs in Your AutoByteus, which restarts with the engine; the window waits, then reconnects. -->
    <Teleport to="body">
      <div v-if="reconnecting" class="fixed inset-0 z-[70] flex items-center justify-center bg-white/85 p-6 backdrop-blur-sm" role="status" data-testid="own-reconnecting">
        <div class="flex max-w-sm flex-col items-center gap-3 text-center">
          <span class="h-7 w-7 animate-spin rounded-full border-[3px] border-slate-200 border-t-blue-600 motion-reduce:animate-none" aria-hidden="true" />
          <p class="text-base font-semibold text-slate-900">{{ t('computers.reconnecting.title') }}</p>
          <p class="text-sm text-slate-600">{{ t('computers.reconnecting.line') }}</p>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLocalization } from '~/composables/useLocalization'
import { useNodeStore } from '~/stores/nodeStore'
import { useWindowNodeContextStore } from '~/stores/windowNodeContextStore'
import { useManagedComputersStore } from '~/stores/managedComputersStore'
import SharedFoldersPanel from '~/components/settings/sharedFolders/SharedFoldersPanel.vue'
import ComputersManager from '~/components/settings/sharedFolders/ComputersManager.vue'

const props = defineProps<{ on: boolean }>()
const computers = useManagedComputersStore()
const reconnecting = computed(() => computers.platform === 'windows' && computers.phase !== 'idle'
  && computers.computers.some((computer) => computer.own && computer.state === 'starting'))
const { t } = useLocalization()
const nodeStore = useNodeStore()
const windowNode = useWindowNodeContextStore()
/** Folders are picked and opened on the node's own computer: in another node's window there is no list (flow part 6). */
const onThisComputer = computed(() => windowNode.isEmbeddedWindow)
const nodeName = computed(() => nodeStore.getEntryById(windowNode.entryId)?.name ?? '')
void props
</script>
