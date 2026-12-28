<template>
  <!-- The app's right side has one more tab for the Agent Builder (REQ-018): on its main page ideas and his agents, in a conversation its steps and results. -->
  <BuilderStart v-if="builderPage" />
  <BuilderProgress v-else />
</template>

<script setup lang="ts">
import BuilderProgress from './BuilderProgress.vue'
import BuilderStart from './BuilderStart.vue'
import { builderPage } from '~/utils/builderRuns'
</script>
