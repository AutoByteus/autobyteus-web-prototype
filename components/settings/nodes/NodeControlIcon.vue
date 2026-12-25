<template>
  <!-- controlled-paired-nodes-950: this app holds the node's key: the one icon of control (pairing has RemoteCollaborationIcon). -->
  <svg :class="sizeClass" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="8" cy="15.5" r="4.7" />
    <path d="m11.5 12 8.7-8.7" />
    <path d="m16 7.5 3.2 3.2" />
    <path d="m19 4.5 2.2 2.2" />
  </svg>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ sizeClass?: string }>(), { sizeClass: 'h-5 w-5' })
</script>
