/**
 * Prototype-only compatibility adapter.
 *
 * Presentation-facing stores are hydrated and most integration actions are
 * replaced by plugins/00.prototype-state.client.ts. Retained source services
 * and composables that read directly through this helper (opening a stored
 * run, model descriptors, Agent Org references, and similar) receive their
 * GraphQL query results locally from the same deterministic synthetic fixtures
 * used for source observation, so the visible result matches the pinned
 * source without an Apollo client, schema, or network boundary. Mutations and
 * subscriptions stay inert.
 */
import { NODE_SETTINGS_MUTATIONS, availableRuntimesReport } from '~/prototype/source-observation/node-settings-fixtures.mjs'
import { withVaultRuntimeKey } from '~/prototype/vault/vaultRuntimeKey'
import { runtimeAccountsAnswer, withAccountIdentity, withRuntimeAccounts } from '~/prototype/runtime-accounts/accountsNode'
import { useActiveContextStore } from '~/stores/activeContextStore'
import { GITHUB_MUTATIONS } from '~/prototype/source-observation/github-integration-fixtures.mjs'
import { EMBEDDING_MUTATIONS } from '~/prototype/source-observation/embedding-fixtures.mjs'
import { operationFixture, baseState, DELEGATED_MUTATIONS, PROJECT_MUTATIONS, SKILL_SOURCE_MUTATIONS } from '~/prototype/source-observation/fixtures.mjs'
import { recordTeamLaunch, withLaunchedTeam } from '~/prototype/run-settings/launchedTeamFixture'
import { recordOrgLaunch, recordOrgTermination, withLaunchedOrg } from '~/prototype/run-settings/launchedOrgFixture'
import { withAgentReconnect } from '~/prototype/agent-reconnect/agentReconnectFixture'
import { withUserRequests } from '~/prototype/user-requests/userRequestsAnswers'
import { answerPendingStart, PENDING_START_MUTATIONS } from '~/prototype/delegation-card/pendingRemoteStartWorld'
import { isFailureRun, readingOf, withTurnFailures } from '~/prototype/turn-failure/turnFailureFixture'
import { switchProposalAnswer } from '~/prototype/turn-failure/switchProposalSimulation'
import { designOnlyLayersEnabled, reconnectLayerEnabled } from '~/prototype/shared/design-only-layers'
// memory-baseline-refresh-554 (origin/personal@8430d9ef12): the Memory page's synthetic world, its lists and the memory node
// beneath the source's memory search, index and Work Journal stores.
import { isMemoryOperation, memoryOperation, withMemoryWorld } from '~/prototype/memory-search/memoryDesignFixture'
import { agentIdOfSemanticWorkspace, isSemanticMemoryOperation, semanticFileText, semanticMemoryOperation, semanticSearch } from '~/prototype/memory-semantic/semanticMemoryFixture'
import { seedDelegatedCopyTasks, withDelegatedCopyTasks, withRunningCopies } from '~/prototype/delegated-copy-tasks/delegatedCopyTasksFixture'
import { withModelRouting } from '~/prototype/model-routing/modelRoutingFixture'
// model-routing-baseline-refresh-314 (source d3474a7b99): the node's answers to Settings → Model Routing (status, Decisions, Overview, switches).
import { MODEL_ROUTING_MUTATIONS, MODEL_ROUTING_QUERIES, createRoutingStore, modelRoutingAnswer, seedNameOf } from '~/prototype/model-routing/modelRoutingWorld.mjs'
// vault-settings-baseline-refresh-779 (source 84956db129): the node's answers to Settings → API Keys while that page is open.
import { answerProviderKeys, answersProviderKeys } from '~/prototype/provider-keys/providerKeysPage'
import { withMobileRuns } from '~/prototype/mobile-runs/mobileRunsFixture'
import { withComputerCard } from '~/prototype/computers/computerCard'
import { withDesktopRunActivity } from '~/prototype/run-activity/desktopRunActivity'
// token-area-687 (design): the usage and cost of the example runs, one row per runtime and model.
import { USAGE_READS, usageReadDelayMs, withUsageFigures } from '~/prototype/spend/usageWorld'
import { withStatistics } from '~/prototype/spend/statisticsWorld'
import { demoFileText, demoModelNames, isIosDemo } from '~/prototype/ios-demo/iosDemo'
import { remoteStopResult } from '~/prototype/remote-runs/remoteRunsFixture'
import { seedTaskKeys } from '~/prototype/task-keys/taskKeysFixture'
import { seedTaskParts } from '~/prototype/task-part-of/taskPartOfFixture'
// integrations-page (design-only): an installed integration adds its source to Skills -> Sources.
import { withIntegrationSource, withIntegrationSourceInMutation } from '~/prototype/integrations/integrationsDesignFixture'
// package-clone-auto-update-457: the three Reset mutations of personal settings answer from the fixture.
import { PERSONAL_RESET_MUTATIONS, personalSettingsOperation } from '~/prototype/source-observation/personal-settings-fixtures.mjs'
import { designSkillSourceData, designRegistryError, designSkillSourceMutation } from '~/prototype/skill-sources/skillSourcesDesignFixture'
// applications-settings-baseline-refresh-774 (origin/personal@f527ea0a18): Settings → Applications' node (the listing, installs). Like the
// source's Apollo client, a refused answer of one of its operations rejects (the section shows the reason or the owner note).
import { fileText as builderFileText } from '~/prototype/builder/builderWorld.mjs'
import { isBuilderRun } from '~/utils/builderRuns'
import { useAgentContextsStore } from '~/stores/agentContextsStore'
import { APP_BUILDER_AVATAR, BUILDER_PACKAGE_URL, useAgentBuilderStore } from '~/stores/agentBuilderStore'
import { APPLICATIONS_SETTINGS_MUTATIONS, APPLICATIONS_SETTINGS_QUERIES } from '~/prototype/applications/applicationsSettingsWorld.mjs'

