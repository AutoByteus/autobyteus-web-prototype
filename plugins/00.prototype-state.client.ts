import { useAppBuilderStore } from '~/stores/appBuilderStore'
import { createRfbServer } from '~/prototype/source-observation/fake-rfb.mjs'
import { exampleFileUrl } from '~/prototype/user-requests/userRequestsAnswers'
import { computerStreamAnswer, computersRestAnswer } from '~/prototype/computers/computersWorld.mjs'
import { fileText as builderFileText } from '~/prototype/builder/builderWorld.mjs'
import { builderStoreIdOf, isBuilderRun } from '~/utils/builderRuns'
import { nodeAnswers } from '~/prototype/phone-accounts/phoneConnection'
import { isMobileRemoteAccessRuntime } from '~/utils/remoteAccess/mobileRuntime'
import { agentIdOfSemanticWorkspace, semanticTreeOf, type SemanticTreeEntry } from '~/prototype/memory-semantic/semanticMemoryFixture'
import { mobileNodeResponse } from '~/prototype/mobile-runs/mobileNodeRest'
import { createUploadedContextAttachment, inferContextAttachmentType } from '~/utils/contextFiles/contextAttachmentModel'
import runtimeFixture from '~/prototype/fixtures/runtime-state.json'
import type { Pinia, PiniaPluginContext } from 'pinia'
import type { Router } from 'vue-router'
import { addCollection } from '@iconify/vue'
import monacoLoader from '@monaco-editor/loader'
import iconCollections from '~/prototype/fixtures/icon-collections.json'
import heroiconsCollection from '@iconify-json/heroicons/icons.json'
import { defineNuxtPlugin } from '#app'
import { installHostScenario } from '~/prototype/shared/install-host-scenario.js'
import { applyExperienceScenario } from '~/prototype/shared/apply-experience-scenario.js'
import { taskContextUpload } from '~/prototype/source-observation/fixtures.mjs'
import { applicationsRestAnswer, worldOf as applicationsWorldOf } from '~/prototype/applications/applicationsWorld.mjs'
import { vaultRestAnswer } from '~/prototype/vault/vaultNode'
import { applicationsIntoVault, vaultIntoApplications, vaultServers } from '~/prototype/vault/vaultWorld'
import { applicationsSettingsRestAnswer } from '~/prototype/applications/applicationsSettingsWorld.mjs'
// application-full-mode-exit-732: the design's synthetic application page (its own header, a backend job, a text box).
import { fullModePageHtml } from '~/prototype/applications/fullModePage.mjs'
import { currentFixtureState, getApolloClient, localFixtureState } from '~/utils/apolloClient'
import { startRunWork } from '~/prototype/run-section/runSectionWorld.mjs'
import { mediaCatalogModels, networkWorldOf } from '~/prototype/source-observation/fixtures.mjs'
// extensions-nodes-baseline-refresh-736: the two extensions' own pages, byte-identical to their packages (autobyteus-extensions@7df8b5c).
import voiceInputPage from '~/prototype/extensions/pages/voice-input/index.html?raw'
import tailscalePage from '~/prototype/extensions/pages/private-network-tailscale/index.html?raw'
// own-vpn-736 (design): Your VPN's own page.
import ownVpnPage from '~/prototype/extensions/pages/private-network-own-vpn/index.html?raw'
// computers-baseline-refresh-808: the Computer Engine's own page (computer-engine/ui/index.html, autobyteus-extensions@ac4ed3d).
import computerEnginePage from '~/prototype/extensions/pages/computer-engine/index.html?raw'
// windows-first-run-792 (design): the Computer Engine's page on Windows (the Linux build inside Your AutoByteus, DEC-014).
import computerEngineWindowsPage from '~/prototype/extensions/pages/computer-engine-windows/index.html?raw'
// shared-file-system-834 (design): Shared File System's own page.
import sharedFileSystemPage from '~/prototype/extensions/pages/shared-file-system/index.html?raw'
// autobyteus-vpn-945 (design): our own VPN's page; its name comes from one place (productName.mjs).
import abVpnPage from '~/prototype/extensions/pages/private-network-autobyteus/index.html?raw'
import { AB_VPN_ID, AB_VPN_NAME, TRADEMARK } from '~/prototype/autobyteus-vpn/productName.mjs'
const EXTENSION_PAGES: Record<string, string> = { [AB_VPN_ID]: abVpnPage.replaceAll('{{PRODUCT}}', AB_VPN_NAME).replaceAll('{{TRADEMARK}}', TRADEMARK), 'voice-input': voiceInputPage, 'private-network-tailscale': tailscalePage, 'private-network-own-vpn': ownVpnPage, 'computer-engine': computerEnginePage, 'computer-engine-windows': computerEngineWindowsPage, 'shared-file-system': sharedFileSystemPage }
import { createNodeNetworkFetch } from '~/prototype/shared/node-network-fetch.js'
import { dictationShell, phoneAppRecords, phoneDictationRest } from '~/prototype/dictation/phoneDictation'
import { createShellVoiceCapture } from '~/stores/voiceInput/shellVoiceCapture'
import { restFixture } from '~/prototype/source-observation/rest-fixtures.mjs'
import { semanticMemoryPathOf } from '~/prototype/source-observation/personal-settings-fixtures.mjs'
import { isMemorySearchVoice, memorySearchVoice } from '~/prototype/memory-search/memorySearchVoice'
import axios from 'axios'
import { attachToSignIn, signInKindOf } from '~/prototype/runtime-accounts/signIns'
import { liveStreamFrames } from '~/prototype/source-observation/live-streams.mjs'
// remote-runs-in-tree (design-only): the live stream of a run that delegated copies to another node.
import { demoFileText, demoFolderTree, demoImageFor, demoModelNames, demoReplyFrames, isDemoImage, isIosDemo, rememberDemoAttachment } from '~/prototype/ios-demo/iosDemo'
import { PTM_HOST_RUN_ID, remoteInterruptReply, remoteSendReply, remoteStopFrames, remoteStreamIsLive, remoteSummaryFrames, remoteTimeline } from '~/prototype/remote-runs/remoteRunsFixture'
import { collaborationView, runningCopyIds, stopRunningCopies } from '~/prototype/delegated-copy-tasks/delegatedCopyTasksFixture'
import { designOnlyLayersEnabled } from '~/prototype/shared/design-only-layers'
// vault-settings-baseline-refresh-779: Settings → API Keys runs the source's provider store against its own invented node.
import { installProviderKeysPage, providerKeysPageOpen } from '~/prototype/provider-keys/providerKeysPage'
import { useLLMProviderConfigStore } from '~/stores/llmProviderConfig'
import { GetAgentOrgRunInspection } from '~/graphql/queries/runHistoryQueries'
import { isLaunchedOrgRunId } from '~/prototype/run-settings/launchedOrgFixture'
import { isLaunchedTeamRunId } from '~/prototype/run-settings/launchedTeamFixture'
import { GetTeamRunResumeConfig } from '~/graphql/queries/runHistoryQueries'
// integrations-page (design-only): installed integrations put their skills in the skill catalog.
import { integrationSkills, integrationSkillNames } from '~/prototype/integrations/integrationsDesignFixture'

const SCENARIO_KEY = 'autobyteus.prototype.scenario'
const CONTEXT_KEY = 'autobyteus.prototype.context'
const DEFAULT_SCENARIO = 'populated'
const DEFAULT_CONTEXT = 'desktop'
const navigationOverlayStores = new Set(['agentRunConfig', 'agentSelection', 'teamRunConfig'])
const overlayAfterActions: Record<string, string[]> = { agentDefinition: ['reloadAllAgentDefinitions', 'resetAgentPersonalSetting'], agentTeamDefinition: ['resetAgentTeamPersonalSetting'], agentOrgDefinition: ['resetPersonalSetting'], serverSettings: ['fetchServerSettings', 'reloadServerSettings', 'updateServerSetting', 'deleteServerSetting', 'fetchSearchConfig', 'setSearchConfig'] }
// Projects and Tasks (0a32261) run the source's own stores unchanged: reads and
// saves are answered by utils/apolloClient.ts from the local fixtures, and
// their client cache is never reset by route snapshots. Skill sources and the
// Token tab's run meter (4dee901) run the same way, so every run kind reads its
// usage summary exactly as the source does against the same fixtures.
// WEB-BASELINE-REFRESH-009: Task workers' Tasks and the Task locate request (6bd2b69), and the
// definition problems notices (f7fcf90), run the same way.
// WEB-BASELINE-REFRESH-010 (3126536): a run's delegated copies' model options, Save and Stop, too.
// WEB-BASELINE-REFRESH-012 (origin/personal@9e7a458): the Notification Center, the "Update checks" setting, Remote
// Collaboration and their stores run the source's own code against the local fixtures too.
// work-journal-search (design-only): the Memory page's stores run their own code against the local fixtures
// (utils/apolloClient.ts, prototype/memory-search/memoryDesignFixture.ts), so lists, search and the Work Journal respond for real.
// WEB-BASELINE-REFRESH-013 (origin/personal@d74f75a): Manage Nodes (its list, peers, offers, switch and change dialog) and the remote runs run
// the source's own code against the simulated network of nodes (prototype/nodes/network-world.mjs).
// extensions-nodes-baseline-refresh-516 (origin/personal@b768c50): this desktop's node access and automatic node updates read the
// simulated desktop shell (prototype/shared/install-host-scenario.js), as the source's stores do.
// semantic-memory-view-554 (design): `semanticMemory` reads the semantic memory view through utils/apolloClient.ts.
// extensions-nodes-baseline-refresh-736 (origin/personal@032c69e8e1): Settings → Extensions and Manage Nodes run the source's own
// `extensions`, `voiceInput`, `privateNetworkNodes` and `thisNodeAccess` stores; each node's extensions, private network, pairing
// and access codes are answered by the simulated network (prototype/nodes/private-network-world.mjs).
// applications-baseline-refresh-732: `application` and `applicationHost` (the catalog, an application's record, entering it) run the
// source's own code against the local fixtures (prototype/applications/applicationsWorld.mjs, answered below and by utils/apolloClient.ts).
// token-area-baseline-refresh-687: Token Statistics asks for its range, filters and state (the token_* scenarios) as the source does.
const sourceLoadedStores = new Set(['sharedFolders', 'managedComputers', 'nodeComputers', 'application', 'applicationHost', 'applicationRuns', 'applicationLinks', 'mobileNodeSession', 'mobileRunOpening', 'phoneAccess', 'nodeList', 'nodeServerUpdate', 'nodeAccess', 'nodeAutoUpdate', 'remoteCollaborationStore', 'remoteCollaborationOffers', 'remoteCollaborationCapability', 'nodeChangeDialog', 'remoteRuns', 'updateNotifications', 'notificationCenter', 'updateChecksCapability', 'updateAutomation', 'projects', 'projectTasks', 'skillSources', 'tokenUsageMeter', 'tokenUsageAnalytics', 'tokenUsageRunStatistics', 'taskWorkerTasks', 'taskLocator', 'definitionProblems', 'delegatedLaunchDraft', 'memoryExplorerStore', 'memoryInspectorStore', 'memorySearchStore', 'memoryJournalStore', 'integrations', 'semanticMemory', 'memoryBrowse', 'extensions', 'voiceInput', 'privateNetworkNodes', 'thisNodeAccess', 'ownVpn', 'applicationListing', 'applicationPackages', 'personProfile', 'applicationsCapability', 'applicationsPage', 'windowsSetup', 'windowsFolderPick', 'teamStreamRecovery', 'agentRunStreamReachability', 'agentBuilder', 'appBuilder'])

