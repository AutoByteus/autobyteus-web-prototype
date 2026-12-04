<template>
  <!-- application-full-mode-exit-732 (DEC-013): in place of the message box on a run an application started. The user
       sees everything in the run but does not type into it: the application gives the agent its work. -->
  <div
    data-testid="application-owned-run-notice"
    class="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600"
  >
    <Icon icon="heroicons:lock-closed" class="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
    <span class="min-w-0 flex-1">{{ t('applications.agentActivity.ownedNotice', { name }) }}</span>
    <button
      type="button"
      data-testid="application-owned-run-open-app"
      class="shrink-0 rounded-md px-2 py-1 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      @click="openApplication"
    >
      {{ t('applications.agentActivity.openApplication', { name }) }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import { useApplicationEntry } from '~/composables/useApplicationEntry'
import { useLocalization } from '~/composables/useLocalization'
import { useApplicationRunsStore } from '~/stores/applicationRunsStore'
import { APPLICATIONS } from '~/prototype/applications/applicationsWorld.mjs'

const props = defineProps<{ applicationId: string }>()
const { t } = useLocalization()
const runs = useApplicationRunsStore()
const { enterApplication } = useApplicationEntry()

const name = computed(() => runs.applicationOf(props.applicationId)?.name
  ?? (APPLICATIONS as ReadonlyArray<{ id: string; name: string }>).find((app) => app.id === props.applicationId)?.name
  ?? '')

/** A running application is entered as it is; otherwise its page opens. */
const openApplication = (): void => {
  if (runs.isRunning(props.applicationId)) void enterApplication(props.applicationId)
  else void navigateTo(`/applications/${props.applicationId}`)
}
</script>
