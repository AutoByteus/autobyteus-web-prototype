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
//   - the macOS password window (plugins/sfs-macos-prompt.client.ts) on this computer, the Mac;
//   - a terminal on linux-box (pages/computers/terminal.vue), where the one setup command is run.

export const SFS = 'shared-file-system'
export const SFS_WORLD_KEY = 'autobyteus.prototype.sharedFsWorld'
export const SFS_SEED_KEY = 'autobyteus.prototype.sharedFs'
export const SHARED_ROOT = '/Volumes/autobyteus-shared'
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
const EXISTING = {
  linux: ['/mnt/bigdisk/projects', '/mnt/bigdisk/media', '/home/alex/projects', '/home/alex/Documents'],
  home: ['/Users/alex/Documents', '/Users/alex/Projects'],
  office: ['/Users/alex/Pictures/Archive'],
}
const SYSTEM = ['/etc', '/usr', '/bin', '/sbin', '/var', '/opt', '/boot', '/proc', '/sys', '/dev', '/lib', '/lib64', '/root', '/run',
  '/System', '/Library', '/Applications', '/private', '/cores']
/** Folders that hold keys or passwords (relative to the home folder). */
const CREDENTIALS = ['.ssh', '.gnupg', '.aws', '.kube', '.docker', '.config/gh', '.netrc', 'Library/Keychains', '.autobyteus']

const OFFICE_PHOTOS = { name: 'photos', folder: '/Users/alex/Pictures/Archive', disk: 'Macintosh HD', since: '2026-12-02T10:00:00.000Z' }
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
 *   two_connected — connected to "projects" and to Office Mac's "photos" (Office Mac on).
 */
export const SEEDS = ['', 'installed', 'first_time', 'sharing', 'connected', 'unreachable', 'nearly_full', 'two_connected']

const now = () => Date.now()
const fresh = (seed) => {
  const s = {
    seed, setup: { office: true }, shares: { office: OFFICE_PHOTOS }, installed: { office: true },
    connections: {}, // clientKey → { shareId → { state, until } }
    reach: { office: { down: true } },
    pending: {}, // nodeKey → { action, share?, input?, kind, state }
    prompt: null, // { nodeKey } while the macOS password window is open
    freeOverride: {},
  }
  if (seed !== '') { s.installed.home = true; s.installed.linux = true }
  if (seed === 'first_time') { s.shares = {}; s.installed.office = false }
  if (['sharing', 'connected', 'unreachable', 'nearly_full', 'two_connected'].includes(seed)) { s.setup.linux = true; s.shares.linux = { ...PROJECTS } }
  if (['connected', 'unreachable', 'nearly_full', 'two_connected'].includes(seed)) {
    s.setup.home = true
    s.connections.home = { 'linux:projects': { state: 'connected', since: '2026-12-14T08:10:00.000Z' } }
  }
  if (seed === 'unreachable') s.reach.linux = { down: true, until: now() + 20_000 }
  if (seed === 'nearly_full') s.freeOverride.linux = { '/mnt/bigdisk': 96 * GB }
  if (seed === 'two_connected') { s.reach.office = { down: false }; s.connections.home['office:photos'] = { state: 'connected', since: '2026-12-10T09:00:00.000Z' } }
  return s
}

const storage = () => { try { return globalThis.localStorage ?? null } catch { return null } }
let memory = null
export const readWorld = () => {
  const ls = storage()
  const seed = (ls?.getItem(SFS_SEED_KEY) ?? '') || ''
  let s = null
  try { s = ls ? JSON.parse(ls.getItem(SFS_WORLD_KEY) || 'null') : memory } catch { s = null }
  if (!s || s.seed !== seed) { s = fresh(seed); writeWorld(s) }
  return s
}
export const writeWorld = (s) => {
  const ls = storage()
  if (ls) ls.setItem(SFS_WORLD_KEY, JSON.stringify(s)); else memory = s
}
const change = (fn) => { const s = readWorld(); const out = fn(s); writeWorld(s); return out }

