<template>
  <!-- application-full-mode-exit-732 (REQ-005, DEC-006): each running application, directly under the Applications row
       (the pattern of kept New chats under Chat). Green dot in the icon column, the name in line with the labels; one
       click enters it as it was left (REQ-006); the one shown in the main area is in bold (founder round 3).
       application-header-and-links-749: there is no AutoByteus bar above an application any more (one header, the
       application's own). The bar's controls moved into the row of the application on screen: one ⋯ (Full screen, Agent
       activity, Configure, Reload page, Stop application). Founder rounds 5-6: no count text in the navigation; the dot
       pulses while agents work, and the count is in the ⋯ menu (beside Agent activity), on the card and page, and in the
       Stop question. Screen readers hear it in the row. The shown application has its row
       from Enter on (starting, couldn't start), so its controls are there in every state. -->
  <ul
    v-if="rows.length"
    data-test="running-application-rows"
    :aria-label="t('applications.fullMode.runningApplications')"
  >
    <li v-for="row in rows" :key="row.id" class="mt-px first:mt-0.5">
      <div
        class="group relative flex min-w-0 items-center rounded-md transition-colors"
        :class="row.shown ? '' : 'hover:bg-gray-100'"
        :data-test="row.shown ? 'running-application-row-shown' : undefined"
      >
        <button
          type="button"
          data-test="running-application-row"
          :data-application-id="row.id"
          class="flex min-w-0 flex-1 items-center gap-2 rounded-md py-1.5 pl-3 text-left text-[0.8125rem] leading-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
          :class="[row.shown ? 'pr-1 font-semibold text-gray-900' : 'pr-3 text-gray-700']"
          :aria-current="row.shown ? 'page' : undefined"
          :title="t('applications.fullMode.rowTitle', { name: row.name })"
          @click="enterApplication(row.id)"
        >
          <span class="flex h-4 w-4 shrink-0 items-center justify-center" aria-hidden="true">
            <span
              v-if="row.status === 'starting' || row.status === 'stopping'"
              class="h-3 w-3 animate-spin rounded-full border-[1.5px] border-gray-300 border-t-gray-600 motion-reduce:animate-none"
            ></span>
            <span v-else-if="row.status === 'failed'" class="h-2 w-2 rounded-full bg-red-500"></span>
            <!-- Round 6: the dot pulses while the application's agents work (the Working mark of Agent activity); still
                 when none work. No count text in the navigation. -->
            <span
              v-else
              class="h-2 w-2 rounded-full bg-emerald-500"
              :class="row.working ? 'animate-pulse motion-reduce:animate-none' : ''"
              :data-working="row.working ? 'true' : undefined"
            ></span>
          </span>
          <span class="min-w-0 truncate">{{ row.name }}</span>
          <span class="sr-only">{{ statusWords(row) }}</span>
        </button>

        <!-- The application on screen: its controls (what the bar above it had). None while it stops: nothing can be done. -->
        <div v-if="row.shown && row.application && row.status !== 'stopping'" class="flex shrink-0 items-center pr-1.5">
          <ApplicationControlsMenu :application="row.application" variant="row" />
        </div>
      </div>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ApplicationControlsMenu from '~/components/applications/fullMode/ApplicationControlsMenu.vue'
import { useApplicationEntry } from '~/composables/useApplicationEntry'
import { useLocalization } from '~/composables/useLocalization'
import { useApplicationRunsStore } from '~/stores/applicationRunsStore'

const { t } = useLocalization()
const runs = useApplicationRunsStore()
const { enterApplication } = useApplicationEntry()

type Row = { id: string; name: string; shown: boolean; status: string | null; working: number; application: ReturnType<typeof runs.applicationOf> }

/** The running applications, plus the one on screen while it starts or couldn't start (it has its controls from Enter on). */
const rows = computed<Row[]>(() => {
  const ids = [...runs.runningIds]
  if (runs.frontId && !ids.includes(runs.frontId)) ids.push(runs.frontId)
  return ids
    .map((id) => {
      const application = runs.applicationOf(id)
      return {
        id,
        name: application?.name ?? '',
        shown: id === runs.frontId,
        status: runs.statusOf(id),
        working: runs.workingCountOf(id),
        application,
      }
    })
    .filter((row) => row.name)
})

const workingLabel = (count: number): string => (count === 1
  ? t('applications.agentActivity.workingOne')
  : t('applications.agentActivity.workingMany', { count }))

const statusWords = (row: Row): string => {
  if (row.status === 'starting') return t('applications.fullMode.startingShort')
  if (row.status === 'stopping') return t('applications.fullMode.stopping')
  if (row.status === 'failed') return t('applications.fullMode.couldNotStartShort')
  return row.working ? `${t('applications.fullMode.running')} · ${workingLabel(row.working)}` : t('applications.fullMode.running')
}
</script>
