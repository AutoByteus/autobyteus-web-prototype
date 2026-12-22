// shared-file-system-834 (design): what the Shared File System extension's server part answers on each node, and the state of
// the shares of the owner's own nodes. UI-reference simulation only: in the product each node's extension serves its folder,
// mounts its connections and reports them; nothing is served, mounted or set up here. Every name, folder, disk, size, path,
// command and delay is invented and illustrative.
//
// The state lives in localStorage (`autobyteus.prototype.sharedFsWorld`), so the window of this computer's node and the window
// opened on linux-box (Nodes → Open) see the same shares, as the real nodes would. The starting state is chosen with
// `autobyteus.prototype.sharedFs` (see SEEDS); changing it starts the shares again. Reset: remove both keys.
//
// The two actors outside AutoByteus are drawn as their own surfaces, never as review controls:
//   - macOS's own windows (plugins/sfs-macos-prompt.client.ts) on this computer, the Mac: the password, and the question whether
//     AutoByteus may use an external disk or a folder from another computer. After Don't Allow, macOS doesn't ask again: the user
//     allows it in System Settings, which happens here by itself after about 30 seconds;
//   - a terminal on linux-box (pages/computers/terminal.vue), where the one setup command is run.

export const SFS = 'shared-file-system'
export const SFS_WORLD_KEY = 'autobyteus.prototype.sharedFsWorld'
export const SFS_SEED_KEY = 'autobyteus.prototype.sharedFs'
export const SHARED_ROOT = '/Volumes/autobyteus-files'
export const SETUP_COMMAND = 'sudo sh ~/.autobyteus/extensions/shared-file-system/setup-once.sh'

const TB = 1e12
const GB = 1e9
/** The owner's own nodes that run AutoByteus directly on a computer (Docker nodes cannot mount on their computer). */
export const COMPUTERS = {
  home: { name: 'Embedded Node', os: 'mac', home: '/Users/alex', disks: [{ label: 'Macintosh HD', mount: '/', size: 994 * GB, free: 412 * GB }] },
  linux: { name: 'linux-box', os: 'linux', home: '/home/alex', disks: [
    { label: 'System disk', mount: '/', size: 256 * GB, free: 181 * GB },
    { label: 'bigdisk', mount: '/mnt/bigdisk', size: 4 * TB, free: 3.42 * TB },
  ] },
  office: { name: 'Office Mac', os: 'mac', home: '/Users/alex', disks: [{ label: 'Macintosh HD', mount: '/', size: 2 * TB, free: 1.1 * TB }] },
}
/** Folders that exist on each computer (any other folder under a disk is made when it is shared). */
/** The founder's own case: a big external disk on this Mac (only in the `mac_disk…` states). */
const BIG_DISK = { label: 'BigDisk', mount: '/Volumes/BigDisk', size: 4 * TB, free: 3.1 * TB, folders: ['Big Disk Backup', 'Movies', 'Projects'] }
const EXISTING = {
  linux: ['/mnt/bigdisk/projects', '/mnt/bigdisk/media', '/home/alex/projects', '/home/alex/Documents'],
  home: ['/Users/alex/Documents', '/Users/alex/Projects', ...BIG_DISK.folders.map((name) => `${BIG_DISK.mount}/${name}`)],
  office: ['/Users/alex/Pictures/Archive'],
}
const SYSTEM = ['/etc', '/usr', '/bin', '/sbin', '/var', '/opt', '/boot', '/proc', '/sys', '/dev', '/lib', '/lib64', '/root', '/run',
  '/System', '/Library', '/Applications', '/private', '/cores']
/** Folders that hold keys or passwords (relative to the home folder). */
const CREDENTIALS = ['.ssh', '.gnupg', '.aws', '.kube', '.docker', '.config/gh', '.netrc', 'Library/Keychains', '.autobyteus']

const OFFICE_PHOTOS = { name: 'photos', folder: '/Users/alex/Pictures/Archive', disk: 'Macintosh HD', since: '2026-12-02T10:00:00.000Z' }
const MAC_PROJECTS = { name: 'projects', folder: '/Volumes/BigDisk/Projects', disk: 'BigDisk', since: '2026-12-20T09:00:00.000Z' }
const PROJECTS = { name: 'projects', folder: '/mnt/bigdisk/projects', disk: 'bigdisk', since: '2026-12-14T08:00:00.000Z' }

