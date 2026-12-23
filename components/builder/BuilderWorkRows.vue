<template>
  <!-- One line for each piece of work, under the Agent Builder's row (the pattern of kept New chats and running
       applications). Elsewhere in the app only what works or needs the user; in the place also what was done. -->
  <ul v-if="shown.length" data-test="builder-work-rows" :aria-label="t('agentBuilder.rows.aria')">
    <li v-for="work in shown" :key="work.id" class="mt-px first:mt-0.5">
      <NuxtLink
        :to="`/agent-builder/${work.id}`"
        class="flex min-w-0 items-center gap-2 rounded-md py-1.5 pl-3 pr-3 text-left text-[0.8125rem] leading-5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
        :class="work.id === openId ? 'bg-gray-100 font-semibold text-gray-900' : 'text-gray-700 hover:bg-gray-100'"
        :aria-current="work.id === openId ? 'page' : undefined"
        :title="`${nameOf(work)} · ${t(`agentBuilder.state.${work.state}`)}`"
        data-test="builder-work-row"
        :data-work="work.id"
        @click="closeDrawer"
      >
        <span class="flex h-4 w-4 shrink-0 items-center justify-center"><BuilderStateDot :state="work.state" /></span>
        <span class="min-w-0 truncate">{{ nameOf(work) }}</span>
        <span class="sr-only">{{ t(`agentBuilder.state.${work.state}`) }}</span>
      </NuxtLink>
    </li>
    <li v-if="inPlace && hidden" class="mt-px">
      <button type="button" class="flex w-full items-center rounded-md py-1.5 pl-9 pr-3 text-left text-[0.8125rem] leading-5 text-gray-500 transition-colors hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500" data-test="builder-work-earlier" @click="all = true">{{ t('agentBuilder.rows.earlier') }}</button>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import BuilderStateDot from './BuilderStateDot.vue'
import { useLocalization } from '~/composables/useLocalization'
import type { Work } from '~/prototype/builder/builderWorld.mjs'
import { useAgentBuilderStore } from '~/stores/agentBuilderStore'
import { useAppLayoutStore } from '~/stores/appLayoutStore'

const RECENT = 4
const { t } = useLocalization()
const route = useRoute()
const store = useAgentBuilderStore()
store.refresh()

const all = ref(false)
const inPlace = computed(() => route.path.startsWith('/agent-builder'))
const openId = computed(() => (inPlace.value ? String(route.params.id ?? '') : ''))
const isOpen = (work: Work) => work.state !== 'done' && work.state !== 'stopped'
const shown = computed(() => store.works.filter((work, index) => isOpen(work) || (inPlace.value && (all.value || index < RECENT || work.id === openId.value))))
const hidden = computed(() => store.works.length - shown.value.length)
const nameOf = (work: Work) => work.subject?.name ?? t(work.newKind === 'team' ? 'agentBuilder.rows.newTeam' : 'agentBuilder.rows.newAgent')
const closeDrawer = () => useAppLayoutStore().closeMobileMenu()
</script>
