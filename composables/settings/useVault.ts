import { computed, reactive, ref } from 'vue'
import { useLocalization } from '~/composables/useLocalization'
import {
  KEYRINGS, TEST_KEYRINGS, addressProblem, wholeAccessKey, askVault, boundNode, loadWorld, onWorldChange, saveWorld,
  type AccessKey, type Auth, type Problem, type OtherSecret, type Right, type SecretOwner, type VaultKey, type VaultNode,
} from '~/prototype/vault/vaultWorld'

// vault-settings-779 (design): what Settings → Vault, Agent Runtimes and the failed-turn card read about this window's node. One
// shared state per window; the simulated nodes underneath are in prototype/vault/vaultWorld.ts.

export type KeyForm = { label?: string; value?: string; baseUrl?: string; servingConfig?: string }
export type ConnectProblem = Problem | 'INVALID' | 'UNENCRYPTED' | 'KEY_INCOMPLETE'
export interface KeyringView {
  keys: VaultKey[]
  /** The key this node uses now. */
  inUse: string | null
  /** Connected only: the vault's own choice, and whether this node chose for itself. */
  vaultInUse: string | null
  ownChoice: boolean
  /** This node's own choice is gone from the vault (its label, when known). */
  choiceRemoved: { label: string | null } | null
  /** The access key does not cover it. */
  notIncluded: boolean
  /** The vault's keys are not known now. */
  unknown: boolean
}

const state = reactive({ world: null as ReturnType<typeof loadWorld> | null, busy: false, checking: false, bound: 'mac' as ReturnType<typeof boundNode> })
let timer: ReturnType<typeof setInterval> | null = null
const pause = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms))
const toast = ref<{ type: 'success' | 'error'; message: string } | null>(null)
let toastTimer: ReturnType<typeof setTimeout> | null = null

const start = () => {
  state.bound = boundNode()
  state.world ??= loadWorld()
  if (timer || typeof window === 'undefined') return
  onWorldChange(() => { state.world = loadWorld() })
  // The connected node asks again by itself, so a vault node that comes back is seen without a click.
  timer = setInterval(() => {
    const world = state.world!
    if (world.recoversAt && Date.now() > world.recoversAt) { world.recoversAt = null; world.reachable = true; saveWorld(world) }
    touch()
  }, 1000)
}
const node = computed<VaultNode>(() => state.world!.nodes[state.bound])
const answer = computed(() => node.value.connection ? askVault(state.world!, node.value.connection.address, node.value.connection.token) : null)
/** Another computer at the address of an existing connection counts as not reachable (C6). */
const problem = computed<Exclude<Problem, 'WRONG_NODE'> | null>(() => answer.value && 'problem' in answer.value ? answer.value.problem === 'WRONG_NODE' ? 'UNREACHABLE' : answer.value.problem : null)
/** A good answer is remembered (name, time); a refusal drops what the node held. */
const touch = () => {
  const connection = node.value.connection
  if (!connection || !answer.value) return
  if (!('problem' in answer.value)) {
    const fresh = !connection.lastReachedAt || Date.now() - Date.parse(connection.lastReachedAt) > 20_000
    if (fresh || !connection.held || connection.nodeName !== answer.value.node.name) { Object.assign(connection, { nodeName: answer.value.node.name, held: true, lastReachedAt: new Date().toISOString() }); saveWorld(state.world!) }
  } else if (answer.value.problem !== 'UNREACHABLE' && connection.held) { connection.held = false; saveWorld(state.world!) }
}

