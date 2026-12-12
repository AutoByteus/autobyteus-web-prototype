<template>
  <!-- windows-first-run-792 (design): the Windows app's screen until AutoByteus (in its own Linux) answers.
       It takes the place of ServerLoading in the Windows app only. -->
  <div
    v-if="store.isWindowsApp && !store.isReady"
    class="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-slate-50 px-4 py-8 font-sans"
    data-testid="windows-setup"
  >
    <!-- Later openings: a quiet start, no card. -->
    <div v-if="store.phase === 'starting' || store.phase === 'restarting'" class="flex flex-col items-center gap-5" role="status" aria-live="polite" data-testid="windows-starting">
      <img src="/autobyteus-icon.svg" alt="" class="h-14 w-14" aria-hidden="true" />
      <p class="text-base font-medium text-gray-700">{{ t(store.phase === 'starting' ? 'windowsSetup.starting' : 'windowsSetup.restarting') }}</p>
      <div class="h-1 w-40 overflow-hidden rounded-full bg-gray-200" aria-hidden="true"><div class="ws-indeterminate h-full w-1/3 rounded-full bg-blue-600" /></div>
    </div>

    <div v-else-if="store.phase === 'updating'" class="flex flex-col items-center gap-5" role="status" aria-live="polite" data-testid="windows-updating">
      <img src="/autobyteus-icon.svg" alt="" class="h-14 w-14" aria-hidden="true" />
      <p class="text-base font-medium text-gray-700">{{ t('windowsSetup.updating', { version: store.pc?.pendingUpdate ?? '' }) }}</p>
      <div class="flex w-56 items-center gap-3">
        <div class="h-1 flex-1 overflow-hidden rounded-full bg-gray-200" aria-hidden="true"><div class="h-full rounded-full bg-blue-600 transition-[width] duration-150" :style="{ width: `${store.updatePercent}%` }" /></div>
        <span class="w-9 text-right text-xs tabular-nums text-gray-500">{{ store.updatePercent }}%</span>
      </div>
    </div>

    <div v-else-if="store.phase === 'checking'" class="flex flex-col items-center gap-5" role="status" data-testid="windows-checking">
      <img src="/autobyteus-icon.svg" alt="" class="h-14 w-14" aria-hidden="true" />
      <p class="flex items-center gap-2 text-sm text-gray-600">
        <span class="h-3.5 w-3.5 animate-spin rounded-full border-2 border-gray-200 border-t-gray-500 motion-reduce:animate-none" aria-hidden="true" />
        {{ t('windowsSetup.checking') }}
      </p>
    </div>

    <!-- Every other state: one card. -->
    <section v-else class="w-full max-w-[30rem] rounded-2xl border border-gray-200 bg-white p-8 shadow-sm" :aria-labelledby="'windows-setup-title'" data-testid="windows-setup-card">
      <img src="/autobyteus-icon.svg" alt="" class="h-10 w-10" aria-hidden="true" />

      <!-- The PC can't run it -->
      <template v-if="store.phase === 'blocked' && store.blocker">
        <h1 id="windows-setup-title" class="mt-5 text-2xl font-semibold text-gray-900" data-testid="windows-blocked-title">{{ t(`windowsSetup.blocked.${store.blocker}.title`) }}</h1>
        <p class="mt-2 text-sm leading-6 text-gray-600">{{ t(`windowsSetup.blocked.${store.blocker}.body`, BLOCKER_FACTS[store.blocker]) }}</p>
        <div class="mt-7 flex items-center justify-end gap-3">
          <button type="button" :class="secondaryButton" data-testid="windows-blocked-help" @click="store.openExternal(blockerTarget)">{{ t(`windowsSetup.blocked.${store.blocker}.action`) }}</button>
          <button v-if="store.blocker !== 'memory'" type="button" :class="primaryButton" data-testid="windows-check-again" @click="store.check()">{{ t('windowsSetup.action.checkAgain') }}</button>
        </div>
      </template>

      <!-- AutoByteus isn't responding -->
      <template v-else-if="store.phase === 'not_answering'">
        <h1 id="windows-setup-title" class="mt-5 text-2xl font-semibold text-gray-900">{{ t('windowsSetup.notAnswering.title') }}</h1>
        <p class="mt-2 text-sm leading-6 text-gray-600">{{ t('windowsSetup.notAnswering.body') }}</p>
        <div v-if="showDetails" class="mt-4 rounded-lg border border-gray-200 bg-gray-50 p-3" data-testid="windows-details">
          <pre class="max-h-40 overflow-auto whitespace-pre-wrap font-mono text-xs leading-5 text-gray-700">{{ detailsText }}</pre>
          <button type="button" class="mt-2 text-sm font-medium text-blue-700 hover:text-blue-800" @click="store.copyForIt(detailsText)">{{ t('windowsSetup.notAnswering.copyDetails') }}</button>
        </div>
        <div class="mt-7 flex items-center justify-between gap-3">
          <button type="button" class="text-sm font-medium text-gray-600 hover:text-gray-900" data-testid="windows-details-toggle" @click="showDetails = !showDetails">{{ t(showDetails ? 'windowsSetup.notAnswering.hideDetails' : 'windowsSetup.notAnswering.showDetails') }}</button>
          <button type="button" :class="primaryButton" data-testid="windows-restart-autobyteus" @click="store.restartAutoByteus()">{{ t('windowsSetup.notAnswering.restart') }}</button>
        </div>
      </template>

      <!-- Setup -->
      <template v-else>
        <h1 id="windows-setup-title" class="mt-5 text-2xl font-semibold text-gray-900">{{ t('windowsSetup.title') }}</h1>
        <p class="mt-2 text-sm leading-6 text-gray-600">{{ t('windowsSetup.lead') }}</p>
        <p v-if="store.dataKept" class="mt-2 text-sm leading-6 text-gray-600" data-testid="windows-data-kept">{{ t('windowsSetup.leadDataKept') }}</p>
        <p v-if="noticeKey" class="mt-4 rounded-lg bg-gray-50 px-3 py-2 text-sm text-gray-700" role="status" data-testid="windows-notice">{{ t(noticeKey) }}</p>

        <ol class="mt-6 border-t border-gray-100" data-testid="windows-steps">
          <li v-for="step in steps" :key="step.id" class="flex gap-3 border-b border-gray-100 py-3.5" :data-testid="`windows-step-${step.id}`" :data-state="step.state">
            <span class="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-xs font-semibold" :class="indicatorClass(step.state, step.id === 'feature' && store.phase === 'admin_needed')" aria-hidden="true">
              <svg v-if="step.state === 'done'" class="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3.5 8.5l3 3 6-7" stroke-linecap="round" stroke-linejoin="round" /></svg>
              <span v-else-if="step.state === 'active'" class="h-4 w-4 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600 motion-reduce:animate-none" />
              <svg v-else-if="step.state === 'waiting' && store.phase === 'restart'" class="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M13 8a5 5 0 1 1-1.6-3.7" stroke-linecap="round" /><path d="M11.8 1.8v2.8H9" stroke-linecap="round" stroke-linejoin="round" /></svg>
              <svg v-else-if="step.state === 'waiting'" class="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 1.8l5 1.9v3.7c0 3.2-2.1 5.6-5 6.8-2.9-1.2-5-3.6-5-6.8V3.7Z" stroke-linejoin="round" /></svg>
              <span v-else-if="step.state === 'failed'">!</span>
              <span v-else>{{ step.number }}</span>
            </span>
            <div class="min-w-0 flex-1">
              <p class="text-sm font-medium leading-6" :class="step.state === 'pending' ? 'text-gray-700' : 'text-gray-900'">{{ step.title }}</p>
              <p class="text-sm leading-5" :class="store.phase === 'admin_needed' && step.id === 'feature' ? 'text-amber-800' : step.state === 'failed' ? 'text-red-700' : step.state === 'waiting' ? 'text-blue-800' : 'text-gray-500'" :data-testid="`windows-step-${step.id}-detail`">{{ step.detail }}</p>
              <div v-if="step.id === 'download' && (step.state === 'active' || step.state === 'failed' || store.notice === 'resume')" class="mt-2 h-1.5 overflow-hidden rounded-full bg-gray-100" aria-hidden="true">
                <div class="h-full rounded-full transition-[width] duration-200" :class="step.state === 'failed' ? 'bg-red-400' : 'bg-blue-600'" :style="{ width: `${store.percent}%` }" />
              </div>
            </div>
          </li>
        </ol>

        <p v-if="store.phase === 'welcome'" class="mt-3 text-xs text-gray-500" data-testid="windows-disk-note">{{ t('windowsSetup.diskNote', { size: `${DISK_NEED_GB} GB` }) }}</p>

        <p v-if="store.phase === 'restart'" class="mt-5 rounded-lg border border-blue-100 bg-blue-50 px-3.5 py-3 text-sm leading-6 text-blue-900" data-testid="windows-restart-note">{{ t('windowsSetup.restartNote') }}</p>
        <p v-if="store.phase === 'admin_needed'" class="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-3 text-sm leading-6 text-amber-900" data-testid="windows-admin-note">{{ t('windowsSetup.adminNote') }}</p>

        <div v-if="actions.length" class="mt-7 flex items-center justify-end gap-3">
          <button
            v-for="action in actions"
            :key="action.id"
            type="button"
            :class="action.primary ? primaryButton : secondaryButton"
            :data-testid="`windows-action-${action.id}`"
            @click="action.run()"
          >{{ action.label }}</button>
        </div>
      </template>
    </section>

    <div v-if="store.toast" class="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-md bg-gray-900 px-3 py-1.5 text-sm text-white shadow" role="status">{{ t('windowsSetup.copied') }}</div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useLocalization } from '~/composables/useLocalization'
