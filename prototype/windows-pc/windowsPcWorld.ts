// windows-first-run-792 (design): the simulated Windows PC that the AutoByteus Windows app runs on.
//
// This is NOT product UI. It is the context the product lives in (like the electron_* contexts): which PC this is,
// whether WSL is on, its drives, what was installed and downloaded. The PC page (`/windows/pc`) draws Windows around the
// app window; the app window (an iframe named `autobyteus-windows-app`) loads the normal product entry and reads the same
// state. Every value here is invented and illustrative (sizes, versions, names), except the setup facts from the founder's
// own Windows PC (autobyteus-792, 2026-12-13): AutoByteus's Linux downloads about 0.42 GB and sets up in about 11 seconds,
// AutoByteus downloads about 2.3 GB more (about 2.7 GB in all); on disk about 10 GB (Linux 1.1 GB, AutoByteus 8.1 GB);
// the Linux starts again in about 4 seconds and AutoByteus is ready about 9 seconds after its start; Windows stops it
// when nothing uses it.

export type PcProfileId =
  | 'home_off' | 'home_on' | 'small_c' | 'c_only' | 'no_space'
  | 'set_up' | 'not_answering' | 'updated' | 'update_fails'

export interface PcDrive {
  /** Drive letter without the colon. */
  letter: string
  label: string
  freeGb: number
}

export interface PcState {
  profile: PcProfileId
  /** The Windows app is installed (desktop shortcut, Start menu). */
  installed: boolean
  /** The installer file is in Downloads (on the desktop in the simulation). */
  installerPresent: boolean
  /** WSL (Windows Subsystem for Linux) is on and active. */
  featureOn: boolean
  /** WSL was turned on and waits for a restart. */
  restartPending: boolean
  drives: PcDrive[]
  /** The drive AutoByteus is set up on (chosen before step 2; fixed after it). */
  drive: string | null
  /** First start: none → in progress (step 2 started) → done. */
  setup: 'none' | 'started' | 'done'
  /** The next start does not answer once. */
  notAnswerOnce: boolean
  /** The app was updated; AutoByteus inside updates at the next opening. */
  pendingUpdate: string | null
  /** windows-own-desktop-792 (DS-B4): Your AutoByteus's update to the app's version does not finish (the older one stays). */
  updateFails?: boolean
  version: string
  /** The user's AutoByteus data from an earlier installation is still on this PC. */
  dataKept: boolean
  /** Set by the restart: the next opening continues setup without a click. */
  continueSetup: boolean
  /** The app has run its first opening after setup (decides empty vs. populated fixtures). */
  freshInstall: boolean
}

export const PC_KEY = 'autobyteus.prototype.windowsPc'
export const APP_FRAME_NAME = 'autobyteus-windows-app'

/** About 10 GB on the drive AutoByteus is set up on (measured on the founder's PC: Linux 1.1 GB + AutoByteus 8.1 GB). */
export const NEED_GB = 10
/** Setup never fills C: (the founder: "use Drive:D as much as possible"): C: keeps at least this much free for Windows,
 *  so C: takes it only with NEED_GB + WINDOWS_RESERVE_GB (20 GB) free. */
export const WINDOWS_RESERVE_GB = 10
/** Disk AutoByteus uses after setup (measured: 1.1 + 8.1 GB). */
export const USED_GB = 9.2

export type DriveFit = 'ok' | 'small' | 'windows'
/** Whether AutoByteus fits on a drive: `small` too little free space; `windows` it would leave C: too little for Windows. */
export function driveFit(drive: PcDrive): DriveFit {
  if (drive.freeGb < NEED_GB) return 'small'
  if (drive.letter === 'C' && drive.freeGb - NEED_GB < WINDOWS_RESERVE_GB) return 'windows'
  return 'ok'
}
/** The drive offered first: any drive other than C: with room (the most free space), else C: when it has room, else none. */
export function defaultDrive(drives: PcDrive[]): string | null {
  const others = drives.filter(d => d.letter !== 'C' && driveFit(d) === 'ok').sort((a, b) => b.freeGb - a.freeGb)
  if (others.length) return others[0].letter
  return drives.find(d => d.letter === 'C' && driveFit(d) === 'ok') ? 'C' : null
}

const C = (freeGb: number): PcDrive => ({ letter: 'C', label: 'Windows', freeGb })
const D = (freeGb: number): PcDrive => ({ letter: 'D', label: 'Data', freeGb })
/** The drives of the standalone first-start page (`/windows-first-start`): a PC like the founder's, with C: and D:. */
export const STANDALONE_DRIVES: PcDrive[] = [C(46), D(412)]

export interface PcProfile {
  id: PcProfileId
  group: 'first' | 'later'
  title: string
  detail: string
}

export const PC_PROFILES: PcProfile[] = [
  { id: 'home_off', group: 'first', title: 'Home PC, Windows 11, drives C: and D:', detail: 'WSL is off (most PCs): one permission and one restart. Set up on D:.' },
  { id: 'home_on', group: 'first', title: 'PC where WSL is already on', detail: 'No permission, no restart' },
  { id: 'small_c', group: 'first', title: 'PC with a small C: drive', detail: '12 GB free on C:, 230 GB on D:. Only D: can take it.' },
  { id: 'c_only', group: 'first', title: 'Laptop with only C:', detail: '78 GB free. Set up on C:.' },
  { id: 'no_space', group: 'first', title: 'Laptop with an almost full C:', detail: '9 GB free and no other drive' },
  { id: 'set_up', group: 'later', title: 'AutoByteus already set up', detail: 'A later opening (about 13 seconds)' },
  { id: 'not_answering', group: 'later', title: 'AutoByteus set up, but it doesn’t answer', detail: 'A later opening that needs a restart' },
  { id: 'updated', group: 'later', title: 'The app was just updated', detail: 'AutoByteus updates itself at this opening' },
  { id: 'update_fails', group: 'later', title: 'The app was just updated, but the update fails', detail: 'The older AutoByteus keeps working' },
]

export function initialPcState(profile: PcProfileId): PcState {
  const base: PcState = {
    profile, installed: false, installerPresent: true, featureOn: false, restartPending: false, drives: [C(46), D(412)], drive: null,
    setup: 'none', notAnswerOnce: false, pendingUpdate: null, version: '1.6.0', dataKept: false, continueSetup: false, freshInstall: true,
  }
  const setUp: PcState = { ...base, installed: true, installerPresent: false, featureOn: true, setup: 'done', drive: 'D', freshInstall: false }
  switch (profile) {
    case 'home_on': return { ...base, featureOn: true }
    case 'small_c': return { ...base, drives: [C(12), D(230)] }
    case 'c_only': return { ...base, drives: [C(78)] }
    case 'no_space': return { ...base, drives: [C(9)] }
    case 'set_up': return setUp
    case 'not_answering': return { ...setUp, notAnswerOnce: true }
    case 'updated': return { ...setUp, version: '1.6.0', pendingUpdate: '1.6.1' }
    case 'update_fails': return { ...setUp, version: '1.6.0', pendingUpdate: '1.6.1', updateFails: true }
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
  /** Opens a page in the default browser, or a Windows Settings page (`ms-settings:`). */
  openExternal(target: string): void
}

export function pcBridge(): WindowsPcBridge | null {
  try {
    return (window.parent as unknown as { __windowsPc?: WindowsPcBridge }).__windowsPc ?? null
  } catch { return null }
}
