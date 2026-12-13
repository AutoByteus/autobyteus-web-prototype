// windows-first-run-792 (design): the Windows app's own screen before Your AutoByteus (in WSL) answers. The first start is
// the approved shared-folders-808 design (four steps; WindowsFirstStartView), with the drive AutoByteus is set up on; later
// openings start it again (about 4 + 9 seconds on the founder's PC), update it with the app, or say it doesn't answer. Every
// outcome is scripted on the simulated PC (prototype/windows-pc/windowsPcWorld.ts); nothing is downloaded or started.
import { defineStore } from 'pinia'
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { defaultDrive, isWindowsAppFrame, pcBridge, readPcState, updatePcState, type PcState } from '~/prototype/windows-pc/windowsPcWorld'
import { runSetup, type FirstStartState } from '~/prototype/windows-pc/firstStartSteps'

export type WindowsSetupPhase = 'off' | 'setup' | 'starting' | 'restarting' | 'restarting_wsl' | 'updating' | 'update_failed' | 'not_answering' | 'ready'

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const useWindowsSetupStore = defineStore('windowsSetup', () => {
  const router = useRouter()
  const phase = ref<WindowsSetupPhase>('off')
  const pc = ref<PcState | null>(null)
  const resumed = ref(false)
  const updatePercent = ref(0)
  const toast = ref<string | null>(null)
  /** The drives are open (Change): step 2 waits until Done. */
  const pickingDrive = ref(false)
  const first = reactive<FirstStartState>({ linux: 'permission', stage: 'linux', downloadedGb: 0, drive: null, blocked: null, failure: null })

  const isWindowsApp = computed(() => phase.value !== 'off')
  const isReady = computed(() => phase.value === 'ready')

  function persist(patch: Partial<PcState>) {
    pc.value = updatePcState(patch) ?? pc.value
  }

  async function init() {
    if (!isWindowsAppFrame()) return
    pc.value = readPcState()
    if (!pc.value) return
    // windows-sr014-792 (DS-B12): Restart WSL and AutoByteus, from any window's setup card: this window waits for it.
    pcBridge()?.onWslRestart((stage) => {
      if (stage === 'stopping') { phase.value = 'restarting_wsl'; return }
      pc.value = readPcState()
      phase.value = 'ready'
    })
    if (pc.value.setup === 'done') {
      if (pc.value.pendingUpdate) return runUpdate()
      return runStart('starting')
    }
    phase.value = 'setup'
    first.drive = pc.value.drive ?? defaultDrive(pc.value.drives)
    // windows-sr014-792 (SR-017): a PC that can't run it is told so before anything is asked (Check again).
    first.blocked = pc.value.setup === 'none' ? pc.value.pcCheck ?? null : null
    if (first.blocked) return
    if (pc.value.continueSetup || pc.value.setup === 'started') {
      // Opened by itself after the restart (or reopened during setup): it continues without a click.
      persist({ continueSetup: false, featureOn: true, restartPending: false })
      resumed.value = true
      first.linux = 'done'
      // A moment to see the drive before step 2 starts (as when WSL is already on).
      if (pc.value?.setup !== 'started') await wait(1500)
      return continueSetup()
    }
    if (pc.value.restartPending) { first.linux = 'restartLater'; return }
    if (pc.value.featureOn) {
      first.linux = 'alreadyOn'
      // A moment to see the drive before step 2 starts.
      await wait(1500)
      return continueSetup()
    }
    // Free space is checked before setup asks anything: with no drive that can take it, it waits (Check again).
    if (!first.drive) return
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

  /** Check again: the PC is read again (the user may have freed space, turned on virtualization or updated Windows). */
  function checkAgain() {
    pc.value = readPcState()
    if (!pc.value) return
    first.blocked = pc.value.pcCheck ?? null
    if (first.blocked) return
    first.drive = defaultDrive(pc.value.drives)
    if (pc.value.featureOn && first.linux === 'permission') first.linux = 'alreadyOn'
    if (!first.drive) return
    if (first.linux === 'done' || first.linux === 'alreadyOn') void continueSetup()
    else if (first.linux === 'permission') void askPermission()
  }

  async function continueSetup() {
    while (pickingDrive.value) await wait(200)
    if (!first.drive) return // waits for free space (the line under the steps says so)
    persist({ setup: 'started', drive: first.drive })
    // windows-sr014-792 (SR-017): a step may stop once (the PC profile); Try again goes on from that step.
    // DEC-021: with virtualization off, WSL fails at the setup step every time, with its virtualization error.
    const virtualizationOff = !!pc.value?.virtualizationOffUnchecked
    const fails = virtualizationOff ? 'IMPORT_FAILED' : pc.value?.setupFails ?? null
    if (pc.value?.setupFails) persist({ setupFails: null })
    first.virtualizationError = virtualizationOff
    if (await runSetup(first, undefined, fails)) return
    persist({ setup: 'done', freshInstall: !pc.value?.dataKept })
    await wait(1300)
    // As on /windows-first-start (shared-folders-808): the app opens at the Computer Engine, where Your AutoByteus and
    // the (empty) Shared folders list are.
    await router.replace('/settings?section=extensions&extension=computer-engine')
    phase.value = 'ready'
  }

  /** Try again on a stopped step. */
  function retry() {
    void continueSetup()
  }

  function restartNow() {
    persist({ continueSetup: true })
    pcBridge()?.restart()
  }

  function later() {
    first.linux = 'restartLater'
  }

  /** Later openings: Windows starts Your AutoByteus again when the app opens: its Linux in about 4 seconds, then
   *  AutoByteus is ready about 9 seconds later (the founder's PC). */
  async function runStart(kind: 'starting' | 'restarting') {
    phase.value = kind
    await wait(13000)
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
      // windows-own-desktop-792 (DS-B4): the update stops; the older version is kept and Continue opens it.
      if (pc.value?.updateFails && updatePercent.value >= 56) {
        await wait(900)
        phase.value = 'update_failed'
        return
      }
    }
    persist({ version: pc.value?.pendingUpdate ?? pc.value?.version, pendingUpdate: null })
    await runStart('starting')
  }

  /** After a failed update: the older version starts (the app tries the update again at its next opening). */
  function continueOlder() {
    void runStart('starting')
  }

  function restartAutoByteus() {
    void runStart('restarting')
  }

  function copied() {
    toast.value = 'copied'
    setTimeout(() => { toast.value = null }, 1800)
  }

  return {
    phase, pc, resumed, updatePercent, toast, pickingDrive, first, isWindowsApp, isReady,
    init, askPermission, chooseDrive, checkAgain, retry, restartNow, later, restartAutoByteus, continueOlder, copied,
  }
})