import { BLOCKER_FACTS, DISK_NEED_GB, DOWNLOAD_TOTAL_MB, useWindowsSetupStore, type StepState } from '~/stores/windowsSetupStore'

const { t } = useLocalization()
const store = useWindowsSetupStore()
const showDetails = ref(false)

onMounted(() => { void store.init() })

const primaryButton = 'rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2'
const secondaryButton = 'rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2'

const gb = (mb: number) => mb >= 1000 ? `${(mb / 1000).toFixed(1)} GB` : `${mb} MB`

const blockerTarget = computed(() => ({
  virtualization: 'https://autobyteus.com/help/windows-virtualization',
  windows_version: 'ms-settings:windowsupdate',
  disk: 'ms-settings:storagesense',
  memory: 'https://autobyteus.com/help/windows-requirements',
}[store.blocker ?? 'memory']))

const noticeKey = computed(() => {
  if (store.notice === 'after_restart' && store.phase === 'downloading') return 'windowsSetup.notice.afterRestart'
  if (store.notice === 'cancelled' && store.phase === 'welcome') return 'windowsSetup.notice.cancelled'
  if (store.notice === 'resume' && store.phase === 'welcome') return 'windowsSetup.notice.resume'
  return null
})

const featureDetail = computed(() => {
  switch (store.phase) {
    case 'asking': return t('windowsSetup.step.feature.asking')
    case 'enabling': return t('windowsSetup.step.feature.enabling')
    case 'restart': return t('windowsSetup.step.feature.restart')
    case 'declined': return t('windowsSetup.step.feature.declined')
    case 'admin_needed': return t('windowsSetup.step.feature.adminNeeded')
    default:
      if (store.featureState === 'done') return t('windowsSetup.step.feature.done')
      return t(store.isAdmin ? 'windowsSetup.step.feature.pending' : 'windowsSetup.step.feature.pendingAdmin')
  }
})

