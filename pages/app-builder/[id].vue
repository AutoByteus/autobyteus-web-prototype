<template>
  <!-- An ordinary conversation, as the Agent Builder's (pages/agent-builder/[id].vue). -->
  <div v-if="opened" class="flex h-full min-h-0 w-full flex-col bg-gray-100" data-testid="app-builder-conversation"><WorkspaceAdaptiveLayout :show-file-content="showFileContent" /></div>
  <p v-else class="p-8 text-sm text-gray-600" role="status">{{ t('agentBuilder.missing') }}</p>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, watch } from 'vue'
import WorkspaceAdaptiveLayout from '~/components/layout/WorkspaceAdaptiveLayout.vue'
import { useWorkspaceFileContentVisible } from '~/composables/workspace/useWorkspaceFileContentVisible'
import { useLocalization } from '~/composables/useLocalization'
import { appBuilderRunId, useAppBuilderStore } from '~/stores/appBuilderStore'
import { useAgentSelectionStore } from '~/stores/agentSelectionStore'
import { useWorkspaceCenterViewStore } from '~/stores/workspaceCenterViewStore'
import { isBuilderRun } from '~/utils/builderRuns'

const route = useRoute()
const { t } = useLocalization()
const store = useAppBuilderStore()
const selection = useAgentSelectionStore()
const center = useWorkspaceCenterViewStore()
const showFileContent = useWorkspaceFileContentVisible()
store.refresh()

const id = computed(() => String(route.params.id ?? ''))
const opened = computed(() => Boolean(store.byId(id.value)))
/** What was open in Workspaces is open there again afterwards; one conversation after the other keeps it. */
if (!isBuilderRun(selection.selectedRunId)) store.openBefore = selection.selectedType === 'agent' || selection.selectedType === 'team' ? { runId: selection.selectedRunId!, type: selection.selectedType } : null
let shown = ''
watch(id, (next) => {
  if (!next || !store.show(next)) return
  shown = appBuilderRunId(next)
  selection.selectRunWithoutShellNavigation(shown, 'agent')
  center.showChat()
}, { immediate: true })
onBeforeUnmount(() => {
  // The next conversation may be selected already.
  if (selection.selectedRunId !== shown) return
  center.showChat()
  if (store.openBefore) selection.selectRunWithoutShellNavigation(store.openBefore.runId, store.openBefore.type)
  else selection.clearSelectionWithoutShellNavigation()
})
</script>
