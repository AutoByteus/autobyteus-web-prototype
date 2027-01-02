// vault-settings-779 (design): the vaults of three simulated nodes, so one journey can be walked across their windows (Nodes →
// Open): this computer shares its keys, the Docker node connects with an address and an access key. Kept in localStorage, so every
// window sees the same nodes. A typed key's value is never kept. Every name, label, address, date and key is invented.
//
// Starting state (hidden seed, localStorage `autobyteus.prototype.vault`; a new value resets the nodes): see SEEDS below and
// prototype-scenarios.md. It runs on the records and refusals of the engineering data contract (C1 to C4, C10, C11).

export type NodeId = 'mac' | 'docker' | 'linux'
export interface VaultKey { /** null on a key saved before labelled keys came: its day is not known. */ addedAt: string | null; baseUrl?: string; servingConfig?: string }
/** spend-budgets-937: who pays. Its key can be removed or exchanged; it stays. */
export interface Organization { id: string; label: string; key: VaultKey | null }
export interface Keyring { inUse: string | null; organizations: Organization[] }
export type Keyrings = Record<string, Keyring>
/** `token` stands in for the hash of the real record. */
/** `lastUse`: the last node that used it, under the name it gives itself (C3). */
export interface AccessKey { id: string; name: string; createdAt: string; token: string; lastUse: { node: string; at: string } | null }
/** WRONG_NODE: another computer answers at the address; found out before the access key is sent (C6). */
export type Problem = 'WRONG_NODE' | 'UNREACHABLE' | 'REFUSED' | 'SHARING_OFF'
export interface Connection { address: string; nodeName: string | null; token: string; organizationChoices: Record<string, { id: string; label: string | null }>; lastReachedAt: string | null; held: boolean }
/** `field`: the owner's own name of it. `label`: as the owner names it; null for an owner's one unnamed secret. */
export interface OtherSecret { field: string; label: string | null; state: 'set' | 'not-set'; /** An application can't start without it. */ required: boolean }
export interface SecretOwner { kind: 'mcp-server' | 'application' | 'integration' | 'custom' | 'claude-sign-in'; ownerId: string; name: string; /** A custom provider's. */ address?: string; secrets: OtherSecret[] }
export interface VaultNode {
  id: NodeId; name: string; readable: boolean; keyrings: Keyrings
  geminiMode: string | null; vertexProject: { project: string; location: string } | null; searchService: string | null
  sharing: boolean; accessKeys: AccessKey[]; connection: Connection | null
  addresses: { address: string; reach: 'docker-same-computer' | 'same-computer' | 'local-network' | 'private-network' | 'https' }[]
  /** Stands in for the part of its access keys by which a connecting node recognises it. */
  mark: string
  noOtherComputers: 'NO_NETWORK' | 'CONTAINER_CANNOT_TELL' | null
  /** Its runtimes' sign-ins come from a relay node. */
  relayed?: boolean
  other: SecretOwner[]; testKeys: boolean
}
export interface World { form: number; seed: string; serial: number; reachable: boolean; recoversAt: number | null; nodes: Record<NodeId, VaultNode> }

export const KEYRINGS = ['ANTHROPIC', 'DEEPSEEK', 'GEMINI_AI_STUDIO', 'GEMINI_VERTEX_EXPRESS', 'GLM', 'GROK', 'KIMI', 'LMSTUDIO', 'MINIMAX', 'MISTRAL', 'OPENAI', 'QWEN', 'SERPER', 'SERPAPI', 'VERTEX_AI_SEARCH']
export const TEST_KEYRINGS = ['TEST_GITHUB', 'TEST_TAVILY']

