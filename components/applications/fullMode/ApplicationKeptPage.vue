<template>
  <!-- application-full-mode-exit-732 (DEC-002, REQ-004): one application's page, kept in the document while the user is
       elsewhere (only hidden), so entering again shows it exactly as left. A new generation (Reload page) opens a new
       page; Stop removes it. Uses the source's own launch (applicationHostStore.startLaunch) and ApplicationSurface. -->
  <ApplicationSurface
    v-if="application && launchState.iframeLaunchId"
    class="h-full"
    :application="application"
    :iframe-launch-id="launchState.iframeLaunchId"
  />
</template>

<script setup lang="ts">
import { computed, shallowRef, watch } from 'vue'
import ApplicationSurface from '~/components/applications/ApplicationSurface.vue'
import { useApplicationHostStore } from '~/stores/applicationHostStore'
import { useApplicationRunsStore } from '~/stores/applicationRunsStore'

const props = defineProps<{ applicationId: string; generation: number }>()
const runs = useApplicationRunsStore()
const applicationHostStore = useApplicationHostStore()

// The page keeps the record it opened with, so nothing elsewhere can unmount it while the user is away.
const application = shallowRef(runs.applicationOf(props.applicationId))
const launchState = computed(() => applicationHostStore.getLaunchState(props.applicationId))

watch(() => props.generation, () => { void applicationHostStore.startLaunch(props.applicationId).catch(() => undefined) }, { immediate: true })
</script>
