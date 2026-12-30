/**
 * computers-baseline-refresh-808 (origin/personal@a8d348cd22): the bound node beneath the workspace's Computers tab.
 * It answers the two questions the tab asks the node and plays the screens its tiles connect to:
 * - `GET /rest/node-desktop` → `{ available }` (the node desktop of a Docker node);
 * - `GET /rest/computers?runId=` → `{ computers: [{ computerId, state }] }` (the viewed run's computers, oldest first);
 * - `GET /rest/computers` (without a run) → every computer of the node, as the phone's Computers asks for them, and
 *   `POST /rest/computers/<id>/start` (phone-computers-baseline-correction-1016, origin/personal@554a1c0a34);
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

/** The conversations whose agent made the computer: a chat on the phone, and the desktop's stored chat. Invented. */
export const PHONE_RUN = { runId: 'mx-da-0001', agentName: 'Daily Assistant', conversation: 'Summarize the 1.6 release notes for the pilot customers' }
export const DESKTOP_RUN = { runId: 'run-research-001', agentName: 'Research Assistant', conversation: 'Compare current navigation states' }

/** The computers the user keeps (the names of shared-folders-808's). `first`: what its first start downloads. */
const RESEARCH = { computerId: 'cmp_4e1a7c9b20', name: 'Research', state: 'ready' }
const BOOKS = { computerId: 'cmp_9d2b6f0e13', name: 'Books', kind: 'autobyteus', state: 'stopped', newRelease: '1.6.1' }
const INVOICES = { computerId: 'cmp_2f7c4b8e16', name: 'Invoices', state: 'stopped' }
const SHOPPING = { computerId: 'cmp_1c8e5a7d42', name: 'Shopping', state: 'ready' }
const WEBSITE = { computerId: 'cmp_6b3f9e2a75', name: 'Website test', state: 'ready' }

/**
 * - `nodeDesktop`: what the node says about its node desktop (`available`, `unavailable`).
 * - `computers`: the run's computers; `readyAfterMs` turns a starting one ready that long after the first ask (the
 *   tab shows it on its next ask: the tab opens again, the viewed run changes, a create_computer call settles);
 *   `gone`: its stream closes as removed and the node no longer lists it afterwards; `busy`: too many viewers.
 * - `computersFailures` / `nodeDesktopFailures`: how many asks fail before the node answers (Retry asks again).
 * - `kept`: the computers the user keeps, on the phone's Computers only (the desktop's tab has its own, `managedComputers`);
 *   `startRefused`: what the node says instead of starting one.
 * - `delayMs`: how long the node takes to answer (Checking…).
 */