/**
 * Starting states (`autobyteus.prototype.sharedFs`):
 *   '' — Shared File System installed nowhere (Office Mac shares "photos" and is off);
 *   installed — installed on this computer's node and on linux-box; nothing shared yet; no computer set up;
 *   first_time — as installed, and no node shares anything (Office Mac has no share): the empty list;
 *   sharing — linux-box shares "projects" (set up); this computer not set up, not connected;
 *   connected — this computer set up and connected to "projects";
 *   unreachable — connected, and linux-box cannot be reached (it is back after about 20 seconds);
 *   nearly_full — connected; bigdisk has 96 GB left;
 *   two_connected — connected to "projects" and to Office Mac's "photos" (Office Mac on);
 *   stopped — this computer was connected to "projects"; linux-box stopped sharing it just now;
 *   disk_unplugged — connected to "projects", and linux-box's bigdisk is not there (back after about 30 seconds);
 *   mac_disk — this Mac has a big external disk (BigDisk, 4 TB); nothing shared from it yet; no computer set up;
 *   mac_disk_sharing — this Mac shares a folder of BigDisk as "projects"; linux-box is connected to it;
 *   mac_disk_unplugged — the same, and BigDisk is unplugged (back after about 30 seconds);
 *   mac_disk_permission — this Mac (set up) has BigDisk; Share on it makes macOS ask whether AutoByteus may use the disk;
 *   mac_disk_not_allowed — this Mac shares a folder of BigDisk, and macOS doesn't let AutoByteus use the disk any more (allowed
 *     again after about 30 seconds);
 *   folder_permission — linux-box shares "projects"; Connect makes this Mac's macOS ask about the folder;
 *   same_name — this computer uses "projects" from linux-box, and Office Mac shares a "projects" too: Connect fails;
 *   connect_fails — linux-box shares "projects"; the first Connect fails, Try again works;
 *   share_fails — this Mac (set up) has BigDisk; the first Share fails, Try again works.
 */
export const SEEDS = ['', 'installed', 'first_time', 'sharing', 'connected', 'unreachable', 'nearly_full', 'two_connected',
  'stopped', 'disk_unplugged', 'mac_disk', 'mac_disk_sharing', 'mac_disk_unplugged', 'mac_disk_permission', 'mac_disk_not_allowed',
  'folder_permission', 'same_name', 'connect_fails', 'share_fails']
const LINUX_SHARES = ['sharing', 'connected', 'unreachable', 'nearly_full', 'two_connected', 'disk_unplugged', 'same_name', 'folder_permission', 'connect_fails']
const MAC_CONNECTED = LINUX_SHARES.slice(1, 7)

const now = () => Date.now()
const fresh = (seed) => {
  const s = {
    seed, setup: { office: true }, shares: { office: OFFICE_PHOTOS }, installed: { office: true },
    connections: {}, // clientKey → { shareId → { state, until } }
    reach: { office: { down: true } },
    pending: {}, // nodeKey → { action, share?, input?, kind, state }
    prompt: null, // { nodeKey, kind: 'password' | 'disk' | 'folder' } while one of macOS's own windows is open
    freeOverride: {},
    off: {}, // nodeKey → true while the extension is turned off there
    missing: {}, // nodeKey → { mount, until? }: a disk that is not there now
    extraDisks: {}, // nodeKey → disks besides the computer's own
    allow: {}, // nodeKey (a Mac) → { disk | folder → { state: 'ask' | 'no', until? } }: what macOS lets AutoByteus use; absent: allowed
    failNext: {}, // nodeKey → 'share' | 'connect': the next one fails for a reason of its own
    failed: {}, // nodeKey → { share?: { error, …, name, folder }, connect?: { shareId → { error } } }
    log: {}, // nodeKey → lines for View log
  }
  if (seed !== '') { s.installed.home = true; s.installed.linux = true }
  if (seed === 'first_time') { s.shares = {}; s.installed.office = false }
  if (LINUX_SHARES.includes(seed)) { s.setup.linux = true; s.shares.linux = { ...PROJECTS } }
  if (MAC_CONNECTED.includes(seed)) {
    s.setup.home = true
    s.connections.home = { 'linux:projects': { state: 'connected', since: '2026-12-14T08:10:00.000Z' } }
  }
  if (seed === 'unreachable') s.reach.linux = { down: true, until: now() + 20_000 }
  if (seed === 'nearly_full') s.freeOverride.linux = { '/mnt/bigdisk': 96 * GB }
  if (seed === 'two_connected') { s.reach.office = { down: false }; s.connections.home['office:photos'] = { state: 'connected', since: '2026-12-10T09:00:00.000Z' } }
  if (seed === 'stopped') { s.setup.home = true; s.setup.linux = true; s.connections.home = { 'linux:projects': { state: 'ended' } } }
  if (seed === 'disk_unplugged') s.missing.linux = { mount: '/mnt/bigdisk', until: now() + 30_000 }
  if (seed.startsWith('mac_disk') || seed === 'share_fails') s.extraDisks.home = [BIG_DISK]
  if (['mac_disk_sharing', 'mac_disk_unplugged', 'mac_disk_not_allowed'].includes(seed)) {
    s.setup.home = true; s.setup.linux = true; s.shares.home = { ...MAC_PROJECTS }
    s.connections.linux = { 'home:projects': { state: 'connected', since: '2026-12-20T09:05:00.000Z' } }
  }
  if (seed === 'mac_disk_unplugged') s.missing.home = { mount: BIG_DISK.mount, until: now() + 30_000 }
  if (['mac_disk_permission', 'folder_permission', 'connect_fails', 'share_fails'].includes(seed)) s.setup.home = true
  if (seed === 'mac_disk_permission') s.allow.home = { disk: { state: 'ask' } }
  if (seed === 'mac_disk_not_allowed') s.allow.home = { disk: { state: 'no', until: now() + 30_000 } }
  if (seed === 'folder_permission') s.allow.home = { folder: { state: 'ask' } }
  if (seed === 'same_name') { s.reach.office = { down: false }; s.shares.office = { ...OFFICE_PHOTOS, name: 'projects', folder: '/Users/alex/Projects' } }
  if (seed === 'connect_fails') s.failNext.home = 'connect'
  if (seed === 'share_fails') s.failNext.home = 'share'
  return s
}

