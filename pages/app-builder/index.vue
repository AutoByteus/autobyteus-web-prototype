<template>
  <!-- As the Agent Builder's page. Without a builder on this node, or without an app of his, the tools beside it are New chat's, closed at first. -->
  <div class="flex h-full min-h-0 min-w-0 bg-white font-sans text-gray-800">
    <div class="flex h-full min-h-0 w-full flex-col">
      <WorkspaceToolShell :key="String(ready)" start-surface :start-tools-of="ready ? 'apps' : 'chat'"><AppBuilderMain /></WorkspaceToolShell>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, provide, watch } from 'vue'
import AppBuilderMain from '~/components/appBuilder/AppBuilderMain.vue'
import WorkspaceToolShell from '~/components/layout/WorkspaceToolShell.vue'
import { START_SURFACE_WORKSPACE, startSurfaceWorkspaceOf } from '~/composables/layout/useStartSurfaceTools'
import { useBuilderSide } from '~/composables/useBuilderSide'
import { useAppBuilderStore } from '~/stores/appBuilderStore'
import { builderPage } from '~/utils/builderRuns'

const store = useAppBuilderStore()
store.refresh()
const ready = computed(() => store.canBuild && store.apps.length > 0)
const { showBuilder } = useBuilderSide('apps')
// Files and Terminal use the workspace chosen in the message field.
provide(START_SURFACE_WORKSPACE, computed(() => startSurfaceWorkspaceOf(store.draft.workspace)))
watch(ready, (there) => { builderPage.value = { of: 'apps', ready: there }; if (there) showBuilder() }, { immediate: true })
onBeforeUnmount(() => { builderPage.value = null })
</script>