import { useAppBuilderStore } from '~/stores/appBuilderStore'
import { memberProjection, teamPictures, teamsView, withAppProjects } from '~/prototype/appBuilder/appBuilderTeams'
import { agentTree, forDesignOrgSchema, normalizeRunSectionHistory, runSectionReadDelayMs, RUN_SECTION_SEED_KEY } from '~/prototype/run-section/runSectionWorld.mjs'

type OperationRequest = { query?: any, mutation?: any, variables?: Record<string, unknown>, errorPolicy?: string }

/** extensions-nodes-baseline-refresh-736: the design's starting-state keys of the simulated extensions and private network. */
const PRIVATE_NETWORK_SEEDS: Record<string, string> = {
  extensions: 'autobyteus.prototype.extensions', catalog: 'autobyteus.prototype.catalog', pairing: 'autobyteus.prototype.pairing',
  localDiscovery: 'autobyteus.prototype.localDiscovery', nodePairs: 'autobyteus.prototype.nodePairs', thisComputerNetwork: 'autobyteus.prototype.thisComputerNetwork',
  // own-vpn-736 (design): the VPN this computer is on, and Your VPN on this node.
  ownVpn: 'autobyteus.prototype.ownVpn',
  // computers-baseline-refresh-808: the Computer Engine on this computer's node.
  computerEngine: 'autobyteus.prototype.computerEngine',
  // windows-first-run-792 (design): the computer the app runs on (Mac, Linux) for the comparison of the systems.
  hostOs: 'autobyteus.prototype.hostOs',
  // shared-folders-808 (design): a computer made With AutoByteus ("Books"), paired and controlled (DEC-031).
  computerNodes: 'autobyteus.prototype.computerNodes',
  // windows-sr014-792 (design): the networking WSL runs in on the simulated Windows PC (DS-B12).
  wslNetworking: 'autobyteus.prototype.wslNetworking',
  // shared-file-system-834 (design): the shares of the owner's nodes (prototype/shared-file-system/sharedFileSystemWorld.mjs).
  sharedFs: 'autobyteus.prototype.sharedFs',
  // autobyteus-vpn-945 (design): our own VPN (prototype/autobyteus-vpn/autobyteusVpnWorld.mjs).
  abVpn: 'autobyteus.prototype.abVpn',
}
/**
 * extensions-nodes-baseline-refresh-736: the operations of Settings → Extensions and Manage Nodes (source 032c69e8e1). Like the
 * source's Apollo client, a refused answer of one of them rejects unless the caller asked for `errorPolicy: 'all'` (the
 * Extensions page shows the node's message as a toast).
 */
const PRIVATE_NETWORK_MUTATIONS = ['InstallExtension', 'UpdateExtension', 'RemoveExtension', 'SetExtensionEnabled', 'SetNodeVisibility',
  'AcceptPairRequest', 'RejectPairRequest', 'CancelPairRequest', 'PairWithNode', 'CreatePairingGrant', 'UnpairPeerNode']
const REJECTING_OPERATIONS = new Set([...MODEL_ROUTING_QUERIES, ...MODEL_ROUTING_MUTATIONS, 'GetExtensions', 'GetExtensionLog', ...PRIVATE_NETWORK_MUTATIONS, ...APPLICATIONS_SETTINGS_QUERIES, ...APPLICATIONS_SETTINGS_MUTATIONS,
  // Settings → Token Statistics → Runs reads both of these at once and shows the first refusal.
  'GetTokenUsageTaskStatisticsInPeriod', 'GetTokenUsageAnalytics', ...Object.keys(USAGE_READS)])