const storage = () => { try { return globalThis.localStorage ?? null } catch { return null } }
let memory = null
export const readWorld = () => {
  const ls = storage()
  const seed = (ls?.getItem(SFS_SEED_KEY) ?? '') || ''
  let s = null
  try { s = ls ? JSON.parse(ls.getItem(SFS_WORLD_KEY) || 'null') : memory } catch { s = null }
  if (!s || s.seed !== seed || !s.off || !s.missing || !s.allow) { s = fresh(seed); writeWorld(s) }
  return s
}
export const writeWorld = (s) => {
  const ls = storage()
  if (ls) ls.setItem(SFS_WORLD_KEY, JSON.stringify(s)); else memory = s
}
const change = (fn) => { const s = readWorld(); const out = fn(s); writeWorld(s); return out }

// ---------------------------------------------------------------- facts
export const nodeKeyOf = (nodeId, N) => (nodeId === N.E ? 'home' : nodeId === N.LINUX ? 'linux' : nodeId === N.OFFICE ? 'office' : null)
/** Every disk this computer is known to have, also one that is not there now. */
const knownDisks = (key, s) => [...COMPUTERS[key].disks, ...(s.extraDisks[key] ?? [])].map((d) => ({ ...d, free: s.freeOverride[key]?.[d.mount] ?? d.free }))
const disksNow = (key, s) => knownDisks(key, s).filter((d) => d.mount !== s.missing[key]?.mount)
const diskOf = (key, folder, s) => {
  const disks = knownDisks(key, s)
  return disks.filter((d) => folder === d.mount || folder.startsWith(d.mount === '/' ? '/' : `${d.mount}/`)).sort((a, b) => b.mount.length - a.mount.length)[0]
}
/** The disk of this computer's share is not there: nothing is served, and nothing is made in its place on the system disk. */
const diskGone = (s, key) => Boolean(s.shares[key] && s.missing[key] && diskOf(key, s.shares[key].folder, s).mount === s.missing[key].mount)
/** What macOS lets AutoByteus use on that Mac: 'yes', 'ask' (it asks at the first use) or 'no'. */
const allowed = (s, key, what) => s.allow[key]?.[what]?.state ?? 'yes'
const onExternalDisk = (s, key, folder) => (s.extraDisks[key] ?? []).some((d) => d.mount === diskOf(key, folder, s).mount)
/** macOS doesn't let AutoByteus use the disk of this computer's share. */
const diskRefused = (s, key) => Boolean(s.shares[key] && allowed(s, key, 'disk') === 'no' && onExternalDisk(s, key, s.shares[key].folder))
const logLine = (s, key, line) => { (s.log[key] ??= []).push(`${new Date().toISOString()} ${line}`) }
const failShare = (s, key, share, reason, line) => { delete s.pending[key]; (s.failed[key] ??= {}).share = { ...reason, name: share.name, folder: share.typed }; logLine(s, key, `share ${share.name} failed: ${line}`) }
/** Why this computer cannot connect a share of that name: it already uses the name. */
const nameConflict = (s, key, id) => {
  const [, name] = id.split(':')
  if (s.shares[key]?.name === name) return { error: 'nameShared' }
  const other = Object.entries(s.connections[key] ?? {}).find(([x, c]) => x !== id && ['connected', 'connecting'].includes(c.state) && x.split(':')[1] === name)
  return other ? { error: 'nameUsed', node: COMPUTERS[other[0].split(':')[0]].name } : null
}
/** A name that is free again: Connect is offered as before. */
const forgetConflicts = (s, key) => { const failed = s.failed[key]?.connect ?? {}; for (const id of Object.keys(failed)) if (failed[id].error !== 'other' && !nameConflict(s, key, id)) delete failed[id] }
/** The computers that were connected keep a line saying the share ended, until the user dismisses it. */
const endShareOf = (s, key) => {
  for (const conns of Object.values(s.connections)) for (const id of Object.keys(conns)) if (id.startsWith(`${key}:`)) conns[id] = { state: 'ended' }
}
const tick = (s) => {
  for (const [key, m] of Object.entries(s.missing)) if (m.until && now() >= m.until) delete s.missing[key]
  for (const [key, r] of Object.entries(s.reach)) if (r.down && r.until && now() >= r.until) s.reach[key] = { down: false }
  for (const rules of Object.values(s.allow)) for (const [what, r] of Object.entries(rules)) if (r.until && now() >= r.until) delete rules[what]
  for (const [key, conns] of Object.entries(s.connections)) for (const [id, c] of Object.entries(conns)) if (c.state === 'connecting' && c.until && now() >= c.until) {
    delete c.until
    if (s.failNext[key] === 'connect') {
      delete s.failNext[key]; delete conns[id]
      ;((s.failed[key] ??= {}).connect ??= {})[id] = { error: 'other' }
      logLine(s, key, `connect ${id.split(':')[1]} from ${COMPUTERS[id.split(':')[0]].name} failed: mount: timed out`)
    } else if (allowed(s, key, 'folder') === 'ask') s.prompt = { nodeKey: key, kind: 'folder' }
    else { c.state = 'connected'; c.since = new Date().toISOString() }
  }
  for (const [key, p] of Object.entries(s.pending)) {
    if (p.state === 'sharing' && p.until && now() >= p.until) {
      const external = onExternalDisk(s, key, p.share.folder)
      if (external && allowed(s, key, 'disk') === 'ask') { delete p.until; s.prompt = { nodeKey: key, kind: 'disk' }; continue }
      if (external && allowed(s, key, 'disk') === 'no') { failShare(s, key, p.share, { error: 'notAllowed', disk: p.share.disk }, `macOS does not let AutoByteus use ${p.share.disk}`); continue }
      if (s.failNext[key] === 'share') { delete s.failNext[key]; failShare(s, key, p.share, { error: 'other' }, 'the file server did not start'); continue }
      s.shares[key] = { ...p.share, since: new Date().toISOString() }; delete s.pending[key]
      // Shared again under the same name: the line that said it ended is over.
      for (const conns of Object.values(s.connections)) if (conns[`${key}:${p.share.name}`]?.state === 'ended') delete conns[`${key}:${p.share.name}`]
    }
    if (p.state === 'stopping' && now() >= p.until) {
      delete s.shares[key]; delete s.pending[key]; forgetConflicts(s, key)
      endShareOf(s, key)
    }
    if (p.state === 'waitingSetup' && s.setup[key]) continueAfterSetup(s, key)
  }
}
const continueAfterSetup = (s, key) => {
  const p = s.pending[key]
  if (!p) return
  if (p.action === 'share') s.pending[key] = { action: 'share', state: 'sharing', share: p.share, until: now() + 1400 }
  else { delete s.pending[key]; (s.connections[key] ??= {})[p.shareId] = { state: 'connecting', until: now() + 1600 } }
}
const reachable = (s, key) => !s.reach[key]?.down

