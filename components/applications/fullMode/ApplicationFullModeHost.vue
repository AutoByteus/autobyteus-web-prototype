<template>
  <!-- application-full-mode-exit-732: full mode lives at the layout level, so an application's page survives leaving
       (DEC-002). The route decides which application is in front (`/applications/:id?view=app`). -->
  <div
    v-show="frontApplication"
    data-testid="application-full-mode"
    class="absolute inset-0 z-30 flex flex-col bg-white"
  >
    <!-- application-header-and-links-749: no AutoByteus bar above the application (founder: one header, the
         application's own). Beside the navigation, the controls are in the application's navigation row (or its strip
         tile). Full screen is the application alone on the screen with nothing of AutoByteus; Esc leaves it. -->
    <div class="relative min-h-0 flex-1 bg-slate-50">
      <!-- Kept pages: one per entered, running application; only the front one is shown. -->
      <template v-for="id in runs.openPages" :key="id">
        <div
          v-if="runs.statusOf(id) === 'running' || runs.statusOf(id) === 'stopping'"
          v-show="id === frontId && runs.statusOf(id) === 'running'"
          class="absolute inset-0"
          :data-testid="`application-kept-page-${id}`"
          :data-kept-application-id="id"
        >
          <ApplicationKeptPage :application-id="id" :generation="runs.pageGeneration[id] ?? 0" />
        </div>
      </template>

      <div
        v-if="frontApplication && (frontStatus === 'starting' || frontStatus === 'stopping')"
        data-testid="application-full-mode-progress"
        :data-status="frontStatus"
        class="absolute inset-0 flex items-center justify-center px-6"
      >
        <div class="flex flex-col items-center gap-3 text-center">
          <span class="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600 motion-reduce:animate-none" aria-hidden="true"></span>
          <p class="text-sm font-medium text-slate-700" role="status">
            {{ frontStatus === 'starting'
              ? t('applications.fullMode.starting', { name: frontApplication.name })
              : t('applications.fullMode.stoppingName', { name: frontApplication.name }) }}
          </p>
        </div>
      </div>

      <div
        v-else-if="frontApplication && frontStatus === 'failed'"
        data-testid="application-full-mode-failed"
        class="absolute inset-0 flex items-center justify-center px-6"
      >
        <div class="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <div class="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-600">
            <Icon icon="heroicons:exclamation-triangle" class="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 class="mt-3 text-base font-semibold text-slate-900">{{ t('applications.fullMode.failedTitle', { name: frontApplication.name }) }}</h2>
          <p class="mt-1 text-sm text-slate-500">{{ t('applications.fullMode.failedBody') }}</p>
          <details class="mt-3 text-left text-xs text-slate-500">
            <summary class="cursor-pointer text-center text-slate-500 hover:text-slate-700">{{ t('applications.fullMode.failedDetails') }}</summary>
            <p class="mt-2 break-words rounded-md bg-slate-50 px-3 py-2 font-mono">{{ frontRun?.failure }}</p>
          </details>
          <!-- application-header-and-links-749 (consistency check): the user is already beside the navigation, so the card
               points to the likely fix instead of "go back to AutoByteus": Configure (the side panel) next to Try again. -->
          <div class="mt-5 flex items-center justify-center gap-2">
            <button
              type="button"
              data-testid="application-full-mode-failed-configure"
              class="inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
              @click="runs.sidePanel = 'configure'"
            >
              {{ t('applications.fullMode.configure') }}
            </button>
            <button
              type="button"
              class="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              @click="frontId && runs.retry(frontId)"
            >
              {{ t('applications.fullMode.tryAgain') }}
            </button>
          </div>
        </div>
      </div>

      <!-- application-header-and-links-749 (consistency check): in the desktop app the window shows no "Press Esc to exit
           full screen" note of its own (a browser does), so AutoByteus shows the same short note for 3 s on entering Full
           screen, then it fades. It never takes clicks (pointer-events: none). Not shown in a browser. -->
      <Transition
        enter-active-class="transition-opacity duration-200 motion-reduce:transition-none"
        leave-active-class="transition-opacity duration-300 motion-reduce:transition-none"
        enter-from-class="opacity-0"
        leave-to-class="opacity-0"
      >
        <div
          v-if="escNoteShown"
          data-testid="application-full-screen-esc-note"
          role="status"
          class="pointer-events-none absolute left-1/2 top-6 z-40 -translate-x-1/2 whitespace-nowrap rounded-full bg-gray-900/85 px-4 py-2 text-sm text-white shadow-lg"
        >
          {{ t('applications.fullMode.escNoteBefore') }}<kbd class="mx-1.5 rounded border border-white/40 px-1.5 py-px font-sans text-xs font-medium">Esc</kbd>{{ t('applications.fullMode.escNoteAfter') }}
        </div>
      </Transition>

      <!-- Side panel over the page on the right: Configure (DEC-012, the same sections as the application page) or
           Agent activity (DEC-013, the runs the application started). -->
      <template v-if="frontApplication && runs.sidePanel">
        <div class="absolute inset-0 z-10 bg-slate-900/20" aria-hidden="true" @click="runs.sidePanel = null"></div>
        <aside
          ref="configurePanel"
          :data-testid="runs.sidePanel === 'configure' ? 'application-configure-panel' : 'application-activity-panel'"
          role="dialog"
          aria-modal="true"
          :aria-label="sidePanelTitle"
          tabindex="-1"
          class="absolute inset-y-0 right-0 z-20 flex w-full max-w-xl flex-col border-l border-gray-200 bg-white shadow-xl focus:outline-none"
          @keydown.esc="runs.sidePanel = null"
        >
          <div class="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-gray-200 px-5">
            <h2 class="truncate text-sm font-semibold text-gray-900">{{ sidePanelTitle }}</h2>
            <button
              type="button"
              class="inline-flex h-8 w-8 items-center justify-center rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              :aria-label="t('applications.fullMode.closeConfigure')"
              @click="runs.sidePanel = null"
            >
              <Icon icon="heroicons:x-mark" class="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div class="min-h-0 flex-1 overflow-y-auto px-5 py-5">
            <ApplicationLaunchSetupPanel v-if="runs.sidePanel === 'configure'" :application-id="frontApplication.id" presentation="panel" />
            <template v-else>
              <p class="mb-4 text-sm text-slate-500">{{ t('applications.agentActivity.intro', { name: frontApplication.name }) }}</p>
              <ApplicationAgentActivityList :application-id="frontApplication.id" />
            </template>
          </div>
        </aside>
      </template>
    </div>
  </div>

  <ConfirmationModal
    :show="Boolean(stopApplication)"
    :title="stopApplication ? t('applications.fullMode.stopTitle', { name: stopApplication.name }) : ''"
    :pending="runs.stopPending"
    :confirm-button-text="runs.stopPending ? t('applications.fullMode.stopping') : t('applications.fullMode.stopApplication')"
    variant="danger"
    layer-class="z-[60]"
    @confirm="confirmStop"
    @cancel="runs.cancelStop()"
  >
    <p class="text-sm text-gray-600">{{ stopBody }}</p>
  </ConfirmationModal>

  <ApplicationLinkConfirm />
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Icon } from '@iconify/vue'
import ConfirmationModal from '~/components/common/ConfirmationModal.vue'
import ApplicationAgentActivityList from '~/components/applications/ApplicationAgentActivityList.vue'
import ApplicationLaunchSetupPanel from '~/components/applications/ApplicationLaunchSetupPanel.vue'
import ApplicationLinkConfirm from '~/components/applications/fullMode/ApplicationLinkConfirm.vue'
import ApplicationKeptPage from '~/components/applications/fullMode/ApplicationKeptPage.vue'
import { fullModeApplicationIdOf, returnPathFor } from '~/composables/useApplicationEntry'
import { useLocalization } from '~/composables/useLocalization'
import { useAppLayoutStore } from '~/stores/appLayoutStore'
import { useApplicationRunsStore } from '~/stores/applicationRunsStore'
import { useApplicationStore } from '~/stores/applicationStore'

