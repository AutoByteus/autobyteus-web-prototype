/**
 * shared-folders-808 (design): the synthetic computer behind Settings → Shared folders. Invented user "alex" on a Mac;
 * every folder and file name is illustrative. Nothing here touches a real disk.
 *
 * Seeds: localStorage['autobyteus.prototype.sharedFolders'] = '' (three folders, one missing) | 'empty'.
 */

export const HOME = '/Users/alex'
export const SHARED_ROOT = `${HOME}/AutoByteus Shared`

/** Folder path → its subfolders and files (a folder not listed here is empty). */
const tree: Record<string, { folders: string[]; files: string[] }> = {
  '/': { folders: ['Applications', 'Library', 'System', 'Users', 'Volumes', 'opt'], files: [] },
  '/Users': { folders: ['alex', 'Shared'], files: [] },
  [HOME]: { folders: ['Applications', 'AutoByteus Shared', 'Desktop', 'Documents', 'Downloads', 'Library', 'Pictures', 'Projects', '.autobyteus', '.aws', '.local', '.ssh'], files: [] },
  [`${HOME}/.local`]: { folders: ['bin', 'share'], files: [] },
  [SHARED_ROOT]: { folders: ['Drafts', 'Invoices', 'Reports'], files: [] },
  [`${SHARED_ROOT}/Drafts`]: { folders: [], files: ['Letter to landlord.docx', 'Offer v2.docx'] },
  [`${SHARED_ROOT}/Invoices`]: { folders: [], files: ['2026-10 Northwind.pdf', '2026-11 Acme.pdf', '2026-11 Northwind.pdf'] },
  [`${SHARED_ROOT}/Reports`]: { folders: [], files: ['Q3 summary.docx', 'Q3 numbers.xlsx'] },
  [`${HOME}/Documents`]: { folders: ['Contracts', 'Tax 2025', 'receipts_2024'], files: ['Notes.txt'] },
  [`${HOME}/Documents/Tax 2025`]: { folders: [], files: ['Bank statements.pdf', 'Donations.xlsx', 'Payslips.pdf'] },
  [`${HOME}/Documents/Contracts`]: { folders: [], files: ['Lease 2026.pdf', 'Supplier agreement.pdf'] },
  [`${HOME}/Documents/receipts_2024`]: { folders: [], files: ['Receipt 001.jpg', 'Receipt 002.jpg'] },
  [`${HOME}/Projects`]: { folders: ['data-export', 'website'], files: [] },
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

export const childrenOf = (path: string) => tree[path] ?? { folders: [], files: [] }
export const join = (parent: string, name: string) => (parent === '/' ? `/${name}` : `${parent}/${name}`)
export const parentOf = (path: string) => (path.lastIndexOf('/') <= 0 ? '/' : path.slice(0, path.lastIndexOf('/')))
export const baseName = (path: string) => (path === '/' ? 'Macintosh HD' : path.slice(path.lastIndexOf('/') + 1))
/** Shown with ~ for the home folder, as people know it. */
export const displayPath = (path: string) => (path === HOME ? '~' : path.startsWith(`${HOME}/`) ? `~${path.slice(HOME.length)}` : path)
export const exists = (path: string) => path === '/' || childrenOf(parentOf(path)).folders.includes(baseName(path))

/** Places in the system folder picker's sidebar. */
export const pickerPlaces = [
  { label: 'alex', path: HOME, icon: 'heroicons:home' },
  { label: 'Documents', path: `${HOME}/Documents`, icon: 'heroicons:document' },
  { label: 'Desktop', path: `${HOME}/Desktop`, icon: 'heroicons:computer-desktop' },
  { label: 'Archive', path: '/Volumes/Archive', icon: 'heroicons:server' },
  { label: 'Macintosh HD', path: '/', icon: 'heroicons:circle-stack' },
]

export type Refusal = 'home' | 'containsHome' | 'credentials' | 'library' | 'appData' | 'system'

const CREDENTIAL_NAMES = new Set(['.ssh', '.aws', '.gnupg', '.claude', '.codex', '.grok', '.docker', '.kube', '.config'])
const inside = (path: string, root: string) => root === '/' || path === root || path.startsWith(`${root}/`)

/** The refusal rule as the user meets it (REQ-002). Engineering owns the real check (identity, links, mounts). */
export function refusalOf(path: string): Refusal | null {
  if (path === HOME) return 'home'
  if (inside(HOME, path)) return 'containsHome'
  const segments = path.split('/')
  if (segments.some((segment) => CREDENTIAL_NAMES.has(segment))) return 'credentials'
  if (segments.some((segment) => segment.startsWith('.autobyteus'))) return 'appData'
  if (inside(path, `${HOME}/Library`)) return 'library'
  if (['/System', '/dev', '/cores', '/private/var/vm'].some((root) => inside(path, root))) return 'system'
  return null
}

/** REQ-014: "Can read and change" only in the home or on another disk; never hidden, ~/Applications or refused places. */
export function writableAllowed(path: string): boolean {
  if (refusalOf(path)) return false
  if (path.split('/').some((segment) => segment.startsWith('.'))) return false
  if (inside(path, `${HOME}/Applications`)) return false
  const onOtherDisk = path.startsWith('/Volumes/') && path.split('/').length > 3
  return path.startsWith(`${HOME}/`) || onOtherDisk
}

/** Inside ~/AutoByteus Shared the engine can already write: "Can read and change" works at once (DEC-012 b). */
export const writableAtOnce = (path: string) => path.startsWith(`${SHARED_ROOT}/`)

export type Access = 'read' | 'change'
export type SharedFolder = { id: string; name: string; path: string; access: Access; pending?: boolean; missing?: boolean }

export const seededFolders = (seed: string): SharedFolder[] => (seed === 'empty' ? [] : [
  { id: 'sf-invoices', name: 'Invoices', path: `${SHARED_ROOT}/Invoices`, access: 'read' },
  { id: 'sf-drafts', name: 'Drafts', path: `${SHARED_ROOT}/Drafts`, access: 'change' },
  { id: 'sf-tax', name: 'Tax 2025', path: `${HOME}/Documents/Tax 2025`, access: 'read' },
  { id: 'sf-photos', name: 'Photos 2019', path: '/Volumes/Archive/Photos 2019', access: 'read', missing: true },
])

/** Computers running in the Computer Engine when the page opens (illustrative): the engine runs while there is one. */
export const seededRunningComputers = (seed: string) => (seed === 'empty' ? 0 : 1)

/** The empty seed is a first use: no "AutoByteus Shared" folder yet. */
export function seedDisk(seed: string) {
  if (seed !== 'empty') return
  delete tree[SHARED_ROOT]
  tree[HOME]!.folders = tree[HOME]!.folders.filter((name) => name !== 'AutoByteus Shared')
}

/** Creating ~/AutoByteus Shared/<name> in the synthetic disk (an existing folder keeps its files). */
export function createOnDisk(name: string): { path: string; existed: boolean } {
  const path = `${SHARED_ROOT}/${name}`
  if (!tree[SHARED_ROOT]) {
    tree[SHARED_ROOT] = { folders: [], files: [] }
    tree[HOME]!.folders = [...tree[HOME]!.folders, 'AutoByteus Shared'].sort((a, b) => a.replace(/^\./, '~').localeCompare(b.replace(/^\./, '~')))
  }
  const root = tree[SHARED_ROOT]!
  const existed = root.folders.includes(name)
  if (!existed) {
    root.folders = [...root.folders, name].sort((a, b) => a.localeCompare(b))
    tree[path] = { folders: [], files: [] }
  }
  return { path, existed }
}