/**
 * Why a share of `host` cannot be used now: its computer, its extension, its disk, or macOS there; for a computer that is
 * connected to it (`client`) also its own macOS. Null when it can.
 */
const problemOf = (s, host, client = null) => (!reachable(s, host) ? 'unreachable' : s.off[host] ? 'off' : diskGone(s, host) ? 'disk' : diskRefused(s, host) ? 'notAllowedThere'
  : client && allowed(s, client, 'folder') === 'no' ? 'notAllowed' : null)
/** The shares of the owner's other nodes, as this node sees them, and those that ended while this node used them. */
const sharesSeenBy = (s, key) => [...Object.entries(s.connections[key] ?? {}).filter(([, c]) => c.state === 'ended').map(([id]) => {
  const [host, name] = id.split(':')
  return { id, name, node: COMPUTERS[host].name, connection: 'ended', problem: null, reachable: false, free: null, size: null, nearlyFull: false, path: null, disk: null }
}), ...Object.entries(s.shares).filter(([host]) => host !== key).map(([host, share]) => {
  const id = `${host}:${share.name}`
  const disk = diskOf(host, share.folder, s)
  const conn = s.connections[key]?.[id] ?? null
  const problem = problemOf(s, host, conn?.state === 'connected' ? key : null)
  const up = !problem
  return {
    id, name: share.name, node: COMPUTERS[host].name, nodeOs: COMPUTERS[host].os, reachable: up, problem, disk: share.disk,
    free: up ? disk.free : null, size: disk.size, nearlyFull: up && disk.free / disk.size < 0.05,
    path: `${SHARED_ROOT}/${share.name}`,
    connection: conn ? conn.state : null,
    failed: conn ? null : s.failed[key]?.connect?.[id] ?? null,
    waiting: s.pending[key]?.shareId === id ? s.pending[key].state : null,
  }
})]

