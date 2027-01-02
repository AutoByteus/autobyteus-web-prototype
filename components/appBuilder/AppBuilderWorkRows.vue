<template>
  <!-- His conversations with the App Builder, under its row, as the Agent Builder's (BuilderWorkRows.vue). While a team builds a part, or stands still with it, an
       arrow folds and unfolds the team below it: the rows of the app's run lists (AgentRunTaskRows.vue). A click on the row opens the
       conversation and unfolds them; on the one that is open it folds and unfolds, as a team's row in the run lists. -->
  <ul v-if="shown.length" class="builder-rows" data-test="app-builder-work-rows" :aria-label="t('appBuilder.rows.aria')">
    <li v-for="work in shown" :key="work.id" class="mt-px first:mt-0.5">
      <div class="group relative">
      <NuxtLink
        :to="`/app-builder/${work.id}`"
        class="flex min-w-0 items-center gap-2 rounded-md py-1.5 pl-3 pr-2 text-left text-[0.8125rem] leading-5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
        :class="work.id !== openId ? 'text-gray-700 hover:bg-gray-100' : memberOpen ? 'font-semibold text-gray-900 hover:bg-gray-100' : 'bg-gray-100 font-semibold text-gray-900'"
        :aria-current="isOpenItself(work) ? 'page' : undefined"
        :aria-expanded="hasTeam(work) ? isUnfolded(work) : undefined"
        :title="[nameOf(work), work.target && work.sentence, statusText(work)].filter(Boolean).join(' · ')"
        data-test="app-builder-work-row"
        :data-work="work.id"
        @click="openRow(work)"
      >
        <span class="flex h-4 w-4 shrink-0 items-center justify-center"><StatusDot :status="store.shownStatusOf(work)" /></span>
        <span class="min-w-0 flex-1 truncate">{{ nameOf(work) }}</span>
        <span class="sr-only">{{ statusText(work) }}</span>
        <WaitingMark :waiting="handAt(runIdOf(work), hasTeam(work) && !isUnfolded(work))" />
        <!-- The bin takes the place of the age under the pointer, as in the app's run rows. -->
        <span class="min-w-6 shrink-0 text-right text-xs font-normal tabular-nums text-gray-400 group-hover:invisible group-has-[button:focus-visible]:invisible [@media(hover:none)]:invisible">{{ ageOf(work) }}</span>
      </NuxtLink>
      <button
        v-if="hasTeam(work)"
        type="button"
        class="absolute inset-y-0 left-0 inline-flex w-4 items-center justify-center rounded text-gray-400 transition-colors hover:text-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
        :aria-expanded="isUnfolded(work)"
        :aria-label="arrowLabel(work)"
        :title="arrowLabel(work)"
        data-test="app-builder-work-arrow"
        @click="setUnfolded(work, !isUnfolded(work))"
      ><Icon icon="heroicons:chevron-down-20-solid" class="h-3.5 w-3.5 transition-transform motion-reduce:transition-none" :class="isUnfolded(work) ? 'rotate-0' : '-rotate-90'" aria-hidden="true" /></button>
      <button
        type="button"
        class="absolute right-1.5 top-1/2 inline-flex -translate-y-1/2 rounded-md p-1 text-gray-400 opacity-0 transition-colors hover:bg-gray-200 hover:text-gray-700 focus:outline-none focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-indigo-500 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
        :title="t('agentBuilder.delete.action')"
        :aria-label="t('agentBuilder.delete.actionFor', { title: nameOf(work) })"
        data-test="app-builder-work-delete"
        @click="asked = work"
      ><Icon icon="heroicons:trash-20-solid" class="h-3.5 w-3.5" aria-hidden="true" /></button>
      </div>
      <AgentRunTaskRows
        v-show="isUnfolded(work)"
        :run-id="runIdOf(work)"
        :label="nameOf(work)"
        :run-selected="work.id === openId"
        :has-collaboration="work.teams.length > 0"
        @select-run="openMember(work)"
        @open-run="openItself(work)"
      />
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
import AgentRunTaskRows from '~/components/workspace/history/AgentRunTaskRows.vue'
import StatusDot from '~/components/workspace/common/StatusDot.vue'
import WaitingMark from '~/components/workspace/common/WaitingMark.vue'
import { useLocalization } from '~/composables/useLocalization'
import { useWaitingForYou } from '~/composables/useWaitingForYou'
import type { AppWork } from '~/prototype/appBuilder/appBuilderWorld.mjs'
import { useAgentRunCollaborationStore } from '~/stores/agentRunCollaborationStore'
import { appBuilderRunId, useAppBuilderStore } from '~/stores/appBuilderStore'
import { useAppLayoutStore } from '~/stores/appLayoutStore'
import { useRunHistoryStore } from '~/stores/runHistoryStore'
import { useWorkspaceCenterViewStore } from '~/stores/workspaceCenterViewStore'
import { agentActivityPresentation } from '~/utils/agentActivityPresentation'

