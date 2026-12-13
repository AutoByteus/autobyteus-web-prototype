// windows-first-run-792 (design): the Windows app's own screen before Your AutoByteus (in WSL) answers. The first start is
// the approved shared-folders-808 design (four steps; WindowsFirstStartView), with the drive AutoByteus is set up on; later
// openings start it again (about 4 seconds on the founder's PC), update it with the app, or say it doesn't answer. Every
// outcome is scripted on the simulated PC (prototype/windows-pc/windowsPcWorld.ts); nothing is downloaded or started.
import { defineStore } from 'pinia'
import { computed, reactive, ref } from 'vue'
import { defaultDrive, isWindowsAppFrame, pcBridge, readPcState, updatePcState, type PcState } from '~/prototype/windows-pc/windowsPcWorld'
import { runSetup, type FirstStartState } from '~/prototype/windows-pc/firstStartSteps'

export type WindowsSetupPhase = 'off' | 'setup' | 'starting' | 'restarting' | 'updating' | 'not_answering' | 'ready'

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const useWindowsSetupStore = defineStore('windowsSetup', () => {
  const phase = ref<WindowsSetupPhase>('off')
  const pc = ref<PcState | null>(null)
  const resumed = ref(false)
  const updatePercent = ref(0)
  const toast = ref<string | null>(null)
  const first = reactive<FirstStartState>({ linux: 'permission', stage: 'linux', engineMb: 0, engineSettingUp: false, downloadedGb: 0, drive: null })

  const isWindowsApp = computed(() => phase.value !== 'off')
  const isReady = computed(() => phase.value === 'ready')

  function persist(patch: Partial<PcState>) {
    pc.value = updatePcState(patch) ?? pc.value
  }

  async function init() {
    if (!isWindowsAppFrame()) return
    pc.value = readPcState()
    if (!pc.value) return
    if (pc.value.setup === 'done') {
      if (pc.value.pendingUpdate) return runUpdate()
      return runStart('starting')
    }
    phase.value = 'setup'
    first.drive = pc.value.drive ?? defaultDrive(pc.value.drives)
    if (pc.value.continueSetup || pc.value.setup === 'started') {
      // Opened by itself after the restart (or reopened during setup): it continues without a click.
      persist({ continueSetup: false, featureOn: true, restartPending: false })
      resumed.value = true
      first.linux = 'done'
      return continueSetup()
    }
    if (pc.value.restartPending) { first.linux = 'restartLater'; return }
    if (pc.value.featureOn) {
      first.linux = 'alreadyOn'
      // A moment to see the drive before step 2 starts.
      await wait(1500)
      return continueSetup()
    }
    await wait(900)
    return askPermission()
  }

  async function askPermission() {
    first.linux = 'asking'
    const allowed = await (pcBridge()?.askPermission() ?? Promise.resolve(true))
    if (!allowed) { first.linux = 'refused'; return }
    persist({ restartPending: true })
    first.linux = 'restart'
  }

  function chooseDrive(letter: string) {
    if (first.stage !== 'linux') return
    first.drive = letter
  }

  /** Check again: the PC's free space is read again (the user may have freed some). */
  function checkSpace() {
    pc.value = readPcState()
    if (!pc.value) return
    first.drive = defaultDrive(pc.value.drives)
    if (first.drive && (first.linux === 'done' || first.linux === 'alreadyOn')) void continueSetup()
  }

  async function continueSetup() {
    if (!first.drive) return // waits for free space (the line under the steps says so)
    persist({ setup: 'started', drive: first.drive })
    await runSetup(first)
    persist({ setup: 'done', freshInstall: !pc.value?.dataKept })
    await wait(1300)
    phase.value = 'ready'
  }

  function restartNow() {
    persist({ continueSetup: true })
    pcBridge()?.restart()
  }

  function later() {
    first.linux = 'restartLater'
  }

  /** Later openings: Windows starts Your AutoByteus again when the app opens (about 4 seconds on the founder's PC). */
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
    while (updatePercent.value < 100) {
      await wait(160)
      updatePercent.value = Math.min(100, updatePercent.value + 4)
    }
    persist({ version: pc.value?.pendingUpdate ?? pc.value?.version, pendingUpdate: null })
    await runStart('starting')
  }

  function restartAutoByteus() {
    void runStart('restarting')
  }

  function copied() {
    toast.value = 'copied'
    setTimeout(() => { toast.value = null }, 1800)
  }

  return {
    phase, pc, resumed, updatePercent, toast, first, isWindowsApp, isReady,
    init, askPermission, chooseDrive, checkSpace, restartNow, later, restartAutoByteus, copied,
  }
})