export const status = (nodeId, N) => {
  const key = nodeKeyOf(nodeId, N)
  return change((s) => {
    tick(s)
    const c = COMPUTERS[key]
    const share = s.shares[key] ?? null
    const pending = s.pending[key] ?? null
    let mine = null
    if (share) {
      const disk = diskOf(key, share.folder, s)
      mine = {
        ...share, path: `${SHARED_ROOT}/${share.name}`, disk: disk.label, mount: disk.mount, diskMissing: diskGone(s, key), notAllowed: !diskGone(s, key) && diskRefused(s, key), free: disk.free, size: disk.size, nearlyFull: !diskGone(s, key) && !diskRefused(s, key) && disk.free / disk.size < 0.05,
        connected: Object.entries(s.connections).filter(([client, conns]) => conns[`${key}:${share.name}`]?.state === 'connected' && reachable(s, client)).map(([client]) => COMPUTERS[client].name),
      }
    }
    return {
      node: c.name, os: c.os, setUp: Boolean(s.setup[key]), sharedRoot: SHARED_ROOT,
      disks: disksNow(key, s).map((d) => ({ label: d.label, mount: d.mount, free: d.free, size: d.size })),
      share: mine,
      shareFailed: s.failed[key]?.share ?? null,
      pending: pending ? { action: pending.action, state: pending.state, shareId: pending.shareId ?? null, folder: pending.share?.folder ?? null, name: pending.share?.name ?? null, command: c.os === 'linux' ? SETUP_COMMAND : null, canceled: Boolean(pending.canceled) } : null,
      others: sharesSeenBy(s, key),
    }
  })
}

/**
 * The card's status line, and what the user is told before turning the extension off (null: nothing would stop). The extension
 * says both in English with its own translations, like its name and description, so the card shows them in the app's language.
 */