// ---------------------------------------------------------------- facts
export const nodeKeyOf = (nodeId, N) => (nodeId === N.E ? 'home' : nodeId === N.LINUX ? 'linux' : nodeId === N.OFFICE ? 'office' : null)
const diskOf = (key, folder, s) => {
  const disks = COMPUTERS[key].disks.map((d) => ({ ...d, free: s.freeOverride[key]?.[d.mount] ?? d.free }))
  return disks.filter((d) => folder === d.mount || folder.startsWith(d.mount === '/' ? '/' : `${d.mount}/`)).sort((a, b) => b.mount.length - a.mount.length)[0]
}
const tick = (s) => {
  for (const [key, r] of Object.entries(s.reach)) if (r.down && r.until && now() >= r.until) s.reach[key] = { down: false }
  for (const conns of Object.values(s.connections)) for (const c of Object.values(conns)) if (c.state === 'connecting' && now() >= c.until) { c.state = 'connected'; c.since = new Date().toISOString(); delete c.until }
  for (const [key, p] of Object.entries(s.pending)) {
    if (p.state === 'sharing' && now() >= p.until) { s.shares[key] = { ...p.share, since: new Date().toISOString() }; delete s.pending[key] }
    if (p.state === 'stopping' && now() >= p.until) {
      delete s.shares[key]; delete s.pending[key]
      for (const conns of Object.values(s.connections)) for (const id of Object.keys(conns)) if (id.startsWith(`${key}:`)) delete conns[id]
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

/** The shares of the owner's other nodes, as this node sees them. */
const sharesSeenBy = (s, key) => Object.entries(s.shares).filter(([host]) => host !== key).map(([host, share]) => {
  const id = `${host}:${share.name}`
  const disk = diskOf(host, share.folder, s)
  const conn = s.connections[key]?.[id] ?? null
  const up = reachable(s, host)
  return {
    id, name: share.name, node: COMPUTERS[host].name, nodeOs: COMPUTERS[host].os, reachable: up,
    free: up ? disk.free : null, size: disk.size, nearlyFull: up && disk.free / disk.size < 0.05,
    path: `${SHARED_ROOT}/${share.name}`,
    connection: conn ? conn.state : null,
    waiting: s.pending[key]?.shareId === id ? s.pending[key].state : null,
  }
})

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
        ...share, path: `${SHARED_ROOT}/${share.name}`, disk: disk.label, free: disk.free, size: disk.size, nearlyFull: disk.free / disk.size < 0.05,
        connected: Object.entries(s.connections).filter(([client, conns]) => conns[`${key}:${share.name}`]?.state === 'connected' && reachable(s, client)).map(([client]) => COMPUTERS[client].name),
      }
    }
    return {
      node: c.name, os: c.os, setUp: Boolean(s.setup[key]), sharedRoot: SHARED_ROOT,
      disks: c.disks.map((d) => ({ label: d.label, mount: d.mount, free: s.freeOverride[key]?.[d.mount] ?? d.free, size: d.size })),
      share: mine,
      pending: pending ? { action: pending.action, state: pending.state, shareId: pending.shareId ?? null, folder: pending.share?.folder ?? null, name: pending.share?.name ?? null, command: c.os === 'linux' ? SETUP_COMMAND : null, canceled: Boolean(pending.canceled) } : null,
      others: sharesSeenBy(s, key),
    }
  })
}

/** The card's status line (the extension's server part says it, in English). */
export const cardStatus = (nodeId, N) => {
  const s = status(nodeId, N)
  const connected = s.others.filter((o) => o.connection === 'connected')
  const lost = connected.filter((o) => !o.reachable)
  if (lost.length) return { ready: false, message: `${lost[0].name} on ${lost[0].node} can’t be reached. Agents working in it get errors until it is back.` }
  const parts = []
  if (s.share) parts.push(`Sharing ${s.share.name} with your nodes`)
  if (connected.length === 1) parts.push(`Connected to ${connected[0].name} on ${connected[0].node}`)
  if (connected.length > 1) parts.push(`Connected to ${connected.length} shares`)
  return { ready: true, message: parts.length ? `${parts.join('. ')}.` : 'Not sharing or connected yet.' }
}

