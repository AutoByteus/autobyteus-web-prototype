// voice-input-providers-853 (design): what each node's Voice Input 2.0.0 answers, scripted. No server, download or
// network: only the results the settings page and the card show. The data shapes are the validated contract's (C-4 and
// C-5 as of SR-004): `status` is `{ready, state, reason: {code, …}, message}`.
//
// The state of every node is kept in localStorage, so a second window (another node, in its own tab) sees what this
// computer shares: its address and key. Starting states: `localStorage['autobyteus.prototype.voice']` =
// '' (this computer, ready) · fresh · downloading · download_failed · sharing · port_in_use · server_stopped · openai ·
// unreachable · key_refused · no_build. Changing the value starts over.

const STATE_KEY = 'autobyteus.prototype.voiceWorld.sr004'
const SEED_KEY = 'autobyteus.prototype.voice'
export const VOICE_VERSION = '2.0.0'
export const RUNTIME_VERSION = '0.4.0'
const MODEL_ID = 'whisper-small-mlx'

// Invented values: the design world's home computer, a server of the owner's own, and keys that open nothing.
const THIS_ADDRESSES = ['100.88.10.10', '192.168.2.10']
const LINUX_BOX_ADDRESSES = ['100.88.30.30', '192.168.2.50']
const addressesOf = (nodeId) => (nodeId.startsWith('srv_l1nux') ? LINUX_BOX_ADDRESSES : THIS_ADDRESSES)
const PORTS = [50817, 52344, 49731, 53126]
const KEYS = [
  'q3JtNf8dWm2LxC7vRb0KpZ1sYhEa4Uo9TgXiQ6cVnMk',
  'Hd5yPr1sKw8nQa3TzXc6VbLm0JfGe2Ui7OoYtR4lEsA',
  'Zm9uKc2aXe7WqLp4RsDf1GhJk6VbNt3YyUi8OoPa5Td',
]
const OPENAI_KEY = 'sk-example-7Hq2mXb4Vn9TzKc1LpRw5YdGs8AeFj3U'

const PREPARE_MS = 9000
const LOADING_MS = 4500
const CHECK_MS = 1400
const RESTART_MS = 3500

export const VOICE_MESSAGES = {
  choose: 'Choose where recordings are transcribed.',
  enterServer: 'Enter the address of a transcription server.',
  stopped: 'The transcription server stopped: RuntimeError: out of memory.',
  here: 'Recordings are transcribed on this node.',
  goTo: (host) => `Recordings go to ${host}.`,
  preparing: 'Downloading the transcription server and speech model, about 1.8 GB. This happens once and takes a few minutes.',
  loading: 'Getting ready: the speech model is loading.',
  checking: (host) => `Checking ${host}…`,
  unreachable: (host) => `The transcription server at ${host} cannot be reached.`,
  refused: 'The transcription server refused the key.',
  downloadFailed: 'The download did not finish: the connection was lost.',
  portInUse: (port) => `The transcription server could not start: port ${port} is in use by another program.`,
  publicHttp: 'Plain http is only for private network addresses: use https.',
}

const now = () => Date.now()
const readSeed = () => { try { return globalThis.localStorage?.getItem(SEED_KEY) || '' } catch { return '' } }

let memory = null
const readAll = () => {
  const seed = readSeed()
  try {
    const stored = JSON.parse(globalThis.localStorage?.getItem(STATE_KEY) || 'null')
    if (stored && stored.seed === seed) return stored
  } catch { /* start over */ }
  if (memory && memory.seed === seed) return memory
  return { seed, nodes: {} }
}
const writeAll = (all) => {
  memory = all
  try { globalThis.localStorage?.setItem(STATE_KEY, JSON.stringify(all)) } catch { /* this tab only */ }
}

const hostOfUrl = (url) => { try { return new URL(url).host } catch { return url } }

/** One moment of the contract's status table: readiness, the reason's code with its fields, and the English message. */
const moment = (state, ready, code, message, fields = {}) => ({ ready, state, reason: { code, ...fields }, message })
const downloadFailed = () => moment('notReady', false, 'prepare-failed', VOICE_MESSAGES.downloadFailed)
const serverStopped = () => moment('notReady', false, 'server-stopped', VOICE_MESSAGES.stopped)
const portInUse = (port) => moment('notReady', false, 'port-in-use', VOICE_MESSAGES.portInUse(port), { port })