const settle = (name: string | null | undefined, request: OperationRequest, result: { data: any, errors?: any[] }) => {
  if (!name || !REJECTING_OPERATIONS.has(name) || !result.errors?.length || request.errorPolicy === 'all') return result
  throw Object.assign(new Error(result.errors.map((error: any) => error.message).join('\n')), { graphQLErrors: result.errors })
}

const queryOperationNameOf = (document: any): string | null => {
  const definition = document?.definitions?.find((entry: any) => entry.kind === 'OperationDefinition')
  return definition?.operation === 'query' ? definition?.name?.value ?? null : null
}

const localScenario = (): string => {
  try { return localStorage.getItem('autobyteus.prototype.scenario') || 'populated' } catch { return 'populated' }
}

// model-routing-baseline-refresh-314: the page's settings live in this page's memory (a reload resets them); the seed is hidden.
let modelRoutingStore: ReturnType<typeof createRoutingStore> | null = null
const modelRoutingStoreNow = () => {
  const read = (key: string) => { try { return localStorage.getItem(key) } catch { return null } }
  const peer = read('autobyteus.prototype.context') === 'electron_external'
  const seed = read('autobyteus.prototype.modelRouting') || (peer ? 'peer' : seedNameOf(null, localScenario()))
  if (!modelRoutingStore || modelRoutingStore.seedName !== seed) modelRoutingStore = createRoutingStore(seedNameOf(seed, localScenario()))
  return modelRoutingStore
}
const answerModelRouting = (name: string, variables: Record<string, unknown>) =>
  modelRoutingAnswer(name, variables, modelRoutingStoreNow(), () => availableRuntimesReport(localScenario()))

// One browser context's fixture state, mirroring the observation node's
// in-memory state: a created TeamRun is listed as active in later history
// reads, and Project/Task saves update a small in-memory copy (0a32261).
// A page reload resets it.
export const localFixtureState: Record<string, any> = { ...baseState(), launchedTeamRun: false }
let localStateScenario = ''
const fixtureState = (): Record<string, any> => {
  const scenario = localScenario()
  if (scenario !== localStateScenario) {
    localStateScenario = scenario
    localFixtureState.projectData = null
    localFixtureState.skillSourceData = null
    localFixtureState.taskContextFiles = {}
    localFixtureState.archivedAgentGroup = false
    localFixtureState.delegatedSelections = null
    localFixtureState.delegatedRuntimeKinds = null
    localFixtureState.applicationsWorld = null
    localFixtureState.applicationsSettingsWorld = null
    localFixtureState.personAvatarUrl = null
    localFixtureState.embedding = null
    localFixtureState.nodeSettings = null
    localFixtureState.github = null
    // one-nodes-tab (shipped): the simulated network of nodes starts again with the scenario.
    localFixtureState.world = null
    localFixtureState.serverSettings = null
    localFixtureState.searchConfig = null
    localFixtureState.restState = null
    // package-clone-auto-update-457: the resets of personal settings start again with the scenario.
    localFixtureState.personalResets = null
    // skill-sources-dialog-redesign (design-only): representative skill sources for the redesigned dialog.
    if (designOnlyLayersEnabled()) localFixtureState.skillSourceData = designSkillSourceData(scenario)
  }
  localFixtureState.scenario = scenario
  localFixtureState.hostContext = (() => { try { return localStorage.getItem('autobyteus.prototype.context') || 'desktop' } catch { return 'desktop' } })()
  // voice-input-providers-853 (design): the node entry a second window was opened on (plugins/0.node-window.client.ts).
  localFixtureState.windowEntry = (() => { try { return localStorage.getItem('autobyteus.prototype.windowEntry') || '' } catch { return '' } })()
  // extensions-nodes-baseline-refresh-516: the Phone Setup starting state (the simulated network's phone facts; a reload applies a change).
  localFixtureState.phonePairing = (() => { try { return localStorage.getItem('autobyteus.prototype.phonePairing') || '' } catch { return '' } })()
  // extensions-nodes-baseline-refresh-736: the starting states of the extensions, the private network and pairing
  // (prototype/nodes/private-network-world.mjs; the runbook lists them). A change starts the simulated network again.
  const seeds = Object.fromEntries(Object.entries(PRIVATE_NETWORK_SEEDS).map(([field, key]) => [field, (() => { try { return localStorage.getItem(key) || '' } catch { return '' } })()]))
  if (Object.entries(seeds).some(([field, value]) => localFixtureState[field] !== undefined && localFixtureState[field] !== value)) localFixtureState.world = null
  Object.assign(localFixtureState, seeds)
  // run-section-baseline-refresh-775: the run section's starting state (prototype/run-section/runSectionWorld.mjs).
  localFixtureState.runSectionSeed = (() => { try { return localStorage.getItem(RUN_SECTION_SEED_KEY) || '' } catch { return '' } })()
  // applications-settings-baseline-refresh-774: Settings → Applications' starting state (prototype/applications/applicationsSettingsWorld.mjs).
  localFixtureState.applicationsSettings = (() => { try { return localStorage.getItem('autobyteus.prototype.applicationsSettings') || '' } catch { return '' } })()
  // delegated-copy-task-locator (design-only): the Project Task Manager run's Tasks.
  if (designOnlyLayersEnabled()) seedDelegatedCopyTasks(localFixtureState, scenario)
  // task-keys-and-dependencies (design-only): Task keys and "depends on" for the example Projects.
  if (designOnlyLayersEnabled()) { seedTaskKeys(localFixtureState, scenario); seedTaskParts(localFixtureState, scenario) }
  return localFixtureState
}