const localActions: Record<string, Set<string>> = {
  appFontSize: new Set(['initialize', 'setPreset', 'resetToDefault']),
  appLayout: new Set(['toggleMobileMenu', 'closeMobileMenu', 'openMobileMenu', 'setHostShellPresentation', 'resetHostShellPresentation']),
  // run-settings-ui-unification (SR-003): `send` routes to the run's own send action, which stays
  // stubbed for stored runs; a Team launched here answers locally, so follow-up messages show.
  activeContext: new Set(['addContextFilePath', 'removeContextFilePath', 'clearContextFilePaths', 'send', 'sendAnswer']),
  agentRunConfig: new Set(['setTemplate', 'setAgentConfig', 'updateAgentConfig', 'setWorkspaceLoading', 'setWorkspaceLoaded', 'setWorkspaceError', 'clearWorkspaceState', 'collapsePanel', 'expandPanel', 'togglePanel', 'markFirstMessageSent', 'clearConfig']),
  agentSelection: new Set(['beginSelectionIntent', 'invalidateSelectionIntent', 'setRunSelection', 'setTeamDraftSelection', 'clearRunSelection', 'promoteTeamDraftLaunch', 'selectRunWithoutShellNavigation', 'selectTeamDraftWithoutShellNavigation', 'clearSelectionWithoutShellNavigation', 'selectRun', 'selectTeamDraft', 'clearSelection']),
  // Background Tasks (Activity tab) are live-only in the source: each stream
  // snapshot upserts one task. The prototype applies the same upsert locally.
  agentBackgroundTask: new Set(['upsertTask']),
  agentTeamContexts: new Set(['addTeamContext', 'replaceTeamContext', 'removeTeamContext', 'focusMember']),
  teamRunConfig: new Set([
    'createDraft', 'setTemplate', 'setConfig', 'applyConfigEdit',
    'applyTeamWorkspaceAuthoringCommand', 'reconcileSelectedDraftTopology',
    'clearRepairNotice', 'focusMember', 'setPendingInput', 'removeDraft',
    'selectDraft', 'replaceSelectedDraft', 'replacePreparedDraft',
    'markWorkspacePreparationFailed', 'prepareSelectedDraftWorkspaces',
    'admitDraftLaunch', 'completeDraftLaunch', 'releaseDraftLaunch',
    'setRuntimeModelCatalogLoading', 'setRuntimeModelCatalog',
    'setRuntimeModelCatalogError', 'clearConfig',
    // Accepted prototype compatibility actions retained outside the refreshed
    // current-source launch boundary.
    'setWorkspaceLoading', 'setWorkspaceLoaded', 'setWorkspaceError',
    'clearWorkspaceState', 'collapsePanel', 'expandPanel', 'togglePanel',
    'markFirstMessageSent',
  ]),
  workspaceCenterView: new Set(['showChat', 'showConfig']),
  // A Team launch runs the current source's own draft planning and hydration;
  // utils/apolloClient.ts answers its create mutation and reads locally with a
  // deterministic created TeamRun.
  agentTeamRun: new Set(['launchDraft', 'hydrateRun']),
  // A Chat first send runs the current source's own send path: the prepare
  // mutation is answered locally (utils/apolloClient.ts) and the stream is the
  // local PrototypeWebSocket, so the chat run view opens exactly as in the source.
  agentRun: new Set(['sendUserInputAndSubscribe', 'ensureAgentStreamConnected']),
  // chat-new-draft-kept-on-navigation: uploads and their finalization are scripted locally (actionResult).
  contextFileUpload: new Set<string>(),
  // Run settings (Edit Config) for an agent or Team run read the resume config
  // and model options through the source's own code and the local adapter.
  // run-settings-ui-unification (round 27): saved Org run settings load like Agent and Team ones.
  // WEB-BASELINE-REFRESH-010 (3126536): the Agent canonical read with its delegated copies, and the
  // reconciliation reads after a Save, run the same way.
  existingRunConfig: new Set(['loadAgentCanonical', 'loadTeamCanonical', 'loadAgentOrgCanonical', 'refreshModelOptions', 'reloadModelOptions', 'readAgentCanonical', 'reloadCanonical', 'retryCanonicalRefresh', 'reconcileAgentFailure', 'reconcileTeamFailure', 'reconcileAgentOrgFailure']),
  // Reads the Org run's configuration through the local GraphQL fixtures (AgentOrgRunConfig).
  // run-settings-ui-unification (SR-003): Stop Agent Org runs the source's stop (local TerminateAgentOrgRun).
  agentOrgContexts: new Set(['readRunConfig', 'stopAndInspect']),
  // run-settings-ui-unification (SR-003): Run Agent Org launches through the source store (local CreateAgentOrgRun).
  agentOrgRun: new Set(['launch', 'terminate']),
  // run-settings-ui-unification / 1cd1a3a: the Org launch page launches through the source's own Org launch path.
  agentOrgLaunchDraft: new Set(['launch']),
  uiError: new Set(['push', 'remove', 'clear', 'toggle', 'open', 'close']),
  mobileWork: new Set(['selectContext', 'setActiveTab', 'requestRunSetup', 'consumeRunSetupIntent', 'requestFilePreview', 'consumeFilePreviewRequest', 'addDraftContextAttachment', 'removeDraftContextAttachment', 'clearDraftContextAttachments', 'consumeDraftContextAttachments', 'getPendingTeamRunAttachments', 'hasPendingTeamRunAttachments', 'addPendingTeamRunAttachment', 'moveDraftAttachmentsToPendingTeamRun', 'removePendingTeamRunAttachment', 'clearPendingTeamRunAttachments', 'consumePendingTeamRunAttachments', 'rememberFocusedTeamMember', 'getRememberedFocusedTeamMember', 'updateFocusedTeamMember', 'clearContext']),
  memoryExplorerStore: new Set(['setSelectedSourceByKey', 'setHomeTab', 'setSelectedAgentFromRoute', 'setSelectedTeamFromRoute', 'setAgentsSearch', 'setTeamsSearch', 'setAgentRunsSearch', 'setTeamRunsSearch', 'changeAgentRunsPage', 'changeTeamRunsPage', 'changeHomePage', 'resetPagesForSourceChange', 'clearSelections']),
  memoryInspectorStore: new Set(['setActiveTab', 'setRawTraceLimit', 'setRawTraceFileName', 'buildVariables', 'clear']),
  mediaLibrary: new Set(['setCategory', 'changePage']),
  // Synchronous catalog reads and local projection helpers used directly by
  // current source presentation (for example the media default-model card).
  llmProviderConfig: new Set(['providerGroups', 'applyProviderSnapshotLocal', 'applyCredentialSetting', 'resetCatalogState', 'refreshCatalog', 'refreshModelList']),
  messagingSetupNavigationStore: new Set(['selectedStepForProvider', 'setSelectedStep', 'clearSelectedStep']),
  messagingProviderScopeStore: new Set(['applyManagedAccountHints', 'setSelectedProvider']),
  messagingVerificationStore: new Set(['resetVerificationChecks', 'setVerificationCheckStatusForProvider', 'setVerificationResultForProvider', 'clearVerificationResultForProvider', 'resetAllProviderVerificationStates']),
  skill: new Set(['setCurrentSkill', 'clearError']),
  // D-19 skill-name checks run as in the source: issue reads resolve locally
  // (utils/apolloClient.ts) and the wrapped import action stays stubbed.
  skillNames: new Set(['fetchIssues', 'runWithSkillNameChecks']),
  application: new Set(['clearError']),
  applicationPackages: new Set(['clearError']),
  // WEB-BASELINE-REFRESH-012: the Notification Center's package Update runs the source action (local UpdateAgentPackage).
  agentPackages: new Set(['isPackageActionLoading', 'clearError', 'updateAgentPackage', 'importAgentPackage', 'removeAgentPackage']),
  // WEB-BASELINE-REFRESH-011 (df15c43): the bulk MCP import runs the source action (its busy state disables the
  // Import button, as in the source) against the local ImportMcpServerConfigs answer.
  toolManagement: new Set(['clearError', 'clearPreviewResult', 'importMcpServerConfigs']),
  // autobyteus-308: "Show internal agents" saves a server setting and reloads the agent list through the source's own actions
  // (the local fixtures apply the setting, as the server does).
  agentDefinition: new Set(['clearDeleteResult', 'invalidateAgentDefinitions', 'reloadAllAgentDefinitions', 'resetAgentPersonalSetting']),
  // package-clone-auto-update-457: "Reset to the package's setting" runs the source's own action; the Reset answer comes from the local
  // fixture (prototype/source-observation/personal-settings-fixtures.mjs through utils/apolloClient.ts).
  agentTeamDefinition: new Set(['resetAgentTeamPersonalSetting']),
  agentOrgDefinition: new Set(['resetPersonalSetting']),
  serverSettings: new Set(['fetchServerSettings', 'reloadServerSettings', 'updateServerSetting', 'deleteServerSetting', 'fetchSearchConfig', 'setSearchConfig']),
  nodeStore: new Set(['replaceSnapshot', 'persistSnapshotToLocalStorage', 'persistCurrentSnapshotToLocalStorage', 'applyRegistrySnapshot', 'ensureBrowserEmbeddedNodePresent', 'initializeRegistry', 'getEntryById', 'getEntryBaseUrl', 'identifyNode', 'upsertRegistry', 'addRemoteNode', 'removeRemoteNode', 'renameNode', 'teardownRegistryListener', 'setNodeAutoUpdate']),
  windowNodeContext: new Set(['initializeFromWindowContext', 'bindNodeContext', 'getBoundEndpoints', 'waitForBoundBackendReady']),
  server: new Set(['initialize', 'waitForServerReady', 'handleElectronServerInitialization', 'handleBrowserServerConnection', 'attemptServerConnection', 'updateServerStatus', 'restartServer', 'resetServerDataAndRestart', 'checkServerHealth']),
  // WEB-BASELINE-REFRESH-012: the Notification Center marks the app update read and clears it through the host bridge.
  appUpdate: new Set(['initialize', 'checkForUpdates', 'downloadUpdate', 'installUpdateAndRestart', 'dismissNotice', 'applyRemoteState', 'markNotificationRead', 'clearNotification', 'setAutoCheck', 'setAutomaticUpdate']),
  browserShell: new Set(['initialize', 'openTab', 'navigateTab', 'reloadTab', 'focusSession', 'setActiveSession', 'updateHostBounds', 'setDeviceEmulation', 'closeSession']),
  agentContexts: new Set(['createRunFromTemplate', 'removeRun', 'lockConfig', 'promoteTemporaryId', 'upsertProjectionContext', 'patchConfigOnly']),
  fileExplorer: new Set([
    '_getOrCreateWorkspaceState',
    'toggleFolder',
    'openFile',
    'openFilePreview',
    '_openFileWithMode',
    'setActiveFile',
    'setFileMode',
    'closeFile',
    'closeAllFiles',
    'closeOtherFiles',
    'navigateToNextTab',
    'navigateToPreviousTab',
  ]),
  runFileChanges: new Set(['replaceRunProjection', 'mergeRunProjection', 'upsertFromLivePayload', 'clearRun']),
  // Opening a stored run executes the current source's own open/hydration
  // actions; their GraphQL reads are answered locally by utils/apolloClient.ts
  // from the same deterministic fixtures used for source observation.
  runHistory: new Set([
    'applyRunNavigationTeamFocus', 'focusTeamMemberAndEnsureHydrated', 'selectTreeRun',
    'openRun', 'openTeamMemberRun', 'inspectTeamMember', 'getTeamMemberInspectionAttempt',
    'reconcileFocusedTeamMemberProjection', 'refreshRunNavigationTopology', 'applyRunNavigationEffect',
    'ensureWorkspaceByRootPath', 'resolveWorkspaceMetadataByRootPath', 'markRunAsActive', 'markRunAsInactive',
    'reconcileActiveRunIds', 'applyAgentOrgActivity', 'markTeamAsActive', 'markTeamAsInactive',
    'reconcileActiveTeamRunIds', 'refreshAgentResumeConfig', 'refreshTeamResumeConfig',
    'refreshTreeQuietly',
    // WEB-BASELINE-REFRESH-008 (39d0e99): adding a folder from the Workspaces header creates it
    // through the source's own action (workspace.createWorkspace, answered locally).
    'createWorkspace',
    // run-section-baseline-refresh-775: the run section's reads and row actions run the source's own code; the synthetic
    // run world answers them (prototype/run-section/runSectionWorld.mjs through utils/apolloClient.ts).
    'loadWorkspaceCatalogForNavigation', 'refreshAgentOrgHistory', 'refreshAgentOrgHistoryItem', 'fetchWorkspaceHistory',
    'deleteRun', 'archiveRun', 'deleteTeamRun', 'archiveTeamRun', 'deleteAgentOrgRun', 'archiveAgentOrgRun',
  ]),
  // Projects (0a32261): a new-workspace row creates its workspace through the
  // source's own action; utils/apolloClient.ts answers CreateWorkspace locally.
  workspace: new Set(['createWorkspace', 'registerSkillWorkspace', 'registerSemanticMemoryWorkspace', 'acquireFileExplorerLiveSession', 'releaseFileExplorerLiveSession', 'clearFileExplorerLiveSessionForWorkspace', 'connectFileExplorerLiveStream', 'disconnectFileExplorerLiveStream', 'disconnectAllFileExplorerLiveStreams', 'refreshFileExplorerSnapshot', 'fetchFolderChildren']),
}

type RuntimeSnapshot = { item: { path: string, scenario: string, mobile?: string }, actualPath: string, state: Record<string, any>, primaryNavHeight?: string | null, bootstrapPending?: boolean }
type PrototypePinia = Pinia & { _s: Map<string, any> }
const snapshots = runtimeFixture.snapshots as Record<string, RuntimeSnapshot>

const clone = <T>(value: T): T => {
  if (value instanceof Map) {
    return new Map(Array.from(value.entries(), ([key, entry]) => [clone(key), clone(entry)])) as T
  }
  if (value instanceof Set) return new Set(Array.from(value, clone)) as T
  if (value instanceof Date) return new Date(value.getTime()) as T
  if (Array.isArray(value)) return value.map(clone) as T
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, clone(entry)])) as T
  }
  return value
}
// token-area-687 (design): the folder of the token area's example runs, beside the captured one.
for (const snapshot of Object.values(snapshots)) {
  const held = snapshot.state?.workspace
  if (!held?.workspaces?.['workspace-prototype']) continue
  const copy = <T>(value: T): T => JSON.parse(JSON.stringify(value).replaceAll('prototype-workspace', 'supplier-review').replaceAll('workspace-prototype', 'workspace-supplier-review'))
  for (const map of ['workspaces', 'workspaceMetadataById', 'workspaceMetadataLoadStateById']) if (held[map]?.['workspace-prototype']) held[map]['workspace-supplier-review'] = copy(held[map]['workspace-prototype'])
  if (held.workspaceMetadataIdsByRootPath) held.workspaceMetadataIdsByRootPath['/synthetic/supplier-review'] = 'workspace-supplier-review'
}
// vault-settings-baseline-refresh-779: the captured catalogs predate the media models that Basics' "Default media models" reads.
for (const snapshot of Object.values(snapshots)) {
  const captured = snapshot.state?.llmProviderConfig?.catalogByRuntimeKind?.autobyteus?.providersById?.['mock-provider']
  if (captured) Object.assign(captured, mediaCatalogModels)
}
const readyStoreState = (storeId: string, ready: (state: Record<string, any>) => boolean): Record<string, any> | undefined =>
  Object.values(snapshots).find(snapshot => snapshot.item.scenario === 'populated' && snapshot.state?.[storeId] && ready(snapshot.state[storeId]))?.state?.[storeId]
