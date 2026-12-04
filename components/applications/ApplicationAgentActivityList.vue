<template>
  <!-- application-full-mode-exit-732 (DEC-013): the agent runs an application started, newest first. They are not in
       the user's run list; here each shows its agent, what it was asked, its status and when it started, and opens in
       the normal run view (read-only there). Used in the full-mode side panel and on the application page. -->
  <div data-testid="application-agent-activity">
    <p v-if="!rows.length" class="text-sm text-slate-500">
      {{ t('applications.agentActivity.empty', { name: applicationName }) }}
    </p>
    <ul v-else class="-mx-2 space-y-0.5" :aria-label="t('applications.agentActivity.title')">
      <li v-for="row in rows" :key="row.runId">
        <button
          type="button"
          data-testid="application-agent-run"
          :data-run-id="row.runId"
          :data-status="row.status"
          class="flex w-full min-w-0 items-start gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
          :title="t('applications.agentActivity.openTitle')"
          @click="openRun(row.runId)"
        >
          <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600" aria-hidden="true">
            {{ initialsOf(row.agentName) }}
          </span>
          <span class="min-w-0 flex-1">
            <span class="flex items-center gap-2">
              <span class="truncate text-sm font-medium text-slate-900">{{ row.agentName }}</span>
              <span class="inline-flex shrink-0 items-center gap-1 text-xs" :class="statusClasses[row.status]">
                <span class="h-1.5 w-1.5 rounded-full" :class="dotClasses[row.status]" aria-hidden="true"></span>
                {{ t(`applications.agentActivity.status.${row.status}`) }}
              </span>
              <span class="ml-auto shrink-0 text-xs text-slate-400">{{ ago(row.since) }}</span>
            </span>
            <span class="mt-0.5 block truncate text-sm text-slate-500">{{ row.summary }}</span>
          </span>
        </button>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useApplicationAgentRunOpening } from '~/composables/useApplicationAgentRunOpening'
import { useLocalization } from '~/composables/useLocalization'
import { useApplicationRunsStore, type ApplicationAgentRunRow } from '~/stores/applicationRunsStore'

const props = defineProps<{ applicationId: string }>()
const { t } = useLocalization()
const runs = useApplicationRunsStore()
const { openRun } = useApplicationAgentRunOpening()

const rows = computed(() => runs.agentRunsNow(props.applicationId))
const applicationName = computed(() => runs.applicationOf(props.applicationId)?.name ?? '')

const statusClasses: Record<ApplicationAgentRunRow['status'], string> = {
  working: 'text-emerald-700',
  done: 'text-slate-500',
  stopped: 'text-slate-500',
  failed: 'text-red-600',
}
const dotClasses: Record<ApplicationAgentRunRow['status'], string> = {
  working: 'bg-emerald-500 animate-pulse motion-reduce:animate-none',
  done: 'bg-slate-300',
  stopped: 'bg-slate-300',
  failed: 'bg-red-500',
}

const initialsOf = (name: string): string => name.split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]?.toUpperCase()).join('')

const ago = (since: number): string => {
  void runs.workingCountOf(props.applicationId) // follows the store's clock
  const seconds = Math.max(0, Math.round((Date.now() - since) / 1000))
  if (seconds < 60) return t('applications.agentActivity.now')
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return t('applications.agentActivity.minutes', { n: minutes })
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return t('applications.agentActivity.hours', { n: hours })
  return t('applications.agentActivity.days', { n: Math.floor(hours / 24) })
}
</script>
