// windows-first-run-792 (design): the Windows app's own screen before AutoByteus (inside its own Linux) is ready:
// first-run setup, later openings, and their failures. Every outcome is scripted on the simulated PC
// (prototype/windows-pc/windowsPcWorld.ts); nothing is downloaded or started. Durations are shortened for review;
// sizes and versions are illustrative (the brief: not measured yet).
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import {
  initialPcState, isWindowsAppFrame, pcBridge, readPcState, updatePcState,
  type PcBlocker, type PcFolder, type PcState,
} from '~/prototype/windows-pc/windowsPcWorld'

export type WindowsSetupPhase =
  | 'off' // not the Windows app
  | 'checking'
  | 'blocked'
  | 'welcome'
  | 'asking'
  | 'enabling'
  | 'restart'
  | 'declined'
  | 'admin_needed'
  | 'downloading'
  | 'download_failed'
  | 'starting_first'
  | 'ready_first'
  | 'starting'
  | 'restarting'
  | 'updating'
  | 'not_answering'
  | 'ready'

/** waiting: the step waits for the user (Windows' permission window, the restart). */
export type StepState = 'pending' | 'active' | 'waiting' | 'done' | 'failed'

/** Illustrative sizes (to be measured; the Mac engine downloads about 1 GB and uses about 4 GB). */
export const DOWNLOAD_TOTAL_MB = 1200
export const DISK_NEED_GB = 6
export const DISK_USED_GB = 6.4
const DATA_SIZE_GB = 1.8

