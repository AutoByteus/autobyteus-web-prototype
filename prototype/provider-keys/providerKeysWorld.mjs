// vault-settings-baseline-refresh-779 (source 84956db129): the node's answers to Settings → Key Vault's providers, as one small in-memory
// state per caller: the providers, their models and custom providers. (Keys, the Gemini mode and web search: prototype/vault/vaultNode.ts.)
// The baseline (utils/apolloClient.ts) and the disposable comparison node both answer from here. Nothing is contacted and no key
// is kept: a save only remembers that the provider has one. Provider names are the app's own; every model, address and count is
// invented.
//
// Starting states (hidden seed, localStorage `autobyteus.prototype.providerKeys`):
//   populated (default) · none (no keys, no custom provider) · partial (Ollama answers in part, LM Studio shows its last models)
//   load_fails (the first read fails; Retry works) · save_fails (every save, test, reload and removal fails)
//   slow (the first reads take 4 s, changes 2.5 s)

export const PROVIDER_KEYS_SEED_KEY = 'autobyteus.prototype.providerKeys'
const SEEDS = new Set(['populated', 'none', 'partial', 'load_fails', 'save_fails', 'slow'])
const QUERIES = ['GetProviderCredentialSettings', 'GetProviderModelCatalogSnapshots', 'GetGeminiSetupConfig', 'ActiveSearchProvider']
const MUTATIONS = ['ReplaceCustomProviderKey', 'EnsureProviderModelCatalog', 'ReloadProviderModelCatalog', 'ProbeCustomProvider',
  'CreateCustomProvider', 'DeleteCustomProvider', 'SaveGeminiVertexProject', 'UseGeminiMode', 'UseSearchProvider']
const OPERATIONS = new Set([...QUERIES, ...MUTATIONS])
export const isProviderKeysOperation = (name) => OPERATIONS.has(name)

const NAMES = { OPENAI: 'OpenAI', ANTHROPIC: 'Anthropic', MISTRAL: 'Mistral', GEMINI: 'Gemini', OLLAMA: 'Ollama', DEEPSEEK: 'DeepSeek', GROK: 'Grok', KIMI: 'Kimi', QWEN: 'Qwen', LMSTUDIO: 'LM Studio', GLM: 'GLM', MINIMAX: 'MiniMax' }
const DISCOVERED = new Set(['OLLAMA', 'LMSTUDIO'])
const builtIn = (id) => ({ __typename: 'CatalogProviderObject', id, name: NAMES[id], providerType: id, isCustom: false, baseUrl: null, catalogMode: DISCOVERED.has(id) ? 'DISCOVERED' : 'STATIC' })
const custom = (id, name, baseUrl) => ({ __typename: 'CatalogProviderObject', id, name, providerType: 'OPENAI_COMPATIBLE', isCustom: true, baseUrl, catalogMode: 'DISCOVERED' })

const MODELS = {
  OPENAI: { llm: ['sample-o-large', 'sample-o-mini', 'sample-o-reasoning'], audio: ['sample-o-voice'], image: ['sample-o-image'] },
  ANTHROPIC: { llm: ['sample-a-large', 'sample-a-medium', 'sample-a-small'] },
  MISTRAL: { llm: ['sample-m-large'] },
  GEMINI: { llm: ['sample-g-pro', 'sample-g-flash'], audio: ['sample-g-voice'], image: ['sample-g-image'], video: ['sample-g-video'] },
  DEEPSEEK: { llm: ['sample-d-chat', 'sample-d-reasoner'] },
  GROK: { llm: ['sample-x-large'] },
  KIMI: { llm: ['sample-k-long-context'] },
  QWEN: { llm: ['sample-q-max', 'sample-q-plus'] },
  GLM: { llm: ['sample-z-large'] },
  MINIMAX: { llm: ['sample-n-text'], audio: ['sample-n-voice'] },
}
const LOCAL_MODELS = { OLLAMA: ['sample-local-8b:latest', 'sample-local-coder:14b'], LMSTUDIO: ['sample-studio-7b'] }
const GATEWAY_MODELS = ['gateway/sample-large', 'gateway/sample-small']

const modelOf = (provider) => (id) => ({
  __typename: 'ModelDetail', modelIdentifier: id, name: id, description: null, value: id, canonicalName: id,
  providerId: provider.id, providerName: provider.name, providerType: provider.providerType, runtime: provider.catalogMode === 'DISCOVERED' ? 'openai_compatible' : 'api',
  hostUrl: provider.baseUrl, configSchema: null, maxContextTokens: 128000, activeContextTokens: 128000, maxInputTokens: null, maxOutputTokens: null,
  metadataProvenance: null, selectionPresentation: { __typename: 'ModelSelectionPresentation', recommended: false },
})
const sourceOf = (state, count) => ({
  __typename: 'ModelSourceStatusObject', state, modelCount: count, successfulUnitCount: state === 'READY' || state === 'PARTIAL' ? 1 : 0,
  failedUnitCount: state === 'PARTIAL' || state === 'ERROR' || state === 'STALE_ERROR' ? 1 : 0, safeMessage: state === 'ERROR' || state === 'STALE_ERROR' ? 'MODEL_SOURCE_UNAVAILABLE' : null,
})