const SEED_KEY = 'autobyteus.prototype.vault'
const WORLD_KEY = 'autobyteus.prototype.vaultWorld'
/** Raise it when the nodes get other fields: a browser's older nodes are then made anew. */
const FORM = 11
export const SEEDS = ['in_use', 'key_removed', 'three_keys', 'after_update', 'several', 'none', 'no_key_in_use', 'sharing', 'sharing_this_computer_only', 'unreadable', 'test_keys', 'save_fails',
  'connected', 'connected_key_removed', 'own_choice', 'own_choice_removed', 'unreachable', 'unreachable_after_restart', 'unreachable_recovers', 'refused', 'sharing_off',
  'connected_choose', 'relayed', 'claude_sign_in', 'slow', 'read_fails', 'sharing_fails', 'others_fail']

const day = (iso: string) => `${iso}T09:30:00.000Z`
let made = 0
const ring = (inUse: number | null, ...keys: [string, string | null, Partial<VaultKey>?][]): Keyring => {
  const list = keys.map(([label, date, more]): Organization => ({ id: `${label.toLowerCase().replace(/[^a-z]/g, '').slice(0, 6)}${made += 1}${(date ?? '').replace(/-/g, '').slice(4)}`, label, key: { addedAt: date && day(date), ...more } }))
  return { inUse: inUse === null ? null : list[inUse]!.id, organizations: list }
}
const QWEN_INTL = 'https://qwen-intl.example.invalid/compatible-mode/v1'
const QWEN_PLAN = 'https://team-plan.example.invalid/compatible-mode/v1'
const SERVING = 'projects/sample-project/locations/global/collections/default_collection/engines/sample-search/servingConfigs/default_search'

const one = (): Keyrings => ({
  ANTHROPIC: ring(0, ['Default', null]), DEEPSEEK: ring(0, ['Default', null]),
  GEMINI_AI_STUDIO: ring(0, ['Default', null]), OPENAI: ring(0, ['Default', null]), SERPER: ring(0, ['Default', null]),
})
const several = (): Keyrings => ({
  ANTHROPIC: ring(1, ['Default', null], ['Work', '2026-12-16'], ['robin@example.com', '2026-12-17']),
  DEEPSEEK: ring(0, ['Default', null]),
  GEMINI_AI_STUDIO: ring(0, ['Default', null], ['Work', '2026-12-16']), GEMINI_VERTEX_EXPRESS: ring(0, ['Work', '2026-12-16']),
  OPENAI: ring(0, ['Work', '2026-12-16'], ['Personal', '2026-12-17']),
  QWEN: ring(0, ['International', '2026-12-15', { baseUrl: QWEN_INTL }], ['Team plan', '2026-12-16', { baseUrl: QWEN_PLAN }]),
  SERPER: ring(0, ['Default', null]), VERTEX_AI_SEARCH: ring(0, ['Work', '2026-12-16', { servingConfig: SERVING }]),
})
/** token-area-687: a node in use for a while, with a company's organization and a private one (what each spent: prototype/spend/spendWorld.ts). Older than the day spend is counted from. */
const inUse = (): Keyrings => ({
  ANTHROPIC: ring(0, ['Company', '2026-09-08'], ['Private', '2026-09-21']),
  DEEPSEEK: ring(0, ['Company', '2026-09-08'], ['Private', '2026-09-21']),
  GEMINI_AI_STUDIO: ring(0, ['Default', null]), KIMI: ring(0, ['Default', '2026-09-28']),
  OPENAI: ring(0, ['Company', '2026-09-08'], ['Private', '2026-09-21']),
  SERPER: ring(0, ['Default', null]),
})
const secret = (field: string, label: string | null, state: OtherSecret['state'] = 'set', required = false): OtherSecret => ({ field, label, state, required })
/** The applications are the ones of prototype/applications/applicationsWorld.mjs, with their secret settings. */
const OTHER: SecretOwner[] = [
  { kind: 'mcp-server', ownerId: 'harbor-notes', name: 'harbor-notes', secrets: [secret('env:HARBOR_NOTES_TOKEN', 'HARBOR_NOTES_TOKEN'), secret('env:HARBOR_NOTES_SIGNING_SECRET', 'HARBOR_NOTES_SIGNING_SECRET')] },
  { kind: 'mcp-server', ownerId: 'tide-calendar', name: 'tide-calendar', secrets: [secret('header:Authorization', 'Authorization')] },
  { kind: 'application', ownerId: 'signal-desk', name: 'Signal Desk', secrets: [secret('apiKey', 'Desk API key', 'set', true), secret('archiveKey', 'Archive key (optional)', 'not-set')] },
  { kind: 'application', ownerId: 'tide-planner', name: 'Tide Planner', secrets: [secret('serviceToken', 'Service token', 'not-set', true)] },
  { kind: 'integration', ownerId: 'github', name: 'GitHub', secrets: [secret('token', null)] },
]
/** Invented, in the real form: vak_, 43 characters, a dot, 43 characters. */
const part = (text: string) => text.padEnd(43, '-0')
const MARKS = { mac: part('maple-mac-sample-mark'), docker: part('docker-node-sample-mark'), linux: part('linux-box-sample-mark') }
const sampleToken = (name: string) => `vak_${part(`sample-${name}`)}.${MARKS.mac}`
const TOKENS = { docker: sampleToken('docker-node'), tests: sampleToken('tests'), linux: sampleToken('linux-box') }
const accessKey = (id: string, name: string, date: string, token: string, lastUse: AccessKey['lastUse'] = null): AccessKey => ({ id, name, createdAt: day(date), token, lastUse })

