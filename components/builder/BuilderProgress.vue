<template>
  <!-- The tab Builder in a conversation (REQ-027): the builder's own steps, and the files it published. The app adds no word of its own. -->
  <div class="h-full overflow-y-auto bg-white px-5 py-5" data-testid="builder-progress">
    <p v-if="!work?.steps.length" class="py-1 text-sm text-gray-500">{{ t('agentBuilder.progress.none') }}</p>
    <ol v-else>
      <li v-for="(step, index) in work.steps" :key="`${index} ${step.text}`" class="relative flex gap-3 pb-4 last:pb-0" :aria-current="step.state === 'running' || step.state === 'waiting' ? 'step' : undefined" :data-state="step.state">
        <span v-if="index < work.steps.length - 1" class="absolute bottom-0.5 left-[9px] top-[22px] w-0.5 rounded-full" :class="step.state === 'done' ? 'bg-green-200' : 'bg-gray-200'" aria-hidden="true" />
        <span class="flex h-5 w-5 shrink-0 items-center justify-center" aria-hidden="true">
          <Icon v-if="step.state === 'done'" icon="heroicons:check-circle-solid" class="h-5 w-5 text-green-500" />
          <span v-else-if="step.state === 'running'" class="h-4 w-4 animate-spin rounded-full border-2 border-blue-500 border-t-transparent motion-reduce:animate-none" />
          <span v-else-if="step.state === 'waiting'" class="flex h-4 w-4 items-center justify-center rounded-full border-2 border-blue-500"><span class="h-1.5 w-1.5 rounded-full bg-blue-500" /></span>
          <span v-else class="h-4 w-4 rounded-full border-2 border-gray-300" />
        </span>
        <span class="min-w-0 text-sm leading-5 [overflow-wrap:anywhere]" :class="step.state === 'done' ? 'text-gray-700' : step.state === 'next' ? 'text-gray-500' : 'font-medium text-gray-900'">{{ step.text }}<span class="sr-only">, {{ t(`agentBuilder.progress.state.${step.state}`) }}</span></span>
      </li>
    </ol>
    <section v-if="work?.results.length" class="mt-7">
      <h3 class="text-sm font-semibold text-gray-900">{{ t('agentBuilder.progress.results') }}</h3>
      <ul class="-mx-2 mt-1.5">
        <li v-for="result in work.results" :key="result.path">
          <button type="button" class="group flex w-full items-center gap-3 rounded-md px-2 py-2 text-left hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40" :title="result.path" :data-testid="`builder-result-${result.path.split('/').at(-1)}`" @click="open(result.path)">
            <Icon icon="heroicons:document-text" class="h-5 w-5 shrink-0 text-gray-400 group-hover:text-gray-500" aria-hidden="true" />
            <span class="min-w-0 flex-1 truncate text-sm font-medium text-blue-700">{{ result.name }}</span>
            <Icon icon="heroicons:chevron-right" class="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
          </button>
        </li>
      </ul>
      <p v-if="failure" class="mt-1 text-sm text-red-700" role="alert">{{ failure }}</p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { useWorkspaceToolReveal } from '~/composables/layout/useWorkspaceToolReveal'
import { useEventMonitorFilePreview } from '~/composables/useEventMonitorFilePreview'
import { useRightSideTabs } from '~/composables/useRightSideTabs'
import { useLocalization } from '~/composables/useLocalization'
import { useActiveContextStore } from '~/stores/activeContextStore'
import { useAgentBuilderStore } from '~/stores/agentBuilderStore'
import { useFileContentDisplayModeStore } from '~/stores/fileContentDisplayMode'
import { createAbsoluteFilePathAction } from '~/utils/eventMonitorFilePaths/absoluteFilePathAction'

const { t } = useLocalization()
const store = useAgentBuilderStore()
const active = useActiveContextStore()
const runId = computed(() => active.activeWorkspaceTarget?.context.state.runId ?? '')
const work = computed(() => (store.isBuilderRun(runId.value) ? store.byRun(runId.value) : null))
const failure = ref('')
const enlarged = useFileContentDisplayModeStore()
const { activeTab, setActiveTab } = useRightSideTabs()
const preview = useEventMonitorFilePreview({ revealTool: useWorkspaceToolReveal(), mobileNavigation: null, isOriginCurrent: () => true, originRunId: () => runId.value })
/** In the app's file view, as a link in the conversation opens a file, and enlarged at once: beside the file list it is too narrow
    to read. Closing it leads back to this tab. */
const open = async (path: string) => {
  const action = createAbsoluteFilePathAction(`builder-result:${path}`, { rawCandidate: path, normalizedCandidate: path }, 'markdown-link')
  const result = action ? await preview.openPath(action) : null
  failure.value = result && result.status !== 'opened' ? result.message : ''
  if (result?.status !== 'opened') return
  const from = runId.value
  if (!enlarged.isZenMode) enlarged.toggleZenMode()
  // Escape closes the file only, not the drawer it stands in where the window is narrow.
  const onKeydown = (event: KeyboardEvent) => { if (event.key === 'Escape') { event.stopPropagation(); enlarged.exitZenMode() } }
  window.addEventListener('keydown', onKeydown, true)
  const stop = watch(() => enlarged.isZenMode, () => { stop(); window.removeEventListener('keydown', onKeydown, true); if (activeTab.value === 'files' && runId.value === from) setActiveTab('builder') })
}
</script>
