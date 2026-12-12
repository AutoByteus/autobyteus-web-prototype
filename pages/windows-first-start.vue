<template>
  <!-- shared-folders-808 (design, SR-008 flow 5.11; built later in autobyteus-792): the AutoByteus window on Windows at its
       first start. Only the window's content is the design; the Windows desktop, its permission prompt and the restart are
       drawn so the journey can be walked. Starting state: localStorage `autobyteus.prototype.windowsFirstStart` = ''
       (Linux needs Windows' permission and one restart) · `linux_on` (Windows' Linux is already on). -->
  <div class="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-sky-800 via-blue-700 to-indigo-900 p-4 font-sans">
    <!-- The AutoByteus window (design) inside a drawn Windows frame -->
    <div v-if="screen === 'app'" class="flex w-full max-w-3xl flex-col overflow-hidden rounded-lg bg-white shadow-2xl" data-testid="windows-app-window">
      <div class="flex items-center justify-between border-b border-slate-200 bg-slate-50 pl-3 text-xs text-slate-600" aria-hidden="true">
        <span class="flex items-center gap-2 py-2"><span class="flex h-4 w-4 items-center justify-center rounded bg-blue-600 text-[9px] font-bold text-white">A</span> AutoByteus</span>
        <span class="flex"><span class="px-4 py-2">—</span><span class="px-4 py-2">▢</span><span class="px-4 py-2">✕</span></span>
      </div>

      <div class="px-6 py-10 sm:px-12" data-testid="windows-first-start">
        <div class="mx-auto max-w-lg">
          <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white" aria-hidden="true">A</span>
          <h1 class="mt-5 text-2xl font-semibold text-slate-900">{{ t('windowsFirstStart.title') }}</h1>
          <p class="mt-2 text-sm leading-6 text-slate-600">{{ resumed ? t('windowsFirstStart.welcomeBack') : t('windowsFirstStart.lead') }}</p>

          <ol class="mt-7 space-y-5" data-testid="windows-first-start-steps">
            <li v-for="(step, index) in steps" :key="step.id" class="flex gap-3" :data-testid="`windows-step-${step.id}`">
              <span
                class="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-xs font-semibold"
                :class="step.status === 'done' ? 'bg-green-600 text-white' : step.status === 'active' ? 'bg-blue-600 text-white' : step.status === 'problem' ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-500'"
              >
                <svg v-if="step.status === 'done'" class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="m4.5 10.5 3.5 3.5 7.5-8" stroke-linecap="round" stroke-linejoin="round" /></svg>
                <template v-else>{{ index + 1 }}</template>
              </span>
              <div class="min-w-0 flex-1">
                <p class="text-sm font-medium" :class="step.status === 'waiting' ? 'text-slate-500' : 'text-slate-900'">{{ step.label }}</p>
                <p v-if="step.line" class="mt-0.5 text-sm leading-6" :class="step.status === 'problem' ? 'text-amber-800' : 'text-slate-600'">{{ step.line }}</p>
                <div v-if="step.percent !== null" class="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100" role="progressbar" :aria-valuenow="step.percent" aria-valuemin="0" aria-valuemax="100">
                  <div class="h-full rounded-full bg-blue-600 transition-[width] duration-500" :style="{ width: `${step.percent}%` }" />
                </div>
                <div v-if="step.id === 'linux' && (linux === 'restart' || linux === 'restartLater')" class="mt-3 flex flex-wrap gap-2">
                  <button type="button" class="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700" data-testid="windows-restart-now" @click="restartPc">{{ t('windowsFirstStart.restartNow') }}</button>
                  <button v-if="linux === 'restart'" type="button" class="rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100" data-testid="windows-restart-later" @click="linux = 'restartLater'">{{ t('windowsFirstStart.later') }}</button>
                </div>
                <button v-if="step.id === 'linux' && linux === 'refused'" type="button" class="mt-3 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700" data-testid="windows-try-again" @click="askPermission">{{ t('windowsFirstStart.tryAgain') }}</button>
              </div>
            </li>
          </ol>

          <p v-if="phase === 'ready'" class="mt-8 flex items-center gap-2 text-sm font-medium text-green-700" role="status" data-testid="windows-ready">
            <span class="h-3.5 w-3.5 animate-spin rounded-full border-2 border-green-200 border-t-green-600" aria-hidden="true" />
            {{ t('windowsFirstStart.ready') }}
          </p>
          <p v-else class="mt-8 text-xs text-slate-500">{{ t('windowsFirstStart.size') }}</p>
        </div>
      </div>
    </div>

    <!-- Drawn only: Windows' own permission prompt (User Account Control) -->
    <div v-if="screen === 'app' && linux === 'permission' && uacShown" class="absolute inset-0 flex items-center justify-center bg-black/55 p-4" data-testid="windows-uac">
      <div class="w-full max-w-sm overflow-hidden bg-white text-sm shadow-2xl">
        <p class="bg-blue-800 px-4 py-2 text-xs text-white">User Account Control</p>
        <div class="space-y-3 px-5 py-4">
          <p class="text-base text-slate-900">Do you want to allow this app to make changes to your device?</p>
          <p class="font-semibold text-slate-900">Windows Subsystem for Linux</p>
          <p class="text-xs text-slate-600">Verified publisher: Microsoft Corporation</p>
        </div>
        <div class="flex gap-2 bg-slate-100 px-5 py-3">
          <button type="button" class="flex-1 bg-blue-700 py-1.5 text-white hover:bg-blue-800" data-testid="windows-uac-yes" @click="permitted(true)">Yes</button>
          <button type="button" class="flex-1 border border-slate-400 bg-white py-1.5 hover:bg-slate-50" data-testid="windows-uac-no" @click="permitted(false)">No</button>
        </div>
      </div>
    </div>

    <!-- Drawn only: the PC restarting -->
    <div v-if="screen === 'restarting'" class="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#0a1f44] text-white" data-testid="windows-restarting">
      <span class="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white" aria-hidden="true" />
      <p class="text-lg">Restarting</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useLocalization } from '~/composables/useLocalization'