defineOptions({ inheritAttrs: false })
const { t } = useLocalization()
const route = useRoute()
const router = useRouter()
const store = useAppBuilderStore()
const layout = useAppLayoutStore()
const history = useRunHistoryStore()
const collaboration = useAgentRunCollaborationStore()
const center = useWorkspaceCenterViewStore()
const { handAt } = useWaitingForYou()
store.refresh()

const RECENT = 5
const DAY = 24 * 60 * 60 * 1000
const all = ref(false)
const inPlace = computed(() => route.path.startsWith('/app-builder'))
const openId = computed(() => (inPlace.value ? String(route.params.id ?? '') : ''))
const shown = computed(() => store.works.filter((work, index) => work.working || (inPlace.value ? all.value || index < RECENT || work.id === openId.value : Date.now() - work.lastAt < DAY)))
const nameOf = (work: AppWork) => work.target?.name ?? work.sentence
const statusText = (work: AppWork) => t(agentActivityPresentation({ status: store.shownStatusOf(work) }).labelKey)

const runIdOf = (work: AppWork) => appBuilderRunId(work.id)
/** A part is open: its team is below the row, also while it stands still. */
const hasTeam = (work: AppWork) => work.teams.some((team) => !team.done)
const isUnfolded = (work: AppWork) => store.unfolded[work.id] ?? false
const setUnfolded = (work: AppWork, value: boolean) => { store.unfolded = { ...store.unfolded, [work.id]: value } }
const arrowLabel = (work: AppWork) => t(isUnfolded(work) ? 'workspace.history.hierarchy.collapse' : 'workspace.history.hierarchy.expand', { name: nameOf(work) })
/** The conversation of a member is open, not the App Builder's: its own row is the marked one. */
const memberOpen = computed(() => Boolean(openId.value && collaboration.selectedChild(appBuilderRunId(openId.value))))
const isOpenItself = (work: AppWork) => work.id === openId.value && !memberOpen.value
const showItself = (work: AppWork) => { collaboration.selectStandaloneRun(runIdOf(work)); center.showChat(); layout.closeMobileMenu() }
/** The row opens the conversation (its link leads there) and unfolds the team, also one that comes later. The one that is open itself folds and
    unfolds; a menu over the page (narrow window) then stays open, so that he sees it. */
const openRow = (work: AppWork) => {
  if (isOpenItself(work) && hasTeam(work)) { setUnfolded(work, !isUnfolded(work)); center.showChat(); return }
  if (!isOpenItself(work)) setUnfolded(work, true)
  showItself(work)
}
const openMember = (work: AppWork) => { if (work.id !== openId.value) void router.push(`/app-builder/${work.id}`); center.showChat(); layout.closeMobileMenu() }
const openItself = (work: AppWork) => { showItself(work); if (work.id !== openId.value) void router.push(`/app-builder/${work.id}`) }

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

<style scoped>
.builder-rows { container: workspace-history-panel / inline-size; }
</style>
<style scoped src="../builder/builderRows.css"></style>
