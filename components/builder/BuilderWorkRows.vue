<template>
  <!-- His conversations with the Agent Builder, under its row, with the dots of the app's run lists: from every page those that
       work or answered within a day; in the place the latest ones, and the others by "Earlier". -->
  <ul v-if="shown.length" data-test="builder-work-rows" :aria-label="t('agentBuilder.rows.aria')">
    <li v-for="work in shown" :key="work.id" class="group relative mt-px first:mt-0.5">
      <NuxtLink
        :to="`/agent-builder/${work.id}`"
        class="flex min-w-0 items-center gap-2 rounded-md py-1.5 pl-3 pr-9 text-left text-[0.8125rem] leading-5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
        :class="work.id === openId ? 'bg-gray-100 font-semibold text-gray-900' : 'text-gray-700 hover:bg-gray-100'"
        :aria-current="work.id === openId ? 'page' : undefined"
        :title="[nameOf(work), work.target && work.sentence, statusText(work)].filter(Boolean).join(' · ')"
        data-test="builder-work-row"
        :data-work="work.id"
        @click="closeDrawer"
      >
        <span class="flex h-4 w-4 shrink-0 items-center justify-center"><StatusDot :status="store.statusOf(work)" /></span>
        <span class="min-w-0 truncate">{{ nameOf(work) }}</span>
        <span class="sr-only">{{ statusText(work) }}</span>
      </NuxtLink>
      <button
        type="button"
        class="absolute right-1.5 top-1/2 inline-flex -translate-y-1/2 rounded-md p-1 text-gray-400 transition-colors hover:bg-gray-200 hover:text-gray-700 focus:outline-none focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-indigo-500 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
        :class="work.id === openId ? 'opacity-100' : 'opacity-0'"
        :title="t('agentBuilder.delete.action')"
        :aria-label="t('agentBuilder.delete.actionFor', { title: nameOf(work) })"
        data-test="builder-work-delete"
        @click="asked = work"
      ><Icon icon="heroicons:trash-20-solid" class="h-3.5 w-3.5" aria-hidden="true" /></button>
    </li>
    <li v-if="inPlace && shown.length < store.works.length" class="mt-px">
      <button type="button" class="flex w-full items-center rounded-md py-1.5 pl-9 pr-3 text-left text-[0.8125rem] leading-5 text-gray-500 transition-colors hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500" data-test="builder-work-earlier" @click="all = true">{{ t('agentBuilder.rows.earlier') }}</button>
    </li>
  </ul>
  <BuilderDeleteDialog v-if="asked" :work="asked" @close="asked = null" />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import BuilderDeleteDialog from './BuilderDeleteDialog.vue'
import StatusDot from '~/components/workspace/common/StatusDot.vue'
import { useLocalization } from '~/composables/useLocalization'
import type { Work } from '~/prototype/builder/builderWorld.mjs'
import { useAgentBuilderStore } from '~/stores/agentBuilderStore'
import { useAppLayoutStore } from '~/stores/appLayoutStore'
import { agentActivityPresentation } from '~/utils/agentActivityPresentation'

defineOptions({ inheritAttrs: false })
const { t } = useLocalization()
const route = useRoute()
const store = useAgentBuilderStore()
store.refresh()

const RECENT = 5
const DAY = 24 * 60 * 60 * 1000
const all = ref(false)
const inPlace = computed(() => route.path.startsWith('/agent-builder'))
const openId = computed(() => (inPlace.value ? String(route.params.id ?? '') : ''))
const shown = computed(() => store.works.filter((work, index) => work.state === 'working' || (inPlace.value ? all.value || index < RECENT || work.id === openId.value : Date.now() - (work.log.at(-1)?.at ?? 0) < DAY)))
const nameOf = (work: Work) => work.target?.name ?? work.sentence
const statusText = (work: Work) => t(agentActivityPresentation({ status: store.statusOf(work) }).labelKey)
const asked = ref<Work | null>(null)
const closeDrawer = () => useAppLayoutStore().closeMobileMenu()
</script>
