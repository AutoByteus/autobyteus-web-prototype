<template>
  <!-- application-full-mode-exit-732 (REQ-005): the running mark on the Applications card and the application page.
       Green dot + "Running" and, when its agents work, "· 2 agents working" (DEC-013); "Starting…" and "Stopping…" while the node changes it. Nothing when not running. -->
  <span
    v-if="status"
    data-testid="application-running-chip"
    :data-status="status"
    class="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium"
    :class="status === 'running' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'"
  >
    <span
      class="h-1.5 w-1.5 rounded-full"
      :class="status === 'running' ? 'bg-emerald-500' : 'animate-pulse bg-slate-400 motion-reduce:animate-none'"
      aria-hidden="true"
    ></span>
    {{ label }}<template v-if="working"> · {{ working }}</template>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLocalization } from '~/composables/useLocalization'
import { useApplicationRunsStore } from '~/stores/applicationRunsStore'

const props = defineProps<{ applicationId: string }>()
const { t } = useLocalization()
const runs = useApplicationRunsStore()

/** Failed starts show no mark (AC-003). */
const status = computed(() => {
  const value = runs.statusOf(props.applicationId)
  return value === 'failed' ? null : value
})
/** "2 agents working" (DEC-013), while running. */
const working = computed(() => {
  if (status.value !== 'running') return ''
  const count = runs.workingCountOf(props.applicationId)
  if (!count) return ''
  return count === 1 ? t('applications.agentActivity.workingOne') : t('applications.agentActivity.workingMany', { count })
})
const label = computed(() => t({
  running: 'applications.fullMode.running',
  starting: 'applications.fullMode.startingShort',
  stopping: 'applications.fullMode.stopping',
}[status.value ?? 'running']))
</script>