/** This computer's node (the embedded node) in each starting state; every other node starts with nothing set up. */
const initialNode = (seed, isThisComputer) => {
  const node = { installed: null, language: 'auto', provider: null, prepared: null, job: null, failure: null, check: null, keys: 0, ports: 0 }
  if (!isThisComputer) return node
  const prepared = { runtimeVersion: RUNTIME_VERSION, modelId: MODEL_ID }
  const thisComputer = { kind: 'this-computer', sharing: null }
  switch (seed) {
    case 'fresh':
    case 'no_build': return node
    case 'downloading': return { ...node, provider: thisComputer, job: { phase: 'preparing', until: now() + 3_600_000 } }
    case 'download_failed': return { ...node, provider: thisComputer, failure: downloadFailed() }
    case 'sharing': return { ...node, prepared, provider: { kind: 'this-computer', sharing: { port: PORTS[0], apiKey: KEYS[0] } }, ports: 1, keys: 1 }
    case 'port_in_use': return { ...node, prepared, provider: { kind: 'this-computer', sharing: { port: PORTS[0], apiKey: KEYS[0] } }, failure: portInUse(PORTS[0]), ports: 1, keys: 1 }
    // It ended again within 10 minutes of being restarted once by itself (contract C-4).
    case 'server_stopped': return { ...node, prepared, provider: { kind: 'this-computer', sharing: { port: PORTS[0], apiKey: KEYS[0] } }, failure: serverStopped(), ports: 1, keys: 1 }
    case 'openai': return { ...node, prepared, provider: { kind: 'endpoint', url: 'https://api.openai.com', apiKey: OPENAI_KEY, model: 'gpt-4o-mini-transcribe' } }
    case 'unreachable': return { ...node, prepared, provider: { kind: 'endpoint', url: 'http://192.168.2.25:8000', apiKey: null, model: 'Systran/faster-whisper-small' } }
    case 'key_refused': return { ...node, prepared, provider: { kind: 'endpoint', url: 'https://api.openai.com', apiKey: 'sk-example-replaced-key', model: 'gpt-4o-mini-transcribe' } }
    default: return { ...node, prepared, provider: thisComputer }
  }
}

/**
 * @param nodeId the node whose Voice Input answers
 * @param facts `isThisComputer`: the desktop's own node; `platform`: its `<os>-<cpu>`
 */
