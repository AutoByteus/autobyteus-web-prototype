<template>
  <!-- Sample questions below the message field (REQ-026), for somebody who does not know what to ask for: sentences as a person would say
       them. They are text, not buttons: no box and no ground, but the page's own font and the app's blue say at once that they can be
       clicked (DEC-051). A click writes the sentence into the field, whose text begins at the same edge. It never sends. -->
  <ul ref="listRef" class="px-[0.8125rem]" data-testid="builder-ideas">
    <li v-for="key in seen" :key="key">
      <button type="button" :class="[LINE, $style.sentence, 'text-blue-700 underline-offset-4 hover:underline']" :aria-pressed="key === current ? 'true' : 'false'" :data-testid="`builder-idea-${key}`" @click="emit('choose', key)">{{ shown(key) }}</button>
    </li>
    <li v-if="ideas.length > FIRST">
      <button type="button" :class="[LINE, 'text-[0.9375rem] text-gray-600 hover:text-gray-900']" data-testid="builder-ideas-more" @click="more">{{ t('agentBuilder.ideas.more') }}<Icon icon="heroicons:arrow-path" class="ml-1.5 inline h-4 w-4 align-[-0.1875rem]" aria-hidden="true" /></button>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { ideasFor, type IdeaKey } from '~/utils/builderIdeas'
import { useLocalization } from '~/composables/useLocalization'

/** `kind`: what stands in the field. `current`: the idea that stands there as it was written. */
const props = defineProps<{ kind: 'agent' | 'team' | null; current: IdeaKey | null }>()
const emit = defineEmits<{ (event: 'choose', key: IdeaKey): void }>()
const { t } = useLocalization()
const LINE = '-mx-1 block max-w-full text-balance rounded px-1 py-[0.3125rem] text-left leading-[1.375rem] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40'
/** Four are seen. More puts the others in their place, and then the first ones again: the page never gets longer, so nothing moves. */
const FIRST = 4
const others = ref(false)
const ideas = computed(() => ideasFor(props.kind))
const seen = computed(() => (others.value ? ideas.value.slice(FIRST) : ideas.value.slice(0, FIRST)))
const listRef = ref<HTMLElement | null>(null)
/** The first of the new sentences has the focus. */
const more = async () => {
  others.value = !others.value
  await nextTick()
  listRef.value?.querySelector('button')?.focus({ preventScroll: true })
}
/** A sentence with a colon at its end waits for his words. */
const shown = (key: IdeaKey) => t(`agentBuilder.ideas.${key}`).trim().replace(/:$/, ': …').replace(/：$/, '：…')
</script>

<style module>
/* The font of Create and Improve at the top of the page; its file comes with BuilderInfo.vue. Chinese takes the system's. */
.sentence { font-family: 'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif; font-size: 1.0625rem; font-weight: 500; }
/* Little room (the page is the container, BuilderMain.vue): as large as the sentences of Create and Improve there, each still on one line. */
@container (max-width: 36rem) { .sentence { font-size: 0.9375rem; } }
</style>