export const cardStatus = (nodeId, N) => {
  const s = status(nodeId, N)
  const say = (ready, message, zh) => ({ ready, message, zh, ...turnOffOf(s) })
  if (readWorld().off[nodeKeyOf(nodeId, N)]) return { ready: false, message: 'While it is off, nothing is shared or connected.', zh: '关闭期间，不共享也不连接任何文件夹。', turnOff: null, turnOffZh: null }
  if (s.share?.diskMissing) return say(false, `${s.share.name} can’t be used: ${s.share.disk} isn’t connected.`, `${s.share.name} 无法使用：${s.share.disk} 未连接。`)
  if (s.share?.notAllowed) return say(false, `${s.share.name} can’t be used: macOS doesn’t let AutoByteus use ${s.share.disk}.`, `${s.share.name} 无法使用：macOS 不允许 AutoByteus 使用 ${s.share.disk}。`)
  const lost = s.others.find((o) => o.connection === 'connected' && o.problem)
  if (lost) {
    if (lost.problem === 'disk') return say(false, `${lost.name} on ${lost.node} can’t be used: its disk isn’t connected.`, `无法使用 ${lost.node} 上的 ${lost.name}：它的磁盘未连接。`)
    if (lost.problem === 'notAllowed') return say(false, `${lost.name} on ${lost.node} can’t be used: macOS doesn’t let AutoByteus use it.`, `无法使用 ${lost.node} 上的 ${lost.name}：macOS 不允许 AutoByteus 使用它。`)
    if (lost.problem === 'notAllowedThere') return say(false, `${lost.name} on ${lost.node} can’t be used: macOS there doesn’t let AutoByteus use its disk.`, `无法使用 ${lost.node} 上的 ${lost.name}：那里的 macOS 不允许 AutoByteus 使用它的磁盘。`)
    if (lost.problem === 'off') return say(false, `${lost.name} on ${lost.node} can’t be used: Shared File System is off there.`, `无法使用 ${lost.node} 上的 ${lost.name}：那里的共享文件系统已关闭。`)
    return say(false, `${lost.name} on ${lost.node} can’t be reached.`, `无法访问 ${lost.node} 上的 ${lost.name}。`)
  }
  const connecting = s.others.find((o) => o.connection === 'connecting')
  if (connecting) return say(true, `Connecting to ${connecting.name} on ${connecting.node}…`, `正在连接 ${connecting.node} 上的 ${connecting.name}…`)
  const ended = s.others.find((o) => o.connection === 'ended')
  if (ended) return say(true, `${ended.node} stopped sharing ${ended.name}.`, `${ended.node} 已停止共享 ${ended.name}。`)
  const connected = s.others.filter((o) => o.connection === 'connected')
  const en = []; const zh = []
  if (s.share) { en.push(`Sharing ${s.share.name} with your other computers`); zh.push(`正在与你的其他电脑共享 ${s.share.name}`) }
  if (connected.length === 1) { en.push(`Connected to ${connected[0].name} on ${connected[0].node}`); zh.push(`已连接 ${connected[0].node} 上的 ${connected[0].name}`) }
  if (connected.length > 1) { en.push(`Connected to ${connected.length} shares`); zh.push(`已连接 ${connected.length} 个共享`) }
  return en.length ? say(true, `${en.join('. ')}.`, `${zh.join('。')}。`) : say(true, 'Not sharing or connected yet.', '还没有共享或连接。')
}
const turnOffOf = (s) => {
  const connected = s.others.filter((o) => ['connected', 'connecting'].includes(o.connection)).map((o) => o.name)
  if (!s.share && !connected.length) return { turnOff: null, turnOffZh: null }
  const en = [s.share && `stops sharing ${s.share.name}`, connected.length && `disconnects from ${connected.join(' and ')}`].filter(Boolean).join(' and ')
  const zh = [s.share && `停止共享 ${s.share.name}`, connected.length && `断开 ${connected.join('、')}`].filter(Boolean).join('并')
  return {
    turnOff: `${s.node} ${en}. Agents working in ${(s.share ? 1 : 0) + connected.length > 1 ? 'those folders' : 'that folder'} get errors until you turn it on again. The files stay where they are.`,
    turnOffZh: `${s.node} 会${zh}。在你重新打开之前，在其中工作的智能体会收到错误。文件保持原样。`,
  }
}

// ---------------------------------------------------------------- choosing a folder
const norm = (p, home) => {
  let path = String(p || '').trim()
  if (path === '~' || path.startsWith('~/')) path = home + path.slice(1)
  path = path.replace(/\/+/g, '/')
  if (path.length > 1) path = path.replace(/\/$/, '')
  return path
}
/** What a disk's folder would be under, when that disk is not there: `/Volumes/<disk>` (Mac), `/mnt/<disk>`, `/media/<disk>`. */
const mountPointOf = (os, path) => (os === 'mac' ? path.match(/^\/Volumes\/[^/]+/) : path.match(/^\/(?:mnt|media)\/[^/]+/))?.[0] ?? null
/** The answer names the reason with its values (`error`, …): the page writes the sentence, in the app's language. */
export const checkFolder = (key, folder, s = readWorld()) => {
  const c = COMPUTERS[key]
  const path = norm(folder, c.home)
  if (!path) return { error: 'empty' }
  if (!path.startsWith('/')) return { error: 'notAbsolute' }
  const disks = disksNow(key, s)
  if (path === SHARED_ROOT || path.startsWith(`${SHARED_ROOT}/`)) return { path, error: 'sharedRoot' }
  if (path === '/') return { path, error: 'systemDisk' }
  if (disks.some((d) => d.mount === path)) return { path, error: 'wholeDisk', example: `${path}/shared` }
  const mount = mountPointOf(c.os, path)
  // Never made on the system disk in place of a disk that is not there.
  if (mount && !disks.some((d) => d.mount === mount)) return { path, error: 'noDisk', mount }
  if (SYSTEM.some((root) => path === root || path.startsWith(`${root}/`))) return { path, error: 'system' }
  const creds = CREDENTIALS.map((rel) => `${c.home}/${rel}`)
  if (creds.some((cred) => path === cred || path.startsWith(`${cred}/`))) return { path, error: 'keys' }
  const holds = creds.find((cred) => cred.startsWith(`${path}/`))
  if (holds) return { path, error: 'containsKeys', holds: holds.replace(`${c.home}/`, '~/') }
  if (!mount && !path.startsWith(`${c.home}/`)) return { path, error: 'notWritable' }
  return { path, exists: (EXISTING[key] ?? []).includes(path) }
}
const checkName = (s, key, name) => {
  const n = String(name || '').trim()
  if (!n) return { error: 'nameEmpty' }
  if (!/^[a-z0-9][a-z0-9_-]{0,39}$/.test(n)) return { error: 'nameLetters' }
  const taken = Object.entries(s.shares).find(([host, share]) => host !== key && share.name === n)
  return taken ? { error: 'nameTaken', node: COMPUTERS[taken[0]].name, name: n } : null
}