const { t } = useLocalization()
const route = useRoute()
const runs = useApplicationRunsStore()
const applicationStore = useApplicationStore()
const appLayoutStore = useAppLayoutStore()
const configurePanel = ref<HTMLElement | null>(null)

const frontId = computed(() => runs.frontId)
const frontApplication = computed(() => (frontId.value ? runs.applicationOf(frontId.value) : null))
const frontRun = computed(() => (frontId.value ? runs.runs[frontId.value] ?? null : null))
const frontStatus = computed(() => frontRun.value?.status ?? null)
const stopApplication = computed(() => (runs.stopAskId ? runs.applicationOf(runs.stopAskId) : null))
/** Stop says how many of its agents stop with it (DEC-004, DEC-013). */
const stopBody = computed(() => {
  if (!stopApplication.value) return ''
  const name = stopApplication.value.name
  const count = runs.workingCountOf(stopApplication.value.id)
  if (!count) return t('applications.fullMode.stopBodyNone', { name })
  return count === 1 ? t('applications.fullMode.stopBodyOne', { name }) : t('applications.fullMode.stopBody', { name, count })
})
const sidePanelTitle = computed(() => {
  if (!frontApplication.value) return ''
  return runs.sidePanel === 'activity'
    ? t('applications.agentActivity.panelTitle', { name: frontApplication.value.name })
    : t('applications.fullMode.configureTitle', { name: frontApplication.value.name })
})