const canonicalPath = (value: string): string => {
  const url = new URL(value, window.location.origin)
  return `${url.pathname}${url.searchParams.size ? `?${url.searchParams.toString()}` : ''}`
}
const normalizePath = (): string => canonicalPath(`${window.location.pathname}${window.location.search}`)
const defaultRouteAliases: Record<string, string> = {
  '/agents': '/agents?view=list',
  '/agent-teams': '/agent-teams?view=team-list',
  '/agent-orgs': '/agent-orgs?view=org-list',
  '/memory': '/memory?view=home&tab=agents',
  '/nodes': '/nodes?tab=manage',
}
type AgentOrgRuntimeRoute = {
  scenario: string
  phase: 'config' | 'active'
}

type AgentTeamRuntimeRoute = {
  scenario: string
  phase: 'config' | 'active'
}

const agentOrgRuntimeRoute = (): AgentOrgRuntimeRoute | null => {
  if (window.location.pathname !== '/workspace') return null
  const query = new URLSearchParams(window.location.search)
  if (query.get('root') !== 'org') return null
  const phase = query.get('phase') === 'active' ? 'active' : 'config'
  return {
    phase,
    scenario: `workspace_agent_org_${phase}`,
  }
}

const agentTeamRuntimeRoute = (): AgentTeamRuntimeRoute | null => {
  if (window.location.pathname !== '/workspace') return null
  const query = new URLSearchParams(window.location.search)
  if (query.get('root') !== 'team') return null
  const phase = query.get('phase') === 'active' ? 'active' : 'config'
  return {
    phase,
    scenario: phase === 'active' ? 'workspace_team_active' : 'workspace_team_run_config_correction',
  }
}