export const currentFixtureState = (): Record<string, any> => fixtureState()

// WEB-BASELINE-REFRESH-009: a local answer arrives on a later task, as a network response does, so the
// source's busy states (a disabled Reload button, a disabled add input) render before the answer and
// focus moves exactly as in the source (3fb98d2, f7fcf90).
const nextTask = () => new Promise<void>(done => setTimeout(done, 0))

/** token-area-baseline-refresh-687: the accounts of the node's agent runtimes (prototype/runtime-accounts/accountsNode.ts). */
const answerRuntimeAccounts = async (name: string, variables?: Record<string, unknown>) => {
  const answer = runtimeAccountsAnswer(name, variables || {}, localScenario())
  if (!answer) return null
  await new Promise<void>(done => setTimeout(done, answer.delayMs))
  return { data: structuredClone(answer.data) }
}

/** autobyteus-1083 (design): what the node answers about a conversation with the App Builder and the teams under it. */
const withAppTeams = (name: string, variables: Record<string, any>, data: any): any => {
  if (name === 'GetAgentDefinitionAvatars' && data?.agentDefinitions) return { ...data, agentDefinitions: [...data.agentDefinitions, ...teamPictures(), { __typename: 'AgentDefinition', id: 'app-builder', avatarUrl: APP_BUILDER_AVATAR }] }
  const store = useAppBuilderStore()
  if (/^Get(Project|TaskWorkerTasks)/.test(name)) return withAppProjects(name, variables, data, (workId) => store.runIdOfWork(workId))
  const hostRunId = String(variables.hostRunId ?? variables.runId ?? '')
  const work = hostRunId ? store.ofRun(hostRunId) : null
  if (!work) return data
  const view = () => (work.teams.length ? teamsView(hostRunId, work, store.rootOf(work)) : null)
  if (name === 'GetAgentRunCollaboration') return { agentRunCollaboration: plainCopy(view()) }
  if (name === 'GetRunTree') return { runTree: { kind: variables.kind, runId: hostRunId, rows: agentTree(hostRunId, view()) } }
  if (name.startsWith('GetAgentRunCollaborationMember')) {
    for (const team of work.teams) for (const member of team.members) if (member.agentRunId === variables.agentRunId && name === 'GetAgentRunCollaborationMemberProjection') return { agentRunCollaborationMemberProjection: memberProjection(hostRunId, team, member) }
  }
  return data
}
const plainCopy = (value: unknown) => JSON.parse(JSON.stringify(value))

