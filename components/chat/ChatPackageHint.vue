<template>
  <!-- autobyteus-1068: the AutoByteus agent package is not on this node. One row below the field, out of the page's flow, so that nothing
       above it moves when it comes or goes. New chat imports nothing itself. In a narrow page both actions go below the sentence together. -->
  <div class="absolute inset-x-0 top-full flex flex-wrap items-center justify-center gap-x-4 gap-y-3 pb-6 pt-6 text-center text-sm text-gray-700" data-test="chat-package-hint">
    <p class="[text-wrap:pretty]">{{ $t('chat.package.missing') }}</p>
    <div class="flex items-center gap-4">
      <NuxtLink :to="{ path: '/settings', query: { section: 'agent-packages', source: BUILDER_PACKAGE_URL } }" class="inline-flex h-8 items-center whitespace-nowrap rounded-lg border border-gray-300 bg-white px-3 font-medium text-gray-800 transition-colors hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1" data-test="chat-package-import">{{ $t('chat.package.import') }}</NuxtLink>
      <a :href="BUILDER_PACKAGE_URL" target="_blank" rel="noopener noreferrer" :title="BUILDER_PACKAGE_URL" class="inline-flex items-center gap-1 whitespace-nowrap rounded text-gray-600 hover:text-gray-900 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-test="chat-package-github">{{ $t('chat.package.github') }}<Icon icon="heroicons:arrow-top-right-on-square" class="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" /></a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { BUILDER_PACKAGE_URL } from '~/stores/agentBuilderStore'
</script>
