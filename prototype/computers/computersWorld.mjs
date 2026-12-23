/**
 * computers-baseline-refresh-808 (origin/personal@a8d348cd22): the bound node beneath the workspace's Computers tab.
 * It answers the two questions the tab asks the node and plays the screens its tiles connect to:
 * - `GET /rest/node-desktop` → `{ available }` (the node desktop of a Docker node);
 * - `GET /rest/computers?runId=` → `{ computers: [{ computerId, state }] }` (the viewed run's computers, oldest first);
 * - the stream `/ws/computer-desktop?computerId=` (and `/ws/node-desktop`): the invented picture of `fake-rfb.mjs`, or
 *   the node's close (4404 COMPUTER_DESKTOP_UNAVAILABLE for a removed computer, 4429 for too many viewers).
 * There is no node, Docker or VNC server: every answer is scripted. The UI reference (`plugins/00`) and the disposable
 * source harness both answer from this module, so both sides show the same computers.
 *
 * Starting state (no visible control): localStorage `autobyteus.prototype.computers` = one of the preset names below.
 * Without it, the node has no node desktop and the run has no computers (the Computers tab's empty state). The world
 * lives in memory: a reload or a key change resets it. Every computer ID is invented.
 */
export const COMPUTERS_KEY = 'autobyteus.prototype.computers'

const READY = 'cmp_7f3a91c2d4'
const STARTING = 'cmp_b52e08aa61'
const GONE = 'cmp_3d9c07e5f2'

/**
 * - `nodeDesktop`: what the node says about its node desktop (`available`, `unavailable`).
 * - `computers`: the run's computers; `readyAfterMs` turns a starting one ready that long after the first ask (the
 *   tab shows it on its next ask: the tab opens again, the viewed run changes, a create_computer call settles);
 *   `gone`: its stream closes as removed and the node no longer lists it afterwards; `busy`: too many viewers.
 * - `computersFailures` / `nodeDesktopFailures`: how many asks fail before the node answers (Retry asks again).
 * - `delayMs`: how long the node takes to answer (Checking…).
 */
export const COMPUTERS_PRESETS = {
  none: { nodeDesktop: 'unavailable', computers: [] },
  computers: {
    nodeDesktop: 'available',
    computers: [{ computerId: READY, state: 'ready' }, { computerId: STARTING, state: 'starting', readyAfterMs: 6000 }],
  },
  computers_only: { nodeDesktop: 'unavailable', computers: [{ computerId: READY, state: 'ready' }] },
  starting: { nodeDesktop: 'unavailable', computers: [{ computerId: STARTING, state: 'starting', readyAfterMs: 6000 }] },
  node_desktop: { nodeDesktop: 'available', computers: [] },
  checking: { nodeDesktop: 'available', computers: [{ computerId: READY, state: 'ready' }], delayMs: 600000 },
  computers_error: { nodeDesktop: 'available', computers: [{ computerId: READY, state: 'ready' }], computersFailures: 1 },
  node_error: { nodeDesktop: 'available', computers: [], nodeDesktopFailures: 1 },
  both_errors: { nodeDesktop: 'available', computers: [{ computerId: READY, state: 'ready' }], computersFailures: 1, nodeDesktopFailures: 1 },
  computer_gone: { nodeDesktop: 'unavailable', computers: [{ computerId: GONE, state: 'ready', gone: true }] },
  busy: { nodeDesktop: 'unavailable', computers: [{ computerId: READY, state: 'ready', busy: true }] },
  // shared-folders-808 (design): a Mac node (no node desktop) whose run has two ready computers.
  // windows-own-desktop-792 (design, DEC-018): the Windows app's node is Your AutoByteus, which has its own desktop like a
  // Docker node; `windows_own_computer` adds an agent's computer in the viewed conversation.
  windows_own: { nodeDesktop: 'available', computers: [] },
  windows_own_computer: { nodeDesktop: 'available', computers: [{ computerId: READY, state: 'ready' }] },
  shared_folders_808: { nodeDesktop: 'unavailable', computers: [{ computerId: READY, state: 'ready' }, { computerId: STARTING, state: 'ready' }] },
}