const resolveLocally = async (request: OperationRequest = {}) => {
  const name = queryOperationNameOf(request.query)
  if (!name) return { data: {} }
  await nextTask()
  // phone-run-screen-836: the delegation card's reads (prototype/delegation-card/pendingRemoteStartWorld.ts).
  if (name === 'PendingRemoteStarts' || name === 'RemoteLaunchOptions') return (await answerPendingStart(name, request.variables || {}))!
  if (answersProviderKeys(name)) return answerProviderKeys(name, request.variables || {})
  const accountsAnswer = await answerRuntimeAccounts(name, request.variables)
  if (accountsAnswer) return accountsAnswer
  // An open example run with a failed turn has its own reading of the node: when its model runs again (prototype/turn-failure/turnFailureFixture.ts).
  if (name === 'AvailableAgentRuntimes' && !window.location.pathname.startsWith('/settings')) {
    const runId = (useActiveContextStore().activeAgentContext as any)?.state?.runId
    if (isFailureRun(runId)) {
      await new Promise<void>(done => setTimeout(done, 450))
      return { data: { availableAgentRuntimes: withAccountIdentity(readingOf(runId)) } }
    }
  }
  // model-routing-baseline-refresh-314: Settings → Model Routing's reads (the node's answer after a short wait, like a network read).
  if (MODEL_ROUTING_QUERIES.has(name)) {
    await new Promise<void>(done => setTimeout(done, 80))
    const answer: any = answerModelRouting(name, request.variables || {})
    return settle(name, request, answer?.__projectError ? { data: null, errors: [answer.__projectError] } : { data: structuredClone(answer) })
  }
  // token-area-baseline-refresh-687: a failed turn's switch proposal (prototype/turn-failure/switchProposalSimulation.ts).
  if (name === 'SwitchProposal') return { data: structuredClone(switchProposalAnswer(request.variables || {})) }
  // Mirror the observation node's deterministic failure/latency scenarios.
  const scenario = localScenario()
  if (scenario === 'loading') await new Promise(done => setTimeout(done, 1500))
  // memory-baseline-refresh-554: the memory node answers the memory search, index and Work Journal reads in the server's shapes.
  // It answers after a node-like delay (several rendering frames), so the source's "Loading the Work Journal…" view is laid
  // out before the lines arrive, and the page returns to its top when a result low in a long list opens, as in the source.
  // semantic-memory-view-554 (design): the node's semantic memory folders and their files (the designed reads).
  if (isSemanticMemoryOperation(name)) {
    await new Promise<void>(done => setTimeout(done, 150))
    const showInternal = (fixtureState().serverSettings ?? []).some((setting: any) => setting.key === 'AUTOBYTEUS_SHOW_INTERNAL_AGENTS' && String(setting.value).trim().toLowerCase() === 'true')
    return semanticMemoryOperation(name, request.variables || {}, scenario, showInternal)
  }
  if (isMemoryOperation(name)) {
    await new Promise<void>(done => setTimeout(done, 120))
    return memoryOperation(name, request.variables || {}, scenario)
  }
  if (scenario === 'error') return settle(name, request, { data: null, errors: [{ message: 'Synthetic recoverable GraphQL failure.' }] })
  if (scenario === 'permission_denied') return settle(name, request, { data: null, errors: [{ message: 'Synthetic permission denied.' }] })
  const state = fixtureState()
  state.lastDelayMs = 0
  let data = operationFixture(name, request.variables || {}, state)
  // The key in use of DeepSeek Harness comes from the simulated vault.
  if (name === 'AgentRuntimes') data = withVaultRuntimeKey(data)
  // The runtimes' accounts and sign-ins, and whose limits a runtime's report read (prototype/runtime-accounts/accountsNode.ts).
  if (name === 'AgentRuntimes') data = withRuntimeAccounts(data)
  // run-settings-baseline-refresh-820: the hidden running-copies seed (localStorage `autobyteus.prototype.runningCopies`).
  if (name === 'GetAgentRunCollaboration') data = withRunningCopies(data)
  // The simulated nodes answer after their own delay (prototype/nodes/network-world.mjs).
  if (state.lastDelayMs) await new Promise(done => setTimeout(done, state.lastDelayMs))
  // run-settings-ui-unification: a Team launched from New chat opens its own run, whichever Team it is.
  if (state.launchedTeamRun) {
    const catalog = (operation: string, key: string) =>
      (operationFixture(operation, {}, state)?.[key] ?? []) as any[]
    data = withLaunchedTeam(name, request.variables || {}, data, {
      teams: catalog('GetAgentTeamDefinitions', 'agentTeamDefinitions'),
      agents: catalog('GetAgentDefinitions', 'agentDefinitions'),
    })
  }
  // run-settings-ui-unification (SR-003): "Run Agent Org" opens the launched Org run, whichever Org it is.
  data = withLaunchedOrg(name, request.variables || {}, data, () => {
    const catalog = (operation: string, key: string) =>
      (operationFixture(operation, {}, state)?.[key] ?? []) as any[]
    return { orgs: catalog('GetAgentOrgDefinitions', 'agentOrgDefinitions'), teams: catalog('GetAgentTeamDefinitions', 'agentTeamDefinitions') }
  })
  // agent-definition-reconnect-ui (design-only): runs whose agent folder was renamed, and the Video Team run.
  if (reconnectLayerEnabled()) data = data ? withAgentReconnect(name, request.variables || {}, structuredClone(data), scenario) : data
  // turn-failure-error-and-continue (design-only): stopped runs whose latest turn failed (Error, the card, Continue).
  if (designOnlyLayersEnabled()) data = data ? withTurnFailures(name, request.variables || {}, structuredClone(data), scenario) : data
  // delegated-copy-task-locator (design-only): a Project Task Manager run with look-alike delegated copies.
  if (designOnlyLayersEnabled()) data = data ? withDelegatedCopyTasks(name, request.variables || {}, structuredClone(data), scenario) : data
  // The phone's synthetic world (prototype/source-observation/mobile-world.mjs): the runs its list opens.
  data = withMobileRuns(name, request.variables || {}, data ? structuredClone(data) : data)
  // phone-computers-baseline-correction-1016: the card of a computer the chat's agent made.
  data = withComputerCard(name, request.variables || {}, data)
  // phone-activity-details-baseline-correction-1047: a stored chat with a call in every ended state, on the desktop.
  data = withDesktopRunActivity(name, request.variables || {}, data)
  // delegated-runtime-model-routing (design-only): the Model Router's conversation (an internal agent's run opened by its ID).
  if (designOnlyLayersEnabled()) data = data ? withModelRouting(name, request.variables || {}, structuredClone(data), state) : data
  // memory-baseline-refresh-554: agents, runs, teams and orgs of the Memory page (the source ships the page; no longer a design-only layer).
  data = withMemoryWorld(name, request.variables || {}, data, scenario)
  // skill-sources-dialog-redesign (design-only): the registry-error scenario.
  if (designOnlyLayersEnabled() && name === 'GetSkillSources' && data) data = { ...data, skillSourceRegistryError: designRegistryError(scenario) ?? data.skillSourceRegistryError }
  // integrations-page (design-only): the official integrations repository, once installed, is a managed source.
  if (designOnlyLayersEnabled()) data = withIntegrationSource(name, data)
  // package-clone-auto-update-457: the definitions the design layers added (copies of another entry) are made by hand, not from a package.
  if (data && ['GetAgentDefinitions', 'GetAgentTeamDefinitions', 'GetAgentOrgDefinitions'].includes(name)) data = personalSettingsOperation(name, {}, data, state, () => null)
  // ios-demo-mode-279: the demo's sample names (sample models, the demo folder) and its folder's files.
  if (isIosDemo() && data) data = demoModelNames(data)
  if (isIosDemo() && name === 'GetFileContent') data = { fileContent: demoFileText(String(request.variables?.filePath ?? '')) }
  // evaluations-927 (design): a file the Agent Builder wrote, and the saved settings of its conversations.
  if (name === 'GetFileContent' && builderFileText(String(request.variables?.filePath ?? ''))) data = { fileContent: builderFileText(String(request.variables?.filePath ?? '')) }
  if (name === 'GetAgentRunResumeConfig' && isBuilderRun(request.variables?.runId)) {
    const context = useAgentContextsStore().getRun(request.variables.runId)
    if (context) data = { getAgentRunResumeConfig: {
      runId: request.variables.runId, isActive: context.state.currentStatus === 'running',
      metadataConfig: { agentDefinitionId: context.config.agentDefinitionId, workspaceRootPath: context.config.workspaceMetadata?.workspaceRootPath ?? '', llmModelIdentifier: context.config.llmModelIdentifier, llmConfig: {}, autoExecuteTools: true, runtimeKind: context.config.runtimeKind, runtimeReference: null },
      editableFields: { llmModelIdentifier: true, llmConfig: true, autoExecuteTools: true, workspaceRootPath: false, runtimeKind: false },
      modelConfigEditability: { editable: true, reason: null },
    } }
  }
  if (name === 'GetRunTree' && isBuilderRun(request.variables?.runId)) data = { runTree: { kind: request.variables.kind, runId: request.variables.runId, rows: useAgentBuilderStore().treeRowsOf(request.variables.runId) } }
  // autobyteus-1083 (design): the teams the App Builder gave a part to, and the Projects of the apps.
  data = withAppTeams(name, request.variables || {}, data)
  if (name === 'GetTeamRunResumeConfig' && isBuilderRun(request.variables?.teamRunId)) {
    const executionTree = useAgentBuilderStore().treeOf(request.variables.teamRunId)
    const isActive = useAgentBuilderStore().isWorking(request.variables.teamRunId)
    if (executionTree) data = { getTeamRunResumeConfig: { teamRunId: request.variables.teamRunId, isActive, executionTree: JSON.parse(JSON.stringify(executionTree)), closedTaskExecutions: [], remoteTaskExecutions: [], modelConfigEditability: isActive ? { editable: false, reason: 'RUN_ACTIVE' } : { editable: true, reason: null } } }
  }
  // request-user-action-1016 (design): the agents that wait for the user (prototype/user-requests/).
  if (designOnlyLayersEnabled()) data = withUserRequests(name, request.variables || {}, data)
  // semantic-memory-view-554 (design): a semantic memory folder (a read-only workspace): its files and a name search inside it.
  const semanticAgent = agentIdOfSemanticWorkspace(String(request.variables?.workspaceId ?? ''))
  if (semanticAgent && name === 'GetFileContent') {
    const text = semanticFileText(semanticAgent, String(request.variables?.filePath ?? ''), scenario)
    // The Files panel words a node's refusal from this code (FileExplorerTabs, nodeFilePreviewErrorMessageKey).
    if (text === null) return { data: null, errors: [{ message: 'node-file-preview:not-found' }] }
    data = { fileContent: text }
  }
  if (semanticAgent && name === 'SearchFiles') data = { searchFiles: semanticSearch(semanticAgent, String(request.variables?.query ?? ''), scenario) }
  // run-section-baseline-refresh-775: the design layers' runs read in the source's current history shape; `history_slow` delays the first read.
  data = forDesignOrgSchema(name, normalizeRunSectionHistory(name, data))
  const runSectionDelay = runSectionReadDelayMs(name, state)
  if (runSectionDelay) await new Promise(done => setTimeout(done, runSectionDelay))
  if (usageReadDelayMs(name)) await new Promise(done => setTimeout(done, usageReadDelayMs(name)))
  data = withUsageFigures(name, request.variables || {}, data)
  data = withStatistics(name, request.variables || {}, data, scenario)
  // WEB-BASELINE-REFRESH-011: a scripted read failure (for example the Embedding status) answers as GraphQL errors.
  if (data?.__projectError) return settle(name, request, { data: null, errors: [data.__projectError] })
  return { data: data ? structuredClone(data) : {} }
}

