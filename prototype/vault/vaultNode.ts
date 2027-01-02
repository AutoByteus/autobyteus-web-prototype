// token-area-baseline-refresh-687 (source c13b29eb61): this window's node as Settings → Key Vault asks it. The page, its store and
// its API client are the source's own files; this module answers their `/rest/vault…` requests, and the GraphQL reads of the active
// Gemini mode and web-search service, from the simulated nodes of vaultWorld.ts. Nothing is contacted and no typed key is kept.
//
// Stand-ins for what a real service would say: the key `wrong` is refused, `offline` gets no answer, and nothing answers at
// `//nowhere.example.com`. The starting states (`autobyteus.prototype.vault`) are listed in prototype-scenarios.md.
import { removeOrganization, setBudget, spendSeed, vaultSpendingOf } from '~/prototype/spend/spendWorld'
import { hasSpend, vaultKeyringId, vaultOption, type KeyForm, type KeyVaultView, type Sharing, type VaultKeyring } from '~/types/keyVault'
import {
  addressProblem, askVault, boundNode, loadWorld, saveWorld, wholeAccessKey, type Keyring, type Problem, type VaultNode, type World,
} from './vaultWorld'

type Answer = { status: number; json: unknown; delayMs: number }
const SEARCH = ['SERPER', 'SERPAPI', 'VERTEX_AI_SEARCH']
const STATE_OF = { UNREACHABLE: 'NOT_REACHABLE', WRONG_NODE: 'NOT_REACHABLE', REFUSED: 'ACCESS_KEY_REFUSED', SHARING_OFF: 'SHARING_OFF' } as const

/** Failed first reads, per page load: `autobyteus.prototype.vault` = read_fails, sharing_fails or others_fail. */
const reads: Record<string, number> = {}
const readFails = (world: World, seed: string, times: number) => world.seed === seed && (reads[seed] = (reads[seed] ?? 0) + 1) <= times

const plain = (value: string) => value.replace(/\s+/g, '').toLowerCase()
const now = () => new Date().toISOString()
const newId = (world: World) => `k${(world.serial += 1).toString(36)}${Math.random().toString(16).slice(2, 10)}`

class Refused extends Error { constructor(readonly status: number, readonly body: Record<string, unknown>) { super(String(body.code)) } }

const ringOf = (option: string, ring: Keyring | undefined): VaultKeyring => ({
  id: vaultKeyringId(option), inUse: ring?.inUse ?? null, organizations: ring?.organizations ?? [],
})

const hasKey = (ring: Keyring | undefined) => ring?.organizations.some((entry) => entry.key) ?? false

/** What the node knows of the vault it uses: a good answer is remembered; a refusal drops what it held. */
const reach = (world: World, node: VaultNode): { problem: Problem | null; vault: VaultNode | null } => {
  const connection = node.connection!
  if (world.recoversAt && Date.now() > world.recoversAt) { world.recoversAt = null; world.reachable = true }
  const answer = askVault(world, connection.address, connection.token)
  if ('problem' in answer) {
    if (answer.problem === 'REFUSED' || answer.problem === 'SHARING_OFF') Object.assign(connection, { held: false, lastReachedAt: null })
    return { problem: answer.problem, vault: connection.held ? world.nodes.mac : null }
  }
  answer.key.lastUse = { node: node.name, at: now() }
  Object.assign(connection, { nodeName: answer.node.name, held: true, lastReachedAt: now() })
  return { problem: null, vault: answer.node }
}
const ringsOf = (node: VaultNode, vault: VaultNode | null): VaultKeyring[] => {
  const rings = Object.entries(vault?.keyrings ?? {}).map(([option, ring]) => ({ ...ringOf(option, ring), choice: node.connection!.organizationChoices[option]?.id ?? null }))
  for (const [option, choice] of Object.entries(node.connection!.organizationChoices)) if (!vault?.keyrings[option]) rings.push({ ...ringOf(option, undefined), choice: choice.id })
  return rings
}
const viewOf = (world: World, node: VaultNode): KeyVaultView => {
  const testKeys = (rings: VaultKeyring[]) => node.testKeys || rings.some((ring) => ring.id.startsWith('test.') && ring.organizations.length > 0)
  if (!node.readable) return { vault: { kind: 'own', state: 'UNAVAILABLE' }, keyrings: [], showTestKeys: node.testKeys }
  if (!node.connection) {
    const keyrings = Object.entries(node.keyrings).map(([option, ring]) => ringOf(option, ring))
    return { vault: { kind: 'own', state: 'READY' }, keyrings, showTestKeys: testKeys(keyrings) }
  }
  const { problem, vault } = reach(world, node)
  const keyrings = ringsOf(node, vault)
  const unused = problem ? [] : Object.keys(node.keyrings).filter((option) => hasKey(node.keyrings[option]) && !hasKey(vault?.keyrings[option]))
  return {
    vault: {
      kind: 'connected', name: node.connection.nodeName ?? '', address: node.connection.address, state: problem ? STATE_OF[problem] : 'READY',
      lastReachedAt: node.connection.lastReachedAt, ownKeysUnused: unused.map(vaultKeyringId),
    },
    keyrings, showTestKeys: testKeys(keyrings),
  }
}
const sharingOf = (node: VaultNode): Sharing => ({
  sharing: node.sharing, addresses: node.addresses, noOtherComputersReason: node.noOtherComputers,
  accessKeys: node.accessKeys.map(({ token: _token, ...record }) => record),
})