export function useVault() {
  const { t, resolvedLocale } = useLocalization()
  start()
  const connection = computed(() => node.value.connection)
  const connected = computed(() => connection.value !== null)
  /** The vault node, when it answers; while it is not reachable the last list is still shown (held in memory). */
  const vaultNode = computed(() => !connected.value ? null
    : answer.value && !('problem' in answer.value) ? answer.value.node
      : problem.value === 'UNREACHABLE' && connection.value!.held ? state.world!.nodes.mac : null)
  const access = computed(() => {
    if (!connected.value) return null
    if (answer.value && !('problem' in answer.value)) return { right: answer.value.right, range: answer.value.range }
    const known = vaultNode.value?.accessKeys.find((key) => key.token === connection.value!.token)
    return known ? { right: known.right, range: known.keyrings } : null
  })
  const vaultName = computed(() => connection.value?.nodeName || connection.value?.address || '')
  /** Keys can be added, changed and removed here now. */
  const canManage = computed(() => !connected.value || (problem.value === null && access.value?.right === 'manage'))
  const testKeysShown = computed(() => node.value.testKeys || TEST_KEYRINGS.some((id) => node.value.keyrings[id]?.keys.length || vaultNode.value?.keyrings[id]?.keys.length))
  const keyringIds = computed(() => [...KEYRINGS, ...(testKeysShown.value ? TEST_KEYRINGS : [])])
  const included = (id: string) => !access.value || access.value.range === 'all' || access.value.range.includes(id)

  const view = (id: string): KeyringView => {
    const empty = { keys: [], inUse: null, vaultInUse: null, ownChoice: false, choiceRemoved: null, notIncluded: false, unknown: false }
    if (!connected.value) { const own = node.value.keyrings[id]; return { ...empty, keys: own?.keys ?? [], inUse: own?.inUse ?? null } }
    if (!vaultNode.value) return { ...empty, unknown: true }
    if (!included(id)) return { ...empty, notIncluded: true }
    const ring = vaultNode.value.keyrings[id]
    const choice = connection.value!.choices[id]
    const exists = choice ? ring?.keys.some((key) => key.id === choice.id) ?? false : false
    return {
      ...empty, keys: ring?.keys ?? [], vaultInUse: ring?.inUse ?? null, ownChoice: Boolean(choice),
      inUse: choice ? (exists ? choice.id : null) : ring?.inUse ?? null, choiceRemoved: choice && !exists ? { label: choice.label } : null,
    }
  }
  const keyInUse = (id: string) => { const ring = view(id); return ring.keys.find((key) => key.id === ring.inUse) ?? null }

  const keyringName = (id: string): string => t(`settings.vault.keyring.${id}`)
  const sameLabel = (a: string, b: string) => a.trim().toLowerCase().replace(/\s+/g, ' ') === b.trim().toLowerCase().replace(/\s+/g, ' ')

  const notify = (message: string, type: 'success' | 'error' = 'success') => {
    if (toastTimer) clearTimeout(toastTimer)
    toast.value = { type, message }; toastTimer = setTimeout(() => { toast.value = null }, 6000)
  }
  /** One change: the node works on it, then the new state is there. A refused one leaves everything as it was. */
  const change = async (apply: () => void): Promise<boolean> => {
    if (state.busy) return false
    state.busy = true; await pause()
    try {
      if (state.world!.seed === 'save_fails') { notify(t('settings.vault.saveFailed'), 'error'); return false }
      apply(); saveWorld(state.world!); return true
    } finally { state.busy = false }
  }
  const target = () => (connected.value ? vaultNode.value! : node.value).keyrings
  const labelTaken = (id: string, label: string, except?: string, rings = target()) => rings[id]?.keys.some((key) => key.id !== except && sameLabel(key.label, label)) ?? false
  const newId = () => `k${(state.world!.serial += 1).toString(36)}${Math.random().toString(16).slice(2, 10)}`
  const extra = (form: KeyForm) => ({ ...(form.baseUrl ? { baseUrl: form.baseUrl.trim() } : {}), ...(form.servingConfig ? { servingConfig: form.servingConfig.trim() } : {}) })
  const put = (rings: Record<string, { inUse: string | null; keys: VaultKey[] }>, id: string, form: KeyForm) => {
    const key: VaultKey = { id: newId(), label: form.label!.trim(), addedAt: new Date().toISOString(), ...extra(form) }
    const ring = (rings[id] ??= { inUse: null, keys: [] })
    // Only a keyring without any key puts its first one in use.
    if (!ring.keys.length) ring.inUse = key.id
    ring.keys.push(key); return key
  }
  const addKey = (id: string, form: KeyForm) => change(() => {
    put(target(), id, form)
    if (id.startsWith('GEMINI_')) node.value.geminiMode ??= id
    if (['SERPER', 'SERPAPI', 'VERTEX_AI_SEARCH'].includes(id)) node.value.searchService ??= id
  })
  /** Same key, new content: it keeps its place and "in use". Without a new value the saved one stays, and so does the date. */
  const editKey = (id: string, keyId: string, form: KeyForm) => change(() => {
    const key = target()[id]!.keys.find((entry) => entry.id === keyId)!
    Object.assign(key, { label: form.label!.trim(), ...extra(form), ...(form.value?.trim() ? { addedAt: new Date().toISOString() } : {}) })
  })
  /** Does not lock the page: the click that ends the renaming (Use, Remove) still works. */
  const renameKey = async (id: string, keyId: string, label: string): Promise<boolean> => {
    await pause(150)
    if (state.world!.seed === 'save_fails') { notify(t('settings.vault.saveFailed'), 'error'); return false }
    const key = target()[id]?.keys.find((entry) => entry.id === keyId); if (!key) return false
    key.label = label; saveWorld(state.world!); return true
  }
  /** Qwen's address and key are tried before they are saved (DEC-020). Stand-ins: no answer at nowhere.example.com, a refused key `wrong`. */
  const testQwen = async (form: KeyForm): Promise<'address' | 'key' | null> => {
    state.busy = true; await pause(1300); state.busy = false
    return /\/\/nowhere\.example\.com/i.test(form.baseUrl ?? '') ? 'address' : form.value?.trim() === 'wrong' ? 'key' : null
  }
  /**
   * A new value for one of the node's other secrets. GitHub and a custom provider are asked first; applications and MCP servers are
   * not. Gives the reason when it is refused; the saved value then stays. Stand-ins: `wrong` is refused, `offline` gets no answer.
   */
  const saveSecret = async (owner: SecretOwner, entry: OtherSecret, value: string): Promise<{ saved: boolean; refused?: string }> => {
    const typed = value.trim()
    if (owner.kind === 'integration' || owner.kind === 'custom') {
      state.busy = true; await pause(1300); state.busy = false
      if (typed === 'wrong') return { saved: false, refused: t(`settings.vault.other.refused.${owner.kind}`, { name: owner.name }) }
      if (typed === 'offline') return { saved: false, refused: t(`settings.vault.other.noAnswer.${owner.kind}`, { name: owner.name, address: owner.address ? new URL(owner.address).host : '' }) }
    }
    return { saved: await change(() => { node.value.other.find((one) => one.kind === owner.kind && one.ownerId === owner.ownerId)!.secrets.find((one) => one.field === entry.field)!.state = 'set' }) }
  }
  const dropKey = (rings: ReturnType<typeof target>, id: string, keyId: string) => {
    const ring = rings[id]; if (!ring) return
    ring.keys = ring.keys.filter((key) => key.id !== keyId)
    if (ring.inUse === keyId) ring.inUse = null
    if (!ring.keys.length) delete rings[id]
  }
  const removeKey = (id: string, keyId: string) => change(() => dropKey(target(), id, keyId))
  /** `node`: this node only (connected). `vault`: the vault's choice, which this node then follows again. */
  const useKey = (id: string, keyId: string, where: 'node' | 'vault') => change(() => {
    const key = target()[id]?.keys.find((entry) => entry.id === keyId); if (!key) return
    if (where === 'node') connection.value!.choices[id] = { id: keyId, label: key.label }
    else { target()[id]!.inUse = keyId; if (connection.value) delete connection.value.choices[id] }
  })
  const followVault = (id: string) => change(() => { delete connection.value!.choices[id] })

  const setGeminiMode = (mode: string) => change(() => { node.value.geminiMode = mode })
  const saveVertexProject = (project: string, location: string) => change(() => { node.value.vertexProject = { project, location }; node.value.geminiMode ??= 'VERTEX_PROJECT' })
  const setSearchService = (id: string) => change(() => { node.value.searchService = id })
  const setAuth = (runtime: string, auth: Auth) => change(() => { node.value.auth[runtime] = auth })

  const setSharing = (on: boolean) => change(() => { node.value.sharing = on })
  const createAccessKey = async (input: Pick<AccessKey, 'name' | 'right' | 'keyrings'>): Promise<string | null> => {
    const bytes = Array.from({ length: 43 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789-_'[Math.floor(Math.random() * 58)]).join('')
    const token = `vak_${bytes}.${node.value.mark}`
    return await change(() => { node.value.accessKeys.push({ ...input, id: newId(), createdAt: new Date().toISOString(), token }) }) ? token : null
  }
  const revokeAccessKey = (id: string) => change(() => { node.value.accessKeys = node.value.accessKeys.filter((key) => key.id !== id) })

  /** A node without a Gemini mode or a web-search service takes the one that has a key in use, when there is exactly one (DEC-018). */
  const takeOnlyOption = () => {
    const only = (ids: string[]) => { const usable = ids.filter((id) => view(id).inUse); return usable.length === 1 ? usable[0]! : null }
    node.value.geminiMode ??= only(['GEMINI_AI_STUDIO', 'GEMINI_VERTEX_EXPRESS'])
    node.value.searchService ??= only(['SERPER', 'SERPAPI', 'VERTEX_AI_SEARCH'])
  }
  /** Checks address and access key first; a refusal changes nothing. An empty access key keeps the saved one. */
  const connect = async (address: string, token: string): Promise<ConnectProblem | null> => {
    const invalid = addressProblem(address); if (invalid) return invalid
    if (token.trim() && !wholeAccessKey(token.trim())) return 'KEY_INCOMPLETE'
    state.checking = true; await pause(1100); state.checking = false
    const secret = token.trim() || connection.value?.token || ''
    const result = askVault(state.world!, address, secret)
    if ('problem' in result) return result.problem
    const same = connection.value?.nodeName === result.node.name
    node.value.connection = { address: address.trim().replace(/\/+$/, ''), nodeName: result.node.name, token: secret, choices: same ? connection.value!.choices : {}, lastReachedAt: new Date().toISOString(), held: true }
    takeOnlyOption()
    saveWorld(state.world!); return null
  }
  const disconnect = () => change(() => { node.value.connection = null })
  const checkAgain = async () => { state.checking = true; await pause(900); state.checking = false; touch() }

  const copyToVault = async (entries: { id: string; keyId: string; label: string }[]) => change(() => {
    for (const entry of entries) { const key = node.value.keyrings[entry.id]!.keys.find((own) => own.id === entry.keyId)!; put(vaultNode.value!.keyrings, entry.id, { ...key, label: entry.label }) }
  })
  const removeOwnKey = (id: string, keyId: string) => change(() => dropKey(node.value.keyrings, id, keyId))

  const dateText = (iso: string) => new Intl.DateTimeFormat(String(resolvedLocale.value || 'en'), { dateStyle: 'medium' }).format(new Date(iso))
  const timeText = (iso: string | number) => new Intl.DateTimeFormat(String(resolvedLocale.value || 'en'), { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso))

  const names = (ids: string[]) => ids.map(keyringName).join(String(resolvedLocale.value).startsWith('zh') ? '、' : ', ')

  return {
    t, names, node, connection, connected, problem, vaultNode, access, vaultName, canManage, keyringIds, testKeysShown, included, view, keyInUse, keyringName, labelTaken, toast, notify,
    busy: computed(() => state.busy), checking: computed(() => state.checking),
    addKey, editKey, renameKey, testQwen, saveSecret, removeKey, useKey, followVault, setGeminiMode, saveVertexProject, setSearchService, setAuth,
    setSharing, createAccessKey, revokeAccessKey, connect, disconnect, checkAgain, copyToVault, removeOwnKey, dateText, timeText,
  }
}
export type { Right }
