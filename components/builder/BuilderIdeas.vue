<template>
  <!-- Ideas for somebody who does not know what to ask for (REQ-026): a click writes the whole text into the field. It never sends. -->
  <ul class="grid gap-2" :class="kind ? '' : 'grid-cols-2'" data-testid="builder-ideas">
    <li v-for="(key, index) in ideasFor(kind)" :key="key" class="min-w-0" :class="ideasFor(kind)[index - 1] === FIRST_IDEAS.at(-1) ? 'mt-3' : ''">
      <button
        type="button"
        class="flex h-full min-h-10 w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left text-sm font-medium leading-5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
        :class="key === current ? 'border-blue-400 bg-blue-50 text-blue-800' : 'border-gray-200 bg-white text-gray-800 hover:border-blue-300 hover:bg-blue-50/60'"
        :aria-pressed="key === current ? 'true' : 'false'"
        :title="t(`agentBuilder.ideas.${key}Text`).trim()"
        :data-testid="`builder-idea-${key}`"
        @click="emit('choose', key)"
      >
        <Icon :icon="IDEA_ICONS[key]" class="h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
        <span class="min-w-0">{{ t(`agentBuilder.ideas.${key}`) }}</span>
      </button>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { FIRST_IDEAS, IDEA_ICONS, ideasFor, type IdeaKey } from '~/utils/builderIdeas'
import { useLocalization } from '~/composables/useLocalization'

/** `kind`: what stands in the field. `current`: the idea that stands there as it was written. */
defineProps<{ kind: 'agent' | 'team' | null; current: IdeaKey | null }>()
const emit = defineEmits<{ (event: 'choose', key: IdeaKey): void }>()
const { t } = useLocalization()
</script>
