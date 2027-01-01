<template>
  <ApplicationIconTile :application="{ name, iconAssetPath: application?.iconAssetPath ?? null }" :size="size" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ApplicationIconTile from '~/components/applications/ApplicationIconTile.vue'
import { useApplicationStore } from '~/stores/applicationStore'

const props = defineProps<{ id: string; name: string; size: 'bar' | 'list' }>()
const applications = useApplicationStore()
const application = computed(() => applications.applications.find((entry) => entry.id === props.id))
</script>
