// windows-first-run-792 (design): the simulated Windows PC that the AutoByteus Windows app runs on.
//
// This is NOT product UI. It is the context the product lives in (like the electron_* contexts): which PC this is,
// whether Windows' Linux support is on, what was installed and downloaded. The PC page (`/windows/pc`) draws Windows
// around the app window; the app window (an iframe named `autobyteus-windows-app`) loads the normal product entry and
// reads the same state. Every value here is invented and illustrative (sizes, versions, folders, names).

export type PcProfileId =
  | 'home_off' | 'home_on' | 'work_pc' | 'flaky_network'
  | 'no_virtualization' | 'old_windows' | 'low_disk' | 'low_memory'
  | 'set_up' | 'not_answering' | 'updated'

export type PcBlocker = 'virtualization' | 'windows_version' | 'disk' | 'memory'

export interface PcFolder { name: string; path: string }

export interface PcState {
  profile: PcProfileId
  /** The Windows app is installed (desktop shortcut, Start menu). */
  installed: boolean
  /** The installer file is in Downloads (on the desktop in the simulation). */
  installerPresent: boolean
  /** Windows' built-in Linux support (WSL2 + Virtual Machine Platform) is on and active. */
  featureOn: boolean
  /** The feature was turned on and waits for a restart. */
  restartPending: boolean
  /** The user's Windows account may approve the permission prompt itself (an administrator). */
  isAdmin: boolean
  blocker: PcBlocker | null
  /** Setup of AutoByteus inside: none → downloading (with progress) → done. */
  setup: 'none' | 'downloading' | 'done'
  downloadedPercent: number
  /** The download fails once at about 45 % (flaky network). */
  downloadFailsOnce: boolean
  /** The next start does not answer once. */
  notAnswerOnce: boolean
  /** The app was updated; AutoByteus inside updates at the next opening. */
  pendingUpdate: string | null
  version: string
  /** The user's AutoByteus data from an earlier installation is still on this PC. */
  dataKept: boolean
  /** Windows folders AutoByteus may use. */
  folders: PcFolder[]
  /** The app should open by itself after the next sign-in (setup continues after a restart). */
  openAfterSignIn: boolean
  /** Set by the restart: the next opening continues setup without a click. */
  continueSetup: boolean
  /** The app has run its first opening after setup (decides empty vs. populated fixtures). */
  freshInstall: boolean
}

export const PC_KEY = 'autobyteus.prototype.windowsPc'
export const APP_FRAME_NAME = 'autobyteus-windows-app'

export const USER_HOME = 'C:\\Users\\Mia'
const SAMPLE_FOLDERS: PcFolder[] = [
  { name: 'garden-shop', path: `${USER_HOME}\\Projects\\garden-shop` },
  { name: 'Invoices', path: `${USER_HOME}\\Documents\\Invoices` },
]

export interface PcProfile {
  id: PcProfileId
  group: 'first' | 'cannot' | 'later'
  title: string
  detail: string
}

export const PC_PROFILES: PcProfile[] = [
  { id: 'home_off', group: 'first', title: 'Home laptop, Windows 11', detail: 'Windows’ Linux support is off (most PCs): one permission and one restart' },
  { id: 'home_on', group: 'first', title: 'PC where Windows’ Linux support is already on', detail: 'No permission, no restart' },
  { id: 'work_pc', group: 'first', title: 'Work PC managed by an organization', detail: 'Mia is not an administrator on it' },
  { id: 'flaky_network', group: 'first', title: 'PC with a weak internet connection', detail: 'The download stops once' },
  { id: 'no_virtualization', group: 'cannot', title: 'Virtualization switched off', detail: 'In the PC’s firmware (BIOS/UEFI)' },
  { id: 'old_windows', group: 'cannot', title: 'Old Windows 10', detail: 'Version 1809' },
  { id: 'low_disk', group: 'cannot', title: 'Almost full disk', detail: '2.8 GB free on C:' },
  { id: 'low_memory', group: 'cannot', title: 'Small laptop', detail: '4 GB of memory' },
  { id: 'set_up', group: 'later', title: 'AutoByteus already set up', detail: 'A later opening' },
  { id: 'not_answering', group: 'later', title: 'AutoByteus set up, but it doesn’t answer', detail: 'A later opening that needs a restart' },
  { id: 'updated', group: 'later', title: 'The app was just updated', detail: 'AutoByteus updates itself at this opening' },
]

export function initialPcState(profile: PcProfileId): PcState {
  const base: PcState = {
    profile, installed: false, installerPresent: true, featureOn: false, restartPending: false, isAdmin: true, blocker: null,
    setup: 'none', downloadedPercent: 0, downloadFailsOnce: false, notAnswerOnce: false, pendingUpdate: null, version: '1.6.0',
    dataKept: false, folders: [], openAfterSignIn: false, continueSetup: false, freshInstall: true,
  }
  const setUp = { ...base, installed: true, installerPresent: false, featureOn: true, setup: 'done' as const, downloadedPercent: 100, folders: [...SAMPLE_FOLDERS], freshInstall: false }
  switch (profile) {
    case 'home_on': return { ...base, featureOn: true }
    case 'work_pc': return { ...base, isAdmin: false }
    case 'flaky_network': return { ...base, featureOn: true, downloadFailsOnce: true }
    // The PCs that can't run it start with the app installed (the installer is the same as on any PC).
    case 'no_virtualization': return { ...base, installed: true, installerPresent: false, blocker: 'virtualization' }
    case 'old_windows': return { ...base, installed: true, installerPresent: false, blocker: 'windows_version' }
    case 'low_disk': return { ...base, installed: true, installerPresent: false, featureOn: true, blocker: 'disk' }
    case 'low_memory': return { ...base, installed: true, installerPresent: false, blocker: 'memory' }
    case 'set_up': return setUp
    case 'not_answering': return { ...setUp, notAnswerOnce: true }
    case 'updated': return { ...setUp, version: '1.6.0', pendingUpdate: '1.6.1' }
    default: return base
  }
}

export function readPcState(): PcState | null {
  try {
    const raw = localStorage.getItem(PC_KEY)
    return raw ? JSON.parse(raw) as PcState : null
  } catch { return null }
}

export function writePcState(state: PcState): void {
  localStorage.setItem(PC_KEY, JSON.stringify(state))
}

export function updatePcState(patch: Partial<PcState>): PcState | null {
  const current = readPcState()
  if (!current) return null
  const next = { ...current, ...patch }
  writePcState(next)
  return next
}

export function isWindowsAppFrame(): boolean {
  return typeof window !== 'undefined' && window.name === APP_FRAME_NAME
}

/** What the PC page offers the app window (same origin: the app calls it on `window.parent`). Windows' own surfaces. */
export interface WindowsPcBridge {
  /** Windows' permission prompt (UAC). Resolves true on Yes. */
  askPermission(): Promise<boolean>
  /** Restart Windows now (the app window closes; it opens again by itself after sign-in when asked to). */
  restart(): void
  /** Windows' folder dialog. Resolves the chosen folder or null. */
  pickFolder(): Promise<PcFolder | null>
  /** Opens a page in the default browser, or a Windows Settings page (`ms-settings:`). */
  openExternal(target: string): void
  /** Text was copied to the Windows clipboard. */
  copied(text: string): void
}

export function pcBridge(): WindowsPcBridge | null {
  try {
    return (window.parent as unknown as { __windowsPc?: WindowsPcBridge }).__windowsPc ?? null
  } catch { return null }
}