// Mutations whose results the retained source flows await. They return
// deterministic synthetic results; nothing is started or persisted.
// PrepareAgentRun backs the Chat first send (57df63f); CreateWorkspace and the
// Project/Task mutations back the Projects pages (0a32261); the skill-source
// mutations back the Skill Sources dialog (4dee901); ReloadAgentPackageDefinitions backs the
// Agents, Teams and Orgs Reload buttons (f7fcf90).
const LOCAL_MUTATIONS = new Set([...MODEL_ROUTING_MUTATIONS, ...PENDING_START_MUTATIONS, ...PRIVATE_NETWORK_MUTATIONS, ...GITHUB_MUTATIONS, 'UpdateServerSetting', 'DeleteServerSetting', 'SetSearchConfig', 'SetRemoteCollaborationEnabled', 'CreatePeerInvite', 'AcceptPeerInvite', 'RenamePeerNode', 'RemovePeerNode', 'ChangePeerAddress', 'AddProjectTaskComment', ...EMBEDDING_MUTATIONS, ...NODE_SETTINGS_MUTATIONS, ...DELEGATED_MUTATIONS, 'ReloadAgentPackageDefinitions', 'ArchiveStoredAgentRunGroup', 'CreateAgentTeamRun', 'CreateAgentOrgRun', 'TerminateAgentOrgRun', 'PrepareAgentRun', 'CreateWorkspace', 'ImportMcpServerConfigs', ...APPLICATIONS_SETTINGS_MUTATIONS, 'SetPersonAvatar', ...PROJECT_MUTATIONS, ...SKILL_SOURCE_MUTATIONS, ...PERSONAL_RESET_MUTATIONS,
  // run-section-baseline-refresh-775: the run section's row actions (stop, archive, delete), answered by its world.
  'ArchiveStoredRun', 'DeleteStoredRun', 'ArchiveStoredTeamRun', 'DeleteStoredTeamRun', 'ArchiveStoredAgentOrgRun', 'DeleteStoredAgentOrgRun', 'TerminateAgentRun', 'TerminateAgentTeamRun'])

