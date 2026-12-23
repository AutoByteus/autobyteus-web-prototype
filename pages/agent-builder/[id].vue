<template>
  <!-- A piece of work is an ordinary conversation: the app's own run view, as for a chat. -->
  <div v-if="opened" class="flex h-full min-h-0 w-full flex-col bg-gray-100" data-testid="builder-conversation"><WorkspaceAdaptiveLayout :show-file-content="showFileContent" /></div>
  <p v-else class="p-8 text-sm text-gray-600" role="status">{{ t('agentBuilder.missing') }}</p>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, watch } from 'vue'
import WorkspaceAdaptiveLayout from '~/components/layout/WorkspaceAdaptiveLayout.vue'
import { useWorkspaceFileContentVisible } from '~/composables/workspace/useWorkspaceFileContentVisible'
import { useRightPanel } from '~/composables/useRightPanel'
import { useRightSideTabs } from '~/composables/useRightSideTabs'
import { useLocalization } from '~/composables/useLocalization'
import { builderRunId, useAgentBuilderStore } from '~/stores/agentBuilderStore'
import { useAgentSelectionStore } from '~/stores/agentSelectionStore'
import { useWorkspaceCenterViewStore } from '~/stores/workspaceCenterViewStore'

const route = useRoute()
const { t } = useLocalization()
const store = useAgentBuilderStore()
const selection = useAgentSelectionStore()
const center = useWorkspaceCenterViewStore()
const showFileContent = useWorkspaceFileContentVisible()
store.refresh()

const id = computed(() => String(route.params.id ?? ''))
const opened = computed(() => Boolean(store.byId(id.value)))
/** What was open in Workspaces is open there again afterwards; one conversation after the other keeps it. */
if (!store.isBuilderRun(selection.selectedRunId)) store.openBefore = selection.selectedType === 'agent' || selection.selectedType === 'team' ? { runId: selection.selectedRunId!, type: selection.selectedType } : null
let shown = ''
watch(id, (next) => {
  if (!next || !store.show(next)) return
  shown = builderRunId(next)
  selection.selectRunWithoutShellNavigation(shown, 'agent')
  center.showChat()
  // What he installs or adds in Settings is there when he comes back and writes.
  void store.checkNode()
}, { immediate: true })
/** Once it has computers, they stand beside it without a click; after that the panel stays as he leaves it, for each conversation. */
const { activeTab, selectTabExplicitly } = useRightSideTabs()
const { isRightPanelVisible, setRightPanelVisible } = useRightPanel()
const withComputers = computed(() => (store.byId(id.value)?.computers ? id.value : null))
watch(withComputers, (work) => {
  if (!work) return
  const left = store.panels.get(work) ?? { tab: 'computers' as const, open: true }
  selectTabExplicitly(left.tab)
  setRightPanelVisible(left.open)
  store.panels.set(work, left)
}, { immediate: true })
watch([activeTab, isRightPanelVisible], ([tab, open]) => { if (withComputers.value && store.panels.has(withComputers.value)) store.panels.set(withComputers.value, { tab, open }) })
onBeforeUnmount(() => {
  // The next conversation may be selected already.
  if (selection.selectedRunId !== shown) return
  center.showChat()
  if (store.openBefore) selection.selectRunWithoutShellNavigation(store.openBefore.runId, store.openBefore.type)
  else selection.clearSelectionWithoutShellNavigation()
})
</script>
