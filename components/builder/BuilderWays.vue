<template>
  <!-- What one can do here, in one sentence each (DEC-027). Plain text in the page's head: nothing to click, so nothing that looks like it. -->
  <dl class="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm leading-6" data-testid="builder-ways">
    <template v-for="way in ['create', 'improve']" :key="way">
      <dt class="font-semibold text-gray-900">{{ t(`agentBuilder.way.${way}`) }}</dt>
      <dd class="text-pretty text-gray-500">{{ t(`agentBuilder.way.${way}Text`) }}</dd>
    </template>
  </dl>
</template>

<script setup lang="ts">
import { useLocalization } from '~/composables/useLocalization'

const { t } = useLocalization()
</script>