definePageMeta({ layout: false })
const { t } = useLocalization()
const router = useRouter()
const seed = typeof localStorage !== 'undefined' ? localStorage.getItem('autobyteus.prototype.windowsFirstStart') ?? '' : ''

type Linux = 'permission' | 'refused' | 'restart' | 'restartLater' | 'done' | 'alreadyOn'
const screen = ref<'app' | 'restarting'>('app')
const linux = ref<Linux>(seed === 'linux_on' ? 'alreadyOn' : 'permission')
const uacShown = ref(false)
const resumed = ref(false)
const phase = ref<'linux' | 'engine' | 'download' | 'start' | 'ready'>('linux')
const enginePercent = ref(0)
const downloadedGb = ref(0)
const TOTAL_GB = 2.2
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function askPermission() { linux.value = 'permission'; uacShown.value = false; setTimeout(() => { uacShown.value = true }, 900) }
function permitted(yes: boolean) { uacShown.value = false; linux.value = yes ? 'restart' : 'refused' }
async function restartPc() {
  screen.value = 'restarting'
  await wait(2600)
  screen.value = 'app'
  resumed.value = true
  linux.value = 'done'
  void continueSetup()
}

async function continueSetup() {
  phase.value = 'engine'
  for (let p = 0; p <= 100; p += 20) { enginePercent.value = p; await wait(500) }
  phase.value = 'download'
  for (let step = 0; step <= 12; step += 1) { downloadedGb.value = Math.round((TOTAL_GB * step) / 12 * 10) / 10; await wait(550) }
  phase.value = 'start'
  await wait(1800)
  phase.value = 'ready'
  await wait(1800)
  // The app connects to Your AutoByteus. Here the reference goes on to Settings → Extensions → Computer Engine, where it is listed.
  localStorage.setItem('autobyteus.prototype.context', 'electron_internal')
  localStorage.setItem('autobyteus.prototype.computerEngine', 'windows')
  localStorage.setItem('autobyteus.prototype.managedComputers', 'windows')
  localStorage.setItem('autobyteus.prototype.sharedFolders', 'empty')
  window.location.assign('/settings?section=extensions&extension=computer-engine')
}
void router

const order = ['linux', 'engine', 'download', 'start', 'ready'] as const
const statusOf = (id: typeof order[number]) => {
  if (id === 'linux') return linux.value === 'done' || linux.value === 'alreadyOn' ? 'done' : linux.value === 'refused' ? 'problem' : 'active'
  const at = order.indexOf(phase.value)
  const mine = order.indexOf(id)
  return at > mine ? 'done' : at === mine ? 'active' : 'waiting'
}
const steps = computed(() => [
  {
    id: 'linux', label: t('windowsFirstStart.step.linux'), status: statusOf('linux'), percent: null,
    line: linux.value === 'permission' ? t('windowsFirstStart.linux.permission') : linux.value === 'refused' ? t('windowsFirstStart.linux.refused')
      : linux.value === 'restart' ? t('windowsFirstStart.linux.restart') : linux.value === 'restartLater' ? t('windowsFirstStart.linux.restartLater')
        : linux.value === 'alreadyOn' ? t('windowsFirstStart.linux.alreadyOn') : t('windowsFirstStart.done'),
  },
  { id: 'engine', label: t('windowsFirstStart.step.engine'), status: statusOf('engine'), percent: phase.value === 'engine' ? enginePercent.value : null, line: phase.value === 'engine' ? t('windowsFirstStart.engine.progress', { percent: enginePercent.value }) : statusOf('engine') === 'done' ? t('windowsFirstStart.done') : '' },
  {
    id: 'download', label: t('windowsFirstStart.step.download'), status: statusOf('download'), percent: phase.value === 'download' ? Math.round((downloadedGb.value / TOTAL_GB) * 100) : null,
    line: phase.value === 'download' ? t('windowsFirstStart.download.progress', { done: downloadedGb.value.toFixed(1), total: TOTAL_GB.toFixed(1), minutes: Math.max(1, Math.ceil(4 * (1 - downloadedGb.value / TOTAL_GB))) }) : statusOf('download') === 'done' ? t('windowsFirstStart.done') : '',
  },
  { id: 'start', label: t('windowsFirstStart.step.start'), status: statusOf('start'), percent: null, line: phase.value === 'start' ? t('windowsFirstStart.start.progress') : statusOf('start') === 'done' ? t('windowsFirstStart.done') : '' },
])

onMounted(() => {
  if (linux.value === 'alreadyOn') void continueSetup()
  else askPermission()
})
</script>
