<template>
  <ProjectDialogFrame :title="t('agentBuilder.delete.title')" test-id="builder-delete-dialog" @close="emit('close')">
    <p class="text-sm leading-6 text-slate-700">{{ text }}</p>
    <template #actions>
      <button type="button" data-dialog-initial-focus class="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" @click="emit('close')">{{ t('agentBuilder.delete.cancel') }}</button>
      <button type="button" class="rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1" data-testid="builder-delete-confirm" @click="emit('delete')">{{ t(working ? 'agentBuilder.delete.stopAndDelete' : 'agentBuilder.delete.action') }}</button>
    </template>
  </ProjectDialogFrame>
</template>

<script setup lang="ts">
import ProjectDialogFrame from '~/components/projects/ProjectDialogFrame.vue'
import { useLocalization } from '~/composables/useLocalization'

/** `working`: the conversation still works; deleting it stops it. */
defineProps<{ text: string; working: boolean }>()
const emit = defineEmits<{ (event: 'close'): void; (event: 'delete'): void }>()
const { t } = useLocalization()
</script>