// The catalog names the running applications (navigation rows, bar), so read it once when any application runs.
watch(() => runs.runningIds.length + (frontId.value ? 1 : 0), (count) => {
  if (count > 0 && applicationStore.applications.length === 0) void applicationStore.fetchApplications()
}, { immediate: true })

// The route decides full mode: entering, leaving (bar button, browser Back, any navigation).
watch(() => route.fullPath, (_to, from) => {
  const id = fullModeApplicationIdOf(route)
  if (id) {
    if (runs.frontId !== id) runs.enter(id, returnPathFor(from, id))
  } else if (runs.frontId) {
    runs.leave()
  }
}, { immediate: true })

watch(() => Boolean(frontId.value) && runs.fullScreen, (immersive) => {
  if (immersive) appLayoutStore.setHostShellPresentation('application_immersive')
  else appLayoutStore.resetHostShellPresentation()
}, { immediate: true })

// application-header-and-links-749: Full screen is the screen's full screen. Esc (the screen's own way out) ends it and
// returns the application beside the navigation, focus on the row's Full screen button (or the strip tile). Leaving the
// application any other way (browser Back, Stop) also ends the screen's full screen.
watch(() => Boolean(frontId.value) && runs.fullScreen, (on) => {
  if (!on && document.fullscreenElement) void document.exitFullscreen().catch(() => undefined)
})
const isDesktopApp = typeof window !== 'undefined' && Boolean((window as any).electronAPI)
const escNoteShown = ref(false)
let escNoteTimer: number | undefined
watch(() => Boolean(frontId.value) && runs.fullScreen, (on) => {
  window.clearTimeout(escNoteTimer)
  escNoteShown.value = on && isDesktopApp
  if (escNoteShown.value) escNoteTimer = window.setTimeout(() => { escNoteShown.value = false }, 3000)
})
const onFullscreenChange = (): void => {
  if (document.fullscreenElement || !runs.fullScreen) return
  runs.setFullScreen(false)
  void nextTick(() => document.querySelector<HTMLElement>('[data-full-screen-return]')?.focus())
}
onMounted(() => document.addEventListener('fullscreenchange', onFullscreenChange))
onBeforeUnmount(() => document.removeEventListener('fullscreenchange', onFullscreenChange))

watch(() => runs.sidePanel, (open) => { if (open) void nextTick(() => configurePanel.value?.focus()) })

const confirmStop = async (): Promise<void> => {
  const stoppedId = await runs.confirmStop()
  if (stoppedId && fullModeApplicationIdOf(route) === stoppedId) await navigateTo(runs.returnTo)
}
</script>
