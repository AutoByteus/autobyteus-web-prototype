<template>
  <span class="h-2 w-2 shrink-0 rounded-full" :class="LOOK[state]" :data-state="state" aria-hidden="true"></span>
</template>

<script setup lang="ts">
import type { WorkState } from '~/prototype/builder/builderWorld.mjs'

defineProps<{ state: WorkState }>()
/** The colours of the app's run lists; amber asks for the user (the look of that mark comes from autobyteus-54). */
const LOOK: Record<WorkState, string> = {
  needsAnswer: 'bg-amber-500',
  working: 'bg-blue-500 animate-pulse motion-reduce:animate-none',
  finished: 'bg-green-500',
  stopped: 'bg-gray-400',
}
</script>