let world = null

const seedName = (storage) => {
  try { return storage?.getItem(COMPUTERS_KEY) || '' } catch { return '' }
}

/** The world of the current seed (a new one when the seed changed); null without a seed. */
export const computersWorld = (storage) => {
  const name = seedName(storage)
  if (!name || !COMPUTERS_PRESETS[name]) return null
  if (world?.name !== name) {
    const preset = COMPUTERS_PRESETS[name]
    world = {
      name,
      nodeDesktop: preset.nodeDesktop,
      computers: preset.computers.map((computer) => ({ ...computer })),
      computersFailures: preset.computersFailures ?? 0,
      nodeDesktopFailures: preset.nodeDesktopFailures ?? 0,
      delayMs: preset.delayMs ?? 0,
      firstAskAt: null,
    }
  }
  return world
}

const listed = (w, now) => {
  w.firstAskAt ??= now
  return w.computers
    .filter((computer) => !computer.removed)
    .map((computer) => ({
      computerId: computer.computerId,
      state: computer.state === 'starting' && computer.readyAfterMs !== undefined && now - w.firstAskAt >= computer.readyAfterMs
        ? 'ready'
        : computer.state,
    }))
}

/**
 * The node's answer to a REST request, or null when this world does not answer it.
 * `{ status, json, delayMs }`; status 500 is a node that could not answer.
 */
export const computersRestAnswer = (storage, pathname, search, now = Date.now()) => {
  const isComputers = /\/rest\/computers$/.test(pathname)
  const isNodeDesktop = /\/rest\/node-desktop$/.test(pathname)
  if (!isComputers && !isNodeDesktop) return null
  const w = computersWorld(storage)
  if (!w) return isComputers ? { status: 200, json: { computers: [] }, delayMs: 0 } : null
  if (isNodeDesktop) {
    if (w.nodeDesktopFailures > 0) { w.nodeDesktopFailures -= 1; return { status: 500, json: { error: 'unavailable' }, delayMs: w.delayMs } }
    return { status: 200, json: { available: w.nodeDesktop === 'available' }, delayMs: w.delayMs }
  }
  if (!new URLSearchParams(search).get('runId')) return { status: 400, json: { error: 'runId is required' }, delayMs: 0 }
  if (w.computersFailures > 0) { w.computersFailures -= 1; return { status: 500, json: { error: 'unavailable' }, delayMs: w.delayMs } }
  return { status: 200, json: { computers: listed(w, now) }, delayMs: w.delayMs }
}

/**
 * How the node meets a computer's stream: `{ close: { code, reason } }` (refused), or `{ picture: 'computer' }` (the
 * invented screen). A removed computer is no longer listed afterwards.
 */
/** shared-folders-808 (design): computers the Computer Engine card's Computers list shows running (their Open screen). */
export const designScreens = new Set()
/** evaluations-927 (design): screens that take the user's clicks, by computer ID (prototype/builder/builderScreen.mjs). */
export const liveScreens = new Map()

export const computerStreamAnswer = (storage, computerId) => {
  if (designScreens.has(computerId)) return { picture: 'computer' }
  const w = computersWorld(storage)
  const computer = w?.computers.find((candidate) => candidate.computerId === computerId && !candidate.removed)
  if (!computer) return { close: { code: 4404, reason: 'COMPUTER_DESKTOP_UNAVAILABLE' } }
  if (computer.gone) { computer.removed = true; return { close: { code: 4404, reason: 'COMPUTER_DESKTOP_UNAVAILABLE' } } }
  if (computer.busy) return { close: { code: 4429, reason: 'COMPUTER_DESKTOP_TOO_MANY_VIEWERS' } }
  return { picture: 'computer' }
}