const setAgentOrgRuntimePhase = (phase: 'config' | 'active', router?: Router): AgentOrgRuntimeRoute | null => {
  const current = agentOrgRuntimeRoute()
  if (!current) return null
  const url = new URL(window.location.href)
  url.searchParams.set('phase', phase)
  if (router) {
    void router.replace({
      path: url.pathname,
      query: Object.fromEntries(url.searchParams.entries()),
      hash: url.hash,
    })
  } else {
    window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`)
  }
  return { ...current, phase, scenario: `workspace_agent_org_${phase}` }
}

const scenario = (): string => agentOrgRuntimeRoute()?.scenario || agentTeamRuntimeRoute()?.scenario || localStorage.getItem(SCENARIO_KEY) || DEFAULT_SCENARIO
const context = (): string => localStorage.getItem(CONTEXT_KEY) || (window.location.pathname === '/mobile' || window.location.pathname === '/android' || window.location.pathname === '/ios' ? 'unpaired' : DEFAULT_CONTEXT)

const findSnapshot = (): [string, RuntimeSnapshot] => {
  const path = normalizePath()
  // Projects pages (0a32261) have their own captured snapshots. A created
  // Project or Task (synthetic ID) uses the snapshot of the same page type.
  const pathname = window.location.pathname
  const hasCapturedPath = Object.values(snapshots).some(value => canonicalPath(value.item.path) === path)
  const projectReviewPath = hasCapturedPath || !pathname.startsWith('/projects/') ? null
    // A Temp task page (4d469b0) uses the captured Temp task page.
    : pathname.startsWith('/projects/temp-tasks/tasks/') ? '/projects/temp-tasks/tasks/temp-task-links'
      : pathname.replace(/^\/projects\/[^/]+/, '/projects/project-prototype-launch').replace(/\/tasks\/(?!new$)[^/]+/, '/tasks/task-outline')
  // package-clone-auto-update-457: the editor or detail page of another definition (the Daily Assistant, a hand-made agent) takes the shell
  // snapshot of the captured one (the tool catalog and skill list load with it), as the same page type does for a created Project.
  const definitionPageAlias = hasCapturedPath ? null : (() => {
    const query = new URLSearchParams(window.location.search)
    const view = query.get('view')
    const stand = { '/agents': ['agent-researcher', ['edit', 'detail']], '/agent-teams': ['team-product', ['team-edit', 'team-detail']], '/agent-orgs': ['org-product-launch', ['org-edit', 'org-detail']] }[pathname] as [string, string[]] | undefined
    return stand && view && stand[1].includes(view) && query.get('id') ? canonicalPath(`${pathname}?view=${view}&id=${stand[0]}`) : null
  })()
  const aliasedPath = projectReviewPath || definitionPageAlias || defaultRouteAliases[path] || path
  const wantedScenario = scenario()
  const wantedContext = context()
  const entries = Object.entries(snapshots)
  const exactEntry = entries.find(([, value]) =>
    value.item.scenario === wantedScenario
    && (value.item.mobile || 'desktop') === wantedContext
    && canonicalPath(value.item.path) === aliasedPath)
  if (exactEntry) return exactEntry
  const scenarioRedirectEntry = entries.find(([, value]) =>
    value.item.scenario === wantedScenario
    && (value.item.mobile || 'desktop') === wantedContext
    && canonicalPath(value.actualPath) === path)
  if (scenarioRedirectEntry) return scenarioRedirectEntry
  // delegated-copy-task-locator: a Projects sub-page in a non-default scenario (for example the
  // empty Temp tasks board) takes the shell of that scenario's captured Projects page; its
  // Projects and Task stores are loaded by the source code, never from the snapshot.
  const projectsScenarioEntry = pathname.startsWith('/projects/') ? entries.find(([, value]) =>
    value.item.scenario === wantedScenario
    && (value.item.mobile || 'desktop') === wantedContext
    && canonicalPath(value.item.path) === '/projects') : undefined
  if (projectsScenarioEntry) return projectsScenarioEntry
  const populatedEntry = entries.find(([, value]) =>
    value.item.scenario === DEFAULT_SCENARIO
    && (value.item.mobile || 'desktop') === wantedContext
    && canonicalPath(value.item.path) === aliasedPath)
  if (populatedEntry) return populatedEntry
  const desktopEntry = entries.find(([, value]) =>
    value.item.scenario === DEFAULT_SCENARIO
    && canonicalPath(value.item.path) === aliasedPath)
  if (desktopEntry) return desktopEntry
  return ['populated|desktop|/', snapshots['populated|desktop|/']]
}

const CAPTURED_SETTINGS_PAGES: Record<string, string> = { toolManagement: '/settings?section=mcp-servers', agentPackages: '/settings?section=agent-packages', appDataMigrations: '/settings?section=server-settings&mode=migrations' }
/** Once per page load, so that what the user removed stays away. */
const addCapturedSettingsData = (store: any): void => {
  const done = (localFixtureState.capturedSettingsStores ??= []) as string[]
  if (done.includes(store.$id)) return
  done.push(store.$id)
  const path = CAPTURED_SETTINGS_PAGES[store.$id]
  const page = (wanted: string) => Object.values(snapshots).find(({ item, state }) => item.scenario === wanted && item.path === path && state?.[store.$id])
  const captured = (page(scenario()) ?? page(DEFAULT_SCENARIO))?.state?.[store.$id] ?? {}
  for (const [key, value] of Object.entries(captured)) if (Array.isArray(value) && !store[key]?.length) store[key] = clone(value)
}

const actionResult = (store: any, action: string, args: any[] = []): any => {
  // memory-baseline-refresh-554 (autobyteus-320): voice input in Memory → Search plays a scripted capture.
  if (isMemorySearchVoice(store, action, args)) return memorySearchVoice(store, action, args)
  // chat-new-draft-kept-on-navigation: a New chat attachment "uploads" locally (scripted). The draft
  // keeps a browser-local preview of the chosen file; nothing leaves the browser.
  if (store.$id === 'contextFileUpload' && action === 'finalizeDraftAttachments') {
    return (args[0]?.attachments || []).map((attachment: any) => (attachment?.kind === 'uploaded' ? { ...attachment, phase: 'final' } : attachment))
  }
  // ios-demo-mode-279 (A-03): the node's published context-file limits (synthetic): attaching a file checks them first.
  if (store.$id === 'contextFileUpload' && action === 'readSizeLimits') {
    return { otherFileMaxBytes: 25 * 1024 * 1024, audioVideoMaxBytes: 200 * 1024 * 1024, audioVideoMimeTypes: ['audio/mpeg', 'audio/mp4', 'audio/wav', 'video/mp4', 'video/quicktime'] }
  }
  if (store.$id === 'contextFileUpload' && action === 'uploadAttachment') {
    const file = args[0]?.file as File | undefined
    const name = file?.name || 'attachment'
    const storedFilename = `prototype-${Date.now()}-${name}`
    const locator = file ? URL.createObjectURL(file) : `blob:${storedFilename}`
    // ios-demo-mode-279: the demo's reply names an attached file by its own name, not its local address.
    rememberDemoAttachment(locator, name)
    return createUploadedContextAttachment({
      storedFilename,
      locator,
      displayName: name,
      phase: 'draft',
      type: file ? inferContextAttachmentType(file) : 'Text',
    })
  }
  if (action.startsWith('is')) return false
  if (action.startsWith('get')) return undefined
  if (action.startsWith('fetchAllAgentDefinitions')) {
    // WEB-BASELINE-REFRESH-014: the `empty` scenario has no agents, also on a page with no captured empty snapshot
    // (Server Settings → Basics → GitHub then shows "No agents yet."), as the source's node answers it.
    if (scenario() === 'empty') store.agentDefinitions = []
    return store.allAgentDefinitions || store.agentDefinitions || []
  }
  if (action.startsWith('fetchAllAgentTeamDefinitions')) return store.allAgentTeamDefinitions || store.agentTeamDefinitions || []
  // run-settings-ui-unification (round 22): stopping a run succeeds (scripted; nothing runs).
  if ((store.$id === 'agentRun' && action === 'terminateRun') || (store.$id === 'agentTeamRun' && action === 'terminateTeamRun')) return true
  if (action === 'fetchApplications') return store.applications || []
  if (action === 'fetchApplicationById') return store.currentApplication
  if (store.$id === 'llmProviderConfig' && action === 'fetchProvidersWithModels') {
    // Current source keeps one catalog snapshot per runtime. When the selected
    // route snapshot never loaded it, reuse the deterministic ready catalog
    // captured from the pinned source without touching credential state.
    const runtime = String(args[0] || 'autobyteus')
    if (store.catalogByRuntimeKind?.[runtime]?.state !== 'ready') {
      const reference = readyStoreState('llmProviderConfig', state => state.catalogByRuntimeKind?.[runtime]?.state === 'ready')
      if (reference) store.$patch({ catalogByRuntimeKind: { ...store.catalogByRuntimeKind, [runtime]: isIosDemo() ? demoModelNames(clone(reference.catalogByRuntimeKind[runtime])) : clone(reference.catalogByRuntimeKind[runtime]) } })
    }
    return store.catalogByRuntimeKind?.[runtime]
  }
  // run-settings-baseline-refresh-820: a picker's background re-read and "Refresh models" (the source's refreshCatalog /
  // refreshModelList) re-read a loaded list: it shows "Refreshing models…" for a moment, then the same list (scripted).
  if (store.$id === 'llmProviderConfig' && action === 'readRuntimeCatalog') {
    const runtime = String(args[0] || 'autobyteus')
    const current = store.catalogSnapshot(runtime)
    if (!args[1] || current.state !== 'ready') return current
    store.$patch({ catalogByRuntimeKind: { ...store.catalogByRuntimeKind, [runtime]: { ...current, refreshing: true, refreshError: null } } })
    return new Promise(resolve => window.setTimeout(() => {
      if (providerKeysPageOpen()) return resolve(store.catalogSnapshot(runtime)) // vault-settings-779 (design)
      store.$patch({ catalogByRuntimeKind: { ...store.catalogByRuntimeKind, [runtime]: { ...store.catalogSnapshot(runtime), refreshing: false, refreshError: null } } })
      resolve(store.catalogSnapshot(runtime))
    }, 450))
  }
  if (store.$id === 'llmProviderConfig' && action === 'fetchProviderCredentialSettings') {
    if (!store.hasFetchedProviderCredentialSettings) {
      const reference = readyStoreState('llmProviderConfig', state => state.hasFetchedProviderCredentialSettings)
      if (reference) store.$patch({ providerCredentialSettings: clone(reference.providerCredentialSettings), hasFetchedProviderCredentialSettings: true })
    }
    return store.providerCredentialSettings || []
  }
  if (action === 'fetchRuntimeAvailabilities') return store.availabilities || []
  if (store.$id === 'workspace' && action === 'ensureWorkspaceMetadata') {
    const workspaceId = args[0]?.workspaceId || args[0]?.id
    return workspaceId ? store.workspaces?.[workspaceId] : undefined
  }
  if (store.$id === 'workspace' && action === 'acquireFileExplorerLiveSession') return () => {}
  if (store.$id === 'fileExplorer' && action === 'fetchFolderChildren') {
    const workspaceId = String(args[0] || 'workspace-prototype')
    const folderPath = String(args[1] || '').replace(/^\/+|\/+$/g, '')
    const fileState = store._getOrCreateWorkspaceState(workspaceId)
    const TreeNode = fileState.tree?.constructor
    const makeNode = (name: string, path: string, isFile: boolean, children: any[], id: string): any => TreeNode
      ? new TreeNode(name, path, isFile, children, id, true)
      : { id, name, path, is_file: isFile, childrenLoaded: true, children }
    // semantic-memory-view-554 (design): an agent's semantic memory folder as a read-only workspace (every folder loaded).
    const semanticAgentId = agentIdOfSemanticWorkspace(workspaceId)
    if (semanticAgentId) {
      if (folderPath) return undefined
      const byId: Record<string, any> = {}
      const build = (entry: SemanticTreeEntry): any => {
        const node = makeNode(entry.name, entry.path, entry.isFile, entry.children.map(build), `sem:${entry.path}`)
        // A symbolic link is listed, never entered or opened (the explorer's read-only mode reads this flag).
        if (entry.isLink) node.isLink = true
        byId[node.id] = node
        return node
      }
      const root = makeNode(semanticAgentId, '', false, semanticTreeOf(semanticAgentId, scenario()).map(build), 'root')
      byId.root = root
      fileState.tree = root
      fileState.nodeIdToNode = byId
      return undefined
    }
    // ios-demo-mode-279: the demo's folder holds the files its conversations name (every folder already loaded).
    if (isIosDemo()) {
      if (folderPath) return undefined
      const { root: demoRoot, byId } = demoFolderTree('demo-workspace', makeNode)
      fileState.tree = demoRoot
      fileState.nodeIdToNode = byId
      return undefined
    }
    const evidence = makeNode('evidence.md', 'docs/evidence.md', true, [], 'node-evidence')
    const docs = makeNode('docs', 'docs', false, [evidence], 'node-docs')
    const requirements = makeNode('requirements.md', 'requirements.md', true, [], 'node-requirements')
    if (folderPath === 'docs') {
      const currentDocs = fileState.nodeIdToNode?.['node-docs'] || docs
      currentDocs.children = [evidence]
      currentDocs.childrenLoaded = true
      fileState.nodeIdToNode = { ...fileState.nodeIdToNode, 'node-docs': currentDocs, 'node-evidence': evidence }
      return undefined
    }
    const root = makeNode(workspaceId.startsWith('skill_ws_') ? workspaceId.slice('skill_ws_'.length) : 'Prototype Workspace', '', false, [docs, requirements], 'root')
    fileState.tree = root
    fileState.nodeIdToNode = { root, 'node-docs': docs, 'node-evidence': evidence, 'node-requirements': requirements }
    return undefined
  }
  if (action === 'fetchAllSkills') {
    if (designOnlyLayersEnabled()) {
      const own = new Set(integrationSkillNames())
      store.skills = [...(store.skills || []).filter((skill: { name?: string }) => !own.has(String(skill.name))), ...integrationSkills()]
    }
    return store.skills || []
  }
  if (action === 'fetchSkill') {
    const selected = (store.skills || []).find((skill: { name?: string }) => skill.name === args[0]) || null
    store.currentSkill = selected
    return selected
  }
  if (action === 'fetchSkillFileTree') {
    store.currentSkillTree = JSON.stringify([
      { name: 'SKILL.md', path: 'SKILL.md', isDirectory: false },
      { name: 'references', path: 'references', isDirectory: true, children: [{ name: 'fixture.md', path: 'references/fixture.md', isDirectory: false }] },
    ])
    return undefined
  }
  if (action === 'readFileContent') return '# Prototype Research\n\nUse only deterministic fixture evidence.'
  if (action === 'createAgentDefinition') {
    const input = args[0] || {}
    const template = clone((store.agentDefinitions || [])[0] || {})
    const created = {
      ...template,
      ...clone(input),
      __typename: 'AgentDefinition',
      id: input.id || 'agent-created-fixture',
      avatarUrl: input.avatarUrl || null,
      skillNames: input.skillNames || [],
      toolNames: input.toolNames || [],
      inputProcessorNames: input.inputProcessorNames || [],
      llmResponseProcessorNames: input.llmResponseProcessorNames || [],
      toolExecutionResultProcessorNames: input.toolExecutionResultProcessorNames || [],
      toolInvocationPreprocessorNames: input.toolInvocationPreprocessorNames || [],
      lifecycleProcessorNames: input.lifecycleProcessorNames || [],
      defaultLaunchConfig: input.defaultLaunchConfig || null,
      // memory-baseline-refresh-554: the node answers the semantic memory folder of an agent that has one.
      semanticMemoryEnabled: input.semanticMemoryEnabled === true,
      semanticMemoryPath: input.semanticMemoryEnabled ? semanticMemoryPathOf(String(input.id || 'agent-created-fixture')) : null,
    }
    store.agentDefinitions = [created, ...(store.agentDefinitions || [])]
    return created
  }
  if (action === 'updateAgentDefinition') {
    const input = clone(args[0] || {})
    const existing = (store.agentDefinitions || []).find((item: { id?: string }) => item.id === input.id)
    if (!existing) return null
    const updated = { ...existing, ...input }
    // memory-baseline-refresh-554: the node answers the semantic memory folder of an agent that has one.
    if ('semanticMemoryEnabled' in input) updated.semanticMemoryPath = input.semanticMemoryEnabled ? semanticMemoryPathOf(String(input.id)) : null
    store.agentDefinitions = (store.agentDefinitions || []).map((item: { id?: string }) => item.id === input.id ? updated : item)
    return updated
  }
  if (action === 'deleteAgentDefinition') {
    const id = String(args[0] || '')
    store.agentDefinitions = (store.agentDefinitions || []).filter((item: { id?: string }) => item.id !== id)
    const result = { success: true, message: 'Synthetic operation completed.' }
    store.deleteResult = result
    return result
  }
  if (action === 'createAgentTeamDefinition') {
    const input = clone(args[0] || {})
    const template = clone((store.agentTeamDefinitions || [])[0] || {})
    const created = { ...template, ...input, __typename: 'AgentTeamDefinition', id: input.id || 'team-created-fixture' }
    store.agentTeamDefinitions = [created, ...(store.agentTeamDefinitions || [])]
    return created
  }
  if (action === 'updateAgentTeamDefinition') {
    const input = clone(args[0] || {})
    const existing = (store.agentTeamDefinitions || []).find((item: { id?: string }) => item.id === input.id)
    if (!existing) return null
    const updated = { ...existing, ...input }
    store.agentTeamDefinitions = (store.agentTeamDefinitions || []).map((item: { id?: string }) => item.id === input.id ? updated : item)
    return updated
  }
  if (action === 'deleteAgentTeamDefinition') {
    const id = String(args[0] || '')
    store.agentTeamDefinitions = (store.agentTeamDefinitions || []).filter((item: { id?: string }) => item.id !== id)
    return true
  }
  // vault-settings-779: a click in the settings menu keeps the address, so these stores get the data of their captured page when the page reads it.
  if (store.$id in CAPTURED_SETTINGS_PAGES && action.startsWith('fetch')) addCapturedSettingsData(store)
  if (store.$id === 'toolManagement' && action === 'fetchMcpServers') {
    // vault-settings-779: the MCP servers whose secrets Key Vault → Others lists; once per page load, so a deleted one stays away.
    const added = (localFixtureState.vaultServerIds ??= []) as string[]
    const servers = vaultServers().filter((server) => !added.includes(server.serverId))
    added.push(...servers.map((server) => server.serverId))
    if (servers.length) store.mcpServers = [...(store.mcpServers || []), ...servers]
    return store.mcpServers
  }
  if (store.$id === 'toolManagement' && action === 'configureMcpServer') {
    const input = clone(args[0] || {})
    const savedConfig = { __typename: 'StdioMcpServerConfig', serverId: input.serverId || 'prototype-files', transportType: input.transportType || 'STDIO', enabled: input.enabled ?? true, command: input.command || 'mock-adapter', args: input.args || [], env: input.env || {}, cwd: input.cwd || '/synthetic', ...input }
    store.mcpServers = [savedConfig, ...(store.mcpServers || []).filter((item: { serverId?: string }) => item.serverId !== savedConfig.serverId)]
    return { savedConfig }
  }
  if (store.$id === 'toolManagement' && action === 'deleteMcpServer') {
    const id = String(args[0] || '')
    store.mcpServers = (store.mcpServers || []).filter((item: { serverId?: string }) => item.serverId !== id)
    return { success: true, message: 'Synthetic operation completed.' }
  }
  if (action === 'saveProviderApiKey') return true
  if (/^(?:enable|disable|update|refresh|save|create|delete|remove|reload|check|import|install)/i.test(action)) {
    return { success: true, message: 'Synthetic operation completed.' }
  }
  return undefined
}

export default defineNuxtPlugin({
  name: 'prototype-state',
  setup(nuxtApp) {
    // mobile-experience-redesign (design-only): the first visit to /mobile in a browser starts as an already paired phone
    // (an inert fixture session), so the review needs no setup on the phone. Unpair still shows the pairing screen; the
    // `unpaired` scenario or `autobyteus.prototype.mobileSeeded` removed starts unpaired/paired again.
    if ((window.location.pathname === '/mobile' || window.location.pathname === '/android') && !localStorage.getItem('autobyteus.prototype.mobileSeeded')) {
      localStorage.setItem('autobyteus.prototype.mobileSeeded', '1')
      if (!localStorage.getItem(CONTEXT_KEY)) localStorage.setItem(CONTEXT_KEY, 'paired')
      // phone-account-switch-902 (design): the phone's example starts with several accounts and agents running on them.
      if (!localStorage.getItem('autobyteus.prototype.runtimeAccounts')) localStorage.setItem('autobyteus.prototype.runtimeAccounts', 'phone')
      if (!localStorage.getItem('autobyteus.remote_access.mobile_session') && localStorage.getItem(CONTEXT_KEY) === 'paired') {
        const now = '2026-11-06T08:00:00.000Z'
        localStorage.setItem('autobyteus.remote_access.mobile_session', JSON.stringify({
          entryId: 'mobile-paired-node', serverBaseUrl: window.location.origin, nodeName: 'Home Mac', credential: 'prototype_mobile_session',
          device: { deviceId: 'prototype-phone', displayName: 'Prototype phone', clientFacingBaseUrl: window.location.origin, createdAt: now, lastSeenAt: now, revokedAt: null },
          pairedAt: now,
        }))
      }
    }
    installHostScenario({ context: context(), scenario: scenario() })
    // The retained source editor defaults to jsDelivr. Ordinary prototype
    // review must remain network-independent, so use the checked-in mirror.
    monacoLoader.config({ paths: { vs: '/prototype-assets/monaco/vs' } })
    // ios-demo-mode-279 (A-04): every Heroicon is local (the checked-in package set), so no icon is fetched from
    // api.iconify.design at run time; the captured collections then add the rest.
    addCollection(heroiconsCollection as any)
    for (const collection of Object.values(iconCollections)) {
      addCollection(collection as any)
    }
    // The source measures its primary-navigation section once at mount, before
    // or after the bound-node capabilities resolve depending on the entry route.
    // Reproduce the exact initial split recorded from the pinned source for the
    // selected snapshot (capability-gated routes resolve first).
    // WEB-BASELINE-REFRESH-009: only where the left panel is docked (md and wider), as captured; a
    // narrow window mounts the panel when its drawer opens and measures it then, as the source does.
    // WEB-BASELINE-REFRESH-013: where the left panel is not part of the entry route (Settings), the source measures it when a later
    // in-app navigation mounts it. Its Applications entry is there at that moment only when the Applications capability was already
    // read, which Server Settings → Basics does (its Applications card); from any other Settings section the split is the one of the
    // workspace route (the entry is not there yet). A docked panel (md and wider) only.
    const NAV_HEIGHT_KEY = 'autobyteus.app-left-panel.primary-nav-height'
    const isBasicsRoute = (path: string, query: Record<string, any>): boolean => path === '/settings' && query.section === 'server-settings' && (!query.mode || query.mode === 'quick')
    let applicationsCapabilityRead = isBasicsRoute(window.location.pathname, Object.fromEntries(new URLSearchParams(window.location.search)))
    if (!localStorage.getItem(NAV_HEIGHT_KEY) && window.matchMedia('(min-width: 768px)').matches) {
      const [, initialSnapshot] = findSnapshot()
      if (initialSnapshot?.primaryNavHeight) localStorage.setItem(NAV_HEIGHT_KEY, initialSnapshot.primaryNavHeight)
    }
    const pinia = nuxtApp.$pinia as PrototypePinia
    const router = nuxtApp.$router as Router
    installProviderKeysPage(nuxtApp.vueApp, () => useLLMProviderConfigStore(pinia as any))
    // UI mutations remain local to the current browser context. Overlays keep
    // their visible result across client-side navigation without introducing
    // persistence, a backend, or cross-reviewer mutable state.
    const stateOverlays = new Map<string, Record<string, any>>()
    const hostOwnedStores = new Set(['server', 'nodeStore', 'windowNodeContext', 'appUpdate', 'extensions', 'voiceInput', 'browserShell'])
    const richExperienceOwnedStores = new Set(['agentContexts', 'agentTeamContexts', 'agentBackgroundTask', 'agentActivity', 'fileExplorer', 'runFileChanges'])
    const agentOrgRuntimeOwnedStores = new Set(['agentDefinition', 'agentTeamDefinition', 'agentRunConfig', 'teamRunConfig', 'agentSelection', 'runHistory'])
    const agentOrgRuntimeRequiredStores = ['agentContexts', 'agentSelection', 'workspace', 'runHistory', 'agentDefinition', 'agentTeamDefinition', 'agentRunConfig', 'teamRunConfig']
    let lastAppliedAgentOrgRuntimeKey = ''
    let agentOrgRuntimeApplyScheduled = false
    const scheduleAgentOrgRuntimeScenario = (): void => {
      if (!agentOrgRuntimeRoute() || agentOrgRuntimeApplyScheduled) return
      agentOrgRuntimeApplyScheduled = true
      queueMicrotask(() => {
        agentOrgRuntimeApplyScheduled = false
        const runtime = agentOrgRuntimeRoute()
        if (!runtime) return
        const key = `${window.location.pathname}${window.location.search}`
        if (key === lastAppliedAgentOrgRuntimeKey) return
        if (!agentOrgRuntimeRequiredStores.every(storeId => pinia._s.has(storeId))) return
        const applied = applyExperienceScenario({ scenario: runtime.scenario, context: context() }) as { applied?: boolean }
        if (applied?.applied) lastAppliedAgentOrgRuntimeKey = key
      })
    }
    // Source state captured as JSON loses Map/Set types. Remember which state
    // keys the current source initializes as Map/Set and restore that type
    // after every snapshot/overlay patch.
    const restoreCollectionTypes = (store: any, kinds: Map<string, 'map' | 'set'>): void => {
      for (const [key, kind] of kinds) {
        const value = store[key]
        if (kind === 'map' && !(value instanceof Map)) store[key] = new Map(value && typeof value === 'object' ? Object.entries(value) : [])
        if (kind === 'set' && !(value instanceof Set)) store[key] = new Set(Array.isArray(value) ? value : [])
      }
    }
    const collectionKinds = new Map<string, Map<string, 'map' | 'set'>>()
    const liveMapKeys: Record<string, string[]> = {
      workspace: ['fileSystemConnections', 'fileExplorerLiveConsumers', 'fileExplorerSnapshotRefreshes', 'workspaceMetadataRegistrationTasks'],
      fileExplorer: ['fileExplorerStateByWorkspace'],
    }
    // Once a chat has been sent in this browser context, the run it created is
    // live client state, as in the source (a single-page app keeps its stores
    // across navigation). Route snapshots are then no longer re-applied to the
    // run-owning stores, so the run stays in the Workspaces tree and can be
    // reopened after navigating elsewhere.
    let liveRunSession = false
    // run-settings-ui-unification (SR-003): the open center panel (conversation or settings) is live too;
    // stopping a launched Org from its settings changes the route and must not close them.
    const liveRunStores = new Set(['agentContexts', 'agentSelection', 'runHistory', 'chatDraft', 'workspace', 'agentRun', 'workspaceCenterView'])
    const patchStore = (store: any): void => {
      // ios-demo-mode-279 (A-08): the font-size store exposes its state read only and keeps it itself (the phone's Text
      // size, localStorage); a captured snapshot written over it only raised Vue's readonly warnings.
      if (store.$id === 'appFontSize') return
      // vault-settings-baseline-refresh-779: the open API Keys page owns the provider store.
      if (store.$id === 'llmProviderConfig' && providerKeysPageOpen()) return
      if (!collectionKinds.has(store.$id)) {
        collectionKinds.set(store.$id, new Map(Object.entries(store.$state)
          .filter(([, value]) => value instanceof Map || value instanceof Set)
          .map(([key, value]) => [key, value instanceof Map ? 'map' : 'set'])))
      }
      const [, selected] = findSnapshot()
      // ios-demo-mode-279: the demo's sample names (its models say they are samples; the demo folder).
      const state = isIosDemo() ? demoModelNames(selected?.state?.[store.$id]) : selected?.state?.[store.$id]
      // Live file-explorer sessions and loaded trees are Map-typed client state
      // that captured JSON snapshots cannot carry. Keep the live values across
      // a route re-patch, as the source keeps them across navigation.
      const liveMaps = (liveMapKeys[store.$id] || [])
        .map(key => [key, store[key]] as const)
        .filter(([, value]) => value instanceof Map)
      const isRichExperience = scenario().startsWith('workspace_') || scenario().startsWith('mobile_')
      // WEB-BASELINE-REFRESH-008: on the desktop, the Workspaces history is loaded only when the
      // source loads it (the left panel's own fetchTree, answered by utils/apolloClient.ts), never
      // from a route snapshot. A narrow window that has not shown the left panel has no history,
      // so a Task root it hosts is not openable there, exactly as in the source (4d469b0).
      const historyLoadedBySource = store.$id === 'runHistory' && context() === 'desktop' && !isRichExperience
        && scenario() !== 'team_launch' && !agentOrgRuntimeRoute()
      if (state
        && !historyLoadedBySource
        // Projects and Tasks (0a32261) load and save through the source's own
        // stores against the local fixtures, so their client cache survives
        // navigation exactly as in the source.
        && !sourceLoadedStores.has(store.$id)
        && !(liveRunSession && liveRunStores.has(store.$id))
        // An opened Team run is live client state: a route change right after opening it (for
        // example from a chat run route back to /workspace) must not drop its context.
        && !(store.$id === 'agentTeamContexts' && store.teams instanceof Map && store.teams.size > 0)
        && !(context().startsWith('electron_') && hostOwnedStores.has(store.$id))
        && !(isRichExperience && richExperienceOwnedStores.has(store.$id))
        && !(agentOrgRuntimeRoute() && agentOrgRuntimeOwnedStores.has(store.$id))) {
        const next = clone(state)
        // The node binding revision is live client state: rewinding it on a
        // route re-patch would make the source's node-scoped caches (Projects,
        // 0a32261) drop their in-flight reads as if the window was rebound.
        if (store.$id === 'windowNodeContext') delete next.bindingRevision
        store.$patch(next)
        if (state.error && typeof state.error === 'object' && typeof state.error.message === 'string' && 'error' in store) {
          const restoreError = (): void => { store.error = new Error(state.error.message) }
          restoreError()
          // Option-store initialization may apply its initial state once after
          // plugins run. Restore the non-enumerable Error.message after that
          // deterministic initialization pass as well.
          queueMicrotask(restoreError)
        }
      }
      for (const [key, value] of liveMaps) store[key] = value
      if (store.$id === 'workspace') {
        for (const key of ['fileSystemConnections', 'fileExplorerLiveConsumers', 'fileExplorerSnapshotRefreshes', 'workspaceMetadataRegistrationTasks']) {
          if (!(store[key] instanceof Map)) store[key] = new Map()
        }
      }
      if (store.$id === 'fileExplorer' && !(store.fileExplorerStateByWorkspace instanceof Map)) {
        store.fileExplorerStateByWorkspace = new Map()
      }
      if (store.$id === 'teamRunConfig') {
        if (!(store.drafts instanceof Map)) store.drafts = new Map()
        if (!(store.inFlightDrafts instanceof Map)) store.inFlightDrafts = new Map()
      }
      if (store.$id === 'agentTeamContexts' && !(store.teams instanceof Map)) {
        store.teams = new Map()
      }
      if (scenario() === 'team_launch' && store.$id === 'runHistory') {
        store.workspaceGroups = []
        store.navigationProjection = {
          workspaceNodes: [{
            workspaceId: 'workspace-prototype', workspaceRootPath: '/synthetic/prototype-workspace',
            workspaceName: 'prototype-workspace', workspaceKind: 'filesystem', canRemoveFromWorkspaces: true, agents: [],
          }],
          teamNodes: [], teamNodesByWorkspaceRoot: {}, runIndexById: {}, teamIndexById: {}, memberIndexByIdentity: {},
          runAncestryById: {}, teamAncestryById: {}, memberAncestorExecutionKeysByIdentity: {},
        }
      }
      const overlay = stateOverlays.get(store.$id)
      if (overlay && !(agentOrgRuntimeRoute() && agentOrgRuntimeOwnedStores.has(store.$id)) && !(liveRunSession && liveRunStores.has(store.$id))) {
        store.$patch(clone(overlay))
      }
      restoreCollectionTypes(store, collectionKinds.get(store.$id) || new Map())
    }

    pinia.use(({ store, options }: PiniaPluginContext) => {
      patchStore(store)
      scheduleAgentOrgRuntimeScenario()
      // ios-demo-mode-279 (R5-02): the phone's runtime/model rows (copied from f7b4d68711) call the catalog store's
      // refreshCatalog / refreshModelList, which the pinned desktop store lacks. Stand-ins re-read the local catalog,
      // as the source's do ("Refresh models" and opening a Model sheet), so choosing a model raises no error.
      // extensions-nodes-baseline-refresh-736: the voice store is the source's (it records from the synthetic microphone below and the
      // simulated node transcribes); Memory → Search keeps its accepted scripted capture (prototype/memory-search/memorySearchVoice.ts).
      if (store.$id === 'voiceInput') {
        const voice = store as any
        const toggle = voice.toggleRecording.bind(voice)
        const cancelTarget = voice.cancelOperationForTarget.bind(voice)
        voice.toggleRecording = async (...args: any[]) => (isMemorySearchVoice(voice, 'toggleRecording', args) ? memorySearchVoice(voice, 'toggleRecording', args) : toggle(...args))
        voice.cancelOperationForTarget = async (...args: any[]) => (isMemorySearchVoice(voice, 'cancelOperationForTarget', args) ? memorySearchVoice(voice, 'cancelOperationForTarget', args) : cancelTarget(...args))
        // phone-run-screen-836: on the phone the source records with the app's microphone through its shell bridge; the
        // reference answers for the app (prototype/dictation/phoneDictation.ts).
        if (isMobileRemoteAccessRuntime()) {
          voice.home.canRecord = async () => phoneAppRecords()
          voice.home.createCapture = () => createShellVoiceCapture(dictationShell())
        }
      }
      if (store.$id === 'llmProviderConfig') {
        const local = store as any
        if (typeof local.refreshCatalog !== 'function') local.refreshCatalog = async (runtime: string) => (await local.fetchProvidersWithModels(runtime)) ?? local.catalogByRuntimeKind?.[runtime]
        if (typeof local.refreshModelList !== 'function') local.refreshModelList = (runtime: string) => local.refreshCatalog(runtime)
      }
      const safe = localActions[store.$id] || new Set<string>()
      if (store.$id === 'agentContexts') {
        store.$onAction(({ name, after }) => {
          if (name !== 'createRunFromTemplate') return
          after(() => {
            const runtime = agentOrgRuntimeRoute()
            if (!runtime || runtime.phase !== 'config') return
            const activeRuntime = setAgentOrgRuntimePhase('active', router)
            if (activeRuntime) applyExperienceScenario({ scenario: activeRuntime.scenario, context: context() })
          })
        })
      }
      // run-settings-baseline-refresh-820: stopping a running copy (the hidden running-copies seed) ends its run, as the
      // node does: its agents report offline, so Settings shows it Stopped and its model unlocks.
      if (store.$id === 'delegatedLaunchDraft') {
        store.$onAction(({ name, args, after }) => {
          if (name !== 'stop') return
          after((stopped) => {
            const [root, reference] = args as [any, any]
            if (!stopped || !root?.rootRunId) return
            const context: any = pinia._s.get('agentRunCollaboration') ? (pinia._s.get('agentRunCollaboration') as any).contextFor(root.rootRunId) : null
            const task = reference?.teamRunId ? context?.view?.execution_tree?.taskExecutions?.find((item: any) => item.teamRunId === reference.teamRunId) : null
            const ids: string[] = reference?.agentRunId ? [reference.agentRunId] : [reference?.teamRunId, ...(task?.members ?? []).map((member: any) => member.agentRunId)].filter(Boolean)
            if (!ids.some((id) => runningCopyIds().includes(id))) return
            stopRunningCopies(ids)
            // The copy reads Running until its run reports offline (a moment after the stop is accepted).
            window.setTimeout(() => { for (const id of ids) { const agent = context?.getAgentContext?.(id); if (agent) agent.state.currentStatus = 'offline' } }, 400)
          })
        })
      }
      // evaluations-927 (design): the conversations of the Agent Builder and the App Builder (autobyteus-1083) are runs of the app; prototype/builder/
      // and prototype/appBuilder/ play them.
      if (store.$id === 'agentRun') {
        const run = store as any
        const { sendUserInputAndSubscribe, interruptGeneration } = run
        run.sendUserInputAndSubscribe = async () => {
          const runId = (pinia._s.get('agentSelection') as any)?.selectedRunId
          if (isBuilderRun(runId)) return (pinia._s.get(builderStoreIdOf(runId)) as any).send(runId)
          // autobyteus-1083 (design): the App Builder chosen in New chat answers there too.
          const apps = pinia._s.get('appBuilder') as any
          if (apps?.ofRun(runId)) return apps.send(runId)
          await sendUserInputAndSubscribe()
          const sentId = (pinia._s.get('agentSelection') as any)?.selectedRunId
          if ((pinia._s.get('agentContexts') as any)?.getRun(sentId)?.config.agentDefinitionId === 'app-builder') apps?.answerChat(sentId)
        }
        run.interruptGeneration = (runId?: string) => {
          const played = isBuilderRun(runId) ? pinia._s.get(builderStoreIdOf(runId)) as any : runId && (pinia._s.get('appBuilder') as any)?.ofRun(runId) ? pinia._s.get('appBuilder') as any : null
          return played ? (played.stop(runId), true) : interruptGeneration(runId)
        }
      }
      if (store.$id === 'agentTeamRun') {
        const run = store as any
        const { interruptFocusedMemberGeneration } = run
        run.interruptFocusedMemberGeneration = (target: { teamRunId: string }) => (isBuilderRun(target.teamRunId) ? ((pinia._s.get('agentBuilder') as any).stop(target.teamRunId), true) : interruptFocusedMemberGeneration(target))
      }
      if (store.$id === 'agentRun') {
        store.$onAction(({ name, after }) => {
          if (name === 'sendUserInputAndSubscribe') after(() => {
            liveRunSession = true
            // runs-side-panel-775: a message sent in a run of the run section's world starts a scripted turn there.
            const runId = String((pinia._s.get('agentSelection') as any)?.selectedRunId ?? '')
            if (runId.startsWith('rs-')) {
              const WORK_MS = 20000
              startRunWork(currentFixtureState(), runId, WORK_MS)
              // The run's own conversation shows the turn: Running for a while, then a short scripted answer and Idle.
              const context: any = (pinia._s.get('agentContexts') as any)?.getRun?.(runId)
              if (context?.state) {
                context.state.currentStatus = 'running'
                window.setTimeout(() => {
                  context.state.conversation.messages.push({ type: 'ai', timestamp: new Date(), isComplete: true,
                    text: 'Done. I added it to the notes of this run.',
                    segments: [{ type: 'text', content: 'Done. I added it to the notes of this run.' }] })
                  context.state.currentStatus = 'idle'
                }, WORK_MS)
              }
            }
          })
        })
      }
      // run-settings-ui-unification (SR-003): a launched Org run is live client state too, so route
      // changes inside it (choosing a member) keep it in the sidebar.
      if (store.$id === 'agentOrgRun') {
        store.$onAction(({ name, after }) => {
          if (name === 'launch') after(() => { liveRunSession = true })
        })
      }
      // A setting the user changed, and the lists it changes, keep their result across route snapshots.
      const overlayAfter = overlayAfterActions[store.$id]
      if (overlayAfter) {
        store.$onAction(({ name, after }) => {
          if (overlayAfter.includes(name)) after(() => stateOverlays.set(store.$id, clone(store.$state)))
        })
      }
      if (navigationOverlayStores.has(store.$id)) {
        store.$onAction(({ name, after }) => {
          if (safe.has(name)) after(() => stateOverlays.set(store.$id, clone(store.$state)))
        })
      }
      if (sourceLoadedStores.has(store.$id)) return
      for (const actionName of Object.keys(options.actions || {})) {
        const pureReadAction = /^(get|is|has|format|build|resolve|find|bindingsForScope|providerStepOrder|stepStatesForProvider|selectedStepForProvider)/.test(actionName)
        if (safe.has(actionName) || pureReadAction) continue
        // Synchronous actions only mutate or read local UI state in the current
        // source; they run unchanged. Only async actions cross the backend
        // boundary and are replaced by deterministic local results.
        if (options.actions[actionName]?.constructor?.name !== 'AsyncFunction') continue
        const originalAction = options.actions[actionName]
        store[actionName] = async (...args: any[]) => {
          if (store.$id === 'llmProviderConfig' && providerKeysPageOpen()) return originalAction.apply(store, args)
          // Workspace history reads run the current source code against the
          // local fixtures (utils/apolloClient.ts), so launches and periodic
          // refreshes project exactly as in the source.
          if (store.$id === 'runHistory' && actionName === 'fetchTree' && context() === 'desktop' && !scenario().startsWith('workspace_')) {
            return originalAction.apply(store, args)
          }
          // run-section-baseline-refresh-775: Stop on a run of the run section's world (`rs-*`) runs the stop's own code; its
          // world records it (prototype/run-section/runSectionWorld.mjs), so the run's status and rows follow.
          if (((store.$id === 'agentRun' && actionName === 'terminateRun') || (store.$id === 'agentTeamRun' && actionName === 'terminateTeamRun'))
            && /^(rs|rua)-/.test(String(args[0] ?? ''))) {
            return originalAction.apply(store, args)
          }
          if (scenario() === 'loading' && (actionName === 'fetchAllWorkspaces' || actionName === 'fetchAllAgentDefinitions')) {
            await new Promise(resolve => window.setTimeout(resolve, 1500))
          }
          // The phone reads an opened workspace file through the source's own action (answered locally by GetFileContent).
          // semantic-memory-view-554 (design): a semantic memory folder's files and its name search are read through the
          // source's own actions too (answered locally by GetFileContent and SearchFiles in utils/apolloClient.ts).
          if (store.$id === 'fileExplorer' && (actionName === 'fetchFileContent' || actionName === 'searchFiles') && String(args[1] ?? '').startsWith('semantic_ws_')) {
            return originalAction.apply(store, args)
          }
          // evaluations-927 (design): a file the Agent Builder wrote opens like any file.
          if (store.$id === 'fileExplorer' && actionName === 'fetchFileContent' && builderFileText(String(args[0] ?? ''))) return originalAction.apply(store, args)
          // request-user-action-1016 (design): a file an example agent asked to review.
          if (store.$id === 'fileExplorer' && actionName === 'fetchFileContent' && exampleFileUrl(String(args[0] ?? ''))) {
            return originalAction.apply(store, args)
          }
          if (store.$id === 'fileExplorer' && (actionName === 'fetchFileContent' || actionName === 'searchFiles') && window.location.pathname === '/mobile') {
            return originalAction.apply(store, args)
          }
          // The controlled paired-mobile source reports its synthetic recent
          // history refresh as failed while retaining cached recent items. The
          // switcher therefore shows the exact visible `!` segment indicator.
          if (context() === 'paired' && store.$id === 'runHistory' && actionName === 'fetchTree') {
            throw new Error('Synthetic mobile recent-history refresh failed')
          }
          // run-settings-ui-unification (SR-003): a Team started from New chat, and messages to that
          // launched Team, run the source's own send path: the launch is answered locally and the
          // local PrototypeWebSocket plays the Team stream, so the first message shows in the run.
          if (store.$id === 'agentTeamRun' && (actionName === 'sendMessageToFocusedMember' || actionName === 'ensureTeamStreamConnected')) {
            const teams = pinia._s.get('agentTeamContexts')
            const active = teams?.activeTeamContext
            const launching = actionName === 'sendMessageToFocusedMember' && pinia._s.get('teamRunConfig')?.selectedDraft && !active
            const launchedTeam = isLaunchedTeamRunId(actionName === 'ensureTeamStreamConnected' ? args[0] : active?.view?.getRootTeamRunId?.())
            if (launching || launchedTeam) return originalAction.apply(store, args)
            // evaluations-927 (design): a conversation with the Agent Builder's team is played by its own world.
            const openRunId = active?.view?.getRootTeamRunId?.()
            if (actionName === 'sendMessageToFocusedMember' && isBuilderRun(openRunId)) return (pinia._s.get('agentBuilder') as any).send(openRunId)
          }
          // WEB-BASELINE-REFRESH-008: a runtime's model catalog that no captured route loaded (the
          // source reads it lazily, for example Codex in the model menu) is read through the
          // source's own action; utils/apolloClient.ts answers it from the local fixtures.
          if (store.$id === 'llmProviderConfig' && actionName === 'fetchProvidersWithModels') {
            const runtime = String(args[0] || 'autobyteus')
            const captured = readyStoreState('llmProviderConfig', state => state.catalogByRuntimeKind?.[runtime]?.state === 'ready')
            if (store.catalogByRuntimeKind?.[runtime]?.state !== 'ready' && !captured) return originalAction.apply(store, args)
          }
          // run-settings-baseline-refresh-820: that first read now goes through the source's readRuntimeCatalog.
          if (store.$id === 'llmProviderConfig' && actionName === 'readRuntimeCatalog' && !args[1]) return originalAction.apply(store, args)
          // WEB-BASELINE-REFRESH-009: a replaced backend action answers after a short network-like delay
          // (longer than a rendering frame, as any node response is), so the source's busy state renders
          // first: "Reloading..." with a disabled Reload button, which moves focus as in the source.
          await new Promise(resolve => window.setTimeout(resolve, 40))
          // vault-settings-779 (design): the Vault page opened while this answer was on its way; its provider store is its own.
          if (store.$id === 'llmProviderConfig' && providerKeysPageOpen()) return originalAction.apply(store, args)
          const result = actionResult(store, actionName, args)
          if ((store.$id === 'agentDefinition' || store.$id === 'agentTeamDefinition' || store.$id === 'toolManagement') && result) {
            stateOverlays.set(store.$id, clone(store.$state))
          }
          return result
        }
      }
    })

    // A chat run route (`/chat?id=<runId>`, 57df63f) shows live run state that
    // the source's own send/open/hydration code owns. Store snapshots are
    // applied when stores are created, but not re-applied on navigation into
    // a chat run, so a just-sent chat or an opened stored run is not reset.
    // evaluations-927 (design): a conversation with the Agent Builder or the App Builder is one of them.
    const isChatRunRoute = (): boolean => (window.location.pathname === '/chat' && new URLSearchParams(window.location.search).has('id')) || /^\/(agent|app)-builder\/./.test(window.location.pathname)
    // project-manager-ux: the left panel is part of the app frame, so moving to the Projects pages
    // keeps its runs and what is open, as in the product. Its stores are not reset to a page's
    // captured snapshot after the first page.
    const leftPanelStores = new Set(['runHistory', 'agentContexts', 'agentSelection', 'workspace', 'agentRunCollaboration'])
    let firstSnapshotApplied = false
    const applyCurrentSnapshot = (): void => {
      const [key] = findSnapshot()
      // The phone's screens are routes of one page (`/mobile?screen=…`): what is open on it is live state (the run it
      // opened, its views), which a route change within the page must not reset (as for a chat run).
      if (isChatRunRoute() || (firstSnapshotApplied && window.location.pathname === '/mobile')) {
        document.documentElement.dataset.prototypeSnapshot = key
        firstSnapshotApplied = true
        return
      }
      const keepLeftPanel = firstSnapshotApplied && window.location.pathname.startsWith('/projects')
      for (const store of pinia._s.values()) {
        if (keepLeftPanel && leftPanelStores.has(store.$id)) continue
        patchStore(store)
      }
      firstSnapshotApplied = true
      document.documentElement.dataset.prototypeSnapshot = key
      if (localStorage.getItem('autobyteus.prototype.deferExperienceScenario') !== '1') {
        queueMicrotask(() => {
          const runtime = agentOrgRuntimeRoute()
          const applied = applyExperienceScenario({ scenario: scenario(), context: context() }) as { applied?: boolean }
          if (runtime && applied?.applied) {
            lastAppliedAgentOrgRuntimeKey = `${window.location.pathname}${window.location.search}`
          }
        })
      }
    }

    nuxtApp.hook('page:finish', applyCurrentSnapshot)
    router.afterEach((to) => {
      if (isBasicsRoute(to.path, to.query as Record<string, any>)) applicationsCapabilityRead = true
      if (!localStorage.getItem(NAV_HEIGHT_KEY) && window.matchMedia('(min-width: 768px)').matches && to.path !== '/settings') {
        const workspaceSplit = Object.values(snapshots).find(value =>
          value.item.scenario === scenario() && (value.item.mobile || 'desktop') === context() && canonicalPath(value.item.path) === '/workspace')?.primaryNavHeight || '340'
        const withApplications = applicationsCapabilityRead && !['apps_disabled'].includes(scenario())
        localStorage.setItem(NAV_HEIGHT_KEY, withApplications ? String(Number(workspaceSplit) + 40) : workspaceSplit)
      }
      queueMicrotask(applyCurrentSnapshot)
    })

    // The node's REST answers that retained screens read through the axios service (Phone Setup) come from the local fixtures.
    const originalAdapter = axios.getAdapter(axios.defaults.adapter as any)
    axios.defaults.adapter = (async (config: any) => {
      const base = new URL(String(config.baseURL ?? ''), window.location.origin)
      const resolved = new URL(String(config.url ?? ''), `${base.origin}${base.pathname.replace(/\/+$/, '')}/`)
      const pathname = resolved.pathname.startsWith(base.pathname.replace(/\/+$/, '')) ? resolved.pathname.slice(base.pathname.replace(/\/+$/, '').length) : resolved.pathname
      let body: any = config.data
      if (typeof body === 'string') { try { body = JSON.parse(body) } catch { body = {} } }
      const answer = restFixture(String(config.method ?? 'get').toUpperCase(), pathname, body, currentFixtureState(), networkWorldOf(currentFixtureState()))
      if (!answer) return originalAdapter(config)
      await new Promise<void>(done => setTimeout(done, 40))
      return { data: structuredClone(answer.json), status: answer.status, statusText: 'OK', headers: {}, config, request: {} }
    }) as any
    // extensions-nodes-baseline-refresh-736: this computer's microphone is synthetic: a recording hears a generated tone that rises and
    // falls like speech. Nothing is recorded from a real device; the simulated node's Voice Input transcribes it (invented text).
    if (navigator.mediaDevices) {
      navigator.mediaDevices.getUserMedia = async (constraints?: MediaStreamConstraints) => {
        if (!constraints?.audio || constraints.video) throw new DOMException('Only the synthetic microphone is available here.', 'NotFoundError')
        const audio = new AudioContext()
        await audio.resume().catch(() => undefined)
        const tone = audio.createOscillator(); tone.frequency.value = 220
        const gain = audio.createGain(); gain.gain.value = 0.25
        const swell = audio.createOscillator(); swell.frequency.value = 2.5
        const depth = audio.createGain(); depth.gain.value = 0.2
        swell.connect(depth).connect(gain.gain)
        const out = audio.createMediaStreamDestination()
        tone.connect(gain).connect(out)
        tone.start(); swell.start()
        for (const track of out.stream.getTracks()) {
          const stop = track.stop.bind(track)
          track.stop = () => { stop(); tone.stop(); swell.stop(); void audio.close() }
        }
        return out.stream
      }
    }
    const nativeFetch = window.fetch.bind(window)
    // extensions-ui-516 (design): the simulated private network adds the nodes it pairs to the simulated network of nodes.
    ;(window as any).__designNetworkWorld = () => networkWorldOf(currentFixtureState())
    // one-nodes-tab (shipped): another node's address answers from the simulated network of nodes (prototype/nodes/network-world.mjs);
    // this window's own node answers its identity from the same network.
    const networkFetch = createNodeNetworkFetch(nativeFetch, (url, request) => {
      const resolved = new URL(url, window.location.href)
      const state = currentFixtureState()
      if (resolved.origin === window.location.origin) {
        // extensions-nodes-baseline-refresh-736: this node's extensions, pages and access codes, from the simulated network.
        if (resolved.pathname.startsWith('/rest/')) {
          const world = networkWorldOf(state)
          const answer = world.privateNetwork.rest(world.boundNodeId, String(request.method ?? 'GET').toUpperCase(), resolved.pathname.slice('/rest'.length), request.body)
          if (answer) return { ...answer, delayMs: answer.delayMs ?? 60 }
        }
        return resolved.pathname === '/rest/remote-access/status'
          ? networkWorldOf(state).windowRequest('http://localhost:8000/rest/remote-access/status', request)
          : { failure: 'refused', delayMs: 0 }
      }
      if (['api.iconify.design', 'api.simplesvg.com', 'api.unisvg.com'].includes(resolved.hostname)) return null
      return networkWorldOf(state).windowRequest(resolved.href, request)
    })
    // applications-baseline-refresh-732: an application's page lives on the bound node (`<node>/rest/application-pages/…`),
    // which does not exist here, so a browser frame cannot load it. The frame gets the same synthetic page as a data: document instead, with the
    // address's launch hints; like the real page it runs in the sandboxed, opaque-origin frame and announces itself.
    const iframeSrc = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'src')
    if (iframeSrc?.set && iframeSrc.get) {
      const pageFrameSrc = (value: string): string => {
        // extensions-nodes-baseline-refresh-736: an installed extension's own page (`<node>/rest/extensions/:id/ui/index.html`), copied
        // unchanged from its package (prototype/extensions/pages/), in the same sandboxed frame; it talks to the app through the bridge.
        const extensionPage = /^[a-z]+:\/\/[^/]+\/rest\/extensions\/([^/]+)\/ui\/index\.html$/.exec(String(value))
        if (extensionPage) {
          const id = decodeURIComponent(extensionPage[1])
          const answer = networkWorldOf(currentFixtureState()).privateNetwork.rest(networkWorldOf(currentFixtureState()).boundNodeId, 'GET', `/extensions/${id}/ui/index.html`, null)
          const html = answer?.extensionPage ? EXTENSION_PAGES[answer.extensionPage] : null
          return `data:text/html;charset=utf-8,${encodeURIComponent(html ?? '<!doctype html><title>Not found</title>')}`
        }
        const match = /^[a-z]+:\/\/[^/]+\/rest\/application-pages\/([^/]+)\/[^/]+\/assets\/ui\/index\.html(\?.*)?$/.exec(String(value))
        if (!match) return value
        // application-full-mode-exit-732: the page's job counts from the backend's start (the design's running state).
        const applicationId = decodeURIComponent(match[1])
        let startedAt: number | null = null
        try { startedAt = JSON.parse(localStorage.getItem('autobyteus.prototype.runningApps') || '{}')[applicationId]?.startedAt ?? null } catch { startedAt = null }
        return `data:text/html;charset=utf-8,${encodeURIComponent(fullModePageHtml(applicationId, match[2] ?? '', startedAt))}`
      }
      Object.defineProperty(HTMLIFrameElement.prototype, 'src', {
        configurable: true,
        enumerable: iframeSrc.enumerable,
        get(this: HTMLIFrameElement) { return iframeSrc.get!.call(this) },
        set(this: HTMLIFrameElement, value: string) {
          // voice-input-providers-853, shared-file-system-834: Voice Input's and Shared File System's pages offer Copy. A `data:` document is not a secure context, so it
          // would have no clipboard, unlike the page the node serves; `srcdoc` has one, in the same sandboxed frame.
          const src = pageFrameSrc(value)
          if (src !== value && /\/rest\/extensions\/(voice-input|shared-file-system|private-network-autobyteus)\/ui\/index\.html$/.test(String(value))) {
            this.srcdoc = decodeURIComponent(src.slice(src.indexOf(',') + 1))
            return
          }
          iframeSrc.set!.call(this, src)
        },
      })
    }
    window.fetch = ((input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
      const resolved = new URL(url, window.location.href)
      // computers-baseline-refresh-808: the Computers tab's questions to the node (the run's computers, the node desktop)
      // answer from the synthetic computers world (prototype/computers/computersWorld.mjs), as on the source side.
      // A phone whose node does not answer gets none of them either (phone-computers-baseline-correction-1016).
      if (/\/rest\/(computers|node-desktop)(\/|$)/.test(resolved.pathname) && isMobileRemoteAccessRuntime() && !nodeAnswers()) return Promise.reject(new TypeError('Failed to fetch'))
      const computersAnswer = computersRestAnswer(localStorage, resolved.pathname, resolved.search, Date.now(), { method: String(init?.method ?? 'GET').toUpperCase() })
      if (computersAnswer) {
        return new Promise<Response>(done => setTimeout(() => done(new Response(JSON.stringify(computersAnswer.json), { status: computersAnswer.status, headers: { 'content-type': 'application/json' } })), computersAnswer.delayMs))
      }
      // token-area-baseline-refresh-687: Settings → Key Vault asks the node over REST (prototype/vault/vaultNode.ts).
      const vaultAnswer = vaultRestAnswer(String(init?.method ?? 'GET').toUpperCase(), resolved.pathname, typeof init?.body === 'string' ? JSON.parse(init.body) : null)
      if (vaultAnswer) {
        return new Promise<Response>(done => setTimeout(() => done(new Response(JSON.stringify(vaultAnswer.json), { status: vaultAnswer.status, headers: { 'content-type': 'application/json' } })), vaultAnswer.delayMs))
      }
      // phone-run-screen-836: the node's dictation routes, as the phone reads them.
      if (isMobileRemoteAccessRuntime()) {
        const dictation = phoneDictationRest(resolved, init)
        if (dictation) return dictation
      }
      // The phone's own credential check and status check answer by the scenario (prototype/mobile-runs/mobileNodeRest.ts).
      if (resolved.origin === window.location.origin) {
        try {
          const phone = mobileNodeResponse(resolved, init)
          if (phone) return Promise.resolve(phone)
        } catch (error) { return Promise.reject(error) }
      }
      // computers-baseline-refresh-808: without a Computers starting state, the desktop window's node has no node desktop.
      if (/\/rest\/node-desktop$/.test(resolved.pathname)) {
        return Promise.resolve(new Response(JSON.stringify({ available: false }), { status: 200, headers: { 'content-type': 'application/json' } }))
      }
      if (/\/rest\/health$|^\/health$/.test(resolved.pathname)) {
        return Promise.resolve(new Response(JSON.stringify({ status: 'ok', version: 'prototype-1.0.0', fixture: true }), { status: 200, headers: { 'content-type': 'application/json' } }))
      }
      if (resolved.pathname.includes('/content') || resolved.pathname.includes('/file-change-content')) {
        // ios-demo-mode-279: in the demo an artifact or file opens the demo folder's sample content (no placeholder).
        if (isIosDemo()) {
          const demoPath = resolved.searchParams.get('path') ?? resolved.searchParams.get('filePath') ?? ''
          return Promise.resolve(isDemoImage(demoPath)
            ? new Response(demoImageFor(demoPath), { status: 200, headers: { 'content-type': 'image/svg+xml' } })
            : new Response(demoFileText(demoPath), { status: 200, headers: { 'content-type': 'text/plain; charset=utf-8' } }))
        }
        const builderFile = builderFileText(resolved.searchParams.get('path') ?? '')
        if (builderFile) return Promise.resolve(new Response(builderFile, { status: 200, headers: { 'content-type': 'text/plain; charset=utf-8' } }))
        return Promise.resolve(new Response('# Synthetic file\n\nFixture content only.', { status: 200, headers: { 'content-type': 'text/plain; charset=utf-8' } }))
      }
      // applications-baseline-refresh-732: an application's setup, its own settings and its page descriptor are answered
      // from the synthetic Applications world (prototype/applications/applicationsWorld.mjs), as the observation node does.
      if (resolved.pathname.includes('/application')) {
        // applications-settings-baseline-refresh-774: Install it yourself → From a file (the file itself is not read).
        const fileAnswer = applicationsSettingsRestAnswer(String(init?.method ?? 'GET').toUpperCase(), resolved.pathname, resolved.search, currentFixtureState())
        if (fileAnswer) {
          return new Promise<Response>(done => setTimeout(() => done(new Response(JSON.stringify(fileAnswer.json), { status: fileAnswer.status, headers: { 'content-type': 'application/json' } })), fileAnswer.delayMs ?? 0))
        }
        // vault-settings-779: an application's secret has one state, here and in Key Vault → Others.
        const fixture = currentFixtureState()
        vaultIntoApplications(applicationsWorldOf(fixture).rows)
        const answer = applicationsRestAnswer(String(init?.method ?? 'GET').toUpperCase(), resolved.pathname,
          typeof init?.body === 'string' ? JSON.parse(init.body) : null, fixture)
        if (init?.method === 'PUT') applicationsIntoVault(applicationsWorldOf(fixture).rows)
        if (answer) {
          return Promise.resolve(answer.html !== undefined
            ? new Response(answer.html, { status: answer.status, headers: { 'content-type': 'text/html; charset=utf-8' } })
            : new Response(JSON.stringify(answer.json), { status: answer.status, headers: { 'content-type': 'application/json' } }))
        }
      }
      // Project Task context files (0a32261): draft begin/upload/remove/discard
      // return small synthetic records; nothing is uploaded or stored.
      if (/\/projects\/[^/]+\/task-context-drafts$/.test(resolved.pathname) && init?.method === 'POST') {
        localFixtureState.taskDraftSeq = (localFixtureState.taskDraftSeq || 0) + 1
        return Promise.resolve(new Response(JSON.stringify({ draftId: `draft-${localFixtureState.taskDraftSeq}` }), { status: 200, headers: { 'content-type': 'application/json' } }))
      }
      if (/\/projects\/[^/]+\/task-context-drafts\/[^/]+\/context-files$/.test(resolved.pathname) && init?.method === 'POST') {
        const file = (init.body as FormData | undefined)?.get?.('file') as File | null
        return Promise.resolve(new Response(JSON.stringify(taskContextUpload(localFixtureState, file)), { status: 200, headers: { 'content-type': 'application/json' } }))
      }
      if (/\/projects\/[^/]+\/(task-context-drafts|tasks)\//.test(resolved.pathname)) {
        return Promise.resolve(init?.method === 'DELETE'
          ? new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'content-type': 'application/json' } })
          : new Response('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="#dbeafe"/></svg>', { status: 200, headers: { 'content-type': 'image/svg+xml' } }))
      }
      if (resolved.origin !== window.location.origin || /^\/(graphql|rest)(\/|$)/.test(resolved.pathname)) return networkFetch(input, init) as Promise<Response>
      return nativeFetch(input, init)
    }) as typeof window.fetch

    class PrototypeWebSocket extends EventTarget {
      static readonly CONNECTING = 0; static readonly OPEN = 1; static readonly CLOSING = 2; static readonly CLOSED = 3
      readonly CONNECTING = 0; readonly OPEN = 1; readonly CLOSING = 2; readonly CLOSED = 3
      readonly url: string; readonly protocol = ''; readonly extensions = ''; readonly bufferedAmount = 0; binaryType: string = 'blob'
      readyState = PrototypeWebSocket.OPEN
      onopen: ((event: Event) => any) | null = null; onclose: ((event: CloseEvent) => any) | null = null; onerror: ((event: Event) => any) | null = null; onmessage: ((event: MessageEvent) => any) | null = null
      constructor(url: string | URL) {
        super(); this.url = String(url)
        // A viewer's channel (noVNC) is handed over while it connects, as a real socket is: it opens a moment later.
        if (['/ws/node-desktop', '/ws/computer-desktop'].includes(new URL(this.url, window.location.href).pathname)) this.readyState = PrototypeWebSocket.CONNECTING
        queueMicrotask(() => { this.readyState = PrototypeWebSocket.OPEN; const event = new Event('open'); this.onopen?.(event); this.dispatchEvent(event) })
        // run-settings-ui-unification (SR-003): the Org run started by "Run Agent Org" is live. Its
        // stream answers with CONNECTED and the same view the inspection read returns (nothing runs).
        const runId = decodeURIComponent(this.url.split('?')[0]!.split('/').filter(Boolean).pop() || '')
        if (isLaunchedOrgRunId(runId)) void this.playLaunchedOrgStream(runId)
        // WEB-BASELINE-REFRESH-010: a live stored run's stream (live_runs scenario) answers with the same
        // frames the observation node plays (prototype/source-observation/live-streams.mjs).
        // WEB-BASELINE-REFRESH-012: the update-notifications feed greets the connection (the window reads on it).
        if (new URL(this.url, window.location.href).pathname === '/ws/update-notifications') {
          setTimeout(() => this.emit({ type: 'connected' }), 20)
          // update-checks-and-auto-updates: the node's scripted passes tell the window to read again (the product's change feed).
          window.addEventListener('prototype-update-notifications-changed', () => this.emit({ type: 'update_notifications_changed' }))
        }
        // The node desktop's viewer stream (the phone's VNC Viewer): an invented desktop picture, or the node's refusal.
        if (new URL(this.url, window.location.href).pathname === '/ws/node-desktop') this.playNodeDesktop()
        // computers-baseline-refresh-808: a computer's screen (the Computers tab): its invented picture, or the node's close.
        if (new URL(this.url, window.location.href).pathname === '/ws/computer-desktop') this.playComputerDesktop()
        // token-area-baseline-refresh-687: the terminal of a runtime's sign-in (Settings → Agent Runtimes).
        const signInKind = signInKindOf(this.url)
        if (signInKind) this.signIn = attachToSignIn(signInKind, (frame) => this.emit(frame))
        const liveFrames = liveStreamFrames(localFixtureState, this.url)
        if (liveFrames) setTimeout(() => { for (const frame of liveFrames) this.emit(frame) }, 20)
        // remote-runs-in-tree: the delegating node streams the copies on another node like its own.
        const remoteScenario = (() => { try { return localStorage.getItem('autobyteus.prototype.scenario') || 'populated' } catch { return 'populated' } })()
        if (designOnlyLayersEnabled() && remoteStreamIsLive(remoteScenario, new URL(this.url, window.location.href).pathname)) this.playRemoteRunsStream(remoteScenario)
        // autobyteus-1083 (design): a conversation with the App Builder streams the teams under it (stores/appBuilderStore.ts).
        const appWork = new URL(this.url, window.location.href).pathname.startsWith('/ws/agent-collaboration/') ? useAppBuilderStore().ofRun(runId) : null
        if (appWork) this.playAppTeams(runId)
        // The Team launched from New chat is live the same way: CONNECTED, then its view with every
        // agent idle; each sent message is received (nothing replies).
        if (isLaunchedTeamRunId(runId) && this.url.includes('/ws/agent-team')) {
          this.launchedTeamRunId = runId
          void this.playLaunchedTeamStream(runId)
        }
      }
      private signIn: ReturnType<typeof attachToSignIn> | null = null
      private rfb: ((data: Uint8Array) => void) | null = null
      private playNodeDesktop(): void {
        if (localStorage.getItem('autobyteus.prototype.scenario') === 'mobile_node_desktop_busy') {
          setTimeout(() => { this.readyState = PrototypeWebSocket.CLOSED; const event = new CloseEvent('close', { code: 4429, reason: 'NODE_DESKTOP_TOO_MANY_VIEWERS' }); this.dispatchEvent(event); this.onclose?.(event) }, 30)
          return
        }
        // A node answers on a later turn, never inside the viewer's own send.
        this.rfb = createRfbServer((bytes) => setTimeout(() => {
          if (this.readyState !== PrototypeWebSocket.OPEN) return
          const event = new MessageEvent('message', { data: bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) })
          this.onmessage?.(event); this.dispatchEvent(event)
        }, 0))
      }
      private playComputerDesktop(): void {
        const answer = computerStreamAnswer(localStorage, new URL(this.url, window.location.href).searchParams.get('computerId') ?? '')
        if (answer.close) {
          const { code, reason } = answer.close
          setTimeout(() => { this.readyState = PrototypeWebSocket.CLOSED; const event = new CloseEvent('close', { code, reason }); this.dispatchEvent(event); this.onclose?.(event) }, 30)
          return
        }
        this.rfb = createRfbServer((bytes) => setTimeout(() => {
          if (this.readyState !== PrototypeWebSocket.OPEN) return
          const event = new MessageEvent('message', { data: bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) })
          this.onmessage?.(event); this.dispatchEvent(event)
        }, 0), answer.picture)
      }
      private launchedTeamRunId: string | null = null
      private remoteScenario: string | null = null
      private playLater(frames: { delay: number; frame: unknown }[], from = 0): void {
        let at = from
        for (const { delay, frame } of frames) {
          at += delay
          // ios-demo-mode-279: a demo status step is the run's status, not a stream frame.
          const demoStatus = (frame as { __demoStatus?: { runId: string; status: string } }).__demoStatus
          setTimeout(() => (demoStatus ? window.dispatchEvent(new CustomEvent('ios-demo-run-status', { detail: demoStatus })) : this.emit(frame)), at)
        }
      }
      private playRemoteRunsStream(scenario: string): void {
        this.remoteScenario = scenario
        setTimeout(() => {
          this.emit({ type: 'CONNECTED', payload: { root_subject_kind: 'agent', root_run_id: PTM_HOST_RUN_ID, session_id: 'prototype-remote-runs-session' } })
          this.emit({ type: 'ROOT_EXECUTION_VIEW_SNAPSHOT', payload: collaborationView(scenario) })
          // The delegating node asked the other nodes for their runs' titles and statuses; their answers follow the view.
          setTimeout(() => { for (const frame of remoteSummaryFrames(scenario)) this.emit(frame) }, 300)
        }, 20)
        // The working coordinator carries on once its view is opened (the first projection read of its conversation).
        const onOpened = () => { window.removeEventListener('prototype-remote-opened', onOpened); this.playLater(remoteTimeline()) }
        window.addEventListener('prototype-remote-opened', onOpened)
        // A Stop of a remote copy from the tree: the other node reports its agents offline.
        const onStop = (stopEvent: Event) => {
          if (this.readyState !== PrototypeWebSocket.OPEN) { window.removeEventListener('prototype-remote-stopped', onStop); return }
          const reference = (stopEvent as CustomEvent).detail
          setTimeout(() => { for (const frame of remoteStopFrames(scenario, reference)) this.emit(frame) }, 350)
        }
        window.addEventListener('prototype-remote-stopped', onStop)
      }
      private appHost: string | null = null
      private playAppTeams(runId: string): void {
        this.appHost = runId
        setTimeout(() => {
          const view = useAppBuilderStore().teamsViewOf(runId)
          if (!view) return
          this.emit({ type: 'CONNECTED', payload: { root_subject_kind: 'agent', root_run_id: runId, session_id: 'prototype-app-teams-session' } })
          this.emit({ type: 'ROOT_EXECUTION_VIEW_SNAPSHOT', payload: view })
        }, 20)
        // What changes under it comes with a fresh snapshot, as after every new team.
        const onChange = (change: Event) => {
          if (this.readyState !== PrototypeWebSocket.OPEN) { window.removeEventListener('prototype-app-teams-changed', onChange); return }
          if ((change as CustomEvent).detail !== runId) return
          window.removeEventListener('prototype-app-teams-changed', onChange)
          this.readyState = PrototypeWebSocket.CLOSED
          const event = new CloseEvent('close', { code: 1006 }); this.dispatchEvent(event); this.onclose?.(event)
        }
        window.addEventListener('prototype-app-teams-changed', onChange)
      }
      private teamChangeSequence = 1
      private emit(frame: unknown): void {
        if (this.readyState !== PrototypeWebSocket.OPEN) return
        const event = new MessageEvent('message', { data: JSON.stringify(frame) })
        this.onmessage?.(event); this.dispatchEvent(event)
      }
      private async playLaunchedTeamStream(runId: string): Promise<void> {
        const result = await getApolloClient().query({ query: GetTeamRunResumeConfig, variables: { teamRunId: runId } })
        const tree = (result.data as Record<string, any> | null)?.getTeamRunResumeConfig?.executionTree
        if (!tree?.root_team) return
        const statuses = (members: Array<Record<string, any>>): Array<Record<string, unknown>> => members.flatMap((member) =>
          Array.isArray(member.members)
            ? statuses(member.members)
            : member.agent_run_id
              ? [{ agent_run_id: member.agent_run_id, member_address: member.address, status: 'idle', trigger: null, tool_name: null, error_message: null, error_details: null, recoverableBlock: null }]
              : [])
        this.emit({ type: 'CONNECTED', payload: { session_id: 'prototype-team-session', root_team_run_id: runId } })
        this.emit({ type: 'TEAM_EXECUTION_VIEW_SNAPSHOT', payload: {
          root_team_run_id: runId, base_change_sequence: 1, execution_tree: tree, closed_task_executions: [], remote_task_executions: [], messages: [],
          agent_statuses: statuses(tree.root_team.members ?? []), agent_input_states: [],
        } })
      }
      private async playLaunchedOrgStream(runId: string): Promise<void> {
        const result = await getApolloClient().query({ query: GetAgentOrgRunInspection, variables: { orgRunId: runId } })
        const view = (result.data as Record<string, unknown> | null)?.getAgentOrgRunInspection
        if (!view) return
        const frames = [
          { type: 'CONNECTED', payload: { root_subject_kind: 'agent_org', root_run_id: runId, session_id: 'prototype-org-session' } },
          { type: 'ROOT_EXECUTION_VIEW_SNAPSHOT', payload: view },
        ]
        for (const frame of frames) {
          if (this.readyState !== PrototypeWebSocket.OPEN) return
          const event = new MessageEvent('message', { data: JSON.stringify(frame) })
          this.onmessage?.(event); this.dispatchEvent(event)
        }
      }
      send(data: string | ArrayBufferLike | Blob | ArrayBufferView): void {
        if (this.signIn) { this.signIn.receive(String(data)); return }
        if (this.rfb && typeof data !== 'string') {
          this.rfb(data instanceof ArrayBuffer ? new Uint8Array(data) : ArrayBuffer.isView(data) ? new Uint8Array(data.buffer, data.byteOffset, data.byteLength) : new Uint8Array(0))
          return
        }
        // run-settings-ui-unification (round 9): a send that brings an `@` collaborator in waits for
        // the run to accept it. The scripted outcome: the run accepts it (no reply is played).
        if (typeof data !== 'string') return
        let message: { type?: string; payload?: { message_id?: string; dedupe_key?: string; mentions?: unknown[]; agent_run_id?: string; content?: string; context_file_paths?: string[] } }
        try { message = JSON.parse(data) } catch { return }
        // ios-demo-mode-279: in the iOS app's demo, an agent answers a message in its own conversation (scripted).
        if (isIosDemo() && message.type === 'SEND_MESSAGE' && message.payload && new URL(this.url, window.location.href).pathname.startsWith('/ws/agent/')) {
          const demoRunId = decodeURIComponent(new URL(this.url, window.location.href).pathname.split('/').filter(Boolean).pop() || '')
          this.playLater(demoReplyFrames(demoRunId, message.payload))
          return
        }
        // remote-runs-in-tree: a message or an interrupt for a run on another node is answered by that node.
        if (this.remoteScenario && message.type === 'REFRESH_REMOTE_TASK_EXECUTIONS') {
          // Retry: the delegating node asks the other nodes again; each answers after a moment (1.5 s while one waits).
          const scenarioNow = this.remoteScenario
          setTimeout(() => { for (const frame of remoteSummaryFrames(scenarioNow)) this.emit(frame) }, 1500)
          return
        }
        if (this.remoteScenario && message.payload) {
          if (message.type === 'SEND_MESSAGE') { const frames = remoteSendReply(this.remoteScenario, message.payload as Record<string, any>); if (frames.length) { this.playLater(frames); return } }
          if (message.type === 'INTERRUPT_GENERATION') { const frames = remoteInterruptReply(message.payload as Record<string, any>); if (frames.length) { this.playLater(frames); return } }
        }
        if (this.appHost) {
          const { command_id = '', target_agent_run_id = '', content = '', context_file_paths = [] } = (message.payload ?? {}) as Record<string, any>
          if (!command_id) return
          setTimeout(() => {
            this.emit({ type: 'AGENT_COMMAND_ACK', payload: { root_subject_kind: 'agent', root_run_id: this.appHost, command_id, command_type: message.type, target_agent_run_id, state: 'accepted', code: null, message: null } })
            if (message.type === 'SEND_MESSAGE') setTimeout(() => useAppBuilderStore().tellMemberOf(target_agent_run_id, content, context_file_paths.map((locator: string) => ({ locator }))), 50)
            if (message.type === 'INTERRUPT_GENERATION') setTimeout(() => useAppBuilderStore().interruptMemberOf(target_agent_run_id), 50)
          }, 150)
          return
        }
        if (this.launchedTeamRunId && message.type === 'SEND_MESSAGE' && message.payload) {
          const payload = message.payload
          setTimeout(() => this.emit({ type: 'MEMBER_INPUT_MESSAGE', payload: {
            change_sequence: ++this.teamChangeSequence, recipient_agent_run_id: payload.agent_run_id ?? '',
            message_id: payload.message_id ?? '', dedupe_key: payload.dedupe_key ?? '', content: payload.content ?? '',
            input_origin: 'user_message', received_at: new Date().toISOString(),
            context_file_paths: (payload.context_file_paths ?? []).map((path) => ({ path, type: null })),
            sender_agent_run_id: null, parent_communication_message_id: null,
          } }), 150)
          // Nothing replies: the agent reports idle, so the composer is ready for the next message.
          setTimeout(() => this.emit({ type: 'AGENT_STATUS', payload: {
            change_sequence: ++this.teamChangeSequence, agent_run_id: payload.agent_run_id ?? '',
            status: 'idle', trigger: null, tool_name: null, error_message: null, error_details: null, recoverableBlock: null,
          } }), 300)
          return
        }
        if (message.type !== 'SEND_MESSAGE' || !message.payload?.mentions?.length) return
        const runId = decodeURIComponent(this.url.split('/').filter(Boolean).pop() || '')
        const ack = {
          type: 'AGENT_COMMAND_ACK',
          payload: {
            command_type: 'SEND_MESSAGE', run_id: runId, message_id: message.payload.message_id ?? '',
            dedupe_key: message.payload.dedupe_key ?? '', state: 'accepted', accepted: true, duplicate: false,
          },
        }
        setTimeout(() => {
          const event = new MessageEvent('message', { data: JSON.stringify(ack) })
          this.onmessage?.(event); this.dispatchEvent(event)
        }, 150)
      }
      close(): void {
        // A socket reports its close on a later turn, as a browser's does (ios-demo-mode-279 A-08: noVNC starts its
        // disconnect timer after close() returns, so a close reported inside close() left "Disconnection timed out.").
        this.readyState = PrototypeWebSocket.CLOSING
        this.signIn?.stop()
        setTimeout(() => {
          this.readyState = PrototypeWebSocket.CLOSED
          const event = new CloseEvent('close', { code: 1000, reason: 'prototype' })
          this.onclose?.(event); this.dispatchEvent(event)
        }, 0)
      }
    }
    window.WebSocket = PrototypeWebSocket as unknown as typeof WebSocket

    window.__AUTOBYTEUS_PROTOTYPE__ = {
      sourceCommit: runtimeFixture.sourceCommit,
      get scenario() { return scenario() },
      get context() { return context() },
      setScenario(value: string, nextContext = context()) {
        localStorage.setItem(SCENARIO_KEY, value)
        localStorage.setItem(CONTEXT_KEY, nextContext)
        applyCurrentSnapshot()
      },
      applyExperienceScenario(options: { scenario?: string, context?: string, tab?: string } = {}) {
        return applyExperienceScenario({ scenario: options.scenario || scenario(), context: options.context || context(), tab: options.tab })
      },
      reset() {
        localStorage.setItem(SCENARIO_KEY, DEFAULT_SCENARIO)
        localStorage.setItem(CONTEXT_KEY, DEFAULT_CONTEXT)
        applyCurrentSnapshot()
      },
    }
  },
})

declare global {
  interface Window {
    __AUTOBYTEUS_PROTOTYPE__: {
      sourceCommit: string
      readonly scenario: string
      readonly context: string
      setScenario(value: string, context?: string): void
      applyExperienceScenario(options?: { scenario?: string, context?: string, tab?: string }): unknown
      reset(): void
    }
  }
}
