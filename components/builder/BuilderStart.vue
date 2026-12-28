<template>
  <!-- The tab Builder on the main page. Quiet questions, and below them sentences as a person would say them. Nothing in the field: ideas for creating, and
       below them what he can improve. An agent or team in the field: ideas for improving it, in place of the list. -->
  <div ref="rootRef" class="flex h-full flex-col overflow-y-auto bg-white" data-testid="builder-start">
    <template v-if="!subject">
      <section class="shrink-0 px-5 pt-5">
        <h2 class="mb-1.5 text-sm font-medium leading-5 text-gray-700">{{ t('agentBuilder.ask.create') }}</h2>
        <BuilderIdeas :kind="null" :current="store.ideaInField" @choose="write" />
      </section>
      <BuilderList class="mt-6" :subjects="store.subjects" @choose="choose" @drag="drag" />
    </template>
    <section v-else class="px-5 pb-6 pt-5">
      <header class="mb-4 flex items-center gap-3">
        <BuilderAvatar :target="subject" />
        <div class="min-w-0">
          <h2 class="truncate text-sm font-semibold leading-5 text-gray-900" data-testid="builder-improve-title">{{ subject.name }}</h2>
          <button type="button" class="rounded text-sm font-medium leading-5 text-blue-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40" data-testid="builder-choose-another" @click="another">{{ t('agentBuilder.improve.another') }}</button>
        </div>
      </header>
      <h3 class="mb-1.5 text-sm font-medium leading-5 text-gray-700">{{ t('agentBuilder.ask.better') }}</h3>
      <BuilderIdeas :kind="subject.kind" :current="store.ideaInField" @choose="write" />
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, nextTick, ref } from 'vue'
import BuilderAvatar from './BuilderAvatar.vue'
import BuilderIdeas from './BuilderIdeas.vue'
import BuilderList from './BuilderList.vue'
import type { IdeaKey } from '~/utils/builderIdeas'
import { START_SURFACE_SIDE } from '~/composables/layout/useStartSurfaceTools'
import { useLocalization } from '~/composables/useLocalization'
import type { BuilderTarget } from '~/prototype/builder/builderWorld.mjs'
import { useAgentBuilderStore } from '~/stores/agentBuilderStore'

const { t } = useLocalization()
const store = useAgentBuilderStore()
const side = inject(START_SURFACE_SIDE, null)
const rootRef = ref<HTMLElement | null>(null)
const subject = computed(() => store.draft.subject)
/** Over the page (narrow window) this tab stays open after he chose, now with the ideas; what he clicked is gone, so the first of them gets the focus. */
const stay = () => { void nextTick(() => rootRef.value?.querySelector<HTMLElement>('[data-testid^="builder-idea-"]')?.focus()) }
const choose = (next: BuilderTarget) => { const over = side?.drawer.value; store.put(next, { focus: !over }); if (over) stay() }
const write = (key: IdeaKey) => { side?.closeDrawer(); store.writeIdea(key, t(`agentBuilder.ideas.${key}`)) }
const drag = (next: BuilderTarget | null) => { store.dragged = next }
/** The list is back, on the side he came from. */
const another = () => { store.put(null, { focus: false }); void nextTick(() => rootRef.value?.querySelector<HTMLElement>('[data-testid="builder-list-search"]')?.focus()) }
</script>
