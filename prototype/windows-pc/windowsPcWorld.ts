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

import type { PcCheck, SetupFailure } from './firstStartSteps'

export type PcProfileId =
  | 'home_off' | 'home_on' | 'small_c' | 'c_only' | 'no_space'
  | 'virtualization_off' | 'windows_too_old' | 'arm_pc'
  | 'download_fails' | 'download_damaged' | 'setup_fails' | 'c_fills_up' | 'start_fails' | 'virtualization_unknown'
  | 'set_up' | 'not_answering' | 'updated' | 'update_fails'
  | 'wsl_saved' | 'wsl_unsupported' | 'wsl_mirrored' | 'docker_node'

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
  /** windows-sr014-792 (DS-B12): the networking WSL runs in (`wslinfo --networking-mode`); NAT is WSL's default. */
  wslNetworking?: 'nat' | 'mirrored'
  /** What `%USERPROFILE%\.wslconfig` asks for (the user edits it; WSL applies it after its VM restarts). */
  wslNetworkingRequested?: 'nat' | 'mirrored'
  /** Windows falls back to NAT on this PC (a build without mirrored networking). */
  mirroredUnsupported?: boolean
  /** WSL was restarted while mirrored was asked for, and it still runs NAT. */
  wslRestartTried?: boolean
  /** DEC-020: a technical user also runs a Docker node (Docker Desktop) on this PC. */
  dockerNode?: boolean
  /** windows-sr014-792 (SR-017): why this PC can't run Your AutoByteus (checked before setup asks anything). */
  pcCheck?: PcCheck | null
  /** windows-sr014-792 (SR-017): the first start stops once at this failure; Try again goes on. */
  setupFails?: SetupFailure | null
  /** DEC-021: the virtualization check gave no answer (setup goes on), and virtualization is in fact off: WSL fails
   *  with its virtualization error at every try until it is turned on. */
  virtualizationOffUnchecked?: boolean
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
  { id: 'virtualization_off', group: 'first', title: 'PC with virtualization turned off', detail: 'Turned off in the firmware (BIOS); the PC can’t run it' },
  { id: 'windows_too_old', group: 'first', title: 'PC with Windows 10', detail: 'AutoByteus needs Windows 11' },
  { id: 'arm_pc', group: 'first', title: 'Laptop with an Arm processor', detail: 'Not supported yet' },
  { id: 'download_fails', group: 'first', title: 'The internet drops during the download', detail: 'WSL already on. Try again continues where it stopped.' },
  { id: 'download_damaged', group: 'first', title: 'The download arrives damaged', detail: 'WSL already on. Try again downloads the damaged part again.' },
  { id: 'setup_fails', group: 'first', title: 'Setting up on D: fails', detail: 'WSL already on. Nothing is left half set up.' },
  { id: 'c_fills_up', group: 'first', title: 'C: fills up during setup', detail: 'WSL already on. Setup stops to keep 5 GB free on C:.' },
  { id: 'virtualization_unknown', group: 'first', title: 'Virtualization off, but the check can’t tell', detail: 'WSL already on. Setting up on D: fails with WSL’s virtualization error.' },
  { id: 'start_fails', group: 'first', title: 'Your AutoByteus doesn’t start the first time', detail: 'WSL already on. Try again starts it.' },
  { id: 'set_up', group: 'later', title: 'AutoByteus already set up', detail: 'A later opening (about 13 seconds)' },
  { id: 'not_answering', group: 'later', title: 'AutoByteus set up, but it doesn’t answer', detail: 'A later opening that needs a restart' },
  { id: 'updated', group: 'later', title: 'The app was just updated', detail: 'AutoByteus updates itself at this opening' },
  { id: 'update_fails', group: 'later', title: 'The app was just updated, but the update fails', detail: 'The older AutoByteus keeps working' },
  { id: 'wsl_saved', group: 'later', title: 'Mirrored networking saved, WSL not restarted yet', detail: 'Nodes → Phone Setup: the setup card asks for the restart' },
  { id: 'wsl_unsupported', group: 'later', title: 'Mirrored networking saved, but Windows can’t turn it on', detail: 'After the restart, WSL still runs NAT' },
  { id: 'wsl_mirrored', group: 'later', title: 'Mirrored networking on', detail: 'Phones connect over Wi-Fi' },
  { id: 'docker_node', group: 'later', title: 'AutoByteus set up, with a Docker node', detail: 'A technical user: Docker Desktop runs a node on this PC' },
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
    case 'virtualization_off': return { ...base, pcCheck: 'VIRTUALIZATION_OFF' }
    case 'windows_too_old': return { ...base, pcCheck: 'WINDOWS_TOO_OLD' }
    case 'arm_pc': return { ...base, drives: [C(180)], pcCheck: 'NOT_X64' }
    case 'download_fails': return { ...base, featureOn: true, setupFails: 'DOWNLOAD_FAILED' }
    case 'download_damaged': return { ...base, featureOn: true, setupFails: 'ARCHIVE_MISMATCH' }
    case 'setup_fails': return { ...base, featureOn: true, setupFails: 'IMPORT_FAILED' }
    case 'c_fills_up': return { ...base, featureOn: true, setupFails: 'C_BELOW_5_GB' }
    case 'virtualization_unknown': return { ...base, featureOn: true, virtualizationOffUnchecked: true }
    case 'start_fails': return { ...base, featureOn: true, setupFails: 'START_FAILED' }
    case 'set_up': return setUp
    case 'not_answering': return { ...setUp, notAnswerOnce: true }
    case 'updated': return { ...setUp, version: '1.6.0', pendingUpdate: '1.6.1' }
    case 'update_fails': return { ...setUp, version: '1.6.0', pendingUpdate: '1.6.1', updateFails: true }
    case 'wsl_saved': return { ...setUp, wslNetworkingRequested: 'mirrored' }
    case 'wsl_unsupported': return { ...setUp, wslNetworkingRequested: 'mirrored', mirroredUnsupported: true }
    case 'wsl_mirrored': return { ...setUp, wslNetworking: 'mirrored', wslNetworkingRequested: 'mirrored' }
    case 'docker_node': return { ...setUp, dockerNode: true }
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

