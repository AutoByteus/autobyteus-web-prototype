<template>
  <!-- The evaluator's conversation: the app's own run view, inside Evaluations, with the way back to the evaluation.
       Its run is in no list, so this is where it lives. -->
  <div class="flex h-full min-h-0 w-full flex-col bg-white" data-testid="evaluation-conversation-page">
    <div class="flex-shrink-0 border-b border-gray-200 px-3 py-1 sm:px-4">
      <NuxtLink :to="`/evaluations/${id}`" class="inline-flex min-h-9 items-center gap-1.5 rounded text-sm font-medium text-slate-600 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="evaluation-conversation-back">
        <Icon icon="heroicons:arrow-left" class="h-4 w-4" aria-hidden="true" />{{ t('evaluations.detail.backToEvaluation') }}
      </NuxtLink>
    </div>
    <div v-if="opened" class="flex min-h-0 flex-1 flex-col bg-gray-100"><WorkspaceAdaptiveLayout :show-file-content="showFileContent" /></div>
    <p v-else-if="missing" class="p-6 text-sm text-slate-600" role="status">{{ t('evaluations.missing.title') }}</p>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import WorkspaceAdaptiveLayout from '~/components/layout/WorkspaceAdaptiveLayout.vue'
import { useEvaluatorConversation } from '~/composables/evaluations/useEvaluatorConversation'
import { useLocalization } from '~/composables/useLocalization'
import { useWorkspaceFileContentVisible } from '~/composables/workspace/useWorkspaceFileContentVisible'
import { useAgentContextsStore } from '~/stores/agentContextsStore'
import { useEvaluationsStore } from '~/stores/evaluationsStore'

const route = useRoute()
const id = String(route.params.id)
const { t } = useLocalization()
const store = useEvaluationsStore()
const conversation = useEvaluatorConversation()
const showFileContent = useWorkspaceFileContentVisible()
const opened = ref(false)
const missing = ref(false)
const contexts = useAgentContextsStore()
watch(() => [store.byId(id)?.state, opened.value, contexts.getRun(`eval-${id}`)?.state.currentStatus], () => {
  const item = store.byId(id)
  if (item && opened.value) conversation.follow(item)
})
onMounted(async () => {
  store.refresh()
  const item = store.byId(id)
  opened.value = item ? await conversation.open(item) : false
  missing.value = !opened.value
})
</script>
