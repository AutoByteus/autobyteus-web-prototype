<template>
  <!-- One line for each piece of work, under the Agent Builder's row (the pattern of kept New chats and running
       applications). Elsewhere in the app only what works or needs the user; in the place also what was done. -->
  <ul v-if="shown.length" v-bind="$attrs" data-test="builder-work-rows" :aria-label="t('agentBuilder.rows.aria')">
    <li v-for="work in shown" :key="work.id" class="group relative mt-px first:mt-0.5">
      <NuxtLink
        :to="`/agent-builder/${work.id}`"
        class="flex min-w-0 items-center gap-2 rounded-md py-1.5 pl-3 pr-9 text-left text-[0.8125rem] leading-5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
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
      <button
        type="button"
        class="absolute right-1.5 top-1/2 inline-flex -translate-y-1/2 rounded-md p-1 text-gray-400 transition-colors hover:bg-gray-200 hover:text-gray-700 focus:outline-none focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-indigo-500 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
        :class="work.id === openId ? 'opacity-100' : 'opacity-0'"
        :title="t('agentBuilder.delete.action')"
        :aria-label="t('agentBuilder.delete.actionFor', { name: nameOf(work) })"
        data-test="builder-work-delete"
        @click="asked = work"
      ><Icon icon="heroicons:trash-20-solid" class="h-3.5 w-3.5" aria-hidden="true" /></button>
    </li>
    <li v-if="inPlace && hidden" class="mt-px">
      <button type="button" class="flex w-full items-center rounded-md py-1.5 pl-9 pr-3 text-left text-[0.8125rem] leading-5 text-gray-500 transition-colors hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500" data-test="builder-work-earlier" @click="all = true">{{ t('agentBuilder.rows.earlier') }}</button>
    </li>
  </ul>
  <ProjectDialogFrame v-if="asked" :title="t('agentBuilder.delete.title')" test-id="builder-delete-dialog" @close="asked = null">
    <p class="text-sm leading-6 text-slate-700">{{ asked.subject ? t('agentBuilder.delete.text', { name: asked.subject.name }) : t('agentBuilder.delete.textNew') }}</p>
    <p v-if="stillWorks" class="mt-2 text-sm leading-6 text-slate-700">{{ t('agentBuilder.delete.working') }}</p>
    <template #actions>
      <button type="button" data-dialog-initial-focus class="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" @click="asked = null">{{ t('agentBuilder.delete.cancel') }}</button>
      <button type="button" class="rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1" data-testid="builder-delete-confirm" @click="remove">{{ t(stillWorks ? 'agentBuilder.delete.stopAndDelete' : 'agentBuilder.delete.action') }}</button>
    </template>
  </ProjectDialogFrame>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import ProjectDialogFrame from '~/components/projects/ProjectDialogFrame.vue'
import BuilderStateDot from './BuilderStateDot.vue'
import { useLocalization } from '~/composables/useLocalization'
import type { Work } from '~/prototype/builder/builderWorld.mjs'
import { useAgentBuilderStore } from '~/stores/agentBuilderStore'
import { useAppLayoutStore } from '~/stores/appLayoutStore'

const RECENT = 4
defineOptions({ inheritAttrs: false })
const router = useRouter()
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
const asked = ref<Work | null>(null)
const stillWorks = computed(() => { const now = store.works.find((work) => work.id === asked.value?.id); return now?.state === 'working' || now?.state === 'waitsForComputer' })
const remove = async () => {
  const id = asked.value!.id
  const wasOpen = id === openId.value
  asked.value = null
  store.remove(id)
  if (wasOpen) return void await router.push('/agent-builder')
  await nextTick()
  document.querySelector<HTMLElement>('[data-work]')?.focus()
}
const closeDrawer = () => useAppLayoutStore().closeMobileMenu()
</script>
