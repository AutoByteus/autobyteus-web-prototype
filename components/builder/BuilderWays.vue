<template>
  <!-- The two things he can do here, one short sentence each (DEC-027), in the style of the app's cards (AgentCard.vue) but quieter than
       the message field below. A click leads to the place where he does it. Without a builder there is no such place: only cards. -->
  <div class="grid w-full max-w-3xl grid-cols-[repeat(auto-fit,minmax(min(15rem,100%),1fr))] gap-3" data-testid="builder-ways">
    <component
      :is="active ? 'button' : 'div'"
      v-for="way in WAYS"
      :key="way.name"
      :type="active ? 'button' : undefined"
      class="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left"
      :class="active ? 'transition hover:border-slate-300 hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 motion-reduce:transition-none' : ''"
      :data-testid="`builder-way-${way.name}`"
      @click="active && emit('go', way.name)"
    >
      <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600"><Icon :icon="way.icon" class="h-5 w-5" aria-hidden="true" /></span>
      <span class="min-w-0">
        <span class="block text-sm font-semibold leading-5 text-gray-900">{{ t(`agentBuilder.way.${way.name}`) }}</span>
        <span class="mt-0.5 block text-balance text-sm leading-5 text-gray-600">{{ t(`agentBuilder.way.${way.name}Text`) }}</span>
      </span>
    </component>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { useLocalization } from '~/composables/useLocalization'

defineProps<{ /** There is a builder, so he can act. */ active: boolean }>()
const emit = defineEmits<{ (event: 'go', way: 'create' | 'improve'): void }>()
const { t } = useLocalization()
const WAYS = [{ name: 'create', icon: 'heroicons:plus' }, { name: 'improve', icon: 'heroicons:arrow-trending-up' }] as const
</script>
