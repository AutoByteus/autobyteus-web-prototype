<template>
  <!-- One small scene for each thing one can do here, drawn from left to right: what he brings, and what he gets. -->
  <svg viewBox="0 0 260 92" fill="none" aria-hidden="true">
    <defs>
      <symbol :id="bot" viewBox="0 0 48 54">
        <path d="M24 13V6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
        <circle cx="24" cy="4.5" r="3.5" fill="currentColor" />
        <rect x="1" y="21" width="5" height="11" rx="2.5" fill="currentColor" />
        <rect x="42" y="21" width="5" height="11" rx="2.5" fill="currentColor" />
        <rect x="5" y="12" width="38" height="29" rx="11" fill="currentColor" />
        <rect x="11" y="18.5" width="26" height="16" rx="8" fill="#fff" />
        <circle cx="19" cy="26.5" r="2.8" fill="currentColor" />
        <circle cx="29" cy="26.5" r="2.8" fill="currentColor" />
        <path d="M11 54c0-6.5 5.5-10 13-10s13 3.5 13 10z" fill="currentColor" />
      </symbol>
    </defs>
    <!-- From the one to the other -->
    <path d="M103 50c14-9 32-9 46-1" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="1 6.5" />
    <path d="m143.5 41.5 7.5 8-10.5 3" stroke="#3b82f6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    <template v-if="scene === 'create'">
      <path d="M24 14h50a14 14 0 0 1 14 14v26a14 14 0 0 1-14 14H44L30 80V68h-6a14 14 0 0 1-14-14V28a14 14 0 0 1 14-14z" fill="#fff" stroke="#3b82f6" stroke-width="2.5" stroke-linejoin="round" />
      <path d="M25 32h48M25 42h38M25 52h26" stroke="#93c5fd" stroke-width="4" stroke-linecap="round" />
      <use :href="`#${bot}`" x="162" y="34" width="40" height="45" class="text-indigo-300" />
      <use :href="`#${bot}`" x="216" y="34" width="40" height="45" class="text-indigo-300" />
      <use :href="`#${bot}`" x="179" y="12" width="60" height="67.5" class="text-white" stroke="#fff" stroke-width="5" />
      <use :href="`#${bot}`" x="179" y="12" width="60" height="67.5" class="text-blue-600" />
    </template>
    <template v-else>
      <use :href="`#${bot}`" x="22" y="12" width="60" height="67.5" class="text-slate-400" />
      <path d="m66 56 22 9-9.5 3.5L75 78z" fill="#111827" stroke="#fff" stroke-width="2.5" stroke-linejoin="round" />
      <use :href="`#${bot}`" x="179" y="12" width="60" height="67.5" class="text-blue-600" />
      <circle cx="240" cy="25" r="11.5" fill="#10b981" stroke="#fff" stroke-width="2.5" />
      <path d="M240 30.5v-10.5m-4.5 4.3 4.5-4.5 4.5 4.5" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
    </template>
  </svg>
</template>

<script setup lang="ts">
const props = defineProps<{ scene: 'create' | 'improve' }>()
const bot = `builder-info-bot-${props.scene}`
</script>
