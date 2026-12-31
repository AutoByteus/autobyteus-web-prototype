<!-- closed-request-card-1047 (design): an address, which wraps after its separators and only then inside a word. -->
<template>
  <span class="[overflow-wrap:anywhere]"><template v-for="(part, index) in parts" :key="index">{{ part }}<wbr></template></span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ text: string }>()
const parts = computed(() => props.text.match(/[^/?&]*[/?&]+|[^/?&]+/g) ?? [])
</script>