export const voiceNode = (nodeId, facts) => {
  const seed = readSeed()
  const all = readAll()
  if (!all.nodes[nodeId]) {
    all.nodes[nodeId] = initialNode(seed, facts.isThisComputer)
    writeAll(all)
  }
  const state = all.nodes[nodeId]
  const save = () => writeAll(all)
  const available = facts.platform !== 'linux-arm64'

  // ---------------------------------------------------------------- what a saved endpoint answers
  const checkEndpoint = (provider) => {
    const unreachable = (host) => moment('notReady', false, 'unreachable', VOICE_MESSAGES.unreachable(host), { host })
    const refused = moment('notReady', false, 'key-refused', VOICE_MESSAGES.refused)
    let url
    try { url = new URL(provider.url) } catch { return unreachable(provider.url) }
    const host = url.host
    const good = moment('ready', true, 'ready-server', VOICE_MESSAGES.goTo(host), { host })
    if (url.hostname === 'api.openai.com' || url.hostname === 'api.groq.com') {
      return provider.apiKey && /^(sk-|gsk_)/.test(provider.apiKey) && provider.apiKey !== 'sk-example-replaced-key' ? good : refused
    }
    if (host === '192.168.2.25:8000' && seed !== 'unreachable') return good
    // Another node of this simulated network sharing its server: its addresses and the port it shares.
    const latest = readAll()
    for (const [otherId, other] of Object.entries(latest.nodes)) {
      const sharing = other.provider?.kind === 'this-computer' ? other.provider.sharing : null
      if (otherId === nodeId || !sharing || other.failure) continue
      const hosts = [...addressesOf(otherId), ...(addressesOf(otherId) === THIS_ADDRESSES ? ['host.docker.internal'] : [])].map((address) => `${address}:${sharing.port}`)
      if (hosts.includes(host)) return provider.apiKey === sharing.apiKey ? good : refused
    }
    return unreachable(host)
  }

  // ---------------------------------------------------------------- time passing: a download, a load or a check ends
  const settle = () => {
    let changed = false
    while (state.job && now() >= state.job.until) {
      const { phase } = state.job
      state.job = null
      changed = true
      if (phase === 'preparing') {
        state.prepared = { runtimeVersion: RUNTIME_VERSION, modelId: MODEL_ID }
        state.job = { phase: 'loading', until: now() + LOADING_MS }
      } else if (phase === 'checking' && state.provider?.kind === 'endpoint') {
        state.check = { at: now(), ...checkEndpoint(state.provider) }
      }
    }
    // A saved endpoint is checked again when its last check is older than 30 s (contract C-4; shorter here).
    if (!state.job && state.provider?.kind === 'endpoint' && (!state.check || now() - state.check.at > 6000)) {
      state.check = { at: now(), ...checkEndpoint(state.provider) }
      changed = true
    }
    if (changed) save()
  }

  const status = () => {
    settle()
    const provider = state.provider
    if (!provider) {
      return available
        ? moment('notReady', false, 'none-chosen', VOICE_MESSAGES.choose)
        : moment('notReady', false, 'enter-server', VOICE_MESSAGES.enterServer)
    }
    if (state.failure) return state.failure
    if (state.job?.phase === 'preparing') return moment('gettingReady', false, 'preparing', VOICE_MESSAGES.preparing)
    if (provider.kind === 'this-computer') {
      return state.job
        ? moment('gettingReady', true, 'loading', VOICE_MESSAGES.loading)
        : moment('ready', true, 'ready-here', VOICE_MESSAGES.here)
    }
    if (state.job?.phase === 'checking') {
      const host = hostOfUrl(provider.url)
      return moment('gettingReady', false, 'checking', VOICE_MESSAGES.checking(host), { host })
    }
    const { at, ...checked } = state.check
    return checked
  }

  const view = () => {
    const current = status()
    const provider = state.provider
    const restarting = state.job?.phase === 'restarting'
    return {
      language: state.language,
      provider: !provider ? null : provider.kind === 'this-computer'
        ? {
            kind: 'this-computer',
            sharing: provider.sharing
              ? { port: restarting ? 0 : provider.sharing.port, addresses: restarting ? [] : addressesOf(nodeId).map((address) => `http://${address}:${provider.sharing.port}`) }
              : null,
          }
        : { kind: 'endpoint', url: provider.url, hasApiKey: Boolean(provider.apiKey), model: provider.model },
      thisComputer: { available, prepared: state.prepared },
      status: current,
    }
  }

  // ---------------------------------------------------------------- the owner's actions
  const normalize = (url) => String(url ?? '').trim().replace(/\/+$/, '').replace(/\/v1$/, '')
  const privateHost = (hostname) => hostname === 'localhost' || hostname === 'host.docker.internal' || /\.(local|ts\.net)$/.test(hostname)
    || /^(127\.|10\.|192\.168\.|169\.254\.)/.test(hostname) || /^172\.(1[6-9]|2\d|3[01])\./.test(hostname)
    || /^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\./.test(hostname)
  const startThisComputer = () => {
    state.failure = null
    state.check = null
    state.job = state.prepared ? { phase: 'loading', until: now() + LOADING_MS } : { phase: 'preparing', until: now() + PREPARE_MS }
  }
  const restart = () => {
    state.failure = null
    state.job = { phase: 'restarting', until: now() + RESTART_MS }
  }

  const action = (name, input) => {
    settle()
    switch (name) {
      case 'getSettings': return { output: view() }
      case 'setLanguage': {
        if (!['auto', 'en', 'zh'].includes(input?.language)) return { error: 'The language must be auto, en or zh.' }
        state.language = input.language
        save()
        return { output: view() }
      }
      case 'setProvider': {
        if (input?.kind === 'this-computer') {
          if (!available) return { error: 'This node has no build of the transcription server.' }
          // Already in use: what other computers use (port and key) stays. Only a failed preparation or start is tried
          // again; while it starts or listens, nothing happens.
          if (state.provider?.kind === 'this-computer' && !state.failure) return { output: view() }
          state.provider = { kind: 'this-computer', sharing: state.provider?.kind === 'this-computer' ? state.provider.sharing : null }
          startThisComputer()
          save()
          return { output: view() }
        }
        let url
        try { url = new URL(normalize(input?.url)) } catch { return { error: 'Enter an address that starts with https:// or http://.' } }
        if (url.protocol !== 'https:' && url.protocol !== 'http:') return { error: 'Enter an address that starts with https:// or http://.' }
        if (url.protocol === 'http:' && !privateHost(url.hostname)) return { error: VOICE_MESSAGES.publicHttp }
        const saved = state.provider?.kind === 'endpoint' ? state.provider : null
        // With no key sent, the saved one stays only for the same scheme, host and port.
        const sameOrigin = Boolean(saved) && new URL(saved.url).origin === url.origin
        const apiKey = input.apiKey === undefined ? (sameOrigin ? saved.apiKey : null) : (input.apiKey || null)
        state.provider = { kind: 'endpoint', url: normalize(input.url), apiKey, model: input.model ? String(input.model).trim() : null }
        state.failure = null
        state.check = null
        state.job = { phase: 'checking', until: now() + CHECK_MS }
        save()
        return { output: view() }
      }
      case 'setSharing': {
        if (state.provider?.kind !== 'this-computer') return { error: 'Only this node’s server can be shared.' }
        state.provider.sharing = input?.on
          ? { port: PORTS[state.ports++ % PORTS.length], apiKey: KEYS[state.keys++ % KEYS.length] }
          : null
        restart()
        save()
        return { output: view() }
      }
      case 'newApiKey': {
        if (!state.provider?.sharing) return { error: 'Other computers are not allowed.' }
        state.provider.sharing.apiKey = KEYS[state.keys++ % KEYS.length]
        restart()
        save()
        return { output: view() }
      }
      case 'revealApiKey': {
        const apiKey = state.provider?.kind === 'endpoint' ? state.provider.apiKey : state.provider?.sharing?.apiKey
        return apiKey ? { output: { apiKey } } : { error: 'There is no key.' }
      }
      default: return { error: null }
    }
  }

  return {
    state,
    action,
    status,
    /** The node's lifecycle of the extension (its record is the extension manager's; kept so a reload keeps it). */
    setInstalled(installed) { state.installed = installed; save() },
    /** Turned on again: this computer's server starts anew, also after a failure. */
    started() { if (state.provider?.kind === 'this-computer') { startThisComputer(); save() } },
    /** Remove deletes the settings, the key and what was downloaded. */
    removed() { Object.assign(state, initialNode('', false), { installed: false }); save() },
  }
}