// ---------------------------------------------------------------- actions (the page calls them)
const ok = (output, delayMs = 250) => ({ status: 200, json: { output }, delayMs })
const refused = (message, code, field = null) => ({ status: 400, json: { code, message, field } })

export const action = (nodeId, N, name, input) => {
  const key = nodeKeyOf(nodeId, N)
  if (!key) return refused('Shared File System is not available on this computer.', 'NOT_AVAILABLE')
  if (name === 'status') return ok(status(nodeId, N), 150)
  if (name === 'checkFolder') return ok(checkFolder(key, input?.folder), 120)
  if (name === 'share') {
    const res = change((s) => {
      if (s.shares[key]) return refused('This computer already shares a folder. Stop sharing it first.', 'ALREADY_SHARING')
      const f = checkFolder(key, input?.folder, s)
      const nameError = checkName(s, key, input?.name)
      if (f.error || nameError) return ok({ refused: { ...(nameError && { name: nameError }), ...(f.error && { folder: f }) } }, 200)
      if (s.failed[key]) delete s.failed[key].share
      const share = { name: String(input.name).trim(), folder: f.path, disk: diskOf(key, f.path, s).label, typed: String(input.folder).trim() }
      if (!s.setup[key]) { s.pending[key] = { action: 'share', state: 'waitingSetup', share, kind: COMPUTERS[key].os }; if (COMPUTERS[key].os === 'mac') s.prompt = { nodeKey: key, kind: 'password' } }
      else s.pending[key] = { action: 'share', state: 'sharing', share, until: now() + 1400 }
      return null
    })
    return res ?? ok(status(nodeId, N), 400)
  }
  if (name === 'connect') {
    change((s) => {
      const id = String(input?.share || '')
      const failed = (s.failed[key] ??= {}).connect ??= {}
      const conflict = nameConflict(s, key, id)
      if (conflict) { failed[id] = conflict; return }
      delete failed[id]
      if (!s.setup[key]) { s.pending[key] = { action: 'connect', state: 'waitingSetup', shareId: id, kind: COMPUTERS[key].os }; if (COMPUTERS[key].os === 'mac') s.prompt = { nodeKey: key, kind: 'password' } }
      else (s.connections[key] ??= {})[id] = { state: 'connecting', until: now() + 1600 }
    })
    return ok(status(nodeId, N), 300)
  }
  if (name === 'tryAgain') {
    change((s) => { const p = s.pending[key]; if (p) { p.canceled = false; if (COMPUTERS[key].os === 'mac') s.prompt = { nodeKey: key, kind: 'password' } } })
    return ok(status(nodeId, N), 200)
  }
  if (name === 'cancel') { change((s) => { delete s.pending[key]; if (s.prompt?.nodeKey === key) s.prompt = null }); return ok(status(nodeId, N), 150) }
  if (name === 'disconnect') { change((s) => { delete s.connections[key]?.[String(input?.share || '')]; forgetConflicts(s, key) }); return ok(status(nodeId, N), 700) }
  if (name === 'dismiss') { change((s) => { const id = String(input?.share || ''); if (s.connections[key]?.[id]?.state === 'ended') delete s.connections[key][id] }); return ok(status(nodeId, N), 100) }
  if (name === 'stopSharing') { change((s) => { if (s.shares[key]) s.pending[key] = { action: 'stop', state: 'stopping', until: now() + 1200 } }); return ok(status(nodeId, N), 300) }
  return refused(`Unknown action ${name}.`, 'UNKNOWN_ACTION')
}