const resolveMutationLocally = async (request: OperationRequest = {}) => {
  const definition = request.mutation?.definitions?.find((entry: any) => entry.kind === 'OperationDefinition')
  const name = definition?.name?.value
  // memory-baseline-refresh-554: Index now / Try again and Rebuild go to the memory node.
  if (name && isMemoryOperation(name)) {
    await new Promise<void>(done => setTimeout(done, 40))
    return memoryOperation(name, request.variables || {}, localScenario())
  }
  if (name && answersProviderKeys(name)) return answerProviderKeys(name, request.variables || {})
  const accountsAnswer = name && await answerRuntimeAccounts(name, request.variables)
  if (accountsAnswer) return accountsAnswer
  // evaluations-927 (design): importing the package the Agent Builder needs. Any other import does nothing, as before.
  if (name === 'ImportAgentPackage' && String(request.variables?.input?.source ?? '').replace(/\/$/, '') === BUILDER_PACKAGE_URL) {
    await new Promise<void>(done => setTimeout(done, 2000))
    return { data: { importAgentPackage: useAgentBuilderStore().imported() } }
  }
  // autobyteus-1083 (design): an older copy of it gets the App Builder by its update.
  if (name === 'UpdateAgentPackage' && request.variables?.packageId === 'package-autobyteus-agents') {
    await new Promise<void>(done => setTimeout(done, 2000))
    return { data: { updateAgentPackage: useAgentBuilderStore().updated() } }
  }
  // autobyteus-1068 (design): removing it again, so that New chat's hint comes back.
  if (name === 'RemoveAgentPackage' && request.variables?.packageId === 'package-autobyteus-agents') {
    await new Promise<void>(done => setTimeout(done, 600))
    return { data: { removeAgentPackage: useAgentBuilderStore().removed() } }
  }
  if (!name || !LOCAL_MUTATIONS.has(name)) return { data: {} }
  // WEB-BASELINE-REFRESH-010: a mutation answers after a network-like delay (longer than a rendering frame),
  // like the replaced store actions, so a control disabled while it waits loses focus as in the source.
  await new Promise<void>(done => setTimeout(done, 40))
  const state = fixtureState()
  // request-user-action-1016 (design): a stopped, archived or deleted run of the examples.
  if (designOnlyLayersEnabled() && /^(Terminate|Archive|Delete)/.test(name)) withUserRequests(name, request.variables || {}, null)
  if (MODEL_ROUTING_MUTATIONS.has(name)) {
    // model-routing-telemetry-314 (design, D-9): changing the router's launch takes a moment (open requests settle, the
    // run stops, the switch commits); the page shows "Switching the router to …" meanwhile.
    if (name === 'SetModelRouterLaunch') await new Promise<void>(done => setTimeout(done, 2600))
    const answer: any = answerModelRouting(name, request.variables || {})
    return settle(name, request, answer?.__projectError ? { data: null, errors: [answer.__projectError] } : { data: structuredClone(answer) })
  }
  if (PENDING_START_MUTATIONS.includes(name)) return (await answerPendingStart(name, request.variables || {}))!
  if (name === 'CreateAgentOrgRun') return { data: recordOrgLaunch(request.variables || {}) }
  // run-section-baseline-refresh-775: the run section's world records the stop too (its status and rows follow it).
  if (name === 'TerminateAgentOrgRun') { operationFixture(name, request.variables || {}, state); return { data: recordOrgTermination(request.variables || {}) } }
  // skill-sources-dialog-redesign (design-only): timed, scripted skill-source outcomes.
  if (designOnlyLayersEnabled()) {
    const scripted = await designSkillSourceMutation(name, request.variables || {}, state)
    if (scripted) return withIntegrationSourceInMutation(name, request.variables || {}, scripted)
  }
  // autobyteus-1083 (design): the red square of a team that builds a part of an app.
  if (name === 'StopDelegatedExecution' && useAppBuilderStore().ofRun(String((request.variables?.input as any)?.rootRunId ?? ''))) {
    useAppBuilderStore().stopTeamOf(String((request.variables!.input as any).teamRunId ?? ''))
    return { data: { stopDelegatedExecution: { __typename: 'StopDelegatedExecutionResult', success: true, outcome: 'STOPPED', message: 'Stopped. Its next message resumes it.', notStoppedUnattributed: 0 } } }
  }
  // remote-runs-in-tree (design-only): a Stop of a copy on another node goes through this node to that node.
  if (designOnlyLayersEnabled() && name === 'StopDelegatedExecution') {
    const input = request.variables?.input || {}
    const remote = remoteStopResult(localScenario(), { agentRunId: input.agentRunId ?? null, teamRunId: input.teamRunId ?? null })
    if (remote?.__projectError) return { data: null, errors: [remote.__projectError] }
    if (remote) {
      window.dispatchEvent(new CustomEvent('prototype-remote-stopped', { detail: { agentRunId: input.agentRunId ?? null, teamRunId: input.teamRunId ?? null } }))
      return { data: structuredClone(remote) }
    }
  }
  state.lastDelayMs = 0
  let data = operationFixture(name, request.variables || {}, state)
  if (state.lastDelayMs) await new Promise<void>(done => setTimeout(done, state.lastDelayMs))
  // run-settings-ui-unification: each Team launch is its own run (launchedTeamFixture.ts).
  if (name === 'CreateAgentTeamRun') { state.launchedTeamRun = true; data = recordTeamLaunch(request.variables || {}, data) }
  if (data?.__projectError) return settle(name, request, { data: null, errors: [data.__projectError] })
  // integrations-page (design-only): the Skills page's source list carries the imported integration sources.
  if (designOnlyLayersEnabled() && SKILL_SOURCE_MUTATIONS.has(name)) return withIntegrationSourceInMutation(name, request.variables || {}, { data: structuredClone(data) })
  return { data: data ? structuredClone(data) : {} }
}

// package-clone-auto-update-457: the Org store publishes a saved or reset definition to the client's cache; there is no cache here.
const noCache = { updateQuery: () => undefined, identify: () => undefined, evict: () => false }

export const getApolloClient = (_clientId = 'default') => ({
  cache: noCache,
  query: resolveLocally,
  mutate: resolveMutationLocally,
  subscribe: () => ({ subscribe: () => ({ unsubscribe: () => undefined }) }),
  clearStore: async () => undefined,
  resetStore: async () => undefined,
})
