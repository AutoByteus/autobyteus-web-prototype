<template>
  <!-- A few typical orders (REQ-026): a click writes the whole text into the field, where he can change it. It never sends. -->
  <ul class="flex flex-wrap justify-center gap-2" :aria-label="t('agentBuilder.examples')" data-testid="builder-examples">
    <li v-for="name in names" :key="name">
      <button
        type="button"
        class="rounded-full border border-gray-200 bg-white px-3 py-1 text-[0.8125rem] leading-5 text-gray-600 transition-colors hover:border-gray-300 hover:bg-gray-50 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
        :title="t(`agentBuilder.examples.${name}Text`)"
        :data-testid="`builder-example-${name}`"
        @click="emit('choose', t(`agentBuilder.examples.${name}Text`))"
      >{{ t(`agentBuilder.examples.${name}`) }}</button>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLocalization } from '~/composables/useLocalization'

/** What stands in the field: examples of what to improve, else of what to create. */
const props = defineProps<{ subject: 'agent' | 'team' | null }>()
const emit = defineEmits<{ (event: 'choose', text: string): void }>()
const { t } = useLocalization()
const names = computed(() => (!props.subject ? ['video', 'research', 'email'] : ['learn', props.subject === 'team' ? 'teamwork' : 'shorter', 'test']))
</script>
