<template>
  <!-- What only the user can do. PLACEHOLDER: only the action and the description; how a request looks for every agent
       comes from autobyteus-54 (request_user_action). -->
  <section class="my-3 max-w-2xl rounded-xl border border-gray-200 bg-white px-4 py-3" data-testid="user-request">
    <h3 class="text-sm font-semibold text-gray-900">{{ segment.action }}</h3>
    <p class="mt-0.5 text-sm leading-6 text-gray-700">{{ segment.description }}</p>
  </section>
</template>

<script setup lang="ts">
import type { UserRequestSegment } from '~/types/segments'

defineProps<{ segment: UserRequestSegment }>()
</script>