export const COMPUTERS_PRESETS = {
  // phone-computers-baseline-correction-1016: the phone's list with every kind of row, and its Start.
  phone: { nodeDesktop: 'available', computers: [{ computerId: READY, state: 'ready' }], kept: [RESEARCH, BOOKS, INVOICES] },
  phone_states: {
    nodeDesktop: 'unavailable',
    computers: [{ computerId: READY, state: 'stopped' }],
    kept: [
      { ...RESEARCH, state: 'stopping' },
      { ...SHOPPING, state: 'starting' },
      { ...WEBSITE, state: 'starting', progress: { what: 'desktop', version: null, doneBytes: 3e8, totalBytes: 1.2e9 } },
      { ...BOOKS, state: 'starting', progress: { what: 'autobyteus', version: null, doneBytes: 5e8, totalBytes: 2.3e9 } },
      INVOICES,
    ],
  },
  phone_full: { nodeDesktop: 'unavailable', computers: [{ computerId: READY, state: 'ready' }], kept: [RESEARCH, SHOPPING, WEBSITE, INVOICES] },
  phone_start_refused: { nodeDesktop: 'unavailable', computers: [], kept: [INVOICES], startRefused: 'The Computer Engine is turned off on this node.' },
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
      kept: (preset.kept ?? []).map((computer) => ({ ...computer })),
      startRefused: preset.startRefused ?? null,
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

const LIMITS = { running: 4, kept: 8 }
const NO_COMPUTERS = { computers: [], limits: LIMITS, firstDownload: { plain: false, autobyteus: false } }
const RELEASE_BYTES = 1.1e9
/** The reference plays a release's download in seconds. */
const DOWNLOAD_MS = 9000
const START_MS = 2500

/** A computer the user started: where its start is now. */
const startedNow = (computer, now) => {
  if (computer.startedAt === undefined) return computer
  const passed = now - computer.startedAt
  if (passed >= (computer.newRelease ? DOWNLOAD_MS : 0) + START_MS) {
    Object.assign(computer, { state: 'ready', progress: null, newRelease: null, startedAt: undefined })
  } else if (computer.newRelease) {
    const done = Math.min(passed / DOWNLOAD_MS, 1)
    computer.progress = done < 1 ? { what: 'release', version: computer.newRelease, doneBytes: Math.round(RELEASE_BYTES * done), totalBytes: RELEASE_BYTES } : null
  }
  return computer
}

/** request-user-action-1016 (design): the computer an example agent named, listed in its own run without a Computers starting state. */
const shown = new Map()
export const showComputer = (computerId, runIds) => { for (const runId of runIds) shown.set(runId, computerId) }
const SHOWN_OWNER = { kind: 'run', runId: 'mx-rua-signin', agentName: 'Research Assistant', conversation: 'Publish the job offer', application: null }

/** One computer as the node lists it to the phone (`utils/computersClient.ts` `NodeComputer`). */
const nodeComputer = (computer, owner) => ({
  computerId: computer.computerId, kind: computer.kind ?? 'plain', state: computer.state, owner,
  folders: [], appliedFolders: [], nodeId: null, nodeAddress: null,
  newRelease: computer.newRelease ?? null, progress: computer.progress ?? null, note: null,
})
const everyComputer = (w, now, run) => [
  ...listed(w, now).map((computer) => nodeComputer(computer, { kind: 'run', ...run, application: null })),
  ...w.kept.map((computer) => nodeComputer(startedNow(computer, now), { kind: 'user', name: computer.name })),
]

const startAnswer = (w, computerId, now, run) => {
  const refuse = (code, message) => ({ status: 409, json: { code, message }, delayMs: 150 })
  if (w.startRefused) return refuse('COMPUTER_ENGINE_OFF', w.startRefused)
  if (everyComputer(w, now, run).filter(({ state }) => state === 'ready' || state === 'starting').length >= LIMITS.running) {
    return refuse('COMPUTER_LIMIT_REACHED', `${LIMITS.running} computers are running, the most at a time.`)
  }
  const computer = w.kept.find((candidate) => candidate.computerId === computerId)
  if (!computer) return { status: 404, json: { code: 'COMPUTER_NOT_FOUND', message: 'There is no such computer.' }, delayMs: 150 }
  if (computer.state === 'stopped') Object.assign(computer, { state: 'starting', startedAt: now })
  return { status: 200, json: nodeComputer(startedNow(computer, now), { kind: 'user', name: computer.name }), delayMs: 150 }
}

/** The stored call that made a conversation's computer (its card has Open); null without a computer in the seed. */
export const createComputerCall = (storage) => {
  const made = computersWorld(storage)?.computers[0]
  return made ? {
    invocationId: 'create-computer-1', toolName: 'create_computer', arguments: {},
    result: { computerId: made.computerId, state: 'ready' },
  } : null
}

/**
 * The node's answer to a REST request, or null when this world does not answer it.
 * `{ status, json, delayMs }`; status 500 is a node that could not answer.
 */
export const computersRestAnswer = (storage, pathname, search, now = Date.now(), { method = 'GET', run = PHONE_RUN } = {}) => {
  const started = /\/rest\/computers\/([^/]+)\/start$/.exec(pathname)
  if (started) return method === 'POST' && computersWorld(storage) ? startAnswer(computersWorld(storage), decodeURIComponent(started[1]), now, run) : null
  const isComputers = /\/rest\/computers$/.test(pathname)
  const isNodeDesktop = /\/rest\/node-desktop$/.test(pathname)
  if (!isComputers && !isNodeDesktop) return null
  const w = computersWorld(storage)
  const asked = new URLSearchParams(search).get('runId')
  if (isComputers && shown.has(asked)) return { status: 200, json: { computers: [{ computerId: shown.get(asked), state: 'ready' }] }, delayMs: 0 }
  if (!w && isComputers && !asked && shown.size) return { status: 200, json: { ...NO_COMPUTERS, computers: [nodeComputer({ computerId: [...shown.values()][0], state: 'ready' }, SHOWN_OWNER)] }, delayMs: 0 }
  if (!w) return isComputers ? { status: 200, json: NO_COMPUTERS, delayMs: 0 } : null
  if (isNodeDesktop) {
    if (w.nodeDesktopFailures > 0) { w.nodeDesktopFailures -= 1; return { status: 500, json: { error: 'unavailable' }, delayMs: w.delayMs } }
    return { status: 200, json: { available: w.nodeDesktop === 'available' }, delayMs: w.delayMs }
  }
  if (w.computersFailures > 0) { w.computersFailures -= 1; return { status: 500, json: { error: 'unavailable' }, delayMs: w.delayMs } }
  // The design's Computers tab asks for one run's computers; the source, and the phone here, for every computer of the node.
  if (new URLSearchParams(search).get('runId')) return { status: 200, json: { computers: listed(w, now) }, delayMs: w.delayMs }
  return { status: 200, json: { ...NO_COMPUTERS, computers: everyComputer(w, now, run) }, delayMs: w.delayMs }
}

/**
 * How the node meets a computer's stream: `{ close: { code, reason } }` (refused), or `{ picture: 'computer' }` (the
 * invented screen). A removed computer is no longer listed afterwards.
 */
/** shared-folders-808 (design): computers the Computer Engine card's Computers list shows running (their Open screen). */
export const designScreens = new Set()

export const computerStreamAnswer = (storage, computerId) => {
  if (designScreens.has(computerId) || [...shown.values()].includes(computerId)) return { picture: 'computer' }
  const w = computersWorld(storage)
  if (w?.kept.some((candidate) => candidate.computerId === computerId && candidate.state === 'ready')) return { picture: 'computer' }
  const computer = w?.computers.find((candidate) => candidate.computerId === computerId && !candidate.removed)
  if (!computer) return { close: { code: 4404, reason: 'COMPUTER_DESKTOP_UNAVAILABLE' } }
  if (computer.gone) { computer.removed = true; return { close: { code: 4404, reason: 'COMPUTER_DESKTOP_UNAVAILABLE' } } }
  if (computer.busy) return { close: { code: 4429, reason: 'COMPUTER_DESKTOP_TOO_MANY_VIEWERS' } }
  return { picture: 'computer' }
}
