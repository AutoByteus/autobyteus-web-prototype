<template>
  <!-- Empty: where he drops one; a click opens the list when it is collapsed. Filled: which one it is, a sentence if he likes, and Start. Nothing runs before that. -->
  <button
    v-if="!subject"
    type="button"
    class="flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-8 text-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 motion-reduce:transition-none"
    :class="dragging === 'over' ? 'border-blue-500 bg-blue-50' : dragging === 'away' ? 'border-blue-300 bg-blue-50/40' : 'border-gray-300 bg-white'"
    data-testid="builder-area"
    @click="emit('list')"
  >
    <Icon icon="heroicons:arrow-down-tray" class="h-7 w-7" :class="dragging === 'no' ? 'text-gray-400' : 'text-blue-600'" aria-hidden="true" />
    <span class="mt-3 text-base font-medium" :class="dragging === 'no' ? 'text-gray-800' : 'text-blue-700'">{{ t(dragging === 'no' ? 'agentBuilder.improve.drag' : 'agentBuilder.improve.drop') }}</span>
  </button>
  <form
    v-else
    class="flex flex-col rounded-xl border bg-white shadow-sm transition-colors motion-reduce:transition-none"
    :class="dragging === 'no' ? 'border-gray-300 focus-within:border-blue-400' : 'border-blue-500 ring-2 ring-blue-500/30'"
    data-testid="builder-ready"
    @submit.prevent="emit('start')"
  >
    <div class="flex items-center gap-3 border-b border-gray-100 py-3 pl-4 pr-2.5">
      <BuilderAvatar :target="subject" size="header" />
      <div class="min-w-0 flex-1">
        <p class="truncate text-[0.9375rem] font-semibold leading-5 text-gray-900">{{ subject.name }}</p>
        <p v-if="subject.description" class="truncate text-xs leading-5 text-gray-500">{{ subject.description }}</p>
      </div>
      <button type="button" class="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" :aria-label="t('agentBuilder.improve.remove', { name: subject.name })" data-testid="builder-ready-remove" @click="emit('remove')"><Icon icon="heroicons:x-mark" class="h-4 w-4" aria-hidden="true" /></button>
    </div>
    <textarea
      :value="text"
      rows="2"
      class="min-h-[3.75rem] w-full flex-1 resize-none border-0 bg-transparent px-4 py-3 text-[0.9375rem] leading-6 text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-0"
      :placeholder="t('agentBuilder.improve.optional')"
      :aria-label="t('agentBuilder.improve.optional')"
      data-testid="builder-better"
      @input="emit('update:text', ($event.target as HTMLTextAreaElement).value)"
      @keydown.enter.exact="onEnter"
    ></textarea>
    <div class="flex items-center gap-4 py-2.5 pl-4 pr-2.5">
      <p class="min-w-0 flex-1 text-xs leading-[1.125rem] text-gray-500">{{ t('agentBuilder.improve.note') }}</p>
      <button ref="startRef" type="submit" class="inline-flex min-h-9 shrink-0 items-center rounded-md bg-blue-600 px-5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-70" :disabled="starting" data-testid="builder-start-order">{{ t('agentBuilder.improve.start') }}</button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import BuilderAvatar from './BuilderAvatar.vue'
import { useLocalization } from '~/composables/useLocalization'
import type { BuilderTarget } from '~/prototype/builder/builderWorld.mjs'

const props = defineProps<{ subject: BuilderTarget | null; text: string; /** An agent is on its way: `over` this side of the page, or still `away`. */ dragging: 'no' | 'away' | 'over'; starting: boolean }>()
const emit = defineEmits<{ (event: 'update:text', text: string): void; (event: 'list'): void; (event: 'remove'): void; (event: 'start'): void }>()
const { t } = useLocalization()
const startRef = ref<HTMLElement | null>(null)
// No typing is needed: Enter starts.
watch(() => props.subject?.id, async (id) => { if (!id) return; await nextTick(); startRef.value?.focus({ preventScroll: false }) })
const onEnter = (event: KeyboardEvent) => { if (event.isComposing) return; event.preventDefault(); emit('start') }
</script>