const downloadDetail = computed(() => {
  const total = gb(DOWNLOAD_TOTAL_MB)
  const done = gb(store.downloadedMb)
  switch (store.downloadState) {
    case 'active': return store.minutesLeft <= 1
      ? t('windowsSetup.step.download.progressLast', { done, total })
      : t('windowsSetup.step.download.progress', { done, total, minutes: String(store.minutesLeft) })
    case 'failed': return t('windowsSetup.step.download.failed')
    case 'done': return t('windowsSetup.step.download.done')
    default: return store.notice === 'resume' && store.percent > 0
      ? t('windowsSetup.step.download.paused', { done, total })
      : t('windowsSetup.step.download.pending', { size: total })
  }
})

const steps = computed(() => {
  const list: { id: string; number: number; title: string; detail: string; state: StepState }[] = []
  if (store.featureStep) list.push({ id: 'feature', number: 0, title: t('windowsSetup.step.feature.title'), detail: featureDetail.value, state: store.featureState })
  list.push({ id: 'download', number: 0, title: t('windowsSetup.step.download.title'), detail: downloadDetail.value, state: store.downloadState })
  list.push({
    id: 'start', number: 0, title: t('windowsSetup.step.start.title'), state: store.startState,
    detail: t(store.startState === 'active' ? 'windowsSetup.step.start.active' : store.startState === 'done' ? 'windowsSetup.step.start.done' : 'windowsSetup.step.start.pending'),
  })
  return list.map((step, index) => ({ ...step, number: index + 1 }))
})