const labelTaken = (ring: Keyring | undefined, label: string, except?: string) => ring?.organizations.some((entry) => entry.id !== except && plain(entry.label) === plain(label)) ?? false
/** Qwen's address and key are tried before they are saved. */
const tryQwen = (form: KeyForm) => {
  if (/\/\/nowhere\.example\.com/i.test(form.baseUrl ?? '')) throw new Refused(422, { code: 'QWEN_ADDRESS_NO_ANSWER' })
  if (form.value?.trim() === 'wrong') throw new Refused(422, { code: 'QWEN_KEY_REFUSED' })
}
const extra = (form: KeyForm) => ({ ...(form.baseUrl ? { baseUrl: form.baseUrl } : {}), ...(form.servingConfig ? { servingConfig: form.servingConfig } : {}) })

/** The first key entered puts its organization in use, when none is and no other one has a key; and its option or service, when none is active. */
const useFirstKey = (node: VaultNode, option: string, id: string) => {
  const ring = node.keyrings[option]!
  if (!ring.inUse && !ring.organizations.some((entry) => entry.key && entry.id !== id)) ring.inUse = id
  if (ring.inUse && option.startsWith('GEMINI_')) node.geminiMode ??= option
  if (ring.inUse && SEARCH.includes(option)) node.searchService ??= option
}
const changeOrganizations = (world: World, node: VaultNode, method: string, option: string, organizationId: string | undefined, part: 'inUse' | 'key' | null, form: KeyForm & { organizationId?: string }): VaultKeyring => {
  if (part === 'inUse') {
    if (!node.connection) { node.keyrings[option]!.inUse = form.organizationId!; return ringOf(option, node.keyrings[option]) }
    const { vault } = reach(world, node)
    const ring = vault?.keyrings[option]
    const organization = ring?.organizations.find((entry) => entry.id === form.organizationId)
    if (!ring || !organization) throw new Refused(404, { code: 'ORGANIZATION_NOT_FOUND' })
    // The one the other node uses itself means "as there", so this node follows its changes again.
    if (ring.inUse === organization.id) delete node.connection.organizationChoices[option]
    else node.connection.organizationChoices[option] = { id: organization.id, label: organization.label }
    return ringsOf(node, vault).find((entry) => entry.id === vaultKeyringId(option))!
  }
  if (node.connection) throw new Refused(409, { code: 'VAULT_IS_ANOTHER_NODES' })
  const ring = node.keyrings[option]
  if (form.label !== undefined && labelTaken(ring, form.label, organizationId)) throw new Refused(409, { code: 'VAULT_LABEL_TAKEN', field: 'label' })
  if (option === 'QWEN' && method !== 'DELETE' && (form.value || form.baseUrl)) tryQwen(form)
  if (method === 'POST') {
    const organization = { id: newId(world), label: form.label ?? '', key: { addedAt: now(), ...extra(form) } }
    const target = (node.keyrings[option] ??= { inUse: null, organizations: [] })
    target.organizations.push(organization)
    useFirstKey(node, option, organization.id)
  } else if (method === 'PATCH') {
    const organization = ring?.organizations.find((entry) => entry.id === organizationId)
    if (!organization) throw new Refused(404, { code: 'ORGANIZATION_NOT_FOUND' })
    if (form.label !== undefined) organization.label = form.label
    // Without a new value the saved one stays, and so does its date.
    if (form.value) { organization.key = { ...organization.key, ...extra(form), addedAt: now() }; useFirstKey(node, option, organization.id) }
    else if (organization.key) Object.assign(organization.key, extra(form))
  } else if (part === 'key') {
    // Only the key goes: label, budget, spending and "in use" stay.
    const organization = ring?.organizations.find((entry) => entry.id === organizationId)
    if (organization) organization.key = null
  } else if (ring) {
    const gone = ring.organizations.find((entry) => entry.id === organizationId)
    if (gone) removeOrganization(gone.id, option)
    ring.organizations = ring.organizations.filter((entry) => entry.id !== organizationId)
    if (ring.inUse === organizationId) ring.inUse = null
    if (!ring.organizations.length) delete node.keyrings[option]
  }
  return ringOf(option, node.keyrings[option])
}