/** One caller's node: what it holds about providers. */
export const createProviderKeysWorld = (seed) => {
  const name = SEEDS.has(seed) ? seed : 'populated'
  const none = name === 'none'
  const providers = Object.keys(NAMES).map(builtIn)
  if (!none) providers.push(custom('custom-team-gateway', 'Team Gateway', 'https://gateway.example.invalid/v1'))
  return {
    seed: name, reads: 0, serial: 0, providers,
    configured: new Set(none ? [] : ['ANTHROPIC', 'DEEPSEEK', 'GEMINI', 'OPENAI', 'custom-team-gateway']),
    // Local servers and custom endpoints are asked for their models when the provider is opened.
    discovered: name === 'partial'
      ? { OLLAMA: { state: 'PARTIAL', models: LOCAL_MODELS.OLLAMA }, LMSTUDIO: { state: 'STALE_ERROR', models: LOCAL_MODELS.LMSTUDIO }, 'custom-team-gateway': { state: 'READY', models: GATEWAY_MODELS } }
      : { OLLAMA: { state: 'IDLE', models: [] }, LMSTUDIO: { state: 'IDLE', models: [] }, 'custom-team-gateway': { state: 'READY', models: GATEWAY_MODELS } },
  }
}

const snapshotOf = (world, provider) => {
  const found = world.discovered[provider.id]
  const groups = provider.catalogMode === 'DISCOVERED' ? { llm: found?.models ?? [] } : MODELS[provider.id] ?? {}
  const list = (kind) => (groups[kind] ?? []).map(modelOf(provider))
  return {
    __typename: 'ProviderModelCatalogSnapshotObject', runtimeKind: 'autobyteus', ownerProvider: provider,
    sources: provider.catalogMode === 'DISCOVERED' ? [sourceOf(found?.state ?? 'IDLE', found?.models.length ?? 0)] : [],
    llmModels: list('llm'), audioModels: list('audio'), imageModels: list('image'), videoModels: list('video'),
  }
}
const credentialOf = (world, id) => ({ __typename: 'ProviderCredentialSettingObject', provider: world.providers.find(entry => entry.id === id), apiKeyConfigured: world.configured.has(id) })
const failure = (message, code) => ({ __projectError: { message, ...(code ? { extensions: { code } } : {}) } })

const discover = (world, provider) => {
  const fixed = world.seed === 'partial'
  if (provider.id === 'OLLAMA') world.discovered.OLLAMA = { state: fixed ? 'PARTIAL' : 'READY', models: LOCAL_MODELS.OLLAMA }
  else if (provider.id === 'LMSTUDIO') world.discovered.LMSTUDIO = fixed ? { state: 'STALE_ERROR', models: LOCAL_MODELS.LMSTUDIO } : { state: 'ERROR', models: [] }
  else world.discovered[provider.id] = { state: 'READY', models: GATEWAY_MODELS }
  return snapshotOf(world, provider)
}

/** How long the node takes: long enough to show the page's own busy texts. */
export const providerKeysDelayMs = (name, world) => {
  if (QUERIES.includes(name)) return world.seed === 'slow' ? 4000 : 60
  if (world.seed === 'slow') return 2500
  return name === 'ReplaceCustomProviderKey' ? 1300 : name === 'ProbeCustomProvider' || name.endsWith('ProviderModelCatalog') ? 900 : 350
}

export const providerKeysAnswer = (name, variables, world) => {
  const fails = world.seed === 'save_fails'
  const providerOf = (id) => world.providers.find(entry => entry.id === id)
  switch (name) {
    case 'GetProviderCredentialSettings':
      world.reads += 1
      if (world.seed === 'load_fails' && world.reads === 1) return failure('This node could not read its provider keys.')
      return { providerCredentialSettings: world.providers.map(entry => credentialOf(world, entry.id)) }
    case 'GetProviderModelCatalogSnapshots': return { providerModelCatalogSnapshots: world.providers.map(entry => snapshotOf(world, entry)) }
    case 'ReplaceCustomProviderKey':
      if (fails) return failure('The key could not be saved on this node.')
      if (variables.apiKey === 'wrong') return failure('The provider refused this key.', 'CUSTOM_PROVIDER_KEY_REFUSED')
      if (variables.apiKey === 'offline') return failure('The provider did not answer.', 'CUSTOM_PROVIDER_NO_ANSWER')
      return { replaceCustomProviderKey: credentialOf(world, variables.providerId) }
    case 'EnsureProviderModelCatalog': return { ensureProviderModelCatalog: discover(world, providerOf(variables.providerId)) }
    case 'ReloadProviderModelCatalog':
      if (fails) return failure('MODEL_CATALOG_REQUEST_FAILED')
      return { reloadProviderModelCatalog: discover(world, providerOf(variables.providerId)) }
    case 'ProbeCustomProvider':
      // stand-ins, as for Qwen: no answer at nowhere.example.com, a refused key `wrong`
      if (fails || /\/\/nowhere\.example\.com/i.test(variables.input.baseUrl) || variables.input.apiKey?.trim() === 'wrong') return failure('The endpoint did not return a model list.')
      return { probeCustomProvider: { __typename: 'CustomProviderProbeResult', discoveredModels: GATEWAY_MODELS.map(id => ({ __typename: 'CustomProviderProbeModel', id, name: id })) } }
    case 'CreateCustomProvider': {
      const provider = custom(`custom-${world.serial += 1}`, variables.input.name, variables.input.baseUrl)
      world.providers.push(provider)
      world.configured.add(provider.id)
      world.discovered[provider.id] = { state: 'READY', models: GATEWAY_MODELS }
      return { createCustomProvider: credentialOf(world, provider.id) }
    }
    case 'DeleteCustomProvider':
      if (fails) return failure('The custom provider could not be removed.')
      world.providers = world.providers.filter(entry => entry.id !== variables.providerId)
      return { deleteCustomProvider: { __typename: 'DeleteCustomProviderResult', providerId: variables.providerId, deleted: true } }
    default: return undefined
  }
}
