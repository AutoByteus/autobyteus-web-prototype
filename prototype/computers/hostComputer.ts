// windows-first-run-792 (design, round 2): the simulated Mac and Linux computers the AutoByteus desktop app runs on, for
// the founder's comparison of the three systems. NOT product UI: the context the product lives in (like the Windows PC of
// prototype/windows-pc). The desktop pages (`/computers/mac`, `/computers/linux`) draw the system around the app window;
// the app window (an iframe named `autobyteus-desktop-app`) loads the normal product and reads this state through the
// starting-state keys `hostOs` and `computerEngine`. Every value is invented and illustrative.

export type HostOs = 'mac' | 'linux'
export type HostProfileId = 'mac_new' | 'mac_engine_on' | 'linux_no_qemu' | 'linux_ready'

export interface HostState {
  profile: HostProfileId
  os: HostOs
  /** The Computer Engine: '' not installed, 'installed' installed and on (the `computerEngine` starting state's values). */
  engine: '' | 'installed'
  /** Linux: QEMU is installed (the Computer Engine runs its Linux on QEMU with KVM there). */
  qemu: boolean
  /** The app window is open (Mac: closing the window keeps AutoByteus running; Linux: closing it quits AutoByteus). */
  appOpen: boolean
  /** AutoByteus is running (the dot under its Dock icon on the Mac). */
  appRunning: boolean
}

export const HOST_KEY = 'autobyteus.prototype.hostComputer'
export const HOST_CLIPBOARD_KEY = 'autobyteus.prototype.hostClipboard'
export const DESKTOP_FRAME_NAME = 'autobyteus-desktop-app'

export interface HostProfile { id: HostProfileId; os: HostOs; title: string; detail: string }

export const HOST_PROFILES: HostProfile[] = [
  { id: 'mac_new', os: 'mac', title: 'MacBook Air (Apple silicon)', detail: 'AutoByteus installed; the Computer Engine not yet' },
  { id: 'mac_engine_on', os: 'mac', title: 'Mac with the Computer Engine on', detail: 'Installed earlier; agents can create computers' },
  { id: 'linux_no_qemu', os: 'linux', title: 'Ubuntu laptop without QEMU', detail: 'The Computer Engine asks for one terminal command first' },
  { id: 'linux_ready', os: 'linux', title: 'Ubuntu PC with QEMU', detail: 'The Computer Engine installs as on the Mac' },
]

export function initialHostState(profile: HostProfileId): HostState {
  const os = HOST_PROFILES.find((p) => p.id === profile)?.os ?? 'mac'
  return { profile, os, engine: profile === 'mac_engine_on' ? 'installed' : '', qemu: profile === 'linux_ready', appOpen: true, appRunning: true }
}

export function readHostState(): HostState | null {
  try {
    const raw = localStorage.getItem(HOST_KEY)
    return raw ? JSON.parse(raw) as HostState : null
  } catch { return null }
}

export function writeHostState(state: HostState): void {
  localStorage.setItem(HOST_KEY, JSON.stringify(state))
}

export function updateHostState(patch: Partial<HostState>): HostState | null {
  const current = readHostState()
  if (!current) return null
  const next = { ...current, ...patch }
  writeHostState(next)
  return next
}