// ---------------------------------------------------------------- choosing a folder
const norm = (p, home) => {
  let path = String(p || '').trim()
  if (path === '~' || path.startsWith('~/')) path = home + path.slice(1)
  path = path.replace(/\/+/g, '/')
  if (path.length > 1) path = path.replace(/\/$/, '')
  return path
}
export const checkFolder = (key, folder) => {
  const c = COMPUTERS[key]
  const path = norm(folder, c.home)
  if (!path) return { error: 'Enter the folder to share.' }
  if (!path.startsWith('/')) return { error: 'Enter the full path, starting with /.' }
  const disk = c.disks.find((d) => d.mount === path)
  if (path === SHARED_ROOT || path.startsWith(`${SHARED_ROOT}/`)) return { path, error: `${SHARED_ROOT} is where shared folders appear. Choose another folder.` }
  if (path === '/') return { path, error: '/ is the whole system disk. Choose a folder of your own.' }
  if (disk) return { path, error: `${path} is a whole disk. Choose a folder on it, for example ${path}/shared.` }
  if (SYSTEM.some((root) => path === root || path.startsWith(`${root}/`))) return { path, error: `${path} is a system folder. Choose a folder of your own.` }
  const creds = CREDENTIALS.map((rel) => `${c.home}/${rel}`)
  const inside = creds.find((cred) => path === cred || path.startsWith(`${cred}/`))
  if (inside) return { path, error: `${path} holds keys or passwords. It can’t be shared.` }
  const holds = creds.find((cred) => cred.startsWith(`${path}/`))
  if (holds) return { path, error: `${path} contains your keys and passwords (${holds.replace(`${c.home}/`, '~/')}). Choose a folder inside it that doesn’t.` }
  if (!c.disks.some((d) => d.mount !== '/' && path.startsWith(`${d.mount}/`)) && !path.startsWith(`${c.home}/`)) return { path, error: `${c.name} can’t write to ${path}. Choose a folder in your home folder or on a disk.` }
  const exists = (EXISTING[key] ?? []).includes(path)
  return { path, exists, suggestedName: path.split('/').pop().toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) }
}
const checkName = (s, key, name) => {
  const n = String(name || '').trim()
  if (!n) return 'Enter a name.'
  if (!/^[a-z0-9][a-z0-9_-]{0,39}$/.test(n)) return 'Use lowercase letters, digits, - and _ (up to 40).'
  const taken = Object.entries(s.shares).find(([host, share]) => host !== key && share.name === n)
  if (taken) return `${COMPUTERS[taken[0]].name} already shares a folder named ${n}. Choose another name.`
  return null
}

// ---------------------------------------------------------------- actions (the page calls them)
const ok = (output, delayMs = 250) => ({ status: 200, json: { output }, delayMs })
const refused = (message, code, field = null) => ({ status: 400, json: { code, message, field } })