const createWorld = (seed: string): World => {
  const mac: VaultNode = {
    id: 'mac', name: 'Maple Mac', readable: true, keyrings: one(), geminiMode: 'GEMINI_AI_STUDIO', vertexProject: null, searchService: 'SERPER',
    sharing: false, accessKeys: [], connection: null, noOtherComputers: null, other: OTHER, testKeys: false, mark: MARKS.mac,
    addresses: [{ address: 'https://host.docker.internal:29695', reach: 'docker-same-computer' }, { address: 'https://192.168.1.20:29695', reach: 'local-network' }, { address: 'https://100.88.12.34:29695', reach: 'private-network' }],
  }
  const docker: VaultNode = {
    id: 'docker', name: '7c19e2ab40d5', readable: true, keyrings: {}, geminiMode: null, vertexProject: null, searchService: null,
    sharing: false, accessKeys: [], connection: null, noOtherComputers: 'CONTAINER_CANNOT_TELL', other: [], testKeys: false, mark: MARKS.docker,
    addresses: [{ address: 'https://host.docker.internal:8001', reach: 'docker-same-computer' }, { address: 'https://localhost:8001', reach: 'same-computer' }],
  }
  const linux: VaultNode = {
    id: 'linux', name: 'linux-box', readable: true, keyrings: { ANTHROPIC: ring(0, ['Default', null]) }, geminiMode: null, vertexProject: null, searchService: null,
    sharing: false, accessKeys: [], connection: null, noOtherComputers: null, other: [], testKeys: false, mark: MARKS.linux,
    addresses: [{ address: 'https://192.168.1.60:29695', reach: 'local-network' }, { address: 'https://100.88.12.60:29695', reach: 'private-network' }],
  }
  const world: World = { form: FORM, seed, serial: 1, reachable: true, recoversAt: null, nodes: { mac, docker, linux } }
  const share = () => {
    mac.keyrings = several(); mac.vertexProject = { project: 'sample-project', location: 'europe-west4' }; mac.sharing = true
    mac.accessKeys = [accessKey('ak-1', 'Docker node', '2026-12-18', TOKENS.docker, { node: docker.name, at: day('2026-12-20') }), accessKey('ak-2', 'Access key 2', '2026-12-18', TOKENS.linux, { node: linux.name, at: day('2026-12-19') }), accessKey('ak-3', 'Access key 3', '2026-12-19', TOKENS.tests)]
  }
  const connect = (more: Partial<Connection> = {}) => {
    docker.keyrings = { ANTHROPIC: ring(0, ['Default', null]), KIMI: ring(0, ['Default', null]), OPENAI: ring(0, ['Work', '2026-12-13']) }
    docker.geminiMode = 'GEMINI_AI_STUDIO'; docker.searchService = 'SERPER'
    docker.connection = { address: 'https://host.docker.internal:29695', nodeName: mac.name, token: TOKENS.docker, organizationChoices: {}, lastReachedAt: new Date().toISOString(), held: true, ...more }
  }
  const organization = (label: string) => mac.keyrings.ANTHROPIC!.organizations.find(entry => entry.label === label)!
  switch (seed) {
    case 'in_use': mac.keyrings = inUse(); break
    case 'key_removed': mac.keyrings = inUse(); organization('Company').key = null; break
    case 'connected_key_removed': share(); connect(); organization('Work').key = null; break
    case 'three_keys': mac.keyrings = { ANTHROPIC: ring(0, ['Company', '2026-09-08'], ['Private', '2026-09-21']), OPENAI: ring(0, ['Default', '2026-09-08']) }; mac.geminiMode = null; mac.searchService = null; break
    case 'several': mac.keyrings = several(); mac.vertexProject = { project: 'sample-project', location: 'europe-west4' }; break
    case 'none': mac.keyrings = {}; mac.geminiMode = null; mac.searchService = null; mac.other = []; break
    case 'no_key_in_use': mac.keyrings = several(); mac.keyrings.ANTHROPIC!.inUse = null; break
    case 'unreadable': mac.readable = false; break
    case 'test_keys': mac.testKeys = true; mac.keyrings = { ...several(), TEST_GITHUB: ring(0, ['Default', '2026-12-18']) }; break
    case 'sharing': share(); break
    case 'sharing_this_computer_only': share(); mac.addresses = mac.addresses.slice(0, 1); mac.noOtherComputers = 'NO_NETWORK'; break
    case 'connected': share(); connect(); break
    case 'connected_choose': share(); connect(); docker.geminiMode = null; docker.searchService = null; break
    case 'relayed': docker.relayed = true; break
    case 'claude_sign_in': mac.other = [...OTHER, { kind: 'claude-sign-in', ownerId: 'claude', name: 'Claude', secrets: [secret('loginToken', null)] }]; break
    case 'own_choice': share(); connect(); docker.connection!.organizationChoices.ANTHROPIC = { id: organization('robin@example.com').id, label: 'robin@example.com' }; break
    case 'own_choice_removed': share(); connect(); docker.connection!.organizationChoices.ANTHROPIC = { id: 'removed', label: 'Freelance' }; break
    case 'unreachable': case 'unreachable_recovers': share(); connect({ lastReachedAt: new Date(Date.now() - 25 * 60_000).toISOString() }); world.reachable = false; if (seed === 'unreachable_recovers') world.recoversAt = Date.now() + 8000; break
    case 'unreachable_after_restart': share(); connect({ lastReachedAt: null, held: false }); world.reachable = false; break
    case 'refused': share(); connect({ token: sampleToken('revoked') }); break
    case 'sharing_off': share(); connect(); mac.sharing = false; break
  }
  return world
}