/** Address and access key are checked first; a refusal changes nothing. An empty access key keeps the saved one. */
const connect = (world: World, node: VaultNode, address: string, accessKey: string): KeyVaultView => {
  const refuse = (reason: string) => new Refused(422, { code: 'VAULT_CONNECT_FAILED', reason })
  const invalid = addressProblem(address); if (invalid) throw refuse(invalid)
  const token = accessKey || node.connection?.token || ''
  if (!wholeAccessKey(token)) throw refuse('KEY_INCOMPLETE')
  const result = askVault(world, address, token)
  if ('problem' in result) throw refuse(result.problem)
  const kept = Object.entries(node.connection?.organizationChoices ?? {}).filter(([option, choice]) => result.node.keyrings[option]?.organizations.some((entry) => entry.id === choice.id))
  node.connection = { address: address.replace(/\/+$/, ''), nodeName: result.node.name, token, organizationChoices: Object.fromEntries(kept), lastReachedAt: now(), held: true }
  // A node without a Gemini mode or a web-search service takes the one that has a key in use, when there is exactly one.
  const rings = ringsOf(node, result.node)
  const only = (options: string[]) => { const usable = options.filter((option) => rings.some((ring) => ring.id === vaultKeyringId(option) && ring.organizations.some((entry) => entry.key && entry.id === (ring.choice ?? ring.inUse)))); return usable.length === 1 ? usable[0]! : null }
  node.geminiMode ??= only(['GEMINI_AI_STUDIO', 'GEMINI_VERTEX_EXPRESS'])
  node.searchService ??= only(SEARCH)
  return viewOf(world, node)
}

