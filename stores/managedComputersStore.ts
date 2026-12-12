import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import {
  MAX_KEPT, MAX_RUNNING, seededComputers, seededDesktopDownloaded,
  type ComputerKind, type ManagedComputer,
} from '~/prototype/shared-folders/sharedFoldersWorld'
import { designScreens } from '~/prototype/computers/computersWorld.mjs'

/**
 * shared-folders-808 (design, flow part 5): the Computer Engine card's Computers. The node keeps the computers; here they
 * are local design state. Starting, stopping, downloading the desktop and restarting the engine are simulated with short
 * waits; the texts say the real durations.
 */
const SEED_KEY = 'autobyteus.prototype.managedComputers'
const NAME_CHARS = /^[\p{L}\p{N} '’-]+$/u

export type ComputerDraft = { name: string; kind: ComputerKind; folders: string[] }
export type ComputerNote = { id: string; kind: 'createdStopped' | 'runningFull' | 'restarted' }
export type Download = { kind: ComputerKind; doneGb: number; totalGb: number; minutesLeft: number }
/** The download of each kind's desktop the first time (flow 5.2; the With AutoByteus size is the catalog's). */
export const DOWNLOAD_GB: Record<ComputerKind, number> = { plain: 1.2, autobyteus: 2.2 }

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
  }
  const downloaded = ref<Record<ComputerKind, boolean>>({ plain: seededDesktopDownloaded(seed), autobyteus: seededDesktopDownloaded(seed) || seed === 'windows' })
  const download = ref<(Download & { id: string }) | null>(null)
  /** The engine's own phase while the user restarts or updates it. */
  const phase = ref<'idle' | 'restarting' | 'updating'>('idle')
  const note = ref<ComputerNote | null>(null)
  const recentId = ref<string | null>(null)

  // Dialogs and the screen window
  const newOpen = ref(false)
  const editFor = ref<string | null>(null)
  const deleteFor = ref<string | null>(null)
  const closeFor = ref<string | null>(null)
  const keepFor = ref<string | null>(null)
  const restartAsk = ref(false)
  const updateAsk = ref(false)
  const screenFor = ref<string | null>(null)

  const syncScreens = () => {
    designScreens.clear()
    for (const computer of computers.value) if (computer.state === 'running') designScreens.add(computer.id)
  }
  syncScreens()

  const kept = computed(() => computers.value.filter((computer) => computer.kept))
  const agents = computed(() => computers.value.filter((computer) => !computer.kept))
  const running = computed(() => computers.value.filter((computer) => computer.state === 'running' || computer.state === 'starting'))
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
    if (!downloaded.value[computer.kind]) await downloadDesktop(id, computer.kind)
    else await wait(1200)
    if (byId(id)?.state !== 'starting') return
    set(id, { state: 'running' })
    if (openAfter) screenFor.value = id
  }

  /** The first computer of a kind downloads its desktop once (about 1.2 GB, about 2 minutes); played here in seconds. */
  async function downloadDesktop(id: string, kind: ComputerKind) {
    const totalGb = DOWNLOAD_GB[kind]
    for (let step = 0; step <= 12; step += 1) {
      const doneGb = Math.round((totalGb * step) / 12 * 10) / 10
      download.value = { id, kind, doneGb, totalGb, minutesLeft: Math.max(1, Math.ceil((kind === 'plain' ? 2 : 4) * (1 - step / 12))) }
      await wait(650)
    }
    downloaded.value[kind] = true
    download.value = null
  }

  async function stopComputer(id: string) {
    if (byId(id)?.state !== 'running' || byId(id)?.own) return
    set(id, { state: 'stopping' })
    if (screenFor.value === id) screenFor.value = null
    await wait(900)
    set(id, { state: 'stopped' })
  }

  /** Open: the screen, starting it first when stopped (flow 5.3, 5.4). */
  function open(id: string) {
    const computer = byId(id)
    if (!computer) return
    if (computer.state === 'running') { screenFor.value = id; return }
    if (computer.state === 'stopped') void startComputer(id, true)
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
      if (screenFor.value === id) screenFor.value = null
      await wait(900)
      set(id, { state: 'stopped' })
      await startComputer(id)
    }
  }

  function confirmDelete() {
    const id = deleteFor.value
    deleteFor.value = null
    if (screenFor.value === id) screenFor.value = null
    computers.value = computers.value.filter((computer) => computer.id !== id)
    syncScreens()
  }

  function confirmClose() {
    const id = closeFor.value
    closeFor.value = null
    if (screenFor.value === id) screenFor.value = null
    computers.value = computers.value.filter((computer) => computer.id !== id)
    syncScreens()
  }

  function confirmKeep(name: string) {
    const id = keepFor.value
    keepFor.value = null
    if (!id || keptFull.value) return
    const computer = byId(id)!
    computers.value = [...computers.value.filter((c) => c.kept), { ...computer, kept: true, name: name.trim(), agent: undefined }, ...computers.value.filter((c) => !c.kept && c.id !== id)]
    recentId.value = id
    syncScreens()
  }

  /** "Restart now" (flow 3.3, 5.10): agents' computers close; kept computers stop and come back Stopped. About 20 s. */
  async function restartEngine() {
    restartAsk.value = false
    screenFor.value = null
    phase.value = 'restarting'
    computers.value = computers.value.filter((computer) => computer.kept || computer.own)
      .map((computer) => (computer.own ? computer : { ...computer, state: 'stopped' as const, folders: computer.pendingFolders ?? computer.folders, pendingFolders: undefined }))
    syncScreens()
    await wait(4000)
    phase.value = 'idle'
  }

  /** Update (flow 5.9), after its question: computers stop the same way; the extension's own steps then run. */
  function stopAllForUpdate() {
    updateAsk.value = false
    screenFor.value = null
    computers.value = computers.value.filter((computer) => computer.kept)
      .map((computer) => ({ ...computer, state: computer.own ? computer.state : 'stopped' as const }))
    syncScreens()
  }

  return {
    platform, computers, downloaded, download, phase, note, recentId,
    newOpen, editFor, deleteFor, closeFor, keepFor, restartAsk, updateAsk, screenFor,
    kept, agents, running, anyRunning, keptFull, runningFull, byId, nameProblem,
    startComputer, stopComputer, open, create, saveEdit, confirmDelete, confirmClose, confirmKeep, restartEngine, stopAllForUpdate,
  }
})