/** Remove the extension from a node: it stops sharing and disconnects first; the files and the setup stay. */
export const removeFrom = (nodeId, N) => change((s) => {
  const key = nodeKeyOf(nodeId, N)
  if (!key) return
  delete s.shares[key]; delete s.connections[key]; delete s.pending[key]; delete s.off[key]; delete s.failed[key]; s.installed[key] = false; if (s.prompt?.nodeKey === key) s.prompt = null
  endShareOf(s, key)
})
/** The card's switch: off, nothing of this node is shared or mounted; on, both go on as they were. */
export const setEnabled = (nodeId, N, enabled) => change((s) => {
  const key = nodeKeyOf(nodeId, N)
  if (!key) return
  if (!enabled) { s.off[key] = true; delete s.pending[key]; if (s.prompt?.nodeKey === key) s.prompt = null; return }
  delete s.off[key]
  for (const c of Object.values(s.connections[key] ?? {})) if (['connected', 'connecting'].includes(c.state)) { c.state = 'connecting'; c.until = now() + 1600 }
})
export const enabledOn = (nodeId, N) => !readWorld().off[nodeKeyOf(nodeId, N)]
export const installedOn = (nodeId, N) => { const key = nodeKeyOf(nodeId, N); return key ? Boolean(readWorld().installed[key]) : false }
export const setInstalled = (nodeId, N) => change((s) => { const key = nodeKeyOf(nodeId, N); if (key) s.installed[key] = true })

// ---------------------------------------------------------------- the actors outside AutoByteus
/** One of macOS's windows answers: the password (OK with a password, or Cancel), or the question (Allow, or Don't Allow). */
export const answerPrompt = (accepted) => change((s) => {
  const key = s.prompt?.nodeKey; const kind = s.prompt?.kind
  s.prompt = null
  if (key && (kind === 'disk' || kind === 'folder')) {
    // After Don't Allow the user allows it in System Settings: simulated, after about 30 seconds.
    if (accepted) delete s.allow[key][kind]; else s.allow[key][kind] = { state: 'no', until: now() + 30_000 }
    if (kind === 'disk') { if (s.pending[key]) s.pending[key].until = now() + 600 } else for (const c of Object.values(s.connections[key] ?? {})) if (c.state === 'connecting' && !c.until) c.until = now() + 600
    return
  }
  if (!key || !s.pending[key]) return
  if (accepted) { s.setup[key] = true; continueAfterSetup(s, key) } else s.pending[key].canceled = true
})
export const openPrompt = () => readWorld().prompt ?? null
/** What this node's part wrote to its log (View log). */
export const logOf = (nodeId, N) => readWorld().log[nodeKeyOf(nodeId, N)] ?? []
/** The setup command finished in a terminal on that computer. */
export const setupRunOn = (key) => change((s) => { s.setup[key] = true; if (s.pending[key]?.state === 'waitingSetup') continueAfterSetup(s, key) })
export const isSetUp = (key) => Boolean(readWorld().setup[key])

/** The computer whose node this window works on ('home' this computer, 'linux'); null for a node in Docker or Windows. */
export const windowComputer = () => {
  const ls = storage()
  if (!ls) return null
  if (ls.getItem('autobyteus.prototype.context') !== 'electron_external') return ls.getItem('autobyteus.prototype.computerEngine') === 'windows' ? null : 'home'
  return ls.getItem('autobyteus.prototype.windowEntry') === 'remote-linux-box' ? 'linux' : null
}
/** What the workspace menu of that computer offers: the folder it shares itself (same path) and the shares it is connected to. */
export const workspaceShares = (key = windowComputer()) => {
  if (!key) return []
  const s = change((w) => { tick(w); return w })
  if (!s.installed[key] || s.off[key]) return []
  const own = s.shares[key] ? [{ name: s.shares[key].name, own: true, node: COMPUTERS[key].name, path: `${SHARED_ROOT}/${s.shares[key].name}`, problem: diskGone(s, key) ? 'disk' : diskRefused(s, key) ? 'notAllowed' : null }] : []
  return [...own, ...Object.entries(s.connections[key] ?? {}).filter(([, c]) => c.state === 'connected').map(([id]) => {
    const [host, name] = id.split(':')
    return { name, own: false, node: COMPUTERS[host]?.name ?? host, path: `${SHARED_ROOT}/${name}`, problem: problemOf(s, host, key) }
  })]
}
/** The disks the Mac's own folder window lists beside its system disk (only the simulated window asks). */
export const pickerDisks = () => { const s = readWorld(); return (s.extraDisks.home ?? []).filter((d) => d.mount !== s.missing.home?.mount) }