/** windows-sr014-792 (design): another window of the Windows app, opened on one node (Nodes → Open). Its frame name
 *  carries the desktop entry it is bound to, like the desktop's node windows (`openNodeWindow`). */
export const NODE_FRAME_PREFIX = 'autobyteus-windows-node:'
export function windowsNodeFrameEntry(): string | null {
  return typeof window !== 'undefined' && window.name.startsWith(NODE_FRAME_PREFIX) ? window.name.slice(NODE_FRAME_PREFIX.length) : null
}

/** What the PC page offers the app window (same origin: the app calls it on `window.parent`). Windows' own surfaces. */
export interface WindowsPcBridge {
  /** Windows' permission prompt (UAC). Resolves true on Yes. */
  askPermission(): Promise<boolean>
  /** Restart Windows now (the app window closes; it opens again by itself after sign-in when asked to). */
  restart(): void
  /** Opens a page in the default browser, or a Windows Settings page (`ms-settings:`). */
  openExternal(target: string): void
  /** windows-sr014-792: opens (or brings forward) the app's window on one node of its list. */
  openNodeWindow(entryId: string, name: string): void
  /** windows-sr014-792 (DS-B12, `your-autobyteus:restart-wsl`): the desktop stops Your AutoByteus, runs
   *  `wsl --shutdown` and starts it again. Resolves when it answers again. */
  restartWsl(): Promise<void>
  /** Every app window hears the restart: `stopping` when it begins, `started` when Your AutoByteus answers again. */
  onWslRestart(listener: (stage: 'stopping' | 'started') => void): () => void
}

/** The networking WSL runs in (NAT unless mirrored was applied). */
export const wslNetworkingOf = (state: PcState | null): 'nat' | 'mirrored' => state?.wslNetworking ?? 'nat'

export function pcBridge(): WindowsPcBridge | null {
  try {
    return (window.parent as unknown as { __windowsPc?: WindowsPcBridge }).__windowsPc ?? null
  } catch { return null }
}
