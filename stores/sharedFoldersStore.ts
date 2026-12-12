import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import {
  MAX_ADDED, SHARED_NAME, SHARED_ROOT, baseName, createOnDisk, insideNames, refusalOf, seedDisk, seededFolders, seededInsideAccess,
  type Access, type Refusal, type SharedFolder,
} from '~/prototype/shared-folders/sharedFoldersWorld'
import { useManagedComputersStore } from '~/stores/managedComputersStore'

/**
 * shared-folders-808 (design, SR-008 flow parts 1–3): the Computer Engine card's Shared folders. The node keeps the list
 * (REQ-007); here it is local design state over a synthetic disk (prototype/shared-folders/sharedFoldersWorld.ts).
 * - AutoByteus-Shared and the folders in it: no restart, ever; their list is read from the disk each time it is shown.
 * - Added folders (up to 10): usable at once when no computer runs; otherwise they wait for the engine's restart.
 */
export type NameProblem = 'chars' | 'taken'
export type Note = { id: string; kind: 'existed' | 'runningKeep' }
export type ListRefusal = { path: string; reason: Refusal | 'listed' | 'full'; name?: string }

const SEED_KEY = 'autobyteus.prototype.sharedFolders'
const NAME_CHARS = /^[\p{L}\p{N} -]+$/u
const HAS_WORD = /[\p{L}\p{N}]/u
export const ROOT_ID = 'sf-root'
export const insideId = (name: string) => `sf-in-${name}`

/** The name a computer sees: lower-case, spaces as "-" (DEC-007). Names are unique after this change. */
export const inComputerName = (name: string) => name.trim().toLocaleLowerCase().replace(/ +/g, '-')
/** A picked folder's own name made valid: other characters become spaces. */
export const cleanName = (name: string) => name.replace(/[^\p{L}\p{N} -]+/gu, ' ').replace(/ +/g, ' ').trim().slice(0, 40)

