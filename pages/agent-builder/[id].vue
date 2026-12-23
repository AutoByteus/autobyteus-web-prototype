<template>
  <div class="flex h-full min-h-0 w-full flex-col"><WorkspaceToolShell start-surface>
    <BuilderConversation v-if="work" :work="work" />
    <p v-else class="p-8 text-sm text-gray-600" role="status">{{ t('agentBuilder.missing') }}</p>
  </WorkspaceToolShell></div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import BuilderConversation from '~/components/builder/BuilderConversation.vue'
import WorkspaceToolShell from '~/components/layout/WorkspaceToolShell.vue'
import { useLocalization } from '~/composables/useLocalization'
import { useAgentBuilderStore } from '~/stores/agentBuilderStore'

const route = useRoute()
const { t } = useLocalization()
const store = useAgentBuilderStore()
store.refresh()
const work = computed(() => store.byId(String(route.params.id)))
</script>
