<template>
  <!-- Sample questions below the message field (REQ-026), for somebody who does not know what to ask for: sentences as a person would say
       them. They read as text, not as buttons; only under the pointer does a line show that it can be clicked. A click writes the
       sentence into the field, whose text begins at the same edge. It never sends. -->
  <ul ref="listRef" class="px-[0.8125rem]" data-testid="builder-ideas">
    <li v-for="key in seen" :key="key">
      <button type="button" :class="[LINE, 'text-gray-900']" :aria-pressed="key === current ? 'true' : 'false'" :data-testid="`builder-idea-${key}`" @click="emit('choose', key)">{{ shown(key) }}</button>
    </li>
    <li v-if="seen.length < ideas.length">
      <button type="button" :class="[LINE, 'text-gray-600 hover:text-gray-900']" data-testid="builder-ideas-more" @click="more">{{ t('agentBuilder.ideas.more') }}<Icon icon="heroicons:chevron-down" class="ml-1 inline h-4 w-4 align-[-0.1875rem]" aria-hidden="true" /></button>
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
const LINE = '-mx-2 box-content w-full text-balance rounded-md px-2 py-[0.3125rem] text-left text-[0.9375rem] leading-[1.375rem] transition-colors hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40'
/** Four are seen at first. */
const FIRST = 4
const all = ref(false)
const ideas = computed(() => ideasFor(props.kind))
const seen = computed(() => (all.value ? ideas.value : ideas.value.slice(0, FIRST)))
const listRef = ref<HTMLElement | null>(null)
/** The line that was clicked is gone: the first new sentence has the focus, and in a low window the last one comes into sight. */
const more = async () => {
  all.value = true
  await nextTick()
  const lines = listRef.value?.querySelectorAll('button')
  lines?.[FIRST]?.focus({ preventScroll: true })
  lines?.[lines.length - 1]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
}
/** A sentence with a colon at its end waits for his words. */
const shown = (key: IdeaKey) => t(`agentBuilder.ideas.${key}`).trim().replace(/:$/, ': …').replace(/：$/, '：…')
</script>