const randomPart = () => Array.from({ length: 43 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789-_'[Math.floor(Math.random() * 58)]).join('')

const route = (world: World, method: string, path: string, body: Record<string, any>): { json: unknown; delayMs: number } => {
  const node = world.nodes[boundNode()]
  const [area, id, part, organizationId, more] = path.split('/').filter(Boolean).map(decodeURIComponent)
  const slow = world.seed === 'slow'
  const read = (json: () => unknown, delayMs = 60) => ({ json: json(), delayMs: slow ? 4000 : delayMs })
  if (!area) {
    if (readFails(world, 'read_fails', 1)) throw new Refused(503, { code: 'VAULT_UNAVAILABLE' })
    // A vault that can't be read answers slowly, so Retry shows that it is checking.
    return read(() => viewOf(world, node), world.seed === 'unreadable' ? 900 : 60)
  }
  if (area === 'connection' && id === 'check') return read(() => viewOf(world, node), 900)
  if (method === 'GET' && area === 'others') {
    if (readFails(world, 'others_fail', 1)) throw new Refused(503, { code: 'VAULT_UNAVAILABLE' })
    return read(() => ({ owners: node.other }))
  }
  if (method === 'GET' && area === 'sharing') {
    // The page reads this once when it opens and again when the Sharing tab opens.
    if (readFails(world, 'sharing_fails', 2)) throw new Refused(503, { code: 'VAULT_UNAVAILABLE' })
    return read(() => sharingOf(node))
  }
  if (method === 'GET' && area === 'spend') {
    if (spendSeed() === 'unavailable') throw new Refused(503, { code: 'SPEND_UNAVAILABLE' })
    const organizations = viewOf(world, node).keyrings.filter((ring) => hasSpend(vaultOption(ring.id)!)).flatMap((ring) => ring.organizations.map(({ id: organization, label }) => ({ id: organization, keyring: ring.id, label })))
    return { json: vaultSpendingOf(node.id, organizations), delayMs: spendSeed() === 'slow' ? 6000 : 120 }
  }
  if (world.seed === 'save_fails') throw new Refused(500, { code: 'SAVE_FAILED' })
  if (area === 'connection') {
    if (method === 'DELETE') { node.connection = null; return { json: viewOf(world, node), delayMs: 350 } }
    return { json: connect(world, node, String(body.address ?? '').trim(), String(body.accessKey ?? '').trim()), delayMs: 1100 }
  }
  if (area === 'others') {
    const owner = node.other.find((entry) => entry.kind === body.kind && entry.ownerId === body.ownerId)
    // GitHub is asked first; applications and MCP servers are not.
    if (owner?.kind === 'integration' && body.value === 'wrong') throw new Refused(422, { code: 'TOKEN_REJECTED' })
    if (owner?.kind === 'integration' && body.value === 'offline') throw new Refused(422, { code: 'TOKEN_CHECK_FAILED' })
    const secret = owner?.secrets.find((entry) => entry.field === body.field)
    if (!secret) throw new Refused(404, { code: 'SECRET_NOT_FOUND' })
    secret.state = 'set'
    return { json: { owners: node.other }, delayMs: owner!.kind === 'integration' ? 1300 : 350 }
  }
  if (area === 'sharing' && !id) { node.sharing = Boolean(body.sharing); return { json: sharingOf(node), delayMs: 350 } }
  if (area === 'sharing') {
    const taken = (name: string, except?: string) => node.accessKeys.some((key) => key.id !== except && plain(key.name) === plain(name))
    if (method === 'POST') {
      const record = { id: newId(world), name: String(body.name), createdAt: now(), lastUse: null }
      const token = `vak_${randomPart()}.${node.mark}`
      node.accessKeys.push({ ...record, token })
      return { json: { accessKey: token, record }, delayMs: 350 }
    }
    if (method === 'PATCH') {
      if (taken(String(body.name), part)) throw new Refused(409, { code: 'VAULT_LABEL_TAKEN', field: 'name' })
      const key = node.accessKeys.find((entry) => entry.id === part); if (key) key.name = String(body.name)
    } else node.accessKeys = node.accessKeys.filter((entry) => entry.id !== part)
    return { json: sharingOf(node).accessKeys, delayMs: method === 'PATCH' ? 150 : 350 }
  }
  const option = vaultOption(id ?? '')
  if (area !== 'keyrings' || !option) throw new Refused(404, { code: 'ORGANIZATION_NOT_FOUND' })
  if (more === 'budget') {
    const budget = body.budgetUsd === null ? null : { budgetUsd: Number(body.budgetUsd), stopWhenLeftUsd: Number(body.stopWhenLeftUsd) }
    const refused = setBudget(node.id, organizationId!, budget, body.month ? String(body.month) : undefined)
    if (refused) throw new Refused(422, { code: refused })
    return { json: {}, delayMs: 350 }
  }
  const tested = option === 'QWEN' && Boolean(body.value || body.baseUrl)
  const renamed = method === 'PATCH' && !body.value && !body.baseUrl && !body.servingConfig
  return { json: changeOrganizations(world, node, method, option, organizationId, part === 'in-use' ? 'inUse' : more === 'key' ? 'key' : null, body), delayMs: tested ? 1300 : renamed ? 150 : 350 }
}

/** The node's answer to a request under `/rest/vault`, or null for any other address. */
export const vaultRestAnswer = (method: string, pathname: string, body: Record<string, any> | null): Answer | null => {
  const path = /\/rest\/vault(\/.*)?$/.exec(pathname)
  if (!path) return null
  const world = loadWorld()
  try {
    const { json, delayMs } = route(world, method, path[1] ?? '', body ?? {})
    saveWorld(world)
    return { status: 200, json: JSON.parse(JSON.stringify(json)), delayMs: world.seed === 'slow' && method !== 'GET' ? 2500 : delayMs }
  } catch (error) {
    if (!(error instanceof Refused)) throw error
    // Address and access key are read before anything is asked; the rest takes as long as a good answer.
    const delayMs = ['INVALID', 'UNENCRYPTED', 'KEY_INCOMPLETE'].includes(String(error.body.reason)) ? 60 : path[1] === '/connection' ? 1100 : /QWEN|TOKEN/.test(String(error.body.code)) ? 1300 : 350
    return { status: error.status, json: error.body, delayMs }
  }
}

/** The active Gemini mode, its project and the web-search service, which the page reads and changes through GraphQL. */
const geminiSetup = (node: VaultNode) => ({
  __typename: 'GeminiSetupStateObject', activeMode: node.geminiMode?.replace(/^GEMINI_/, '') ?? null,
  aiStudioConfigured: hasKey(node.keyrings.GEMINI_AI_STUDIO), vertexExpressConfigured: hasKey(node.keyrings.GEMINI_VERTEX_EXPRESS),
  vertexProject: node.vertexProject && { __typename: 'GeminiVertexProjectObject', ...node.vertexProject },
})
export const vaultGraphqlAnswer = (name: string, variables: Record<string, any>): any => {
  const world = loadWorld()
  const node = world.nodes[boundNode()]
  const changed = (key: string) => {
    if (world.seed === 'save_fails') return { __projectError: { message: 'The change could not be saved on this node.' } }
    saveWorld(world)
    return { [key]: { __typename: 'GeminiConfigurationCommandResult', setup: geminiSetup(node), credentialSetting: { __typename: 'ProviderCredentialSettingObject', provider: { __typename: 'CatalogProviderObject', id: 'GEMINI', name: 'Gemini', providerType: 'GEMINI', isCustom: false, baseUrl: null, catalogMode: 'STATIC' }, apiKeyConfigured: true } } }
  }
  switch (name) {
    case 'GetGeminiSetupConfig': return { getGeminiSetupConfig: geminiSetup(node) }
    case 'ActiveSearchProvider': return { activeSearchProvider: node.searchService?.toLowerCase() ?? null }
    case 'UseGeminiMode': node.geminiMode = variables.mode === 'VERTEX_PROJECT' ? variables.mode : `GEMINI_${variables.mode}`; return changed('useGeminiMode')
    case 'SaveGeminiVertexProject':
      node.vertexProject = { project: variables.project, location: variables.location }
      if (variables.activateAfterSave) node.geminiMode = 'VERTEX_PROJECT'
      return changed('saveGeminiVertexProject')
    case 'UseSearchProvider': {
      if (world.seed === 'save_fails') return changed('')
      node.searchService = String(variables.provider).toUpperCase(); saveWorld(world)
      return { useSearchProvider: variables.provider }
    }
    default: return undefined
  }
}

/** The organization whose key this window's node uses for one provider, and why there is no key: Settings → Agent Runtimes shows it. */
export const vaultKeyInUse = (option: string): { label: string | null; problem: { problem: string; keyring: string; label: string | null; vaultName: string; vaultAddress: string | null } | null; relayed: boolean } => {
  const world = loadWorld()
  const node = world.nodes[boundNode()]
  const view = viewOf(world, node)
  const ring = view.keyrings.find((entry) => entry.id === vaultKeyringId(option))
  const organization = ring?.organizations.find((entry) => entry.id === (ring.choice ?? ring.inUse))
  const label = organization?.key ? organization.label : null
  const connection = view.vault.kind === 'connected' ? view.vault : null
  const reason = connection && connection.state !== 'READY' && !connection.lastReachedAt ? connection.state === 'NOT_REACHABLE' ? 'VAULT_NOT_REACHABLE' : connection.state : organization ? 'KEY_REMOVED' : 'NO_KEY_IN_USE'
  return {
    label, relayed: Boolean(node.relayed),
    problem: label ? null : { problem: reason, keyring: vaultKeyringId(option), label: organization?.label ?? null, vaultName: connection?.name || connection?.address || '', vaultAddress: connection?.address ?? null },
  }
}