export const useSharedFoldersStore = defineStore('sharedFolders', () => {
  const seed = typeof localStorage !== 'undefined' ? localStorage.getItem(SEED_KEY) ?? '' : ''
  seedDisk(seed)
  const computers = useManagedComputersStore()

  const added = ref<SharedFolder[]>(seededFolders(seed))
  const rootAccess = ref<Access>('read')
  const insideAccess = ref<Record<string, Access>>(seededInsideAccess(seed))
  /** Bumped each time the list is shown: folders made in Finder/Files appear (flow 2.2). */
  const shownAt = ref(0)
  /** Added folders removed while computers ran: running computers keep them until the restart (flow 3.4). */
  const removedWaiting = ref<string[]>([])
  /** "Later" was chosen for what waits now; a new change asks again. */
  const later = ref(false)

  const draft = ref<{ kind: 'new' | 'picked'; name: string; path: string | null; problem: NameProblem | null; takenBy: string | null } | null>(null)
  const refusal = ref<ListRefusal | null>(null)
  const pickerOpen = ref(false)
  const fileWindowPath = ref<string | null>(null)
  const removeFor = ref<string | null>(null)
  const recentId = ref<string | null>(null)
  const note = ref<Note | null>(null)
  const copiedId = ref<string | null>(null)
  const busy = ref(false)
  let serial = 0

  const root = computed<SharedFolder>(() => ({ id: ROOT_ID, name: SHARED_NAME, path: SHARED_ROOT, access: rootAccess.value, place: 'shared' }))
  const inside = computed<SharedFolder[]>(() => {
    void shownAt.value
    return insideNames().map((name) => ({ id: insideId(name), name, path: `${SHARED_ROOT}/${name}`, access: insideAccess.value[name] ?? 'read', place: 'inside' }))
  })
  const folders = computed(() => [root.value, ...inside.value, ...added.value])
  const usable = computed(() => folders.value.filter((folder) => !folder.missing && !folder.waiting))
  const waitingCount = computed(() => added.value.filter((folder) => folder.waiting).length + removedWaiting.value.length)

  /** The sentence to tell an agent names a folder the user made, else AutoByteus-Shared itself. */
  const exampleName = computed(() => inside.value[0]?.name ?? added.value.find((folder) => !folder.missing && !folder.waiting)?.name ?? SHARED_NAME)

  /** With no computer running, what waited is usable (the engine's next start takes it, flow 3.3 "Later"). */
  const settle = () => {
    added.value = added.value.map((folder) => ({ ...folder, waiting: null }))
    removedWaiting.value = []
    later.value = false
  }
  watch(() => computers.anyRunning, (runningNow) => { if (!runningNow) settle() })

  const problemOf = (name: string): { problem: NameProblem | null; takenBy: string | null } => {
    const trimmed = name.trim()
    if (!trimmed) return { problem: null, takenBy: null }
    if (!NAME_CHARS.test(trimmed) || !HAS_WORD.test(trimmed)) return { problem: 'chars', takenBy: null }
    const taken = folders.value.find((folder) => inComputerName(folder.name) === inComputerName(trimmed))
    return taken ? { problem: 'taken', takenBy: taken.name } : { problem: null, takenBy: null }
  }

  const clearTransient = () => { refusal.value = null; note.value = null }
  /** The list is shown again (the card opened, the window came back to the front). */
  function showList() { shownAt.value += 1 }

  function startNew() { clearTransient(); draft.value = { kind: 'new', name: '', path: null, problem: null, takenBy: null } }
  function setDraftName(name: string) {
    if (!draft.value) return
    draft.value.name = name
    Object.assign(draft.value, problemOf(name))
  }
  function cancelDraft() { draft.value = null }

  function listAdded(name: string, path: string) {
    const folder: SharedFolder = { id: `sf-${++serial}`, name, path, access: 'read', place: 'added', waiting: computers.anyRunning ? 'add' : null }
    added.value = [...added.value, folder]
    recentId.value = folder.id
    if (folder.waiting) later.value = false
  }

  /** New shared folder: ~/AutoByteus-Shared/<name>, opened in Finder/Files (flow 2.1). Picked: listed with its name. */
  async function submitDraft() {
    if (!draft.value || busy.value) return
    const name = draft.value.name.trim()
    if (!name) return
    const { problem, takenBy } = problemOf(name)
    if (problem) { draft.value.problem = problem; draft.value.takenBy = takenBy; return }
    busy.value = true
    await new Promise((resolve) => setTimeout(resolve, 350))
    busy.value = false
    if (draft.value.kind === 'new') {
      const { path, existed } = createOnDisk(name)
      showList()
      recentId.value = insideId(name)
      if (existed) note.value = { id: insideId(name), kind: 'existed' }
      fileWindowPath.value = path
    } else {
      listAdded(name, draft.value.path!)
    }
    draft.value = null
  }

  /** Add a folder you already have: refused at once when 10 are added (flow 3.1). */
  function startPick() {
    clearTransient()
    draft.value = null
    if (added.value.length >= MAX_ADDED) { refusal.value = { path: '', reason: 'full' }; return }
    pickerOpen.value = true
  }

  /** The system folder picker returned (null: cancelled). */
  function picked(path: string | null) {
    pickerOpen.value = false
    if (!path) return
    const listed = folders.value.find((folder) => folder.path === path)
    if (listed) { refusal.value = { path, reason: 'listed', name: listed.name }; return }
    const reason = refusalOf(path)
    if (reason) { refusal.value = { path, reason }; return }
    const own = baseName(path)
    const { problem } = problemOf(own)
    if (!problem && own.length <= 40) { listAdded(own, path); return }
    const name = cleanName(own)
    draft.value = { kind: 'picked', name, path, ...problemOf(name) }
  }

  function open(path: string) { fileWindowPath.value = path }
  /** Finder/Files closed: AutoByteus is in front again and shows the list as it is on disk now. */
  function closeFileWindow() { fileWindowPath.value = null; showList() }

  async function copyPath(folder: SharedFolder) {
    try { await navigator.clipboard?.writeText(folder.path) } catch { /* the reference shows the outcome either way */ }
    copiedId.value = folder.id
    setTimeout(() => { if (copiedId.value === folder.id) copiedId.value = null }, 2000)
  }

  /** Access applies to computers made from then on; for an added folder, while computers run, at the restart (flow 2.4, 3.4). */
  function setAccess(id: string, access: Access) {
    clearTransient()
    if (id === ROOT_ID) rootAccess.value = access
    else if (id.startsWith('sf-in-')) insideAccess.value = { ...insideAccess.value, [id.slice(6)]: access }
    else {
      const folder = added.value.find((item) => item.id === id)
      if (!folder || folder.access === access) return
      const waiting = folder.waiting === 'add' ? 'add' : computers.anyRunning ? 'access' : null
      added.value = added.value.map((item) => (item.id === id ? { ...item, access, waiting } : item))
      if (waiting) later.value = false
      return
    }
    if (computers.anyRunning) note.value = { id, kind: 'runningKeep' }
  }

  function askRemove(id: string) { clearTransient(); removeFor.value = id }
  function confirmRemove() {
    const folder = added.value.find((item) => item.id === removeFor.value)
    removeFor.value = null
    if (!folder) return
    added.value = added.value.filter((item) => item.id !== folder.id)
    // Agents can't get it from now on; computers running now keep it until the restart.
    if (computers.anyRunning && folder.waiting !== 'add' && !folder.missing) { removedWaiting.value = [...removedWaiting.value, folder.name]; later.value = false }
  }

  return {
    added, folders, root, inside, usable, waitingCount, removedWaiting, later, draft, refusal, pickerOpen, fileWindowPath,
    removeFor, recentId, note, copiedId, busy, exampleName,
    showList, startNew, setDraftName, cancelDraft, submitDraft, startPick, picked, open, closeFileWindow, copyPath, setAccess,
    askRemove, confirmRemove, clearTransient,
  }
})
