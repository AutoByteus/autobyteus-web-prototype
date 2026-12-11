<template>
  <!-- applications-on-phone-781: the application's icon or its initials, as the desktop's ApplicationIconTile draws it,
       at the phone's sizes: 44 px in the list (`row`), 24 px in the bar (`bar`, the desktop's bar size), 56 px on a
       state screen (`page`). The build adds the `row` size to ApplicationIconTile rather than a second tile. -->
  <span
    class="flex shrink-0 items-center justify-center overflow-hidden bg-slate-100 font-semibold tracking-wide text-slate-700"
    :class="sizeClasses"
    aria-hidden="true"
  >
    <img v-if="application.icon" :src="application.icon" alt="" class="h-full w-full object-cover">
    <span v-else>{{ initials }}</span>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { PhoneApplication } from '~/prototype/phone-applications/phoneApplicationsWorld';

const props = withDefaults(defineProps<{ application: Pick<PhoneApplication, 'name' | 'icon'>; size?: 'row' | 'bar' | 'page' }>(), { size: 'row' });
const sizeClasses = computed(() => ({
  row: 'h-11 w-11 rounded-xl text-[0.9375rem]',
  bar: 'h-6 w-6 rounded-md text-[0.625rem]',
  page: 'h-14 w-14 rounded-xl text-lg',
}[props.size]));
const initials = computed(() => {
  const parts = props.application.name.trim().split(/\s+/).filter(Boolean).slice(0, 2);
  if (parts.length === 0) return 'AP';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return parts.map((part) => part[0]?.toUpperCase() ?? '').join('');
});
</script>
