<template>
  <!-- His conversations with the App Builder, under its row, as the Agent Builder's of a single agent (BuilderWorkRows.vue). -->
  <ul v-if="shown.length" data-test="app-builder-work-rows" :aria-label="t('appBuilder.rows.aria')">
    <li v-for="work in shown" :key="work.id" class="group relative mt-px first:mt-0.5">
      <NuxtLink
        :to="`/app-builder/${work.id}`"
        class="flex min-w-0 items-center gap-2 rounded-md py-1.5 pl-3 pr-2 text-left text-[0.8125rem] leading-5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
        :class="work.id === openId ? 'bg-gray-100 font-semibold text-gray-900' : 'text-gray-700 hover:bg-gray-100'"
        :aria-current="work.id === openId ? 'page' : undefined"
        :title="[nameOf(work), work.target && work.sentence, statusText(work)].filter(Boolean).join(' · ')"
        data-test="app-builder-work-row"
        :data-work="work.id"
        @click="layout.closeMobileMenu()"
      >
        <span class="flex h-4 w-4 shrink-0 items-center justify-center"><StatusDot :status="store.shownStatusOf(work)" /></span>
        <span class="min-w-0 flex-1 truncate">{{ nameOf(work) }}</span>
        <span class="sr-only">{{ statusText(work) }}</span>
        <!-- The bin takes the place of the age under the pointer, as in the app's run rows. -->
        <span class="min-w-6 shrink-0 text-right text-xs font-normal tabular-nums text-gray-400 group-hover:invisible group-has-[button:focus-visible]:invisible [@media(hover:none)]:invisible">{{ ageOf(work) }}</span>
      </NuxtLink>
      <button
        type="button"
        class="absolute right-1.5 top-1/2 inline-flex -translate-y-1/2 rounded-md p-1 text-gray-400 opacity-0 transition-colors hover:bg-gray-200 hover:text-gray-700 focus:outline-none focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-indigo-500 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
        :title="t('agentBuilder.delete.action')"
        :aria-label="t('agentBuilder.delete.actionFor', { title: nameOf(work) })"
        data-test="app-builder-work-delete"
        @click="asked = work"
      ><Icon icon="heroicons:trash-20-solid" class="h-3.5 w-3.5" aria-hidden="true" /></button>
    </li>
    <li v-if="inPlace && shown.length < store.works.length" class="mt-px">
      <button type="button" class="flex w-full items-center rounded-md py-1.5 pl-9 pr-3 text-left text-[0.8125rem] leading-5 text-gray-500 transition-colors hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500" @click="all = true">{{ t('agentBuilder.rows.earlier') }}</button>
    </li>
  </ul>
  <BuilderDeleteDialog v-if="asked" :text="building ? t('appBuilder.delete.textBuilding', { task: building }) : t('appBuilder.delete.text')" :working="Boolean(store.byId(asked.id)?.working)" @close="asked = null" @delete="remove" />
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import BuilderDeleteDialog from '~/components/builder/BuilderDeleteDialog.vue'
import StatusDot from '~/components/workspace/common/StatusDot.vue'
import { useLocalization } from '~/composables/useLocalization'
import type { AppWork } from '~/prototype/appBuilder/appBuilderWorld.mjs'
import { useAppBuilderStore } from '~/stores/appBuilderStore'
import { useAppLayoutStore } from '~/stores/appLayoutStore'
import { useRunHistoryStore } from '~/stores/runHistoryStore'
import { agentActivityPresentation } from '~/utils/agentActivityPresentation'

defineOptions({ inheritAttrs: false })
const { t } = useLocalization()
const route = useRoute()
const router = useRouter()
const store = useAppBuilderStore()
const layout = useAppLayoutStore()
const history = useRunHistoryStore()
store.refresh()

const RECENT = 5
const DAY = 24 * 60 * 60 * 1000
const all = ref(false)
const inPlace = computed(() => route.path.startsWith('/app-builder'))
const openId = computed(() => (inPlace.value ? String(route.params.id ?? '') : ''))
const shown = computed(() => store.works.filter((work, index) => work.working || (inPlace.value ? all.value || index < RECENT || work.id === openId.value : Date.now() - work.lastAt < DAY)))
const nameOf = (work: AppWork) => work.target?.name ?? work.sentence
const statusText = (work: AppWork) => t(agentActivityPresentation({ status: store.shownStatusOf(work) }).labelKey)

const minute = ref(0)
let timer: ReturnType<typeof setInterval> | null = null
onMounted(() => { timer = setInterval(() => { minute.value += 1 }, 60_000) })
onBeforeUnmount(() => { if (timer) clearInterval(timer) })
const ageOf = (work: AppWork) => { void minute.value; return history.formatRelativeTime(new Date(work.lastAt).toISOString()) }

const asked = ref<AppWork | null>(null)
/** The part its team builds; it stops with the conversation. */
const building = computed(() => (asked.value && store.byId(asked.value.id)?.building) ?? null)
const remove = async () => {
  const { id } = asked.value!
  asked.value = null
  if (openId.value === id) await router.push('/app-builder')
  store.remove(id)
}
</script>
