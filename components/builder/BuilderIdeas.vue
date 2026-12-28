<template>
  <!-- Ideas for somebody who does not know what to ask for (REQ-026): sentences as a person would say them. They read as text, not as buttons;
       only under the pointer does a line show that it can be clicked. A click writes the sentence into the field. It never sends. -->
  <ul data-testid="builder-ideas">
    <li v-for="key in ideasFor(kind)" :key="key">
      <button
        type="button"
        class="-mx-2 box-content w-full text-balance rounded-md px-2 py-2 text-left text-[0.9375rem] leading-[1.375rem] text-gray-900 transition-colors hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
        :aria-pressed="key === current ? 'true' : 'false'"
        :data-testid="`builder-idea-${key}`"
        @click="emit('choose', key)"
      >{{ shown(key) }}</button>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { ideasFor, type IdeaKey } from '~/utils/builderIdeas'
import { useLocalization } from '~/composables/useLocalization'

/** `kind`: what stands in the field. `current`: the idea that stands there as it was written. */
defineProps<{ kind: 'agent' | 'team' | null; current: IdeaKey | null }>()
const emit = defineEmits<{ (event: 'choose', key: IdeaKey): void }>()
const { t } = useLocalization()
/** A sentence with a colon at its end waits for his words. */
const shown = (key: IdeaKey) => { const text = t(`agentBuilder.ideas.${key}`).trim(); return text.replace(/:$/, ': …').replace(/：$/, '：…') }
</script>
