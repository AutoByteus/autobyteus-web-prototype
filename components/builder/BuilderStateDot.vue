<template>
  <!-- The app's own dot; amber asks for the user (the look of that mark comes from autobyteus-54). -->
  <span v-if="work.state === 'needsAnswer'" class="h-2 w-2 shrink-0 rounded-full bg-amber-500" data-state="needsAnswer" aria-hidden="true"></span>
  <StatusDot v-else :status="work.state === 'working' ? 'running' : work.offline ? 'offline' : 'idle'" :data-state="work.state" class="motion-reduce:animate-none" />
</template>

<script setup lang="ts">
import StatusDot from '~/components/workspace/common/StatusDot.vue'
import type { Work } from '~/prototype/builder/builderWorld.mjs'

defineProps<{ work: Work }>()
</script>
