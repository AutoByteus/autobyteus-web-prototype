<template>
  <!-- application-full-mode-exit-732 (REQ-005, DEC-006): each running application, directly under the Applications row
       (the pattern of kept New chats under Chat). Green dot in the icon column, the name in line with the labels; one
       click enters it as it was left (REQ-006); the one shown in the main area is in bold (founder round 3). -->
  <ul
    v-if="rows.length"
    data-test="running-application-rows"
    :aria-label="t('applications.fullMode.runningApplications')"
  >
    <li v-for="row in rows" :key="row.id" class="mt-px first:mt-0.5">
      <button
        type="button"
        data-test="running-application-row"
        :data-application-id="row.id"
        class="flex w-full min-w-0 items-center gap-2 rounded-md px-3 py-1.5 text-left text-[0.8125rem] leading-5 transition-colors hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
        :class="row.id === runs.frontId ? 'font-semibold text-gray-900' : 'text-gray-700'"
        :aria-current="row.id === runs.frontId ? 'page' : undefined"
        :title="t('applications.fullMode.rowTitle', { name: row.name })"
        @click="enterApplication(row.id)"
      >
        <span class="flex h-4 w-4 shrink-0 items-center justify-center" aria-hidden="true">
          <span class="h-2 w-2 rounded-full bg-emerald-500"></span>
        </span>
        <span class="truncate">{{ row.name }}</span>
        <span class="sr-only">{{ t('applications.fullMode.running') }}</span>
      </button>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useApplicationEntry } from '~/composables/useApplicationEntry'
import { useLocalization } from '~/composables/useLocalization'
import { useApplicationRunsStore } from '~/stores/applicationRunsStore'
import { useApplicationStore } from '~/stores/applicationStore'

const { t } = useLocalization()
const runs = useApplicationRunsStore()
const applicationStore = useApplicationStore()
const { enterApplication } = useApplicationEntry()

const rows = computed(() => runs.runningIds
  .map((id) => ({ id, name: runs.applicationOf(id)?.name ?? '' }))
  .filter((row) => row.name))
</script>