export const BLOCKER_FACTS: Record<PcBlocker, Record<string, string>> = {
  virtualization: {},
  windows_version: { version: '1809' },
  disk: { need: `${DISK_NEED_GB} GB`, free: '2.8 GB' },
  memory: { need: '8 GB', has: '4 GB' },
}

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const useWindowsSetupStore = defineStore('windowsSetup', () => {
  const phase = ref<WindowsSetupPhase>('off')
  const pc = ref<PcState | null>(null)
  /** The Windows feature step is part of this setup (the PC had it off when setup began). */
  const featureStep = ref(false)
  const laterChosen = ref(false)
  const notice = ref<'cancelled' | 'resume' | 'after_restart' | null>(null)
  const percent = ref(0)
  const updatePercent = ref(0)
  const toast = ref<string | null>(null)
  let timer: ReturnType<typeof setInterval> | null = null

  const isWindowsApp = computed(() => phase.value !== 'off')
  const isReady = computed(() => phase.value === 'ready')
  const blocker = computed(() => pc.value?.blocker ?? null)
  const folders = computed<PcFolder[]>(() => pc.value?.folders ?? [])
  const isAdmin = computed(() => pc.value?.isAdmin ?? true)
  const dataKept = computed(() => pc.value?.dataKept ?? false)
  const version = computed(() => pc.value?.version ?? '')
  const isLaterOpening = computed(() => ['starting', 'restarting', 'updating', 'not_answering'].includes(phase.value))

  const featureState = computed<StepState>(() => {
    switch (phase.value) {
      case 'enabling': return 'active'
      case 'asking': case 'restart': return 'waiting'
      case 'declined': case 'admin_needed': return 'failed'
      case 'welcome': case 'checking': return pc.value?.featureOn && !pc.value.restartPending ? 'done' : 'pending'
      default: return 'done'
    }
  })
  const downloadState = computed<StepState>(() => {
    switch (phase.value) {
      case 'downloading': return 'active'
      case 'download_failed': return 'failed'
      case 'starting_first': case 'ready_first': case 'ready': return 'done'
      default: return 'pending'
    }
  })
  const startState = computed<StepState>(() => phase.value === 'starting_first' ? 'active' : phase.value === 'ready_first' || phase.value === 'ready' ? 'done' : 'pending')

  const downloadedMb = computed(() => Math.round(DOWNLOAD_TOTAL_MB * percent.value / 100))
  /** Illustrative time left: the review plays the download in about 12 s; the words show a real-speed estimate. */
  const minutesLeft = computed(() => Math.ceil((100 - percent.value) / 100 * 4))

  function persist(patch: Partial<PcState>) {
    pc.value = updatePcState(patch) ?? pc.value
  }

  function showToast(text: string) {
    toast.value = text
    setTimeout(() => { if (toast.value === text) toast.value = null }, 1800)
  }

  function stopTimer() {
    if (timer) clearInterval(timer)
    timer = null
  }

  async function init() {
    if (!isWindowsAppFrame()) return
    pc.value = readPcState()
    if (!pc.value) return
    installFolderDialog()
    if (pc.value.setup === 'done') {
      if (pc.value.pendingUpdate) return runUpdate()
      return runStart('starting')
    }
    featureStep.value = !initialPcState(pc.value.profile).featureOn
    percent.value = pc.value.downloadedPercent
    if (pc.value.continueSetup) {
      // Opened by itself after the restart: setup continues without a click.
      persist({ continueSetup: false, openAfterSignIn: false })
      phase.value = 'checking'
      await wait(700)
      notice.value = 'after_restart'
      return startDownload()
    }
    await check()
  }

  async function check() {
    phase.value = 'checking'
    await wait(900)
    if (pc.value?.blocker) { phase.value = 'blocked'; return }
    if (pc.value?.restartPending) { laterChosen.value = true; phase.value = 'restart'; return }
    if (pc.value?.setup === 'downloading') notice.value = 'resume'
    phase.value = 'welcome'
  }

  async function setUp() {
    notice.value = notice.value === 'resume' ? 'resume' : null
    if (pc.value?.featureOn) return startDownload()
    phase.value = 'asking'
    const allowed = await (pcBridge()?.askPermission() ?? Promise.resolve(true))
    if (!allowed) { phase.value = isAdmin.value ? 'declined' : 'admin_needed'; return }
    phase.value = 'enabling'
    await wait(2400)
    persist({ restartPending: true, openAfterSignIn: true })
    laterChosen.value = false
    phase.value = 'restart'
  }

  function startDownload() {
    stopTimer()
    phase.value = 'downloading'
    persist({ setup: 'downloading' })
    timer = setInterval(() => {
      percent.value = Math.min(100, percent.value + 1.6)
      persist({ downloadedPercent: Math.round(percent.value) })
      if (pc.value?.downloadFailsOnce && percent.value >= 45) {
        stopTimer()
        persist({ downloadFailsOnce: false })
        phase.value = 'download_failed'
        return
      }
      if (percent.value >= 100) {
        stopTimer()
        void finishFirstStart()
      }
    }, 190)
  }

  async function finishFirstStart() {
    phase.value = 'starting_first'
    await wait(3000)
    persist({ setup: 'done', downloadedPercent: 100, freshInstall: !pc.value?.dataKept })
    phase.value = 'ready_first'
    await wait(1300)
    phase.value = 'ready'
  }

  function cancel() {
    stopTimer()
    percent.value = 0
    persist({ setup: 'none', downloadedPercent: 0 })
    notice.value = 'cancelled'
    phase.value = 'welcome'
  }

  function restartNow() {
    pcBridge()?.restart()
  }

  function later() {
    laterChosen.value = true
  }

  async function copyForIt(text: string) {
    pcBridge()?.copied(text)
    showToast('copied')
  }

  async function runStart(kind: 'starting' | 'restarting') {
    phase.value = kind
    await wait(kind === 'starting' ? 2200 : 2600)
    if (pc.value?.notAnswerOnce) {
      persist({ notAnswerOnce: false })
      await wait(1800)
      phase.value = 'not_answering'
      return
    }
    phase.value = 'ready'
  }

  async function runUpdate() {
    phase.value = 'updating'
    updatePercent.value = 0
    await new Promise<void>((resolve) => {
      timer = setInterval(() => {
        updatePercent.value = Math.min(100, updatePercent.value + 4)
        if (updatePercent.value >= 100) { stopTimer(); resolve() }
      }, 160)
    })
    persist({ version: pc.value?.pendingUpdate ?? pc.value?.version, pendingUpdate: null })
    await runStart('starting')
  }

  function restartAutoByteus() {
    void runStart('restarting')
  }

  function openExternal(target: string) {
    pcBridge()?.openExternal(target)
  }

  // Folders AutoByteus may use (this PC's Settings section and the folder dialog).
  function installFolderDialog() {
    const api = (window as unknown as { electronAPI?: Record<string, unknown> }).electronAPI
    if (!api) return
    api.showFolderDialog = async () => {
      const chosen = await pickFolder()
      return chosen ? { canceled: false, path: chosen.path } : { canceled: true, path: null }
    }
  }

  async function pickFolder(): Promise<PcFolder | null> {
    const chosen = await (pcBridge()?.pickFolder() ?? Promise.resolve(null))
    if (chosen && !folders.value.some(folder => folder.path.toLowerCase() === chosen.path.toLowerCase())) {
      persist({ folders: [...folders.value, chosen] })
    }
    return chosen
  }

  function removeFolder(path: string) {
    persist({ folders: folders.value.filter(folder => folder.path !== path) })
  }

  return {
    phase, pc, featureStep, laterChosen, notice, percent, updatePercent, toast,
    isWindowsApp, isReady, blocker, folders, isAdmin, dataKept, version, isLaterOpening,
    featureState, downloadState, startState, downloadedMb, minutesLeft,
    DATA_SIZE_GB,
    init, check, setUp, startDownload, cancel, restartNow, later, copyForIt, restartAutoByteus, openExternal,
    pickFolder, removeFolder,
  }
})
