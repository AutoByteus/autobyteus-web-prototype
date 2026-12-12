import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import {
  baseName, createOnDisk, refusalOf, seedDisk, seededFolders, seededRunningComputers, writableAtOnce,
  type Access, type Refusal, type SharedFolder,
} from '~/prototype/shared-folders/sharedFoldersWorld'

/**
 * shared-folders-808 (design): Settings → Shared folders. The node keeps the list (REQ-007); here it is local design
 * state over a synthetic disk (prototype/shared-folders/sharedFoldersWorld.ts). Creating, picking, opening and copying
 * are simulated under the real controls.
 */
export type NameProblem = 'chars' | 'taken'
export type Note = { id: string; kind: 'existed' | 'createdElsewhere' | 'runningKeep' }

const SEED_KEY = 'autobyteus.prototype.sharedFolders'
const NAME_CHARS = /^[\p{L}\p{N} -]+$/u
const HAS_WORD = /[\p{L}\p{N}]/u

/** The name a computer sees: lower-case, spaces as "-" (DEC-007). Names are unique after this change. */
export const inComputerName = (name: string) => name.trim().toLocaleLowerCase().replace(/ +/g, '-')
/** A picked folder's own name made valid: other characters become spaces. */
export const cleanName = (name: string) => name.replace(/[^\p{L}\p{N} -]+/gu, ' ').replace(/ +/g, ' ').trim().slice(0, 40)

export const useSharedFoldersStore = defineStore('sharedFolders', () => {
  const seed = typeof localStorage !== 'undefined' ? localStorage.getItem(SEED_KEY) ?? '' : ''
  seedDisk(seed)
  const folders = ref<SharedFolder[]>(seededFolders(seed))
  /** Computers running now (the Computer Engine runs while there is one, and stops by itself after the last). */
  const runningComputers = ref(seededRunningComputers(seed))
  const draft = ref<{ kind: 'new' | 'picked'; name: string; path: string | null; problem: NameProblem | null; takenBy: string | null } | null>(null)
  const refusal = ref<{ path: string; reason: Refusal | 'listed'; name?: string } | null>(null)
  const pickerOpen = ref(false)
  const fileWindowPath = ref<string | null>(null)
  const removeFor = ref<string | null>(null)
  const recentId = ref<string | null>(null)
  const note = ref<Note | null>(null)
  const copiedId = ref<string | null>(null)
  const busy = ref(false)
  let serial = 0

  /** The newest usable folder names the sentence to tell an agent. */
  const exampleName = computed(() => folders.value.find((folder) => !folder.missing)?.name ?? null)

  const problemOf = (name: string): { problem: NameProblem | null; takenBy: string | null } => {
    const trimmed = name.trim()
    if (!trimmed) return { problem: null, takenBy: null }
    if (!NAME_CHARS.test(trimmed) || !HAS_WORD.test(trimmed)) return { problem: 'chars', takenBy: null }
    const taken = folders.value.find((folder) => inComputerName(folder.name) === inComputerName(trimmed))
    return taken ? { problem: 'taken', takenBy: taken.name } : { problem: null, takenBy: null }
  }

  const clearTransient = () => { refusal.value = null; note.value = null }

  function startNew() {
    clearTransient()
    draft.value = { kind: 'new', name: '', path: null, problem: null, takenBy: null }
  }

  function setDraftName(name: string) {
    if (!draft.value) return
    draft.value.name = name
    Object.assign(draft.value, problemOf(name))
  }

  function cancelDraft() { draft.value = null }

  function list(name: string, path: string) {
    const folder: SharedFolder = { id: `sf-${++serial}`, name, path, access: 'read' }
    folders.value = [folder, ...folders.value]
    recentId.value = folder.id
    return folder
  }

  /** Create (new) or Add (picked, its name fixed). Opens the new folder when the app is on the node's computer. */
  async function submitDraft(options: { canOpen: boolean }) {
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
      const folder = list(name, path)
      note.value = existed ? { id: folder.id, kind: 'existed' } : options.canOpen ? null : { id: folder.id, kind: 'createdElsewhere' }
      if (options.canOpen) fileWindowPath.value = path
    } else {
      list(name, draft.value.path!)
    }
    draft.value = null
  }

  function startPick() { clearTransient(); draft.value = null; pickerOpen.value = true }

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
    if (!problem && own.length <= 40) { list(own, path); return }
    // Its own name cannot be used (characters, length, or taken): the user names it.
    const name = cleanName(own)
    draft.value = { kind: 'picked', name, path, ...problemOf(name) }
  }

  function open(path: string) { fileWindowPath.value = path }
  function closeFileWindow() { fileWindowPath.value = null }

  async function copyPath(folder: SharedFolder) {
    try { await navigator.clipboard?.writeText(folder.path) } catch { /* the reference shows the outcome either way */ }
    copiedId.value = folder.id
    setTimeout(() => { if (copiedId.value === folder.id) copiedId.value = null }, 2000)
  }

  /** REQ-014 / DEC-013: a change applies to computers created afterwards; outside ~/AutoByteus Shared, "read and change"
   *  waits for the engine's next start while it runs (it stops by itself when no computer is left). */
  function setAccess(id: string, access: Access) {
    const folder = folders.value.find((item) => item.id === id)
    if (!folder || folder.access === access) return
    clearTransient()
    folder.access = access
    folder.pending = access === 'change' && !writableAtOnce(folder.path) && runningComputers.value > 0
    if (runningComputers.value > 0) note.value = { id, kind: 'runningKeep' }
  }

  function askRemove(id: string) { clearTransient(); removeFor.value = id }
  function confirmRemove() {
    folders.value = folders.value.filter((folder) => folder.id !== removeFor.value)
    removeFor.value = null
  }

  /** Whether a listed folder is gone from disk (the node checks when the list is read; here the seed decides). */
  const isMissing = (folder: SharedFolder) => Boolean(folder.missing)

  return {
    folders, runningComputers, draft, refusal, pickerOpen, fileWindowPath, removeFor, recentId, note, copiedId, busy, exampleName,
    startNew, setDraftName, cancelDraft, submitDraft, startPick, picked, open, closeFileWindow, copyPath, setAccess,
    askRemove, confirmRemove, isMissing, clearTransient,
  }
})
