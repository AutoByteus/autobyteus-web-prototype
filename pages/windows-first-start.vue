<template>
  <!-- shared-folders-808 (design, SR-008 flow 5.11; built later in autobyteus-792): the AutoByteus window on Windows at its
       first start. Only the window's content is the design (WindowsFirstStartView, shared with the app on the simulated PC
       at /windows); the Windows desktop, its permission prompt and the restart are drawn so the journey can be walked.
       Starting state: localStorage `autobyteus.prototype.windowsFirstStart` = '' (WSL needs Windows' permission and one
       restart) · `linux_on` (WSL is already on). The PC has drives C: and D:; AutoByteus is set up on D:. -->
  <div class="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-sky-800 via-blue-700 to-indigo-900 p-4 font-sans">
    <!-- The AutoByteus window (design) inside a drawn Windows frame -->
    <div v-if="screen === 'app'" class="flex w-full max-w-3xl flex-col overflow-hidden rounded-lg bg-white shadow-2xl" data-testid="windows-app-window">
      <div class="flex items-center justify-between border-b border-slate-200 bg-slate-50 pl-3 text-xs text-slate-600" aria-hidden="true">
        <span class="flex items-center gap-2 py-2"><img src="/autobyteus-icon.svg" alt="" class="h-4 w-4"> AutoByteus</span>
        <span class="flex"><span class="px-4 py-2">—</span><span class="px-4 py-2">▢</span><span class="px-4 py-2">✕</span></span>
      </div>

      <WindowsFirstStartView
        :resumed="resumed"
        :steps="steps"
        :ready="state.stage === 'ready'"
        :drives="STANDALONE_DRIVES"
        :drive="state.drive"
        :drive-locked="state.stage !== 'linux'"
        @choose-drive="state.drive = $event"
        @choosing="pickingDrive = $event"
      >
        <template #actions="{ step }">
          <div v-if="step.id === 'linux' && (state.linux === 'restart' || state.linux === 'restartLater')" class="mt-3 flex flex-wrap gap-2">
            <button type="button" class="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700" data-testid="windows-restart-now" @click="restartPc">{{ t('windowsFirstStart.restartNow') }}</button>
            <button v-if="state.linux === 'restart'" type="button" class="rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100" data-testid="windows-restart-later" @click="state.linux = 'restartLater'">{{ t('windowsFirstStart.later') }}</button>
          </div>
          <button v-if="step.id === 'linux' && state.linux === 'refused'" type="button" class="mt-3 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700" data-testid="windows-try-again" @click="askPermission">{{ t('windowsFirstStart.tryAgain') }}</button>
        </template>
      </WindowsFirstStartView>
    </div>

    <!-- Drawn only: Windows' own permission prompt (User Account Control) -->
    <div v-if="screen === 'app' && state.linux === 'permission' && uacShown" class="absolute inset-0 flex items-center justify-center bg-black/55 p-4" data-testid="windows-uac">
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
import { computed, onMounted, reactive, ref } from 'vue'
import { useLocalization } from '~/composables/useLocalization'
import WindowsFirstStartView from '~/components/windows/WindowsFirstStartView.vue'
import { STANDALONE_DRIVES, defaultDrive } from '~/prototype/windows-pc/windowsPcWorld'
import { buildFirstStartSteps, runSetup, type FirstStartState } from '~/prototype/windows-pc/firstStartSteps'

definePageMeta({ layout: false })
const { t } = useLocalization()
const seed = typeof localStorage !== 'undefined' ? localStorage.getItem('autobyteus.prototype.windowsFirstStart') ?? '' : ''

const screen = ref<'app' | 'restarting'>('app')
const uacShown = ref(false)
const resumed = ref(false)
const state = reactive<FirstStartState>({
  linux: seed === 'linux_on' ? 'alreadyOn' : 'permission', stage: 'linux', engineMb: 0, engineSettingUp: false, downloadedGb: 0,
  drive: defaultDrive(STANDALONE_DRIVES),
})
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
const pickingDrive = ref(false)

function askPermission() { state.linux = 'permission'; uacShown.value = false; setTimeout(() => { uacShown.value = true }, 900) }
function permitted(yes: boolean) { uacShown.value = false; state.linux = yes ? 'restart' : 'refused' }
async function restartPc() {
  screen.value = 'restarting'
  await wait(2600)
  screen.value = 'app'
  resumed.value = true
  state.linux = 'done'
  void continueSetup()
}

async function continueSetup() {
  // A moment to see the drive before step 2 starts (after the restart, or when WSL is already on); it waits while the drives are open.
  await wait(1500)
  while (pickingDrive.value) await wait(200)
  await runSetup(state)
  await wait(1800)
  // The app connects to Your AutoByteus. Here the reference goes on to Settings → Extensions → Computer Engine, where it is listed.
  localStorage.setItem('autobyteus.prototype.context', 'electron_internal')
  localStorage.setItem('autobyteus.prototype.computerEngine', 'windows')
  localStorage.setItem('autobyteus.prototype.managedComputers', 'windows')
  localStorage.setItem('autobyteus.prototype.sharedFolders', 'empty')
  window.location.assign('/settings?section=extensions&extension=computer-engine')
}

const steps = computed(() => buildFirstStartSteps(t, state))

onMounted(() => {
  if (state.linux === 'alreadyOn') void continueSetup()
  else askPermission()
})
</script>
