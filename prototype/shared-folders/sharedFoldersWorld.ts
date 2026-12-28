/**
 * shared-folders-808 (design, SR-008 flow): the synthetic computer behind the Computer Engine card's Shared folders and
 * Computers. Invented user "alex" on a Mac; every folder, file, computer and conversation name is illustrative. Nothing
 * here touches a real disk or a real engine.
 *
 * Starting states (localStorage, no visible control):
 * - `autobyteus.prototype.sharedFolders` = '' (AutoByteus-Shared with three folders; three added folders, one missing)
 *   · `empty` (first view: AutoByteus-Shared made just now, empty; nothing added) · `full` (10 added folders).
 * - `autobyteus.prototype.managedComputers` = '' (two kept computers, one running; two agents' computers running)
 *   · `idle` (two kept computers, stopped; nothing running) · `none` (no computer yet; the desktop not downloaded)
 *   · `kept_full` (4 kept computers) · `windows` (a Windows PC: the engine just installed, no computer yet).
 *
 * windows-sr014-792 (design, B.12 item 5): on Windows (`computerEngine: windows`) the computer is the simulated PC's: user
 * "Mia", drives C: and D:, and an unplugged USB drive E:. Paths are kept with `/` inside this world and shown as Windows
 * paths in full (`D:\Tax 2025`, `C:\Users\Mia\Documents\Contracts`), never `~` or `/mnt/…` (design-spec C-W3 converts).
 */

export const SHARED_NAME = 'AutoByteus-Shared'
// Live bindings: `useWindowsPaths()` switches them to the Windows PC before any store reads them.
export let HOME = '/Users/alex'
export let SHARED_ROOT = `${HOME}/${SHARED_NAME}`
export const MAX_ADDED = 10
export const MAX_KEPT = 4
export const MAX_RUNNING = 4

type Tree = Record<string, { folders: string[]; files: string[] }>
/** Folder path → its subfolders and files (a folder not listed here is empty). */
let tree: Tree = {
  '/': { folders: ['Applications', 'Library', 'System', 'Users', 'Volumes', 'opt'], files: [] },
  '/Users': { folders: ['alex', 'Shared'], files: [] },
  [HOME]: { folders: ['Applications', SHARED_NAME, 'Desktop', 'Documents', 'Downloads', 'Library', 'Pictures', 'Projects', '.autobyteus', '.aws', '.local', '.ssh'], files: [] },
  [`${HOME}/.local`]: { folders: ['bin', 'share'], files: [] },
  [SHARED_ROOT]: { folders: ['Drafts', 'Invoices', 'Reports'], files: ['Price list.pdf'] },
  [`${SHARED_ROOT}/Drafts`]: { folders: [], files: ['Letter to landlord.docx', 'Offer v2.docx'] },
  [`${SHARED_ROOT}/Invoices`]: { folders: [], files: ['2026-10 Northwind.pdf', '2026-11 Acme.pdf', '2026-11 Northwind.pdf'] },
  [`${SHARED_ROOT}/Reports`]: { folders: [], files: ['Q3 summary.docx', 'Q3 numbers.xlsx'] },
  [`${HOME}/Documents`]: { folders: ['Contracts', 'Tax 2025', 'receipts_2024'], files: ['Notes.txt'] },
  [`${HOME}/Documents/Tax 2025`]: { folders: [], files: ['Bank statements.pdf', 'Donations.xlsx', 'Payslips.pdf'] },
  [`${HOME}/Documents/Contracts`]: { folders: [], files: ['Lease 2026.pdf', 'Supplier agreement.pdf'] },
  [`${HOME}/Documents/receipts_2024`]: { folders: [], files: ['Receipt 001.jpg', 'Receipt 002.jpg'] },
  [`${HOME}/Projects`]: { folders: ['data-export', 'website'], files: [] },
  [`${HOME}/Projects/website`]: { folders: ['src'], files: ['README.md', 'package.json'] },
  [`${HOME}/Library`]: { folders: ['Application Support', 'Preferences'], files: [] },
  [`${HOME}/Desktop`]: { folders: [], files: ['Screenshot.png'] },
  [`${HOME}/Pictures`]: { folders: ['Holidays'], files: [] },
  '/Volumes': { folders: ['Archive'], files: [] },
  '/Volumes/Archive': { folders: ['Scans'], files: [] },
  '/Volumes/Archive/Scans': { folders: [], files: ['Scan 0001.pdf', 'Scan 0002.pdf'] },
  '/opt': { folders: ['datasets'], files: [] },
  [`${HOME}/Applications`]: { folders: ['Tools'], files: [] },
  '/opt/datasets': { folders: [], files: ['customers-sample.csv'] },
  '/System': { folders: ['Library', 'Volumes'], files: [] },
}

