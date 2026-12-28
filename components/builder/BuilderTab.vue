<template>
  <!-- The app's right side has one more tab for the Agent Builder (REQ-018): on its main page his agents and teams, in a conversation its steps and results. -->
  <BuilderList v-if="builderPage" />
  <BuilderProgress v-else />
</template>

<script setup lang="ts">
import BuilderList from './BuilderList.vue'
import BuilderProgress from './BuilderProgress.vue'
import { builderPage } from '~/utils/builderRuns'
</script>
