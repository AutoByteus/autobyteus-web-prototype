<template>
  <!-- His conversations with the Agent Builder, under its row, as the app's run rows: an agent's with its dot; a team's with an
       arrow as well, and its members below it while it is unfolded. From every page those that work or answered within a day; in the
       place the latest ones, and the others by "Earlier". -->
  <ul v-if="shown.length" class="builder-rows" data-test="builder-work-rows" :aria-label="t('agentBuilder.rows.aria')">
    <li v-for="{ work, team, unfolded } in shown" :key="work.id" class="mt-px first:mt-0.5">
      <div class="group relative">
        <NuxtLink
          :to="`/agent-builder/${work.id}`"
          class="flex min-w-0 items-center gap-2 rounded-md py-1.5 pl-3 pr-2 text-left text-[0.8125rem] leading-5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
          :class="work.id === openId ? `font-semibold text-gray-900 ${unfolded ? 'hover:bg-gray-100' : 'bg-gray-100'}` : 'text-gray-700 hover:bg-gray-100'"
          :aria-current="work.id === openId ? 'page' : undefined"
          :aria-expanded="team ? unfolded : undefined"
          :title="[nameOf(work), work.target && work.sentence, statusText(work)].filter(Boolean).join(' · ')"
          data-test="builder-work-row"
          :data-work="work.id"
          @click="openRow(work)"
        >
          <span class="flex h-4 w-4 shrink-0 items-center justify-center">
            <TeamAggregateStatusDot v-if="team" :status="store.statusOf(work) as TeamStatus" />
            <StatusDot v-else :status="store.statusOf(work)" />
          </span>
          <span class="min-w-0 flex-1 truncate">{{ nameOf(work) }}</span>
          <span class="sr-only">{{ statusText(work) }}</span>
          <WaitingMark :waiting="handAt(builderRunId(work.id), Boolean(team) && !unfolded)" />
          <!-- The bin takes the place of the age under the pointer, as in the app's run rows. -->
          <span class="min-w-6 shrink-0 text-right text-xs font-normal tabular-nums text-gray-400 group-hover:invisible group-has-[button:focus-visible]:invisible [@media(hover:none)]:invisible" data-test="builder-work-age">{{ ageOf(work) }}</span>
        </NuxtLink>
        <button
          v-if="team"
          type="button"
          class="absolute inset-y-0 left-0 inline-flex w-4 items-center justify-center rounded text-gray-400 transition-colors hover:text-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
          :aria-expanded="unfolded"
          :aria-label="arrowLabel(work, unfolded)"
          :title="arrowLabel(work, unfolded)"
          data-test="builder-work-arrow"
          @click="fold(work.id, !unfolded)"
        ><Icon icon="heroicons:chevron-down-20-solid" class="h-3.5 w-3.5 transition-transform motion-reduce:transition-none" :class="unfolded ? 'rotate-0' : '-rotate-90'" aria-hidden="true" /></button>
        <button
          type="button"
          class="absolute right-1.5 top-1/2 inline-flex -translate-y-1/2 rounded-md p-1 text-gray-400 opacity-0 transition-colors hover:bg-gray-200 hover:text-gray-700 focus:outline-none focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-indigo-500 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
          :title="t('agentBuilder.delete.action')"
          :aria-label="t('agentBuilder.delete.actionFor', { title: nameOf(work) })"
          data-test="builder-work-delete"
          @click="asked = work"
        ><Icon icon="heroicons:trash-20-solid" class="h-3.5 w-3.5" aria-hidden="true" /></button>
      </div>
      <WorkspaceTeamExecutionTree
        v-if="team && unfolded"
        :team="team"
        :tree-label="nameOf(work)"
        :avatars="avatars"
        :is-team-selected="work.id === openId"
        :is-row-expanded="() => false"
        :format-relative-time="ageAt"
        @select="(row) => openMember(work, row.agentRunId)"
      />
    </li>
    <li v-if="inPlace && shown.length < store.works.length" class="mt-px">
      <button type="button" class="flex w-full items-center rounded-md py-1.5 pl-9 pr-3 text-left text-[0.8125rem] leading-5 text-gray-500 transition-colors hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500" data-test="builder-work-earlier" @click="all = true">{{ t('agentBuilder.rows.earlier') }}</button>
    </li>
  </ul>
  <BuilderDeleteDialog v-if="asked" :text="t('agentBuilder.delete.text')" :working="store.byId(asked.id)?.state === 'working'" @close="asked = null" @delete="remove" />
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import BuilderDeleteDialog from './BuilderDeleteDialog.vue'
import StatusDot from '~/components/workspace/common/StatusDot.vue'
import WaitingMark from '~/components/workspace/common/WaitingMark.vue'
import TeamAggregateStatusDot from '~/components/workspace/history/TeamAggregateStatusDot.vue'
import WorkspaceTeamExecutionTree from '~/components/workspace/history/WorkspaceTeamExecutionTree.vue'
import { useLocalization } from '~/composables/useLocalization'
import { useRunHistoryAvatarState } from '~/composables/useRunHistoryAvatarState'
import { useWaitingForYou } from '~/composables/useWaitingForYou'
import type { Work } from '~/prototype/builder/builderWorld.mjs'
import { builderRunId, useAgentBuilderStore } from '~/stores/agentBuilderStore'
import { useAppLayoutStore } from '~/stores/appLayoutStore'
import { useRunHistoryStore } from '~/stores/runHistoryStore'
import { agentActivityPresentation } from '~/utils/agentActivityPresentation'
import type { TeamStatus } from '~/utils/workspaceTeamAggregateStatus'

