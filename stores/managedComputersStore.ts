import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import {
  AGENT_COMPUTERS, MAX_KEPT, MAX_RUNNING, seededComputers, seededDesktopDownloaded,
  type ComputerKind, type ManagedComputer,
} from '~/prototype/shared-folders/sharedFoldersWorld'
import { designScreens } from '~/prototype/computers/computersWorld.mjs'
import { isWindowsAppFrame, readPcState } from '~/prototype/windows-pc/windowsPcWorld'
import { useWindowNodeContextStore } from '~/stores/windowNodeContextStore'

/**
 * shared-folders-808 (design, flow part 5): the Computer Engine card's Computers. The node keeps the computers; here they
 * are local design state. Starting, stopping, downloading the desktop and restarting the engine are simulated with short
 * waits; the texts say the real durations.
 */
const SEED_KEY = 'autobyteus.prototype.managedComputers'
const NAME_CHARS = /^[\p{L}\p{N} '’-]+$/u

export type ComputerDraft = { name: string; kind: ComputerKind; folders: string[] }
export type ComputerNote = { id: string; kind: 'createdStopped' | 'runningFull' | 'restarted' }
export type Download = { what: 'desktop' | 'autobyteus' | 'release'; version?: string; doneGb: number; totalGb: number; minutesLeft: number }
/** Flow 5.2 (measured): the desktop about 1.2 GB / 2 min; AutoByteus is built on it: about 2.3 GB / 4 min from nothing, or
 *  about 1.1 GB / 2 min when a Plain computer already downloaded the desktop. A new AutoByteus release: up to about 1.1 GB. */
export const firstDownload = (kind: ComputerKind, desktopThere: boolean) => (kind === 'plain'
  ? { gb: 1.2, minutes: 2 } : desktopThere ? { gb: 1.1, minutes: 2 } : { gb: 2.3, minutes: 4 })

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
let serial = 0
const newId = () => `cmp_${(0x5a1c3e7b90 + (serial += 7919)).toString(16).slice(-10)}`

export const useManagedComputersStore = defineStore('managedComputers', () => {
  const seed = typeof localStorage !== 'undefined' ? localStorage.getItem(SEED_KEY) ?? '' : ''
  const platform = ref<'mac' | 'windows'>(seed === 'windows' ? 'windows' : 'mac')
  const computers = ref<ManagedComputer[]>(seededComputers(seed))
  if (seed === 'windows') {
    // Flow 5.11: the app made "Your AutoByteus" at its first start and is connected to it.
    computers.value = [{ id: 'cmp_0a6e2d9f51', name: 'Your AutoByteus', kind: 'autobyteus', kept: true, own: true, state: 'running', folders: [] }]
    // windows-own-desktop-792 (design): a PC set up earlier also has an agent's computer running in a conversation.
    if (isWindowsAppFrame() && readPcState()?.freshInstall === false) computers.value.push({ ...AGENT_COMPUTERS[0]! })
  }
  /** windows-sr014-792 (design, B.12 item 5): the Windows app's own window, the window of Your AutoByteus (embedded window,
   *  its node not on this computer's file system). Its tile title, its sign-in line and the folder picker's refusal belong to
   *  this window only; a Windows app window on a Docker node or another node keeps today's. */
  const windowContext = useWindowNodeContextStore()
  const yourAutoByteusWindow = computed(() => platform.value === 'windows' && windowContext.isEmbeddedWindow)
  const downloaded = ref<Record<ComputerKind, boolean>>({ plain: seededDesktopDownloaded(seed), autobyteus: seededDesktopDownloaded(seed) || seed === 'windows' })
  const download = ref<(Download & { id: string }) | null>(null)
  /** The engine's own phase while the user restarts or updates it. */
  // windows-first-run-792 (design, DEC-009): `restarting_own` restarts only Your AutoByteus; the other computers keep running.
  const phase = ref<'idle' | 'restarting' | 'updating' | 'restarting_own'>('idle')
  const note = ref<ComputerNote | null>(null)
  const recentId = ref<string | null>(null)

  // Dialogs and the screen window
  const newOpen = ref(false)
  const editFor = ref<string | null>(null)
  const deleteFor = ref<string | null>(null)
  const closeFor = ref<string | null>(null)
  const restartAsk = ref(false)
  const updateAsk = ref(false)
  /** windows-first-run-792 (design, DEC-009): Restart in Your AutoByteus's menu asks first. */
  const ownRestartAsk = ref(false)
  /** Open (DEC-027): the computer to show in the conversation view's Computers tab; the page takes it and goes there. */
  const goTo = ref<{ id: string; runId: string | null; serial: number } | null>(null)
  let goSerial = 0
  const requestGoTo = (id: string) => { goTo.value = { id, runId: byId(id)?.agent?.runId ?? null, serial: ++goSerial } }

  const syncScreens = () => {
    designScreens.clear()
    for (const computer of computers.value) if (computer.state === 'running') designScreens.add(computer.id)
  }
  syncScreens()

  /** evaluations-927 (design): the Agent Builder made these two for the user; they stay, like any computer with a name. */
  function addMade(made: ManagedComputer[]) {
    const missing = made.filter((computer) => !byId(computer.id))
    if (!missing.length) return
    computers.value = [...missing, ...computers.value]
    downloaded.value = { plain: true, autobyteus: true }
    syncScreens()
  }

  const kept = computed(() => computers.value.filter((computer) => computer.kept))
  const agents = computed(() => computers.value.filter((computer) => !computer.kept))
  // windows-own-desktop-792 (DEC-014): Your AutoByteus is the Linux the engine runs in, not one of the engine's computers.
  const running = computed(() => computers.value.filter((computer) => !computer.own && (computer.state === 'running' || computer.state === 'starting')))
  /** The engine's machine runs while any computer runs (flow facts). */
  const anyRunning = computed(() => running.value.length > 0 || phase.value !== 'idle')
  const keptFull = computed(() => kept.value.length >= MAX_KEPT)
  const runningFull = computed(() => running.value.length >= MAX_RUNNING)
  const byId = (id: string | null) => computers.value.find((computer) => computer.id === id) ?? null

  /** Name rules (REQ-019): 1–40 characters, unique among kept computers. */
  function nameProblem(name: string, exceptId: string | null = null): 'chars' | 'taken' | null {
    const trimmed = name.trim()
    if (!trimmed) return null
    if (!NAME_CHARS.test(trimmed)) return 'chars'
    const taken = kept.value.some((computer) => computer.id !== exceptId && computer.name.toLocaleLowerCase() === trimmed.toLocaleLowerCase())
    return taken ? 'taken' : null
  }

  const set = (id: string, patch: Partial<ManagedComputer>) => {
    computers.value = computers.value.map((computer) => (computer.id === id ? { ...computer, ...patch } : computer))
    syncScreens()
  }

  async function startComputer(id: string, openAfter = false) {
    const computer = byId(id)
    if (!computer || computer.state !== 'stopped') return
    if (runningFull.value) { note.value = { id, kind: 'runningFull' }; return }
    note.value = null
    set(id, { state: 'starting', folders: computer.pendingFolders ?? computer.folders, pendingFolders: undefined })
    if (!downloaded.value[computer.kind]) {
      const size = firstDownload(computer.kind, downloaded.value.plain)
      await play(id, { what: computer.kind === 'plain' ? 'desktop' : 'autobyteus', totalGb: size.gb, minutes: size.minutes })
      downloaded.value[computer.kind] = true
      if (computer.kind === 'autobyteus') downloaded.value.plain = true
    } else if (computer.newRelease) {
      await play(id, { what: 'release', version: computer.newRelease, totalGb: 1.1, minutes: 2 })
      set(id, { newRelease: undefined })
    } else await wait(1200)
    if (byId(id)?.state !== 'starting') return
    set(id, { state: 'running' })
    if (openAfter) requestGoTo(id)
  }

  /** A download on the computer's row, with progress; the real minutes are said, the reference plays it in seconds. */
  async function play(id: string, item: { what: Download['what']; version?: string; totalGb: number; minutes: number }) {
    for (let step = 0; step <= 12; step += 1) {
      const doneGb = Math.round((item.totalGb * step) / 12 * 10) / 10
      download.value = { id, what: item.what, version: item.version, doneGb, totalGb: item.totalGb, minutesLeft: Math.max(1, Math.ceil(item.minutes * (1 - step / 12))) }
      await wait(650)
    }
    download.value = null
  }

  async function stopComputer(id: string) {
    if (byId(id)?.state !== 'running' || byId(id)?.own) return
    set(id, { state: 'stopping' })
    await wait(900)
    set(id, { state: 'stopped' })
  }

  /** Open: the screen, starting it first when stopped (flow 5.3, 5.4). */
  function open(id: string) {
    const computer = byId(id)
    if (!computer) return
    if (computer.state === 'running') { requestGoTo(id); return }
    if (computer.state === 'stopped') void startComputer(id, true)
    // Starting (flow 5.3): the tab shows it starting, then its screen.
    if (computer.state === 'starting') requestGoTo(id)
  }

  async function create(draft: ComputerDraft) {
    if (keptFull.value) return
    const computer: ManagedComputer = { id: newId(), name: draft.name.trim(), kind: draft.kind, kept: true, state: 'stopped', folders: [...draft.folders] }
    computers.value = [...computers.value.filter((c) => c.kept), computer, ...computers.value.filter((c) => !c.kept)]
    recentId.value = computer.id
    newOpen.value = false
    // With 4 computers already running it is made stopped, and the user is told why (flow 5.2).
    if (runningFull.value) { note.value = { id: computer.id, kind: 'createdStopped' }; return }
    await startComputer(computer.id, true)
  }

  /** Edit (flow 5.5): the name at once; folders at its next start, or now with a restart of this computer. */
  async function saveEdit(id: string, change: { name: string; folders: string[]; when: 'now' | 'next' }) {
    const computer = byId(id)
    if (!computer) return
    editFor.value = null
    const foldersChanged = [...change.folders].sort().join('\n') !== [...computer.folders].sort().join('\n')
    set(id, { name: computer.own ? computer.name : change.name.trim() })
    if (!foldersChanged) return
    if (computer.state !== 'running' && computer.state !== 'starting') { set(id, { folders: [...change.folders], pendingFolders: undefined }); return }
    set(id, { pendingFolders: [...change.folders] })
    if (change.when === 'now' && !computer.own) {
      set(id, { state: 'stopping' })
      await wait(900)
      set(id, { state: 'stopped' })
      await startComputer(id)
    }
  }

  function confirmDelete() {
    const id = deleteFor.value
    deleteFor.value = null
    computers.value = computers.value.filter((computer) => computer.id !== id)
    syncScreens()
  }

  function confirmClose() {
    const id = closeFor.value
    closeFor.value = null
    computers.value = computers.value.filter((computer) => computer.id !== id)
    syncScreens()
  }

  /** "Restart now" (flow 3.3, 5.10): agents' computers close; kept computers stop and come back Stopped. About 20 s. */
  /** Bumped when the engine has restarted with everything in it (Restart now, Update): what waited now applies. */
  const restartedAt = ref(0)
  /** Restart Your AutoByteus (DEC-009): it starts again. Since DEC-014 the engine runs inside it, so restarting or updating
   *  the engine does not restart it (windows-own-desktop-792). */
  const restartOwn = () => computers.value.map((computer) => (computer.own
    ? { ...computer, state: 'starting' as const, folders: computer.pendingFolders ?? computer.folders, pendingFolders: undefined }
    : computer))
  const ownBack = () => {
    computers.value = computers.value.map((computer) => (computer.own ? { ...computer, state: 'running' as const } : computer))
    syncScreens()
  }

  /** DEC-031, flow 5.8: Open its AutoByteus starts a stopped computer first (with its release download), then its window opens. */
  async function readyForWindow(id: string) {
    const computer = byId(id)
    if (!computer || computer.kind !== 'autobyteus' || computer.own) return false
    if (computer.state === 'stopped') await startComputer(id)
    return byId(id)?.state === 'running'
  }

  async function restartEngine() {
    restartAsk.value = false
    phase.value = 'restarting'
    computers.value = computers.value.filter((computer) => computer.kept || computer.own)
      .map((computer) => (computer.own ? computer : { ...computer, state: 'stopped' as const, folders: computer.pendingFolders ?? computer.folders, pendingFolders: undefined }))
    syncScreens()
    await wait(4000)
    phase.value = 'idle'
    restartedAt.value += 1
  }

  /** windows-first-run-792 (design, DEC-009): Restart Your AutoByteus only: about 13 seconds on the founder's PC (its Linux
   *  about 4, AutoByteus ready about 9 later), with
   *  the reconnecting overlay (TR-011). The engine and the other computers keep running; its edited folders apply. */
  async function restartYourAutoByteus() {
    ownRestartAsk.value = false
    phase.value = 'restarting_own'
    computers.value = restartOwn()
    syncScreens()
    await wait(13000)
    ownBack()
    phase.value = 'idle'
  }

  /** Update (flow 5.9), after its question: computers stop the same way; the extension's own steps then run. */
  async function stopAllForUpdate() {
    updateAsk.value = false
    computers.value = computers.value.filter((computer) => computer.kept)
      .map((computer) => (computer.own ? computer : { ...computer, state: 'stopped' as const }))
    syncScreens()
  }

  return {
    addMade,
    platform, yourAutoByteusWindow, computers, downloaded, download, phase, note, recentId,
    newOpen, editFor, deleteFor, closeFor, restartAsk, updateAsk, ownRestartAsk, goTo,
    restartedAt, readyForWindow, kept, agents, running, anyRunning, keptFull, runningFull, byId, nameProblem,
    startComputer, stopComputer, open, create, saveEdit, confirmDelete, confirmClose, restartEngine, restartYourAutoByteus, stopAllForUpdate,
  }
})