const WINDOWS_HOME = '/C:/Users/Mia'
const WINDOWS_SHARED = `${WINDOWS_HOME}/${SHARED_NAME}`
/** The Windows PC's folders (`/C:/…` is `C:\…`). Names and files are invented. */
const windowsTree = (): Tree => ({
  '/': { folders: ['C:', 'D:'], files: [] },
  '/C:': { folders: ['Program Files', 'ProgramData', 'Users', 'Windows'], files: [] },
  '/C:/Users': { folders: ['Mia', 'Public'], files: [] },
  [WINDOWS_HOME]: { folders: ['.ssh', SHARED_NAME, 'AppData', 'Desktop', 'Documents', 'Downloads', 'Pictures'], files: [] },
  [WINDOWS_SHARED]: { folders: ['Drafts', 'Invoices', 'Reports'], files: ['Price list.pdf'] },
  [`${WINDOWS_SHARED}/Drafts`]: { folders: [], files: ['Letter to landlord.docx', 'Offer v2.docx'] },
  [`${WINDOWS_SHARED}/Invoices`]: { folders: [], files: ['2026-10 Northwind.pdf', '2026-11 Acme.pdf', '2026-11 Northwind.pdf'] },
  [`${WINDOWS_SHARED}/Reports`]: { folders: [], files: ['Q3 summary.docx', 'Q3 numbers.xlsx'] },
  [`${WINDOWS_HOME}/AppData`]: { folders: ['Local', 'Roaming'], files: [] },
  [`${WINDOWS_HOME}/Documents`]: { folders: ['Contracts', 'receipts_2024'], files: ['Notes.txt'] },
  [`${WINDOWS_HOME}/Documents/Contracts`]: { folders: [], files: ['Lease 2026.pdf', 'Supplier agreement.pdf'] },
  [`${WINDOWS_HOME}/Documents/receipts_2024`]: { folders: [], files: ['Receipt 001.jpg', 'Receipt 002.jpg'] },
  [`${WINDOWS_HOME}/Desktop`]: { folders: [], files: ['Screenshot.png'] },
  [`${WINDOWS_HOME}/Pictures`]: { folders: ['Holidays'], files: [] },
  '/D:': { folders: ['Archive', 'Projects', 'Tax 2025'], files: [] },
  '/D:/Tax 2025': { folders: [], files: ['Bank statements.pdf', 'Donations.xlsx', 'Payslips.pdf'] },
  '/D:/Archive': { folders: ['Scans'], files: [] },
  '/D:/Archive/Scans': { folders: [], files: ['Scan 0001.pdf', 'Scan 0002.pdf'] },
  '/D:/Projects': { folders: ['data-export', 'website'], files: [] },
  '/D:/Projects/website': { folders: ['src'], files: ['README.md', 'package.json'] },
})
const DRIVE_LABELS: Record<string, string> = { 'C:': 'Local Disk (C:)', 'D:': 'Data (D:)', 'E:': 'USB Drive (E:)' }

let windowsPaths = false
/** Whether this world is the Windows PC (decided once, from the starting state the Windows app answers). */
export const onWindowsPaths = () => windowsPaths
/** Switches this world to the Windows PC when the app runs on Windows; called by the stores and the picker on setup. */
export function useWindowsPaths(): void {
  if (windowsPaths || typeof localStorage === 'undefined' || localStorage.getItem('autobyteus.prototype.computerEngine') !== 'windows') return
  windowsPaths = true
  HOME = WINDOWS_HOME
  SHARED_ROOT = WINDOWS_SHARED
  tree = windowsTree()
  pickerPlaces = [
    { label: 'Mia', path: WINDOWS_HOME, icon: 'heroicons:home' },
    { label: 'Documents', path: `${WINDOWS_HOME}/Documents`, icon: 'heroicons:document' },
    { label: 'Desktop', path: `${WINDOWS_HOME}/Desktop`, icon: 'heroicons:computer-desktop' },
    { label: 'This PC', path: '/', icon: 'heroicons:computer-desktop' },
    { label: 'Local Disk (C:)', path: '/C:', icon: 'heroicons:circle-stack' },
    { label: 'Data (D:)', path: '/D:', icon: 'heroicons:circle-stack' },
  ]
}