export const action = (nodeId, N, name, input) => {
  const key = nodeKeyOf(nodeId, N)
  if (!key) return refused('Shared File System is not available on this node.', 'NOT_AVAILABLE')
  if (name === 'status') return ok(status(nodeId, N), 150)
  if (name === 'checkFolder') return ok(checkFolder(key, input?.folder), 120)
  if (name === 'share') {
    const res = change((s) => {
      if (s.shares[key]) return refused('This computer already shares a folder. Stop sharing it first.', 'ALREADY_SHARING')
      const f = checkFolder(key, input?.folder)
      if (f.error) return refused(f.error, 'FOLDER_REFUSED', 'folder')
      const nameError = checkName(s, key, input?.name)
      if (nameError) return refused(nameError, 'NAME_REFUSED', 'name')
      const share = { name: String(input.name).trim(), folder: f.path, disk: diskOf(key, f.path, s).label }
      if (!s.setup[key]) { s.pending[key] = { action: 'share', state: 'waitingSetup', share, kind: COMPUTERS[key].os }; if (COMPUTERS[key].os === 'mac') s.prompt = { nodeKey: key } }
      else s.pending[key] = { action: 'share', state: 'sharing', share, until: now() + 1400 }
      return null
    })
    return res ?? ok(status(nodeId, N), 400)
  }
  if (name === 'connect') {
    change((s) => {
      const id = String(input?.share || '')
      if (!s.setup[key]) { s.pending[key] = { action: 'connect', state: 'waitingSetup', shareId: id, kind: COMPUTERS[key].os }; if (COMPUTERS[key].os === 'mac') s.prompt = { nodeKey: key } }
      else (s.connections[key] ??= {})[id] = { state: 'connecting', until: now() + 1600 }
    })
    return ok(status(nodeId, N), 300)
  }
  if (name === 'tryAgain') {
    change((s) => { const p = s.pending[key]; if (p) { p.canceled = false; if (COMPUTERS[key].os === 'mac') s.prompt = { nodeKey: key } } })
    return ok(status(nodeId, N), 200)
  }
  if (name === 'cancel') { change((s) => { delete s.pending[key]; if (s.prompt?.nodeKey === key) s.prompt = null }); return ok(status(nodeId, N), 150) }
  if (name === 'disconnect') { change((s) => { delete s.connections[key]?.[String(input?.share || '')] }); return ok(status(nodeId, N), 700) }
  if (name === 'stopSharing') { change((s) => { if (s.shares[key]) s.pending[key] = { action: 'stop', state: 'stopping', until: now() + 1200 } }); return ok(status(nodeId, N), 300) }
  return refused(`Unknown action ${name}.`, 'UNKNOWN_ACTION')
}

/** Remove the extension from a node: it stops sharing and disconnects first; the files and the setup stay. */
export const removeFrom = (nodeId, N) => change((s) => {
  const key = nodeKeyOf(nodeId, N)
  if (!key) return
  delete s.shares[key]; delete s.connections[key]; delete s.pending[key]; s.installed[key] = false
  for (const conns of Object.values(s.connections)) for (const id of Object.keys(conns)) if (id.startsWith(`${key}:`)) delete conns[id]
})
export const installedOn = (nodeId, N) => { const key = nodeKeyOf(nodeId, N); return key ? Boolean(readWorld().installed[key]) : false }
export const setInstalled = (nodeId, N) => change((s) => { const key = nodeKeyOf(nodeId, N); if (key) s.installed[key] = true })

// ---------------------------------------------------------------- the actors outside AutoByteus
/** The macOS password window answers (OK with a password, or Cancel). */
export const answerPrompt = (accepted) => change((s) => {
  const key = s.prompt?.nodeKey
  s.prompt = null
  if (!key || !s.pending[key]) return
  if (accepted) { s.setup[key] = true; continueAfterSetup(s, key) } else s.pending[key].canceled = true
})
export const promptOpenFor = () => readWorld().prompt?.nodeKey ?? null
/** The setup command finished in a terminal on that computer. */
export const setupRunOn = (key) => change((s) => { s.setup[key] = true; if (s.pending[key]?.state === 'waitingSetup') continueAfterSetup(s, key) })
export const isSetUp = (key) => Boolean(readWorld().setup[key])

/** The connected shares of this computer's node, for the workspace menu. */
export const connectedShares = (key = 'home') => {
  const s = readWorld()
  return Object.entries(s.connections[key] ?? {}).filter(([, c]) => c.state === 'connected').map(([id]) => {
    const [host, name] = id.split(':')
    return { name, node: COMPUTERS[host]?.name ?? host, path: `${SHARED_ROOT}/${name}`, reachable: reachable(s, host) }
  })
}