const read = (key: string) => { try { return localStorage.getItem(key) } catch { return null } }
/** `autobyteus.prototype.vault`; without one the node is in use for a while (token-area-687). `after_update`: one "Default" key per provider. */
const seedOf = () => {
  const seed = read(SEED_KEY) || ''
  if (SEEDS.includes(seed)) return seed
  // Two spend examples need their own keys (prototype/spend/spendWorld.ts).
  const spend = read('autobyteus.prototype.spend')
  return spend === 'three_keys' ? 'three_keys' : spend === 'subscriptions_only' ? 'none' : 'in_use'
}
export const loadWorld = (): World => {
  try { const world = JSON.parse(read(WORLD_KEY) || 'null') as World | null; if (world?.form === FORM && world.seed === seedOf()) return world } catch { /* start anew */ }
  const world = createWorld(seedOf()); saveWorld(world); return world
}
export const saveWorld = (world: World) => { try { localStorage.setItem(WORLD_KEY, JSON.stringify(world)) } catch { /* memory only */ } }
/** The node of this window (the same keys the other simulated pages read). */
export const boundNode = (): NodeId => read('autobyteus.prototype.context') !== 'electron_external' ? 'mac' : read('autobyteus.prototype.windowEntry') === 'remote-linux-box' ? 'linux' : 'docker'

