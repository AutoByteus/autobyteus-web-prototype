<template>
  <!-- windows-first-run-792 (design): the Windows app's screen until Your AutoByteus (in WSL) answers. It takes the place of
       ServerLoading in the Windows app only. The first start is the approved shared-folders-808 design (WindowsFirstStartView,
       shared with /windows-first-start); later openings are a quiet line and a bar. No logo or badge (the founder). -->
  <div
    v-if="store.isWindowsApp && !store.isReady"
    class="fixed inset-0 z-[9999] overflow-y-auto bg-white font-sans"
    data-testid="windows-setup"
  >
    <!-- First start -->
    <div v-if="store.phase === 'setup'" class="flex min-h-full items-center justify-center">
      <div class="w-full max-w-3xl">
        <WindowsFirstStartView
          :resumed="store.resumed"
          :steps="steps"
          :ready="store.first.stage === 'ready'"
          :drives="store.pc?.drives ?? []"
          :drive="store.first.drive"
          :drive-locked="store.first.stage !== 'linux'"
          @choose-drive="store.chooseDrive"
          @check-space="store.checkSpace"
          @choosing="(open) => (store.pickingDrive = open)"
        >
          <template #actions="{ step }">
            <div v-if="step.id === 'linux' && (store.first.linux === 'restart' || store.first.linux === 'restartLater')" class="mt-3 flex flex-wrap gap-2">
              <button type="button" class="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2" data-testid="windows-restart-now" @click="store.restartNow()">{{ t('windowsFirstStart.restartNow') }}</button>
              <button v-if="store.first.linux === 'restart'" type="button" class="rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="windows-restart-later" @click="store.later()">{{ t('windowsFirstStart.later') }}</button>
            </div>
            <button v-if="step.id === 'linux' && store.first.linux === 'refused'" type="button" class="mt-3 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2" data-testid="windows-try-again" @click="store.askPermission()">{{ t('windowsFirstStart.tryAgain') }}</button>
          </template>
        </WindowsFirstStartView>
      </div>
    </div>

    <!-- Later openings: a quiet start -->
    <div v-else-if="store.phase === 'starting' || store.phase === 'restarting'" class="flex min-h-full flex-col items-center justify-center gap-4" role="status" aria-live="polite" data-testid="windows-starting">
      <p class="text-base font-medium text-slate-700">{{ t(store.phase === 'starting' ? 'windowsSetup.starting' : 'windowsSetup.restarting') }}</p>
      <div class="h-1 w-40 overflow-hidden rounded-full bg-slate-200" aria-hidden="true"><div class="ws-indeterminate h-full w-1/3 rounded-full bg-blue-600" /></div>
    </div>

    <div v-else-if="store.phase === 'updating'" class="flex min-h-full flex-col items-center justify-center gap-4" role="status" aria-live="polite" data-testid="windows-updating">
      <p class="text-base font-medium text-slate-700">{{ t('windowsSetup.updating', { version: store.pc?.pendingUpdate ?? '' }) }}</p>
      <div class="flex w-56 items-center gap-3">
        <div class="h-1 flex-1 overflow-hidden rounded-full bg-slate-200" aria-hidden="true"><div class="h-full rounded-full bg-blue-600 transition-[width] duration-150" :style="{ width: `${store.updatePercent}%` }" /></div>
        <span class="w-9 text-right text-xs tabular-nums text-slate-500">{{ store.updatePercent }}%</span>
      </div>
    </div>

    <!-- Your AutoByteus doesn't answer, or its update did not finish (windows-own-desktop-792, DS-B4: Continue opens the
         older version). No Reset server data on Windows: it would delete Your AutoByteus's agents and data. -->
    <div v-else-if="store.phase === 'not_answering' || store.phase === 'update_failed'" class="flex min-h-full items-center justify-center px-6 py-10">
      <section class="w-full max-w-lg" aria-labelledby="windows-not-answering-title" data-testid="windows-not-answering">
        <h1 id="windows-not-answering-title" class="text-2xl font-semibold text-slate-900">{{ t('windowsSetup.notAnswering.title') }}</h1>
        <p v-if="updateFailed" class="mt-2 text-sm leading-6 text-slate-600" data-testid="windows-update-failed">{{ t('windowsSetup.updateFailed.body', { version: store.pc?.pendingUpdate ?? '', current: store.pc?.version ?? '' }) }}</p>
        <p v-else class="mt-2 text-sm leading-6 text-slate-600">{{ t('windowsSetup.notAnswering.body') }}</p>
        <div v-if="showDetails" class="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3" data-testid="windows-details">
          <pre class="max-h-40 overflow-auto whitespace-pre-wrap font-mono text-xs leading-5 text-slate-700">{{ detailsText }}</pre>
          <button type="button" class="mt-2 text-sm font-medium text-blue-700 hover:text-blue-800" @click="copyDetails">{{ t('windowsSetup.notAnswering.copyDetails') }}</button>
        </div>
        <div class="mt-7 flex items-center justify-between gap-3">
          <button type="button" class="text-sm font-medium text-slate-600 hover:text-slate-900" data-testid="windows-details-toggle" @click="showDetails = !showDetails">{{ t(showDetails ? 'windowsSetup.notAnswering.hideDetails' : 'windowsSetup.notAnswering.showDetails') }}</button>
          <button v-if="updateFailed" type="button" class="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2" data-testid="windows-continue" @click="showDetails = false; store.continueOlder()">{{ t('windowsSetup.updateFailed.continue') }}</button>
          <button v-else type="button" class="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2" data-testid="windows-restart-autobyteus" @click="store.restartAutoByteus()">{{ t('windowsSetup.notAnswering.restart') }}</button>
        </div>
      </section>
    </div>

    <p v-if="store.toast" class="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-md bg-slate-900 px-3 py-1.5 text-sm text-white" role="status">{{ t('windowsSetup.copied') }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useLocalization } from '~/composables/useLocalization'
import WindowsFirstStartView from '~/components/windows/WindowsFirstStartView.vue'
import { buildFirstStartSteps } from '~/prototype/windows-pc/firstStartSteps'
import { useWindowsSetupStore } from '~/stores/windowsSetupStore'

const { t } = useLocalization()
const store = useWindowsSetupStore()
const showDetails = ref(false)
const steps = computed(() => buildFirstStartSteps(t, store.first))

const updateFailed = computed(() => store.phase === 'update_failed')
const detailsText = computed(() => updateFailed.value ? [
  `AutoByteus ${store.pc?.pendingUpdate ?? ''} (Windows app)`,
  `Your AutoByteus: update from ${store.pc?.version ?? ''} to ${store.pc?.pendingUpdate ?? ''} stopped at step 2 of 3 (importing the new version)`,
  `Kept: version ${store.pc?.version ?? ''} on ${store.pc?.drive ?? ''}:, with your agents and data`,
].join('\n') : [
  `AutoByteus ${store.pc?.version ?? ''} (Windows app)`,
  'Your AutoByteus: started in WSL, no answer at http://127.0.0.1:29695 after 60 s',
  'WSL: version 2.6.1, distribution autobyteus, state Running',
].join('\n'))
function copyDetails() {
  void navigator.clipboard?.writeText(detailsText.value).catch(() => undefined)
  store.copied()
}

onMounted(() => { void store.init() })
</script>

<style scoped>
.ws-indeterminate { animation: ws-slide 1.4s ease-in-out infinite; }
@keyframes ws-slide { 0% { transform: translateX(-100%); } 100% { transform: translateX(300%); } }
@media (prefers-reduced-motion: reduce) { .ws-indeterminate { animation: none; width: 100%; opacity: 0.35; } }
</style>
