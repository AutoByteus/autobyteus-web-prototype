<template>
  <!-- As New chat (pages/chat.vue): the app's tools beside the page. Without a builder on this node they are New chat's, closed at first. -->
  <div class="flex h-full min-h-0 min-w-0 bg-white font-sans text-gray-800">
    <div class="flex h-full min-h-0 w-full flex-col">
      <WorkspaceToolShell :key="String(store.canBuild)" start-surface :start-tools-of="store.canBuild ? 'builder' : 'chat'"><BuilderMain /></WorkspaceToolShell>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, provide, watch } from 'vue'
import BuilderMain from '~/components/builder/BuilderMain.vue'
import WorkspaceToolShell from '~/components/layout/WorkspaceToolShell.vue'
import { START_SURFACE_WORKSPACE, startSurfaceWorkspaceOf } from '~/composables/layout/useStartSurfaceTools'
import { useBuilderSide } from '~/composables/useBuilderSide'
import { useAgentBuilderStore } from '~/stores/agentBuilderStore'
import { builderPage } from '~/utils/builderRuns'

const store = useAgentBuilderStore()
const { showBuilder } = useBuilderSide()
// Files and Terminal use the workspace chosen in the message field.
provide(START_SURFACE_WORKSPACE, computed(() => startSurfaceWorkspaceOf(store.draft.workspace)))
watch(() => store.canBuild, (ready) => { builderPage.value = { of: 'builder', ready }; if (ready) showBuilder() }, { immediate: true })
onBeforeUnmount(() => { builderPage.value = null })
</script>