/** C6's transport rule: only https, wherever the other node is. */
export const addressProblem = (value: string): 'INVALID' | 'UNENCRYPTED' | null => {
  let url: URL
  try { url = new URL(value.trim()) } catch { return 'INVALID' }
  if (!/^https?:$/.test(url.protocol) || !url.hostname) return 'INVALID'
  return url.protocol === 'https:' ? null : 'UNENCRYPTED'
}
export const wholeAccessKey = (token: string) => /^vak_[\w-]{43}\.[\w-]{43}$/.test(token)
/** Which simulated node answers at an address. */
export const nodeAt = (world: World, address: string): VaultNode | null => {
  const value = address.trim().replace(/\/+$/, '')
  return Object.values(world.nodes).find(node => node.addresses.some(entry => entry.address === value)) ?? null
}
/** The sharing node's answer to an access key. */
export const askVault = (world: World, address: string, token: string): { problem: Problem } | { node: VaultNode; key: AccessKey } => {
  const node = nodeAt(world, address)
  if (!node || (node.id === 'mac' && !world.reachable)) return { problem: 'UNREACHABLE' }
  if (token.split('.')[1] !== node.mark) return { problem: 'WRONG_NODE' }
  const key = node.accessKeys.find(entry => entry.token === token)
  if (!key) return { problem: 'REFUSED' }
  return node.sharing ? { node, key } : { problem: 'SHARING_OFF' }
}

// The pages where these secrets are set up show the same state, once the Key Vault page was open (before that they start as they always do).
const keptOwners = (): SecretOwner[] => {
  try { const world = JSON.parse(read(WORLD_KEY) || 'null') as World | null; return world?.form === FORM && world.seed === seedOf() ? world.nodes[boundNode()].other : [] } catch { return [] }
}
type Rows = Record<string, Record<string, { secret?: string }>>
const eachApplicationSecret = (owners: SecretOwner[], rows: Rows, act: (secret: OtherSecret, row: { secret?: string }) => void) => {
  for (const owner of owners) if (owner.kind === 'application') for (const entry of owner.secrets) { const row = rows[owner.ownerId]?.[entry.field]; if (row) act(entry, row) }
}
export const vaultIntoApplications = (rows: Rows) => eachApplicationSecret(keptOwners(), rows, (entry, row) => { if (row.secret !== 'UNAVAILABLE') row.secret = entry.state === 'set' ? 'SET' : 'NOT_SET' })
export const applicationsIntoVault = (rows: Rows) => {
  if (!keptOwners().length) return
  const world = loadWorld(); eachApplicationSecret(world.nodes[boundNode()].other, rows, (entry, row) => { if (row.secret !== 'UNAVAILABLE') entry.state = row.secret === 'SET' ? 'set' : 'not-set' }); saveWorld(world)
}
export const vaultHasIntegration = (id: string) => keptOwners().some((owner) => owner.kind === 'integration' && owner.ownerId === id)
/** The MCP servers of the Others tab, as the MCP Servers page lists them. */
export const vaultServers = () => keptOwners().filter((owner) => owner.kind === 'mcp-server').map((owner) => {
  const values = (prefix: string) => Object.fromEntries(owner.secrets.filter((entry) => entry.field.startsWith(prefix)).map((entry) => [entry.label, '••••••••']))
  const common = { serverId: owner.ownerId, enabled: true, toolNamePrefix: null }
  return owner.secrets.some((entry) => entry.field.startsWith('env:'))
    ? { __typename: 'StdioMcpServerConfig', ...common, transportType: 'STDIO', command: 'mock-adapter', args: [owner.ownerId], env: values('env:'), cwd: null }
    : { __typename: 'StreamableHttpMcpServerConfig', ...common, transportType: 'STREAMABLE_HTTP', url: `https://${owner.ownerId}.example.com/mcp`, token: null, headers: values('header:') }
})