const actions = computed(() => {
  const itRequest = t('windowsSetup.itRequest')
  switch (store.phase) {
    case 'welcome': return [{ id: 'setup', primary: true, label: t(store.notice === 'resume' ? 'windowsSetup.action.continue' : 'windowsSetup.action.setUp'), run: () => store.setUp() }]
    case 'downloading': return [{ id: 'cancel', primary: false, label: t('windowsSetup.action.cancel'), run: () => store.cancel() }]
    case 'download_failed': return [
      { id: 'cancel', primary: false, label: t('windowsSetup.action.cancel'), run: () => store.cancel() },
      { id: 'retry', primary: true, label: t('windowsSetup.action.tryAgain'), run: () => store.startDownload() },
    ]
    case 'restart': return store.laterChosen
      ? [{ id: 'restart', primary: true, label: t('windowsSetup.action.restartNow'), run: () => store.restartNow() }]
      : [
          { id: 'later', primary: false, label: t('windowsSetup.action.later'), run: () => store.later() },
          { id: 'restart', primary: true, label: t('windowsSetup.action.restartNow'), run: () => store.restartNow() },
        ]
    case 'declined': return [{ id: 'retry', primary: true, label: t('windowsSetup.action.tryAgain'), run: () => store.setUp() }]
    case 'admin_needed': return [
      { id: 'copy', primary: false, label: t('windowsSetup.action.copyForIt'), run: () => store.copyForIt(itRequest) },
      { id: 'retry', primary: true, label: t('windowsSetup.action.tryAgain'), run: () => store.setUp() },
    ]
    default: return []
  }
})

function indicatorClass(state: StepState, needsSomeone = false): string {
  // An organization's PC: the step needs an administrator (amber), it did not fail.
  if (needsSomeone) return 'bg-amber-500 text-white'
  switch (state) {
    case 'done': return 'bg-green-600 text-white'
    case 'active': return 'bg-white'
    case 'waiting': return 'bg-blue-50 text-blue-700 ring-1 ring-blue-200'
    case 'failed': return 'bg-red-600 text-white'
    default: return 'border border-gray-300 text-gray-500'
  }
}

const detailsText = [
  '2026-12-12 09:41:07 AutoByteus 1.6.0 (Windows app) started',
  '2026-12-12 09:41:09 AutoByteus inside started (process 412)',
  '2026-12-12 09:41:39 No answer from AutoByteus at 127.0.0.1:29695 after 30 s',
  '2026-12-12 09:41:39 Disk free on C: 41.2 GB · memory free 5.1 GB',
].join('\n')
</script>

<style scoped>
.ws-indeterminate {
  animation: ws-slide 1.3s ease-in-out infinite;
}
@keyframes ws-slide {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(300%); }
}
@media (prefers-reduced-motion: reduce) {
  .ws-indeterminate { animation: none; transform: translateX(100%); }
}
</style>