defineOptions({ inheritAttrs: false })
const { t } = useLocalization()
const route = useRoute()
const router = useRouter()
const store = useAgentBuilderStore()
const history = useRunHistoryStore()
const avatars = useRunHistoryAvatarState()
const { handAt } = useWaitingForYou()
store.refresh()

const RECENT = 5
const DAY = 24 * 60 * 60 * 1000
const all = ref(false)
const inPlace = computed(() => route.path.startsWith('/agent-builder'))
const openId = computed(() => (inPlace.value ? String(route.params.id ?? '') : ''))

/** As in Workspaces: opening a conversation unfolds it, and it stays so until he folds it. */
const unfoldedRows = ref<Record<string, boolean>>({})
const fold = (id: string, unfolded: boolean) => { unfoldedRows.value = { ...unfoldedRows.value, [id]: unfolded } }
watch(openId, (id) => { if (id) fold(id, true) }, { immediate: true })
const isUnfolded = (id: string) => unfoldedRows.value[id] ?? false

const shown = computed(() => store.works
  .filter((work, index) => work.state === 'working' || (inPlace.value ? all.value || index < RECENT || work.id === openId.value : Date.now() - work.lastAt < DAY))
  .map((work) => ({ work, team: store.teamOf(work), unfolded: isUnfolded(work.id) })))

const nameOf = (work: Work) => work.target?.name ?? work.sentence
const statusText = (work: Work) => t(agentActivityPresentation({ status: store.statusOf(work) }).labelKey)
const arrowLabel = (work: Work, unfolded: boolean) => t(unfolded ? 'workspace.history.hierarchy.collapse' : 'workspace.history.hierarchy.expand', { name: nameOf(work) })

const minute = ref(0)
let timer: ReturnType<typeof setInterval> | null = null
onMounted(() => { timer = setInterval(() => { minute.value += 1 }, 60_000) })
onBeforeUnmount(() => { if (timer) clearInterval(timer) })
const ageAt = (iso: string) => { void minute.value; return history.formatRelativeTime(iso) }
const ageOf = (work: Work) => ageAt(new Date(work.lastAt).toISOString())

const asked = ref<Work | null>(null)
const remove = async () => {
  const { id } = asked.value!
  asked.value = null
  if (openId.value === id) await router.push('/agent-builder')
  store.remove(id)
}
const closeDrawer = () => useAppLayoutStore().closeMobileMenu()
/** The row opens the conversation; the row of the open one folds and unfolds, as in the app's run lists. */
const openRow = (work: Work) => { if (work.id === openId.value) fold(work.id, !isUnfolded(work.id)); closeDrawer() }
const openMember = (work: Work, agentRunId: string | null) => {
  if (!agentRunId) return
  store.focusMember(work.id, agentRunId)
  if (work.id !== openId.value) void router.push(`/agent-builder/${work.id}`)
  closeDrawer()
}
</script>

<style scoped>
/* A member's age repeats its team's; it shows under the pointer only, as in the app's narrow run list. */
.builder-rows { container: workspace-history-panel / inline-size; }
</style>
<style scoped src="./builderRows.css"></style>
