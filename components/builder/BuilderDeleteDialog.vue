<template>
  <ProjectDialogFrame :title="t('agentBuilder.delete.title')" test-id="builder-delete-dialog" @close="emit('close')">
    <p class="text-sm leading-6 text-slate-700">{{ t('agentBuilder.delete.text') }}</p>
    <p v-if="stillWorks" class="mt-2 text-sm leading-6 text-slate-700">{{ t('agentBuilder.delete.working') }}</p>
    <template #actions>
      <button type="button" data-dialog-initial-focus class="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" @click="emit('close')">{{ t('agentBuilder.delete.cancel') }}</button>
      <button type="button" class="rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1" data-testid="builder-delete-confirm" @click="remove">{{ t(stillWorks ? 'agentBuilder.delete.stopAndDelete' : 'agentBuilder.delete.action') }}</button>
    </template>
  </ProjectDialogFrame>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ProjectDialogFrame from '~/components/projects/ProjectDialogFrame.vue'
import { useLocalization } from '~/composables/useLocalization'
import type { Work } from '~/prototype/builder/builderWorld.mjs'
import { useAgentBuilderStore } from '~/stores/agentBuilderStore'

const props = defineProps<{ work: Work }>()
const emit = defineEmits<{ (event: 'close'): void }>()
const { t } = useLocalization()
const route = useRoute()
const router = useRouter()
const store = useAgentBuilderStore()
const stillWorks = computed(() => store.byId(props.work.id)?.state === 'working')
const remove = async () => {
  const { id } = props.work
  emit('close')
  if (route.params.id === id) await router.push('/agent-builder')
  store.remove(id)
}
</script>