export const childrenOf = (path: string) => tree[path] ?? { folders: [], files: [] }
export const join = (parent: string, name: string) => (parent === '/' ? `/${name}` : `${parent}/${name}`)
export const parentOf = (path: string) => (path.lastIndexOf('/') <= 0 ? '/' : path.slice(0, path.lastIndexOf('/')))
export const baseName = (path: string) => {
  const name = path === '/' ? (windowsPaths ? 'This PC' : 'Macintosh HD') : path.slice(path.lastIndexOf('/') + 1)
  return windowsPaths ? DRIVE_LABELS[name] ?? name : name
}
/** Shown with ~ for the home folder, as people know it on the Mac; on Windows, the Windows path in full. */
export const displayPath = (path: string) => {
  if (windowsPaths) return path === '/' ? 'This PC' : /^\/[A-Z]:$/.test(path) ? `${path.slice(1)}\\` : path.slice(1).replace(/\//g, '\\')
  return path === HOME ? '~' : path.startsWith(`${HOME}/`) ? `~${path.slice(HOME.length)}` : path
}
export const exists = (path: string) => path === '/' || childrenOf(parentOf(path)).folders.includes(baseName(path))

/** Places in the system folder picker's sidebar. */
export let pickerPlaces = [
  { label: 'alex', path: HOME, icon: 'heroicons:home' },
  { label: 'Documents', path: `${HOME}/Documents`, icon: 'heroicons:document' },
  { label: 'Desktop', path: `${HOME}/Desktop`, icon: 'heroicons:computer-desktop' },
  { label: 'Archive', path: '/Volumes/Archive', icon: 'heroicons:server' },
  { label: 'Macintosh HD', path: '/', icon: 'heroicons:circle-stack' },
]

const PLACES = pickerPlaces
const VOLUMES = tree['/Volumes']!
/** shared-file-system-834 (design): the folder window that Shared File System's page opens lists the external disks of that
 *  world's Mac; null puts this world's own disks back. */
export function usePickerDisks(disks: { label: string; mount: string; folders: string[] }[] | null): void {
  if (windowsPaths) return
  if (!disks) { pickerPlaces = PLACES; tree['/Volumes'] = VOLUMES; return }
  tree['/Volumes'] = { folders: disks.map((disk) => disk.label), files: [] }
  for (const disk of disks) tree[disk.mount] ??= { folders: [...disk.folders], files: [] }
  const system = PLACES.length - 1
  pickerPlaces = [...PLACES.slice(0, system).filter((place) => !place.path.startsWith('/Volumes/')), ...disks.map((disk) => ({ label: disk.label, path: disk.mount, icon: 'heroicons:server' })), PLACES[system]!]
}

export type Refusal = 'home' | 'containsHome' | 'credentials' | 'library' | 'appData' | 'system' | 'insideShared'

const CREDENTIAL_NAMES = new Set(['.ssh', '.aws', '.gnupg', '.claude', '.codex', '.grok', '.docker', '.kube', '.config'])
const inside = (path: string, root: string) => root === '/' || path === root || path.startsWith(`${root}/`)

/** The refusal rule as the user meets it (REQ-002). Engineering owns the real check (identity, links, mounts). */
export function refusalOf(path: string): Refusal | null {
  if (path === HOME) return 'home'
  if (inside(HOME, path)) return 'containsHome'
  if (inside(path, SHARED_ROOT)) return 'insideShared'
  const segments = path.split('/')
  if (segments.some((segment) => CREDENTIAL_NAMES.has(segment))) return 'credentials'
  if (segments.some((segment) => segment.startsWith('.autobyteus'))) return 'appData'
  if (inside(path, `${HOME}/${windowsPaths ? 'AppData' : 'Library'}`)) return 'library'
  const system = windowsPaths ? ['/C:/Windows', '/C:/Program Files', '/C:/ProgramData'] : ['/System', '/dev', '/cores', '/private/var/vm']
  if (system.some((root) => inside(path, root))) return 'system'
  return null
}

/** Flow 3.5: "Read, write" only in the home or on another disk; never hidden, ~/Applications or refused places. */
export function writableAllowed(path: string): boolean {
  if (inside(path, SHARED_ROOT)) return true
  if (refusalOf(path)) return false
  if (path.split('/').some((segment) => segment.startsWith('.'))) return false
  if (inside(path, `${HOME}/Applications`)) return false
  const onOtherDisk = windowsPaths ? /^\/[D-Z]:\/./.test(path) : path.startsWith('/Volumes/') && path.split('/').length > 3
  return path.startsWith(`${HOME}/`) || onOtherDisk
}

export type Access = 'read' | 'change'
/** `shared`: AutoByteus-Shared itself; `inside`: a folder in it (listed from the disk); `added`: any other folder. */
export type Place = 'shared' | 'added'
/** What waits for the Computer Engine's restart (flow 3.3, 3.4): only added folders, only while computers run. */
export type Waiting = 'add' | 'access'
export type SharedFolder = { id: string; name: string; path: string; access: Access; place: Place; waiting?: Waiting | null; missing?: boolean }

const ADDED_FULL: [string, string][] = [
  ['Tax 2025', `${HOME}/Documents/Tax 2025`], ['Contracts', `${HOME}/Documents/Contracts`], ['Scans', '/Volumes/Archive/Scans'],
  ['website', `${HOME}/Projects/website`], ['data-export', `${HOME}/Projects/data-export`], ['Holidays', `${HOME}/Pictures/Holidays`],
  ['Desktop', `${HOME}/Desktop`], ['Downloads', `${HOME}/Downloads`], ['datasets', '/opt/datasets'], ['receipts 2024', `${HOME}/Documents/receipts_2024`],
]

const WINDOWS_FULL = ['/D:/Tax 2025', `${WINDOWS_HOME}/Documents/Contracts`, '/D:/Archive/Scans', '/D:/Projects/website', '/D:/Projects/data-export',
  `${WINDOWS_HOME}/Pictures/Holidays`, `${WINDOWS_HOME}/Desktop`, `${WINDOWS_HOME}/Downloads`, '/D:/datasets', `${WINDOWS_HOME}/Documents/receipts_2024`]

/** The list as the node keeps it: inside folders carry only their access (their names come from the disk). */
export function seededFolders(seed: string): SharedFolder[] {
  if (seed === 'empty') return []
  if (windowsPaths) {
    // Windows: Tax 2025 on D:, Contracts stays unshared (the picker's refusal), Photos 2019 on a USB drive that is unplugged.
    if (seed === 'full') return ADDED_FULL.map(([name], index) => ({ id: `sf-a${index}`, name, path: WINDOWS_FULL[index]!, access: 'read', place: 'added' }))
    return [
      { id: 'sf-tax', name: 'Tax 2025', path: '/D:/Tax 2025', access: 'read', place: 'added' },
      { id: 'sf-scans', name: 'Scans', path: '/D:/Archive/Scans', access: 'change', place: 'added' },
      { id: 'sf-photos', name: 'Photos 2019', path: '/E:/Photos 2019', access: 'read', place: 'added', missing: true },
    ]
  }
  if (seed === 'full') return ADDED_FULL.map(([name, path], index) => ({ id: `sf-a${index}`, name, path, access: 'read', place: 'added' }))
  return [
    { id: 'sf-tax', name: 'Tax 2025', path: `${HOME}/Documents/Tax 2025`, access: 'read', place: 'added' },
    { id: 'sf-scans', name: 'Scans', path: '/Volumes/Archive/Scans', access: 'change', place: 'added' },
    { id: 'sf-photos', name: 'Photos 2019', path: '/Volumes/Archive/Photos 2019', access: 'read', place: 'added', missing: true },
  ]
}


/** The empty seed is a first view: AutoByteus-Shared is made just now, empty (flow 1.2). */
export function seedDisk(seed: string) {
  if (seed === 'empty') tree[SHARED_ROOT] = { folders: [], files: [] }
}

/** Folders inside AutoByteus-Shared now, read from the disk each time the list is shown (flow 2.2). */

/** Creating ~/AutoByteus-Shared/<name> (an existing folder keeps its files). */
/** The system picker's New Folder (DEC-028: the picker's own createDirectory button). */
export function makeFolderIn(parent: string, name: string): { path: string; existed: boolean } {
  const path = join(parent, name)
  const node = tree[parent] ??= { folders: [], files: [] }
  const existed = node.folders.includes(name)
  if (!existed) {
    node.folders = [...node.folders, name].sort((a, b) => a.localeCompare(b))
    tree[path] = { folders: [], files: [] }
  }
  return { path, existed }
}

/** Finder/Files "New Folder" in a folder (the OS stand-in): "untitled folder", "untitled folder 2"… */
export function newFolderIn(parent: string): string {
  const node = tree[parent] ??= { folders: [], files: [] }
  let name = 'untitled folder'
  for (let n = 2; node.folders.includes(name); n += 1) name = `untitled folder ${n}`
  node.folders = [...node.folders, name].sort((a, b) => a.localeCompare(b))
  tree[join(parent, name)] = { folders: [], files: [] }
  return name
}

// ---------------------------------------------------------------- computers (flow part 5)

export type ComputerKind = 'plain' | 'autobyteus'
export type ComputerState = 'running' | 'stopped' | 'starting' | 'stopping'
export type ManagedComputer = {
  id: string
  /** Kept computers have a name; an agent's temporary computer is named by its agent and conversation. */
  name: string
  kind: ComputerKind
  kept: boolean
  state: ComputerState
  /** Folder names it was given (the in-computer name is derived). */
  folders: string[]
  /** Folders saved in Edit while it ran: they apply at its next start (flow 5.5). */
  pendingFolders?: string[]
  agent?: { name: string; conversation: string; runId: string }
  /** Windows (flow 5.11): "Your AutoByteus", which this app uses: no Delete, no Stop. */
  own?: boolean
  /** With AutoByteus, after AutoByteus updated: the release it downloads at its next start (flow 5.8). */
  newRelease?: string
  /** DEC-031: a computer the user made With AutoByteus is a node this app controls (its node ID). */
  nodeId?: string
}

/** The agents' computers match the conversation's Computers tab (prototype/computers/computersWorld.mjs IDs). */
export const AGENT_COMPUTERS: ManagedComputer[] = [
  { id: 'cmp_7f3a91c2d4', name: '', kind: 'plain', kept: false, state: 'running', folders: ['Invoices'], agent: { name: 'Research Assistant', conversation: 'Compare current navigation states', runId: 'run-research-001' } },
  { id: 'cmp_b52e08aa61', name: '', kind: 'plain', kept: false, state: 'running', folders: [], agent: { name: 'Documentation Writer', conversation: 'Compare current navigation states', runId: 'run-research-001' } },
]

export function seededComputers(seed: string): ManagedComputer[] {
  if (seed === 'none' || seed === 'windows') return []
  const research: ManagedComputer = { id: 'cmp_4e1a7c9b20', name: 'Research', kind: 'plain', kept: true, state: 'running', folders: [SHARED_NAME, 'Scans'] }
  const books: ManagedComputer = { id: 'cmp_9d2b6f0e13', name: 'Books', kind: 'autobyteus', kept: true, state: 'stopped', folders: ['Tax 2025', 'Photos 2019'], newRelease: '1.6.1', nodeId: 'srv_b00ksC0mput3rW1thAbQ7Rf2Lm9PdZt4Wn' }
  // controlled-paired-nodes-950 (design): a second computer with AutoByteus, running, for the Nodes page's rows.
  if (typeof localStorage !== 'undefined' && localStorage.getItem('autobyteus.prototype.nodePairs') === 'all') return [research, books, { id: 'cmp_2f7c4b8e16', name: 'Invoices', kind: 'autobyteus', kept: true, state: 'running', folders: [], nodeId: 'srv_1nv01c3sC0mpD3s1gnQ7Rf2Lm9PdZt4WnK' }]
  if (seed === 'idle') return [{ ...research, state: 'stopped' }, books]
  if (seed === 'kept_full') {
    return [research, books,
      { id: 'cmp_1c8e5a7d42', name: 'Shopping', kind: 'plain', kept: true, state: 'stopped', folders: [] },
      { id: 'cmp_6b3f9e2a75', name: 'Website test', kind: 'plain', kept: true, state: 'stopped', folders: [SHARED_NAME] }]
  }
  return [research, books, ...AGENT_COMPUTERS.map((computer) => ({ ...computer }))]
}

/** Whether the desktop (the computers' image) is already downloaded inside the engine (flow 5.2: the first computer ever). */
export const seededDesktopDownloaded = (seed: string) => seed !== 'none' && seed !== 'windows'
