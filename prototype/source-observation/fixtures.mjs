import { isRunSectionOperation, runSectionAnswer } from '../run-section/runSectionWorld.mjs'
import { createTokenUsageSummary } from '../shared/token-usage-fixture.js'
import { APPLICATIONS, APPLICATION_SCENARIOS } from '../applications/applicationsWorld.mjs'
// applications-settings-baseline-refresh-774: Settings → Applications (the listing, installs, the catalog they make).
import { applicationsSettingsOperation, catalogApplicationsOf } from '../applications/applicationsSettingsWorld.mjs'
import { applicationAgentRunFixture, withApplicationRunsInHistory, SHOW_APPLICATION_RUNS_KEY } from '../applications/applicationAgentRuns.mjs'
import { createNetworkWorld, NODE_IDS, phoneStateOf } from '../nodes/network-world.mjs'
import { NODE_SETTINGS_MUTATIONS, agentPackageUpdate, markNotificationHandled, nodeSettingsOperation } from './node-settings-fixtures.mjs'
import { githubOperation } from './github-integration-fixtures.mjs'
// package-clone-auto-update-457: the personal settings of package and built-in definitions (personal-settings-fixtures.mjs).
import { personalSettingsOperation } from './personal-settings-fixtures.mjs'
import { EMBEDDING_MUTATIONS, embeddingExtraProjects, advanceEmbedding, embeddingMutation, embeddingState, embeddingStatusOf, meaningSearchOf, searchTasks } from './embedding-fixtures.mjs'
import {
  createTokenUsageAnalyticsResult,
  createTokenUsageRunStatistics,
} from '../shared/token-statistics-refresh-fixture.js'

const fixedNow = '2026-08-22T04:00:00.000Z'

export const scenarioCatalog = Object.freeze({
  populated: 'Synthetic catalog, histories, settings, applications, memory, media, and messaging data.',
  empty: 'Valid connected node with empty catalogs and histories.',
  error: 'GraphQL operations return a deterministic recoverable error.',
  permission_denied: 'Protected API calls are rejected with a deterministic permission response.',
  loading: 'Successful responses are delayed by 1.5 seconds so loading surfaces remain observable.',
  team_launch: 'Populated catalogs with an empty history and a deterministic newly launched Team execution.',
  apps_disabled: 'Connected populated data with Applications capability disabled.',
  bootstrap_error: 'Node health returns 503 and the Electron bridge can report startup failure.',
  token_empty: 'Token Statistics has full coverage but no tracked usage for the selected range.',
  token_partial: 'Token Statistics has tracked usage with partial history coverage and partial pricing.',
  token_unavailable: 'Token Statistics range predates analytics tracking and cannot be reconstructed.',
  token_mixed_currency: 'Token Statistics contains exact rows in currencies that cannot be combined.',
  token_local: 'Token Statistics contains only local usage with no API bill.',
  token_cache_zero: 'Token Statistics reports a cache hit rate of zero.',
  token_cache_not_reported: 'Token Statistics has no reported cache use.',
  token_cache_unknown: 'Token Statistics does not know the cache state.',
  agy_runtime: 'Populated data where the Antigravity runtime is also available (its auto-approve control is locked on).',
  // package-clone-auto-update-457: an agent made by hand in the app's own storage, next to the package and built-in ones.
  personal_settings: 'Populated data with one more agent, made by hand in the app\'s own storage (it has no personal-settings base).',
  personal_settings_reset_fails: 'Populated data where a Reset of a personal setting fails (the node answers an error).',
  skill_source_issues: 'Populated data where one GitHub skill source failed to update and another has an incomplete removal.',
  skill_name_issues: 'Populated data where the skill catalog reports one duplicate-name conflict and one ignored runtime default copy (D-19 banner).',
  // WEB-BASELINE-REFRESH-009 (f7fcf90, bd4c637, 3cc1713): agent package definitions that could not be read.
  // WEB-BASELINE-REFRESH-009 (87b246c): the Antigravity CLI is installed but signed out.
  agy_signed_out: 'Populated data where the Antigravity runtime is listed but unavailable because its CLI is not signed in.',
  // WEB-BASELINE-REFRESH-010 (d1a66fe, 3126536, 14f9b3c): stored runs that are live, with agent statuses.
  // WEB-BASELINE-REFRESH-011 (8469d4b, 54e26d7): Settings → Server Settings → Embedding and meaning search.
  embedding_busy: 'Populated data where a model downloads ahead and Project indexes are indexing, waiting, not indexed or need an update.',
  embedding_many: 'Populated data with eleven Projects in the Embedding index list, so it offers Find.',
  embedding_offline: 'Populated data where the network is unreachable: each embedding model download fails once, and Retry then succeeds.',
  embedding_unavailable: 'Populated data where the active embedding model is unavailable (it did not pass the integrity check).',
  embedding_load_failed: 'Populated data where the first Embedding status read fails, so the section offers Retry.',
  // WEB-BASELINE-REFRESH-012 (origin/personal@9e7a458): the Notification Center, Agent Runtimes and Remote Collaboration.
  updates_waiting: 'Populated data where update notifications wait: two agent package updates (one fails once), a skill source update, an updated skill source and, in a desktop window, an app update.',
  updates_many: 'Populated data with a long list of waiting update notifications, so sections offer "Show N more".',
  updates_one: 'Populated data where one agent package update notification waits and background update checks are on.',
  updates_off: 'Populated data where background update checks are off and one update notification waits.',
  runtimes_mixed: 'Populated data where Codex is not installed, Claude has an update but two agents running, Antigravity\'s check fails and Grok is installed and signed out.',
  runtimes_blocked: 'Populated data where Codex and Claude have updates but agents are running (one agent, three agents).',
  runtimes_update_fails: 'Populated data where the Claude runtime update fails (Try again fails again).',
  runtimes_sign_in_fails: 'Populated data where Codex is signed out and its browser sign-in does not finish.',
  // vault-settings-baseline-refresh-779: a node that installs its agent runtimes itself (an image node).
  runtimes_node: 'Populated data on a node that installs its agent runtimes itself: a skipped version and a missing runtime it installs.',
  runtimes_node_mixed: 'The same kind of node where agents run, an install fails and DeepSeek Harness has no API key.',
  runtimes_node_fails: 'The same kind of node where an update fails.',
  runtimes_node_off: 'The same kind of node with automatic agent runtime updates off, so a missing runtime is not installed.',
  // agent-runtimes-baseline-refresh-498 (source 37759a4616): Grok follows an update channel; a newer one (unified) can be switched to.
  runtimes_channel: 'Populated data where Grok is up to date on the stable channel and a newer version is on the unified channel (Switch to 1.1.0; on a remote node, the command to run there).',
  runtimes_channel_update: 'The same where Grok is also behind its own channel: Update and Switch to 1.1.0 both offered.',
  runtimes_channel_blocked: 'The same with Grok behind its channel and two agents running: Update and Switch are unavailable.',
  runtimes_channel_fails: 'The same where Switch to 1.1.0 fails (the version stays).',
  runtimes_channel_unified: 'Populated data where Grok already follows the unified channel: "Up to date on the unified channel".',
  runtimes_load_failed: 'Populated data where the first Agent Runtimes read fails, so the section offers Retry.',
  // update-checks-and-auto-updates (shipped by autobyteus-210): outcomes of automatic updates, check intervals, and the app's own check.
  updates_auto_on: 'Populated data where every automatic-update switch is on and each outcome row is there: updated automatically, failed, and a runtime waiting for its agents.',
  updates_outcomes_only: 'Populated data where nothing waits and one automatic update has not been seen yet.',
  updates_backoff: 'Populated data where GitHub asked this node to wait before checking again.',
  updates_discover: 'Populated data where a package update appears by itself a few seconds after the page opened.',
  update_available: 'Desktop window where the app check found a software update.',
  update_up_to_date: 'Desktop window where the app check ran and the app is current.',
  update_check_failed: 'Desktop window where the app\'s periodic check failed.',
  update_checks_off: 'Desktop window where the app\'s own periodic check is off.',
  update_error: 'Desktop window where a pressed Check for updates failed.',
  // Settings → Model Routing (autobyteus-303) and the Agent Runtimes page of a remote node whose desktop browser can sign in.
  settings_save_fails: 'Populated data where saving a server setting fails (the switches of Server Settings → Basics show their error).',
  github_connected: 'Populated data where GitHub is connected (as an invented account) and two agents are ticked (Server Settings → Basics → GitHub).',
  github_load_failed: 'Populated data where the first read of the GitHub connection fails.',
  github_test_rejected: 'Populated data where GitHub is connected and Test is refused (the token no longer works).',
  github_vault_unavailable: 'Populated data where Save and Remove of the GitHub token are refused (the secret vault is unavailable).',
  github_agents_fail: 'Populated data where GitHub is connected and ticking an agent fails.',
  routing_empty: 'Populated data where no agent runtime is available on this node.',
  routing_load_failed: 'Populated data where the first read of the available agent runtimes fails, so Model Routing offers Retry.',
  routing_check_fails: 'Populated data where the first read of the available agent runtimes works and Check again then fails.',
  routing_unknown: 'Populated data where the runtimes could not be read: limits and models are unknown, and no API provider has a key.',
  runtimes_remote_desktop: 'Populated data where a remote node can open a browser on its own desktop: its Agent Runtimes page offers Sign in.',
  // one-nodes-tab: Nodes → Manage Nodes (one list of nodes). The simulated network is prototype/nodes/network-world.mjs.
  nodes_user: 'Populated data where this desktop lists the embedded node and Docker 8001 (collaborating); Docker 8003, 8004 and 8005 are running and can be added.',
  nodes_states: 'Nodes scenario with one row in each state: working, off there, not registered there, a different node, not reachable, still checking, registered only by the other node, and one not collaborating.',
  // Manage Nodes, server version and in-place update of a remote node (source 3b9dc912a1; scripts in prototype/nodes/network-world.mjs).
  // Docker 8001 is older than this app in every one of them (nodes_user and nodes_states too): it offers "Update to 0.1.0-prototype".
  nodes_update_refused: 'Nodes scenario where Docker 8001 refuses the requested update (it runs an image that cannot update itself): the notice with Copy command.',
  nodes_update_failed: 'Nodes scenario where the requested update on Docker 8001 stops while downloading: the notice that the update did not happen.',
  nodes_update_lost: 'Nodes scenario where Docker 8001 goes away while restarting after the requested update and does not come back (Restarting…, then Not reachable after 5 minutes).',
  nodes_update_undelivered: 'Nodes scenario where the update request to Docker 8001 is answered with an error that carries no message (HTTP 500).',
  nodes_update_running: 'Nodes scenario where an update of Docker 8001 was started from another window and is running when the page opens.',
  nodes_update_error: 'Nodes scenario where the update service of Docker 8001 answers that it has an error (its own message under the version).',
  // extensions-nodes-baseline-refresh-516 (autobyteus-437 node access, autobyteus-356 automatic node updates; a desktop window).
  nodes_access: 'Nodes scenario where this desktop holds no key for Docker 8001: "Needs connecting." with the setup code field; any code connects it after 0.7 s.',
  nodes_access_code_invalid: 'Nodes scenario where Docker 8001 needs connecting and refuses every setup code (used, expired or mistyped).',
  nodes_access_network_refused: 'Nodes scenario where Docker 8001 needs connecting and does not accept connections from this network.',
  nodes_access_unreachable: 'Nodes scenario where Docker 8001 needs connecting and cannot be reached when the code is sent.',
  nodes_auto_updated: 'Nodes scenario where the desktop updated Docker 8001 automatically ("Updated automatically to …", New).',
  nodes_auto_failed: 'Nodes scenario where the automatic update of Docker 8001 failed (the node\'s reason under "Automatic update failed").',
  nodes_auto_save_fails: 'Nodes scenario where the "Update automatically" switch cannot be saved.',
  nodes_update_unknown: 'Nodes scenario where Docker 8001 cannot update in place and does not know its server version.',
  // remote-runs-in-tree: runs the Project Task Manager delegated to another node (prototype/remote-runs/remoteRunsFixture.ts).
  remote_runs: 'Populated data where the Project Task Manager run is live and delegated a Marketing Team (working) and a market researcher (idle) to the node "docker", next to its five local copies.',
  remote_states: 'Populated data where the Project Task Manager run is live with one run on another node in every state: working, idle, waiting, offline and not reachable.',
  live_runs: 'Populated data where the stored Research Assistant run and the stored Product Review Team run are live: a delegated copy is running, a copy Team has an agent in error, and the Team run is busy.',
  definition_issues: 'Populated data where some agent package definitions could not be read: card load-issue badges, list problem notices and package auto-refresh states.',
  // applications-baseline-refresh-732: the Applications setup and page states (prototype/applications/applicationsWorld.mjs).
  ...APPLICATION_SCENARIOS,
})

/** The node this window is bound to: the embedded node, or Docker 8001 in the external window of the Nodes scenarios. */
// extensions-nodes-baseline-refresh-516: a window opened on "Office Mac" (another computer) in the `remote_*` phone states.
// voice-input-providers-853 (design): the window opened on linux-box is bound to linux-box.
// controlled-paired-nodes-950 (design): the window opened on workshop-pc.
export const boundNodeIdOf = (state) => state.hostContext === 'electron_external' && state.windowEntry === 'remote-workshop-pc' ? NODE_IDS.WORKSHOP
  : state.hostContext === 'electron_external' && state.windowEntry === 'remote-linux-box' ? NODE_IDS.LINUX
  : state.hostContext === 'electron_external' && phoneStateOf(state.phonePairing).startsWith('remote_') ? NODE_IDS.OFFICE
  : state.hostContext === 'electron_external' && String(state.scenario).startsWith('nodes_') ? NODE_IDS.D1 : NODE_IDS.E
/** The simulated network of nodes (prototype/nodes/network-world.mjs), one per caller and scenario, reset with the scenario. */
export const networkWorldOf = (state) => {
  if (!state.world) {
    const bound = boundNodeIdOf(state)
    // The addresses at which this window reaches its own node (the observation node, the dev servers, the desktop's address).
    const own = Object.fromEntries(['localhost:8000', '127.0.0.1:8000', 'localhost:4823', '127.0.0.1:4823', 'localhost:4820', '127.0.0.1:4820', 'localhost:4822', '127.0.0.1:4822', 'localhost:4391', '127.0.0.1:4391'].map(key => [key, bound]))
    // extensions-nodes-baseline-refresh-736: the starting states of the extensions, the private network and pairing.
    state.world = createNetworkWorld(state.scenario, {
      boundNodeId: bound, extraListeners: own, phone: state.phonePairing,
      extensions: state.extensions || '', catalog: state.catalog || '', pairing: state.pairing || '', localDiscovery: state.localDiscovery || '',
      thisComputerNetwork: state.thisComputerNetwork || '', legacyScenario: state.scenario,
      // own-vpn-736 (design)
      ownVpn: state.ownVpn || '',
      // autobyteus-vpn-945 (design)
      abVpn: state.abVpn || '',
      // computers-baseline-refresh-808
      computerEngine: state.computerEngine || '',
      // windows-first-run-792 (design): the computer the app runs on; whether that Linux PC has QEMU now (its desktop); the
      // simulated Mac or Linux computer keeps its Computer Engine across a quit of the app.
      hostOs: state.hostOs || '',
      qemuPresent: () => { try { return JSON.parse(globalThis.localStorage?.getItem('autobyteus.prototype.hostComputer') || '{}').qemu === true } catch { return false } },
      onEngineChange: (installed) => { try { const raw = globalThis.name === 'autobyteus-desktop-app' ? globalThis.localStorage?.getItem('autobyteus.prototype.hostComputer') : null; if (raw) globalThis.localStorage.setItem('autobyteus.prototype.hostComputer', JSON.stringify({ ...JSON.parse(raw), engine: installed ? 'installed' : '' })) } catch { /* no desktop */ } },
      // shared-folders-808 (design)
      computerNodes: state.computerNodes || '',
      // controlled-paired-nodes-950 (design)
      nodePairs: state.nodePairs || '',
      // windows-sr014-792 (design, DS-B12)
      wslNetworking: state.wslNetworking || '',
    })
  }
  return state.world
}

export const baseState = () => ({
  scenario: 'populated',
  requestDelayMs: 0,
  applicationsEnabled: true,
  managedGatewayEnabled: true,
  operationFailures: {},
})

const agent = {
  __typename: 'AgentDefinition',
  id: 'agent-researcher',
  name: 'Research Assistant',
  role: 'Researches a bounded topic and summarizes evidence.',
  description: 'Synthetic local agent used only by the parity prototype.',
  instructions: 'Use the supplied synthetic workspace and return concise evidence.',
  category: 'General',
  avatarUrl: null,
  toolNames: ['web_search', 'read_file'],
  inputProcessorNames: [],
  llmResponseProcessorNames: [],
  toolExecutionResultProcessorNames: [],
  toolInvocationPreprocessorNames: [],
  lifecycleProcessorNames: [],
  skillNames: ['prototype-research'],
  skillScope: 'CONFIGURED',
  ownershipScope: 'SHARED',
  ownerTeamId: null,
  ownerTeamName: null,
  ownerApplicationId: null,
  ownerApplicationName: null,
  ownerPackageId: 'package-prototype',
  ownerLocalApplicationId: null,
  defaultLaunchConfig: {
    llmModelIdentifier: 'mock/gpt-prototype',
    runtimeKind: 'autobyteus',
    llmConfig: { temperature: 0.2 },
  },
}

const secondAgent = {
  ...agent,
  id: 'agent-writer',
  name: 'Documentation Writer',
  role: 'Turns reviewed evidence into product documentation.',
  description: 'A second deterministic synthetic agent.',
  toolNames: ['read_file', 'write_file'],
  skillNames: ['prototype-writing'],
  // WEB-BASELINE-REFRESH-009 (035b208): a default that names a model the node does not offer, so a
  // fresh Team start leaves this member following the Team, with a note.
  defaultLaunchConfig: { llmModelIdentifier: 'mock/gpt-retired', runtimeKind: 'autobyteus', llmConfig: null },
}

// WEB-BASELINE-REFRESH-002: the built-in agent that backs a New chat at
// 57df63f (DEFAULT_CHAT_AGENT_DEFINITION_ID). Synthetic copy of its public
// identity so the Chat send journey is observable.
const dailyAssistant = {
  ...agent,
  id: 'autobyteus-daily-assistant',
  name: 'Daily Assistant',
  role: 'Daily Assistant',
  description: 'General-purpose assistant for everyday tasks, with access to all installed skills.',
  instructions: 'You are Daily Assistant, a general-purpose assistant.',
  toolNames: ['run_bash', 'read_url', 'search_web'],
  skillNames: [],
  skillScope: 'ALL_INSTALLED',
  ownerPackageId: null,
  defaultLaunchConfig: null,
}

const team = {
  __typename: 'AgentTeamDefinition',
  id: 'team-product',
  name: 'Product Review Team',
  description: 'A deterministic synthetic team with researcher and writer members.',
  instructions: 'Coordinate a safe product-review task using synthetic data.',
  category: 'Product',
  avatarUrl: null,
  coordinatorMemberName: 'researcher',
  revision: 'team-product-r1',
  handoffs: [],
  ownershipScope: 'SHARED',
  ownerOrgId: null,
  ownerOrgName: null,
  ownerTeamId: null,
  ownerTeamName: null,
  ownerApplicationId: null,
  ownerApplicationName: null,
  ownerPackageId: 'package-prototype',
  ownerLocalApplicationId: null,
  defaultLaunchConfig: {
    llmModelIdentifier: 'mock/gpt-prototype',
    runtimeKind: 'autobyteus',
    llmConfig: { temperature: 0.2 },
  },
  nodes: [
    { __typename: 'TeamMember', memberName: 'researcher', ref: 'agent-researcher', refScope: 'SHARED' },
    { __typename: 'TeamMember', memberName: 'writer', ref: 'agent-writer', refScope: 'SHARED' },
  ],
}

const workspace = {
  __typename: 'Workspace',
  workspaceId: 'workspace-prototype',
  name: 'prototype-workspace',
  // As on a real node, the display name is the folder name.
  displayName: 'prototype-workspace',
  config: {},
  workspaceRootPath: '/synthetic/prototype-workspace',
  absolutePath: '/synthetic/prototype-workspace',
  // WEB-BASELINE-REFRESH-004: the server's kinds are filesystem | skill | temp.
  kind: 'filesystem',
  isTemp: false,
}

// WEB-BASELINE-REFRESH-002: every node has the built-in temp workspace; the
// New chat at 57df63f uses it by default.
const tempWorkspace = {
  __typename: 'Workspace',
  workspaceId: 'temp_ws_default',
  name: 'temp_workspace',
  displayName: 'Temp Workspace',
  config: {},
  workspaceRootPath: '/synthetic/temp_workspace',
  absolutePath: '/synthetic/temp_workspace',
  kind: 'temp',
  isTemp: true,
}

// token-area-687 (design): the folder of the token area's example runs (prototype/spend/spendRuns.ts).
const supplierWorkspace = { ...workspace, workspaceId: 'workspace-supplier-review', name: 'supplier-review', displayName: 'supplier-review', workspaceRootPath: '/synthetic/supplier-review', absolutePath: '/synthetic/supplier-review' }

// applications-baseline-refresh-732: the synthetic applications live in prototype/applications/applicationsWorld.mjs.
const application = APPLICATIONS[0]

const run = {
  runId: 'run-research-001',
  agentRunId: 'run-research-001',
  agentDefinitionId: agent.id,
  agentName: agent.name,
  summary: 'Compare current navigation states',
  createdAt: fixedNow,
  lastUpdatedAt: fixedNow,
  archivedAt: null,
  terminatedAt: null,
  status: 'IDLE',
  isActive: false,
  shouldConnectStream: false,
  statusSource: 'stored',
  workspaceRootPath: workspace.workspaceRootPath,
  // 0a32261: this stored run brought a task Agent and a task Team in with `@`.
  hasCollaboration: true,
}

// WEB-BASELINE-REFRESH-004 (0a32261): the stored Agent-root collaboration view of
// `run`: its delegated copies (task Agents and task Teams).
const agentRootLaunch = { runtimeKind: 'autobyteus', llmModelIdentifier: 'mock/gpt-prototype', llmConfig: { temperature: 0.2 }, autoExecuteTools: false, workspaceRootPath: '/synthetic/prototype-workspace' }
const agentRootCollaboration = {
  root_subject_kind: 'agent', root_run_id: run.runId,
  root_agent: {
    base_change_sequence: 1, is_active: false,
    execution_tree: {
      subjectKind: 'agent', createdAt: fixedNow,
      host: { address: '/research_assistant', agentRunId: run.runId, agentDefinitionId: agent.id },
      // WEB-BASELINE-REFRESH-008 (1cd1a3a): the run's Task workers. The writer works on the
      // "Review" Task; the Task team finished the "Publish" Task (DONE closes it, so the
      // Workspaces listing leaves it out); the reviewer works on a Task with no Project.
      taskExecutions: [
        { address: '/documentation_writer', agentRunId: 'worker-writer-001', platformAgentRunId: null, delegatorAgentRunId: run.runId, startedAt: fixedNow, source: { kind: 'agent', agentDefinitionId: 'agent-writer', launchConfiguration: agentRootLaunch,
          // WEB-BASELINE-REFRESH-009 (035b208): the agent's own default was skipped, so the copy inherited the run's settings.
          launchSource: { origin: 'inherited', fallbacks: [{ layer: 'agent_default', runtimeKind: 'autobyteus', llmModelIdentifier: 'mock/gpt-retired', reason: 'model_unavailable', detail: 'the model is not offered on this node' }] } } },
        { address: '/release_team', teamRunId: 'worker-team-publish-001', delegatorAgentRunId: run.runId, startedAt: fixedNow,
          source: { kind: 'agent_team', teamDefinitionId: 'team-product', coordinatorAddress: '/release_team/researcher',
            // WEB-BASELINE-REFRESH-011 (35675e3): every member records the launch it started with and whether the Team's choice reaches it.
            members: [{ address: '/release_team/researcher', agentDefinitionId: 'agent-researcher', launchConfiguration: agentRootLaunch, followsTeam: true }, { address: '/release_team/writer', agentDefinitionId: 'agent-writer', launchConfiguration: agentRootLaunch, followsTeam: true }],
            handoffs: [], defaultLaunchConfiguration: agentRootLaunch },
          members: [
            { address: '/release_team/researcher', agentRunId: 'worker-team-publish-researcher-001', platformAgentRunId: null },
            { address: '/release_team/writer', agentRunId: 'worker-team-publish-writer-001', platformAgentRunId: null },
          ],
          taskExecutions: [] },
        // WEB-BASELINE-REFRESH-009/-010: an open copy Team with its own launch sources (2f21134 has no
        // collaborators; delegated copies are the run's only children).
        { address: '/product_review_team', teamRunId: 'worker-team-review-001', delegatorAgentRunId: run.runId, startedAt: fixedNow,
          source: { kind: 'agent_team', teamDefinitionId: 'team-product', coordinatorAddress: '/product_review_team/researcher',
            members: [{ address: '/product_review_team/researcher', agentDefinitionId: 'agent-researcher', launchConfiguration: agentRootLaunch, followsTeam: true }, { address: '/product_review_team/writer', agentDefinitionId: 'agent-writer', launchConfiguration: agentRootLaunch, followsTeam: false, launchSource: { origin: 'agent_default', fallbacks: [] } }],
            handoffs: [], defaultLaunchConfiguration: agentRootLaunch, defaultLaunchSource: { origin: 'team_default', fallbacks: [] } },
          members: [
            { address: '/product_review_team/researcher', agentRunId: 'worker-team-review-researcher-001', platformAgentRunId: null },
            { address: '/product_review_team/writer', agentRunId: 'worker-team-review-writer-001', platformAgentRunId: null },
          ],
          taskExecutions: [] },
        { address: '/research_assistant', agentRunId: 'worker-temp-researcher-001', platformAgentRunId: null, delegatorAgentRunId: run.runId, startedAt: fixedNow, source: { kind: 'agent', agentDefinitionId: 'agent-researcher', launchConfiguration: agentRootLaunch } },
      ],
    },
    closed_task_executions: [{ teamRunId: 'worker-team-publish-001' }],
    remote_task_executions: [],
    communication_messages: { schemaVersion: 1, subjectKind: 'agent', hostRunId: run.runId, messages: [
      { messageId: 'collab-message-001', senderAgentRunId: 'worker-writer-001', receiverAgentRunId: run.runId, content: 'The navigation notes are drafted.', messageType: 'direct_message', referenceFiles: [], createdAt: fixedNow },
    ] },
    agent_statuses: [],
    agent_input_states: [],
  },
}
const agentRootMemberProjection = (variables) => ({
  agentRunId: variables.agentRunId, memberAddress: variables.memberAddress, summary: run.summary, lastActivityAt: fixedNow,
  conversation: [
    { kind: 'inter_agent_message', role: 'user', content: `You received a message from sender name: research assistant, sender address: /research_assistant, sender id: ${run.runId}\nmessage:\nPlease draft the navigation notes.`, senderAgentRunId: run.runId, senderAddress: '/research_assistant', ts: '2026-08-22T04:01:30.000Z' },
    // Long enough to scroll, so scrolling up past the top loads the earlier events (browse mode).
    { kind: 'message', role: 'assistant', content: `The navigation notes are drafted.\n\n${Array.from({ length: 24 }, (_, index) => `- Navigation state ${index + 1}: matched in the synthetic review.`).join('\n')}`, ts: '2026-08-22T04:02:30.000Z' },
  ],
  // 4dee901: a collaborator's earlier events are read from the host's package.
  activities: [], hasEarlierActiveTraceEvents: true,
})
// WEB-BASELINE-REFRESH-006 (4dee901): the earlier events of a task Agent, with one
// agent-to-agent delivery ("From <Sender>:" in browse mode) and the reply to it.
const agentRootMemberEarlierPage = (variables) => {
  const id = variables.agentRunId
  const delivery = (eventId, body, ms) => ({ eventId, turnGroupId: `${eventId}-turn`, occurredAtMs: Date.parse(ms), visuals: [
    { __typename: 'EventMonitorInterAgentVisual', kind: 'inter_agent', visualId: `${eventId}:inter-agent:0`, eventId, kindOrdinal: 0, senderAgentRunId: run.runId, senderAddress: null, attachments: [],
      text: `You received a message from sender name: research assistant, sender address: /research_assistant, sender id: ${run.runId}\nmessage:\n${body}` },
  ] })
  const reply = (eventId, turnGroupId, content, ms) => ({ eventId, turnGroupId, occurredAtMs: Date.parse(ms), visuals: [
    { __typename: 'EventMonitorAssistantTextVisual', kind: 'assistant_text', visualId: `${eventId}:assistant-text:0`, eventId, kindOrdinal: 0, content },
  ] })
  // The first page holds the two earlier events followed by the current window.
  return {
    beforeCursor: null, hasEarlier: false, loadedEarlierCount: 2, activeGeneration: '1', cursorStatus: 'VALID',
    events: [
      delivery(`${id}-earlier-1`, 'List the navigation states to compare.', '2026-08-22T03:58:00.000Z'),
      reply(`${id}-earlier-2`, `${id}-earlier-1-turn`, 'The four navigation states are listed in the synthetic notes.', '2026-08-22T03:59:00.000Z'),
      delivery(`${id}-current-1`, 'Please draft the navigation notes.', '2026-08-22T04:01:30.000Z'),
      reply(`${id}-current-2`, `${id}-current-1-turn`, 'The navigation notes are drafted.', '2026-08-22T04:02:30.000Z'),
    ],
  }
}

const launchConfiguration = (workspaceRootPath = '/synthetic/prototype-workspace') => ({
  runtime_kind: 'autobyteus', llm_model_identifier: 'mock/gpt-prototype', llm_config: { temperature: 0.2 },
  auto_execute_tools: false, workspace_root_path: workspaceRootPath,
})

const teamRootExecution = (teamRunId, memberRunIds) => ({
  address: '/',
  team_definition_id: 'team-product',
  team_definition_name: 'Product Review Team',
  team_run_id: teamRunId,
  coordinator_address: '/researcher',
  default_launch_configuration: launchConfiguration(),
  members: [
    { kind: 'configured_agent', address: '/researcher', agent_definition_id: 'agent-researcher', role: null, description: null, agent_run_id: memberRunIds[0], platform_agent_run_id: null, launch_configuration: launchConfiguration() },
    { kind: 'configured_agent', address: '/writer', agent_definition_id: 'agent-writer', role: null, description: null, agent_run_id: memberRunIds[1], platform_agent_run_id: null, launch_configuration: launchConfiguration() },
  ],
  task_executions: [],
})

const teamRun = {
  teamRunId: 'team-run-001',
  teamDefinitionId: team.id,
  teamDefinitionName: team.name,
  summary: 'Review the current prototype baseline',
  createdAt: fixedNow,
  lastUpdatedAt: fixedNow,
  archivedAt: null,
  terminatedAt: null,
  status: 'IDLE',
  isActive: false,
  shouldConnectStream: false,
  coordinatorAddress: '/researcher',
  rootTeam: teamRootExecution('team-run-001', ['team-member-researcher-001', 'team-member-writer-001']),
  workspaceRootPath: workspace.workspaceRootPath,
  members: [
    { memberName: 'researcher', displayName: 'Research Assistant', memberAddress: '/researcher', agentRunId: 'team-member-researcher-001', agentDefinitionId: agent.id, agentName: agent.name, status: 'IDLE', runtimeKind: 'autobyteus', workspaceRootPath: '/synthetic/prototype-workspace' },
    { memberName: 'writer', displayName: 'Documentation Writer', memberAddress: '/writer', agentRunId: 'team-member-writer-001', agentDefinitionId: secondAgent.id, agentName: secondAgent.name, status: 'IDLE', runtimeKind: 'autobyteus', workspaceRootPath: '/synthetic/prototype-workspace' },
  ],
}

const createdTeamRunId = 'team-run-created-fixture'
const storedTeamExecutionTree = {
  created_at: fixedNow,
  archived_at: null,
  application_binding: null,
  handoffs: [],
  root_team: teamRootExecution('team-run-001', ['team-member-researcher-001', 'team-member-writer-001']),
}

const createdTeamExecutionTree = {
  created_at: fixedNow,
  archived_at: null,
  application_binding: null,
  handoffs: [],
  root_team: teamRootExecution(createdTeamRunId, ['team-member-researcher-created', 'team-member-writer-created']),
}

const org = {
  __typename: 'AgentOrgDefinition',
  id: 'org-product-launch',
  name: 'Product Launch Org',
  description: 'A deterministic synthetic organization with one direct agent and one reusable team.',
  instructions: 'Coordinate a safe synthetic product launch review.',
  category: 'Product',
  avatarUrl: null,
  revision: 'org-product-launch-r1',
  handoffs: [{ __typename: 'AgentOrgHandoff', from: '/analyst', to: '/review-team', rules: ['Hand off reviewed findings for documentation.'] }],
  members: [
    { __typename: 'AgentOrgMember', memberName: 'analyst', ref: 'agent-researcher', refType: 'AGENT', refScope: 'SHARED' },
    { __typename: 'AgentOrgMember', memberName: 'review-team', ref: 'team-product', refType: 'AGENT_TEAM', refScope: 'SHARED' },
  ],
  defaultLaunchConfig: { __typename: 'DefaultLaunchConfig', llmModelIdentifier: 'mock/gpt-prototype', runtimeKind: 'autobyteus', llmConfig: { temperature: 0.2 } },
}

const orgLaunchConfiguration = {
  runtimeKind: 'autobyteus', llmModelIdentifier: 'mock/gpt-prototype', llmConfig: { temperature: 0.2 },
  autoExecuteTools: false, workspaceRootPath: '/synthetic/prototype-workspace',
}

const orgRunId = 'org-run-001'
const orgExecutionTree = {
  subjectKind: 'agent_org',
  createdAt: fixedNow,
  archivedAt: null,
  applicationBinding: null,
  handoffs: [{ from: '/analyst', to: '/review-team', rules: ['Hand off reviewed findings for documentation.'] }],
  rootOrg: {
    address: '/',
    orgDefinitionId: org.id,
    orgDefinitionName: org.name,
    orgRunId,
    defaultLaunchConfiguration: orgLaunchConfiguration,
    members: [
      { address: '/analyst', agentDefinitionId: 'agent-researcher', role: null, description: null, agentRunId: 'org-member-analyst-001', platformAgentRunId: null, launchConfiguration: orgLaunchConfiguration },
      {
        address: '/review-team', teamDefinitionId: 'team-product', role: null, description: null, teamRunId: 'org-team-run-001',
        coordinatorAddress: '/review-team/researcher', defaultLaunchConfiguration: orgLaunchConfiguration,
        members: [
          { address: '/review-team/researcher', agentDefinitionId: 'agent-researcher', role: null, description: null, agentRunId: 'org-member-review-researcher-001', platformAgentRunId: null, launchConfiguration: orgLaunchConfiguration },
          { address: '/review-team/writer', agentDefinitionId: 'agent-writer', role: null, description: null, agentRunId: 'org-member-review-writer-001', platformAgentRunId: null, launchConfiguration: orgLaunchConfiguration },
        ],
        taskExecutions: [],
      },
    ],
    taskExecutions: [],
  },
}

const orgEndpoints = [
  { __typename: 'DefinitionEndpoint', kind: 'agent', address: '/analyst', memberName: 'analyst', definitionId: 'agent-researcher', coordinatorAddress: null, coordinatorMemberName: null },
  { __typename: 'DefinitionEndpoint', kind: 'agent_team', address: '/review-team', memberName: 'review-team', definitionId: 'team-product', coordinatorAddress: '/review-team/researcher', coordinatorMemberName: 'researcher' },
]

const project = {
  __typename: 'Project',
  projectId: 'project-prototype-launch',
  name: 'Prototype Launch',
  description: 'Synthetic project linking the prototype workspace and its launch tasks.',
  createdAt: fixedNow,
  updatedAt: fixedNow,
  workspaces: [{ __typename: 'ProjectWorkspace', workspaceRootPath: '/synthetic/prototype-workspace', displayName: 'prototype-workspace', description: 'Primary synthetic workspace for launch review.', availability: 'AVAILABLE' }],
  taskCount: 5,
  openTaskCount: 3,
}

// WEB-BASELINE-REFRESH-008 (4d469b0): a Task's root is the agent or team it was handed to,
// hosted by a run, with that worker's own live status (or Couldn't start / closed by DONE).
const taskRoot = (fields) => ({ __typename: 'TaskRoot', kind: 'agent', recipientAddress: null, teamRunId: null, hostRoot: { __typename: 'TaskRootHost', kind: 'agent', runId: run.runId }, start: 'started', startError: null, closed: false, status: 'idle', ...fields })

const projectTasks = [
  { __typename: 'ProjectTask', taskId: 'task-outline', taskKey: 'prototype-launch-1', dependsOnTaskIds: ['task-retire'], projectId: project.projectId, title: 'Launch checklist', description: 'Outline the launch checklist.', status: 'TODO', createdAt: fixedNow, updatedAt: fixedNow, contextFiles: [], root: null },
  { __typename: 'ProjectTask', taskId: 'task-review', taskKey: 'prototype-launch-2', dependsOnTaskIds: ['task-publish'], projectId: project.projectId, title: 'Navigation baseline review', description: 'Review the synthetic navigation baseline.', status: 'IN_PROGRESS', createdAt: fixedNow, updatedAt: fixedNow, contextFiles: [],
    comments: [{ __typename: 'ProjectTaskComment', id: 1, createdAt: '2026-08-22T04:10:00.000Z', text: 'Started with the left navigation; the sidebar order matches.' }, { __typename: 'ProjectTaskComment', id: 2, createdAt: '2026-08-22T04:30:00.000Z', text: 'Settings still to check.\nThen the Nodes page.' }],
    root: taskRoot({ recipientAddress: '/documentation_writer', ingressAgentRunId: 'worker-writer-001', status: 'running' }) },
  { __typename: 'ProjectTask', taskId: 'task-translate', taskKey: 'prototype-launch-3', dependsOnTaskIds: ['task-review', 'task-outline'], partOfTaskId: 'task-outline', projectId: project.projectId, title: 'Release summary translation', description: 'Translate the release summary.', status: 'IN_PROGRESS', createdAt: fixedNow, updatedAt: fixedNow, contextFiles: [],
    root: taskRoot({ recipientAddress: '/translator', ingressAgentRunId: 'worker-translator-001', start: 'failed', startError: { __typename: 'TaskRootStartError', code: 'AGENT_DEFINITION_NOT_FOUND', message: 'No agent is available at /translator.' }, status: 'offline' }) },
  { __typename: 'ProjectTask', taskId: 'task-publish', taskKey: 'prototype-launch-4', dependsOnTaskIds: [], partOfTaskId: 'task-outline', projectId: project.projectId, title: 'Evidence summary', description: 'Publish the deterministic evidence summary.', status: 'DONE', createdAt: fixedNow, updatedAt: fixedNow, contextFiles: [],
    root: taskRoot({ kind: 'team', recipientAddress: '/release_team', ingressAgentRunId: 'worker-team-publish-researcher-001', teamRunId: 'worker-team-publish-001', closed: true, status: 'offline' }) },
  // delegated-copy-task-locator refresh (17e4299, 814e41a, 7f7b2c8): a Task dropped as not needed
  // (CANCELLED) is hidden until the board's "Cancelled (N)" toggle shows its lane.
  { __typename: 'ProjectTask', taskId: 'task-retire', taskKey: 'prototype-launch-5', dependsOnTaskIds: [], partOfTaskId: 'task-outline', projectId: project.projectId, title: 'Welcome banner cleanup', description: 'Retire the unused synthetic welcome banner.', status: 'CANCELLED', createdAt: fixedNow, updatedAt: fixedNow, contextFiles: [],
    root: taskRoot({ recipientAddress: '/documentation_writer', ingressAgentRunId: 'worker-writer-002', closed: true, status: 'offline' }) },
]

// WEB-BASELINE-REFRESH-008 (4d469b0): Tasks with no Project ("Temp tasks"), created by an
// agent's described delegation; read only.
const tasksWithoutProject = [
  { __typename: 'TaskWithoutProject', taskId: 'temp-task-links', description: 'Collect the changelog links for the synthetic release.', status: 'IN_PROGRESS', referenceFiles: ['/synthetic/prototype-workspace/docs/evidence.md'], createdAt: fixedNow, updatedAt: fixedNow,
    root: taskRoot({ recipientAddress: '/research_assistant', ingressAgentRunId: 'worker-temp-researcher-001', status: 'idle' }) },
  { __typename: 'TaskWithoutProject', taskId: 'temp-task-check', description: 'Check the synthetic glossary for duplicates.', status: 'TODO', referenceFiles: [], createdAt: fixedNow, updatedAt: fixedNow, root: null },
  // delegated-copy-task-locator refresh: a Temp task dropped as not needed (CANCELLED).
  { __typename: 'TaskWithoutProject', taskId: 'temp-task-faq', description: 'Draft a synthetic FAQ for the paused pilot.', status: 'CANCELLED', referenceFiles: [], createdAt: fixedNow, updatedAt: fixedNow, root: null },
]

// WEB-BASELINE-REFRESH-004 (0a32261): Projects and Tasks are authored on pages.
// Saves, deletes and workspace links update this small in-memory copy, owned by
// the caller's `state` (the observation node or one browser context), so both
// sides show the same scripted outcome. Reset with the scenario.
const createdWorkspaces = []
export const createdWorkspaceFor = (rootPath) => {
  const root = String(rootPath || '').trim()
  const existing = [workspace, ...createdWorkspaces].find(item => item.workspaceRootPath === root)
  if (existing) return existing
  const name = root.split('/').filter(Boolean).at(-1) || root
  const created = { ...workspace, workspaceId: `workspace-created-${createdWorkspaces.length + 1}`, name, displayName: name, workspaceRootPath: root, absolutePath: root }
  createdWorkspaces.push(created)
  return created
}
// WEB-BASELINE-REFRESH-010 (2f21134): every Project Task has a permanent key `<prefix>-<number>`, numbered per
// Project in creation order; a new Task gets the Project's next number. The prefix rule is invented
// (Project name in lower case, words joined by "-").
export const taskKeyPrefix = (projectName) =>
  String(projectName).toLocaleLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'project'
export const ensureTaskKeys = (data) => {
  data.taskKeySeq ??= {}
  for (const item of data.projects) {
    const tasks = data.tasks.filter(task => task.projectId === item.projectId)
    const numberOf = task => Number(String(task.taskKey ?? '').split('-').at(-1)) || 0
    let seq = Math.max(data.taskKeySeq[item.projectId] ?? 0, ...tasks.map(numberOf))
    for (const task of tasks) {
      task.dependsOnTaskIds ??= []
      task.partOfTaskId ??= null
      if (task.taskKey) continue
      seq += 1
      task.taskKey = `${taskKeyPrefix(item.name)}-${seq}`
    }
    data.taskKeySeq[item.projectId] = seq
  }
}
// task-comments, task titles: every Project Task has a title (its one-line name) and a comment thread. A Task seeded
// without a title (the design's example data) gets its description's first line, bounded.
const ensureTaskText = (data) => {
  for (const task of data.tasks) {
    task.comments ??= []
    if (typeof task.title !== 'string' || !task.title.trim()) {
      const line = String(task.description ?? '').split(/\r?\n/).map(part => part.trim()).find(part => part) ?? ''
      task.title = line.length > 60 ? `${line.slice(0, 59).trimEnd()}…` : line.replace(/[.]$/, '')
    }
  }
}
export const projectData = (state) => {
  if (!state.projectData) {
    state.projectData = { projects: [structuredClone(project)], tasks: structuredClone(projectTasks), tasksWithoutProject: structuredClone(tasksWithoutProject), seq: 0 }
  }
  ensureTaskKeys(state.projectData)
  ensureTaskText(state.projectData)
  return state.projectData
}
const projectError = (message, code) => ({ __projectError: { message, extensions: { code } } })
const withCounts = (data, item) => {
  const tasks = data.tasks.filter(task => task.projectId === item.projectId)
  return { ...item, taskCount: tasks.length, openTaskCount: tasks.filter(task => task.status === 'TODO' || task.status === 'IN_PROGRESS').length }
}
// 9dad89b: a link is an absolute folder path; its name is the folder name, and it is
// AVAILABLE while a workspace is registered at that path.
const projectLinks = (links = []) => links.map(link => {
  const path = String(link.workspaceRootPath || '').trim().replace(/\/+$/, '') || '/'
  return {
    __typename: 'ProjectWorkspace',
    workspaceRootPath: path,
    displayName: path.split('/').filter(Boolean).at(-1) || path,
    description: (link.description || '').trim(),
    availability: [workspace, ...createdWorkspaces].some(item => item.workspaceRootPath === path) ? 'AVAILABLE' : 'UNREGISTERED',
  }
})
const invalidWorkspacePath = (links = []) => links.some(link => !String(link.workspaceRootPath || '').trim().startsWith('/'))
const workspacePathError = () => projectError('Workspace path must be an absolute folder path on this node (without NUL characters).', 'WORKSPACE_PATH_INVALID')
const contextFilesFrom = (state, names = []) => names.map(name => state.taskContextFiles?.[name]).filter(Boolean)
export function projectMutationFixture(operationName, variables = {}, state) {
  const data = projectData(state)
  const input = variables.input || {}
  const find = id => data.projects.find(item => item.projectId === id)
  const named = name => data.projects.find(item => item.name.toLocaleLowerCase() === String(name).trim().toLocaleLowerCase() && item.projectId !== input.projectId)
  switch (operationName) {
    case 'CreateProject': {
      if (!String(input.name || '').trim()) return projectError('Project name is required.', 'PROJECT_NAME_REQUIRED')
      if (named(input.name)) return projectError('A Project with this name already exists.', 'PROJECT_NAME_TAKEN')
      if (invalidWorkspacePath(input.workspaces)) return workspacePathError()
      const created = { __typename: 'Project', projectId: `project-created-${++data.seq}`, name: input.name.trim(), description: input.description || '', createdAt: fixedNow, updatedAt: fixedNow, workspaces: projectLinks(input.workspaces) }
      data.projects.push(created)
      return { createProject: withCounts(data, created) }
    }
    case 'UpdateProject': {
      const current = find(input.projectId)
      if (!current) return projectError('Project not found.', 'PROJECT_NOT_FOUND')
      if (named(input.name)) return projectError('A Project with this name already exists.', 'PROJECT_NAME_TAKEN')
      if (input.workspaces && invalidWorkspacePath(input.workspaces)) return workspacePathError()
      Object.assign(current, { name: input.name.trim(), description: input.description || '', updatedAt: fixedNow, ...(input.workspaces ? { workspaces: projectLinks(input.workspaces) } : {}) })
      return { updateProject: withCounts(data, current) }
    }
    case 'DeleteProject': {
      data.projects = data.projects.filter(item => item.projectId !== variables.projectId)
      data.tasks = data.tasks.filter(task => task.projectId !== variables.projectId)
      return { deleteProject: true }
    }
    case 'AddProjectWorkspace':
    case 'UpdateProjectWorkspace':
    case 'RemoveProjectWorkspace': {
      const current = find(input.projectId)
      if (!current) return projectError('Project not found.', 'PROJECT_NOT_FOUND')
      const others = current.workspaces.filter(item => item.workspaceRootPath !== input.workspaceRootPath)
      const existing = current.workspaces.find(item => item.workspaceRootPath === input.workspaceRootPath)
      current.workspaces = operationName === 'RemoveProjectWorkspace' ? others
        : operationName === 'AddProjectWorkspace' ? [...current.workspaces, ...projectLinks([input])]
          : current.workspaces.map(item => item === existing ? { ...item, description: input.description || '' } : item)
      const field = operationName[0].toLowerCase() + operationName.slice(1)
      return { [field]: withCounts(data, current) }
    }
    case 'CreateProjectTask': {
      if (!String(input.title || '').trim()) return projectError('Task title is required.', 'TASK_TITLE_REQUIRED')
      if (!String(input.description || '').trim()) return projectError('Task description is required.', 'TASK_DESCRIPTION_REQUIRED')
      const task = { __typename: 'ProjectTask', taskId: `task-created-${++data.seq}`, projectId: input.projectId, title: input.title.trim(), comments: [], description: input.description.trim(), status: 'TODO', createdAt: fixedNow, updatedAt: `2026-08-22T05:${String(data.seq).padStart(2, '0')}:00.000Z`, contextFiles: contextFilesFrom(state, input.contextDraft?.storedFilenames), root: null,
        dependsOnTaskIds: Array.isArray(input.dependsOnTaskIds) ? [...input.dependsOnTaskIds] : [], partOfTaskId: input.partOfTaskId || null }
      data.tasks.push(task)
      ensureTaskKeys(data)
      return { createProjectTask: task }
    }
    case 'UpdateProjectTask': {
      const task = data.tasks.find(item => item.projectId === input.projectId && item.taskId === input.taskId)
      if (!task) return projectError('Task not found.', 'TASK_NOT_FOUND')
      const changes = input.contextChanges || {}
      if (!String(input.title || '').trim()) return projectError('Task title is required.', 'TASK_TITLE_REQUIRED')
      task.title = input.title.trim()
      task.description = input.description.trim()
      task.updatedAt = `2026-08-22T05:${String(++data.seq).padStart(2, '0')}:00.000Z`
      task.contextFiles = [...task.contextFiles.filter(file => !(changes.removeStoredFilenames || []).includes(file.storedFilename)), ...contextFilesFrom(state, changes.addStoredFilenames)]
      if (Array.isArray(input.dependsOnTaskIds)) task.dependsOnTaskIds = input.dependsOnTaskIds.filter(id => id !== task.taskId)
      // task-part-of: a supplied parent replaces it, null clears it, omitted keeps it (the server's one-level rules are not modelled).
      if (input.partOfTaskId !== undefined) task.partOfTaskId = input.partOfTaskId && input.partOfTaskId !== task.taskId ? input.partOfTaskId : null
      return { updateProjectTask: task }
    }
    case 'AddProjectTaskComment': {
      const task = data.tasks.find(item => item.projectId === input.projectId && item.taskId === input.taskId)
      if (!task) return projectError('Task not found.', 'TASK_NOT_FOUND')
      // The server sets the comment's number and time; the Task is returned with its thread (a comment is only added).
      task.comments.push({ __typename: 'ProjectTaskComment', id: task.comments.length + 1, createdAt: new Date().toISOString(), text: String(input.text).trim() })
      return { addProjectTaskComment: task }
    }
    case 'DeleteProjectTask': {
      data.tasks = data.tasks.filter(item => !(item.projectId === input.projectId && item.taskId === input.taskId))
      for (const item of data.tasks) item.dependsOnTaskIds = (item.dependsOnTaskIds || []).filter(id => id !== input.taskId)
      // task-part-of: the parts of a deleted parent stay, without a parent (their last-change time is not bumped).
      for (const item of data.tasks) if (item.partOfTaskId === input.taskId) item.partOfTaskId = null
      return { deleteProjectTask: true }
    }
    default:
      return null
  }
}

// Task context files: a draft upload returns a small synthetic file record
// (name and size from the browser file); nothing is stored.
export function taskContextUpload(state, file) {
  state.taskContextFiles ??= {}
  const index = Object.keys(state.taskContextFiles).length + 1
  const safe = String(file?.name || 'file').replace(/[^a-zA-Z0-9._-]/g, '_')
  const record = { storedFilename: `ctx_${index}__${safe}`, displayName: file?.name || 'file', mimeType: file?.type || 'application/octet-stream', sizeBytes: Number(file?.size || 0), locator: null }
  state.taskContextFiles[record.storedFilename] = record
  return record
}
// WEB-BASELINE-REFRESH-006 (4dee901): managed skill sources (default, local
// folder, public GitHub repositories). Import, check, update and remove update
// this small in-memory copy owned by the caller's `state`; reset with the scenario.
const githubSource = (sourceId, owner, slug, skillCount, status, installed, latest, lastError = null) => ({
  __typename: 'SkillSource', sourceId, sourceKind: 'GITHUB_REPOSITORY', path: `/synthetic/managed-skills/${slug}`, skillCount, isDefault: false,
  github: { repositoryUrl: `https://github.com/${owner}/${slug}`, defaultBranch: 'main', installedRevision: installed, latestRevision: latest, latestCheckedAt: latest ? fixedNow : null, status, lastError },
})
const baseSkillSources = (scenario) => [
  { __typename: 'SkillSource', sourceId: 'default', sourceKind: 'DEFAULT', path: '/synthetic/skills', skillCount: 1, isDefault: true, github: null },
  { __typename: 'SkillSource', sourceId: 'local-team-skills', sourceKind: 'LOCAL_PATH', path: '/synthetic/team-skills', skillCount: 2, isDefault: false, github: null },
  githubSource('github-docs-skills', 'synthetic-org', 'docs-skills', 3, 'UP_TO_DATE', '1f2e3d4c5b6a79880716', '1f2e3d4c5b6a79880716'),
  githubSource('github-review-skills', 'synthetic-org', 'review-skills', 2, 'UPDATE_AVAILABLE', '9a8b7c6d5e4f30211203', 'c0ffee1234abcd567890'),
  scenario === 'skill_source_issues'
    ? githubSource('github-legacy-skills', 'synthetic-org', 'legacy-skills', 1, 'UPDATE_FAILED', '5e5e5e5e5e5e5e5e5e5e', '6f6f6f6f6f6f6f6f6f6f', 'Synthetic update failed: the repository archive could not be read.')
    : githubSource('github-legacy-skills', 'synthetic-org', 'legacy-skills', 1, 'CHECK_FAILED', '5e5e5e5e5e5e5e5e5e5e', null, 'Synthetic check failed: the repository could not be reached.'),
  // WEB-BASELINE-REFRESH-012 (REQ-006): a known newer revision stays updatable after a failed later check.
  ...(scenario === 'skill_source_issues' ? [githubSource('github-stale-skills', 'synthetic-org', 'stale-skills', 2, 'CHECK_FAILED', '3c3c3c3c3c3c3c3c3c3c', '4d4d4d4d4d4d4d4d4d4d', 'Synthetic check failed: the repository could not be reached.')] : []),
  ...(scenario === 'skill_source_issues' ? [githubSource('github-old-skills', 'synthetic-org', 'old-skills', 0, 'REMOVING', '7a7a7a7a7a7a7a7a7a7a', null, 'Synthetic removal was interrupted.')] : []),
]
export const skillSourceData = (state) => {
  if (!state.skillSourceData) state.skillSourceData = { sources: state.scenario === 'empty' ? [] : baseSkillSources(state.scenario), seq: 0 }
  return state.skillSourceData
}
const skillSourceResult = (data, warnings = []) => ({ sources: structuredClone(data.sources), warnings })
export function skillSourceMutationFixture(operationName, variables = {}, state) {
  const data = skillSourceData(state)
  const find = id => data.sources.find(item => item.sourceId === id)
  switch (operationName) {
    case 'AddSkillSource':
      data.sources.push({ __typename: 'SkillSource', sourceId: `local-added-${++data.seq}`, sourceKind: 'LOCAL_PATH', path: String(variables.path), skillCount: 0, isDefault: false, github: null })
      return { addSkillSource: structuredClone(data.sources) }
    case 'RemoveSkillSource':
      data.sources = data.sources.filter(item => item.path !== variables.path)
      return { removeSkillSource: structuredClone(data.sources) }
    case 'ImportGitHubSkillSource': {
      const match = /^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?$/.exec(String(variables.repositoryUrl || '').trim())
      if (!match) return projectError('Enter a public GitHub repository root URL, for example https://github.com/owner/repository.', 'INVALID_GITHUB_REPOSITORY_URL')
      data.sources.push(githubSource(`github-imported-${++data.seq}`, match[1], match[2], 1, 'UP_TO_DATE', 'ab12cd34ef56ab78cd90', 'ab12cd34ef56ab78cd90'))
      return { importGitHubSkillSource: skillSourceResult(data) }
    }
    case 'CheckGitHubSkillSourceUpdates':
      // Scripted: every check reports each source's fixed synthetic status again.
      return { checkGitHubSkillSourceUpdates: skillSourceResult(data) }
    case 'UpdateGitHubSkillSource': {
      const source = find(variables.sourceId)
      if (source?.github) Object.assign(source.github, { installedRevision: source.github.latestRevision || source.github.installedRevision, status: 'UP_TO_DATE', lastError: null })
      // WEB-BASELINE-REFRESH-012: the update from the Notification Center handles its notification.
      markNotificationHandled(state, 'SKILL_SOURCE', variables.sourceId)
      return { updateGitHubSkillSource: skillSourceResult(data) }
    }
    case 'RemoveGitHubSkillSource':
      data.sources = data.sources.filter(item => item.sourceId !== variables.sourceId)
      return { removeGitHubSkillSource: skillSourceResult(data) }
    default:
      return null
  }
}
export const SKILL_SOURCE_MUTATIONS = new Set(['AddSkillSource', 'RemoveSkillSource', 'ImportGitHubSkillSource', 'CheckGitHubSkillSourceUpdates', 'UpdateGitHubSkillSource', 'RemoveGitHubSkillSource'])
// WEB-BASELINE-REFRESH-010 (3126536): Stop and model change of a run's delegated copies.
export const DELEGATED_MUTATIONS = new Set(['StopDelegatedExecution', 'UpdateDelegatedLaunchSelections'])
export const PROJECT_MUTATIONS = new Set(['CreateProject', 'UpdateProject', 'DeleteProject', 'AddProjectWorkspace', 'UpdateProjectWorkspace', 'RemoveProjectWorkspace', 'CreateProjectTask', 'UpdateProjectTask', 'AddProjectTaskComment', 'DeleteProjectTask'])

// History row for the deterministic TeamRun created by CreateAgentTeamRun.
const launchedTeamRunHistoryItem = {
  ...teamRun,
  teamRunId: 'team-run-created-fixture',
  summary: '',
  isActive: true,
  status: 'IDLE',
  rootTeam: teamRootExecution('team-run-created-fixture', ['team-member-researcher-created', 'team-member-writer-created']),
  members: teamRun.members.map((member, index) => ({ ...member, agentRunId: ['team-member-researcher-created', 'team-member-writer-created'][index] })),
}

const provider = {
  id: 'mock-provider',
  name: 'Prototype Models',
  providerType: 'mock',
  isCustom: false,
  baseUrl: 'mock://local',
  apiKeyConfigured: true,
  status: 'READY',
  statusMessage: 'Deterministic local fixture',
}

const model = {
  modelIdentifier: 'mock/gpt-prototype',
  name: 'Prototype Model',
  description: 'Deterministic model fixture; no inference request is made.',
  value: 'mock/gpt-prototype',
  canonicalName: 'mock/gpt-prototype',
  providerId: provider.id,
  providerName: provider.name,
  providerType: provider.providerType,
  runtime: 'autobyteus',
  hostUrl: 'mock://local',
  configSchema: {},
  maxContextTokens: 128000,
  activeContextTokens: 64000,
  maxInputTokens: 120000,
  maxOutputTokens: 8000,
  metadataProvenance: 'fixture',
}

// WEB-BASELINE-REFRESH-002: a second synthetic model whose config schema has a
// thinking switch and effort levels, so the Chat composer's thinking control
// and menu (shipped at 57df63f) are observable. No inference request is made.
const thinkingModel = {
  ...model,
  modelIdentifier: 'mock/reasoning-prototype',
  name: 'Reasoning Prototype Model',
  description: 'Deterministic model fixture with thinking settings; no inference request is made.',
  value: 'mock/reasoning-prototype',
  canonicalName: 'mock/reasoning-prototype',
  configSchema: {
    type: 'object',
    properties: {
      thinking_enabled: { type: 'boolean', title: 'Thinking', default: false },
      reasoning_effort: { type: 'string', title: 'Effort', enum: ['low', 'medium', 'high'], default: 'medium' },
    },
  },
}

// vault-settings-baseline-refresh-779: the media models Settings → Server Settings → Basics offers. The first of each kind is the
// source's own built-in default (mediaDefaultModelSettings.ts), so the card shows its usual state; the others are invented.
const mediaModel = (identifier, name) => ({ ...model, modelIdentifier: identifier, name, value: identifier, canonicalName: identifier, description: 'Synthetic media model; no inference request is made.' })
export const mediaCatalogModels = {
  imageModels: [mediaModel('gpt-image-1.5', 'gpt-image-1.5'), mediaModel('mock/image-prototype', 'Prototype Image Model')],
  audioModels: [mediaModel('gemini-3.8-flash-tts', 'gemini-3.8-flash-tts'), mediaModel('mock/speech-prototype', 'Prototype Speech Model')],
  videoModels: [mediaModel('gemini-omni-flash-preview', 'gemini-omni-flash-preview'), mediaModel('mock/video-prototype', 'Prototype Video Model')],
}
const providerCatalogSnapshot = {
  __typename: 'ProviderModelCatalogSnapshotObject',
  runtimeKind: 'autobyteus',
  ownerProvider: { __typename: 'CatalogProviderObject', ...provider, catalogMode: 'STATIC' },
  sources: [{
    __typename: 'ModelSourceStatusObject',
    modelKind: 'LLM', state: 'READY', modelCount: 2,
    successfulUnitCount: 1, failedUnitCount: 0, safeMessage: null,
  }],
  llmModels: [{ __typename: 'ModelDetail', ...model }, { __typename: 'ModelDetail', ...thinkingModel }],
  ...Object.fromEntries(Object.entries(mediaCatalogModels).map(([kind, models]) => [kind, models.map(item => ({ __typename: 'ModelDetail', ...item }))])),
}

// WEB-BASELINE-REFRESH-008 (d45fe62 run settings): two more synthetic runtimes, so the
// shipped run settings show model + runtime choice across runtimes, thinking effort, and
// "other model settings" (Codex Fast mode, SR-005). Values are invented and illustrative
// (carried from the accepted run-settings review fixture); no inference request is made.
const extraRuntimeModel = (runtime, providerId, providerName, identifier, name, configSchema) => ({
  ...model, modelIdentifier: identifier, name, value: identifier, canonicalName: identifier,
  description: 'Synthetic run-settings model; no inference request is made.',
  providerId, providerName, runtime, configSchema,
  maxContextTokens: 200000, activeContextTokens: 100000, maxInputTokens: 190000, maxOutputTokens: 16000,
})
const codexEffort = (levels, fallback) => ({ name: 'reasoning_effort', type: 'enum', required: false, default_value: fallback, enum_values: levels, description: 'Controls reasoning depth for Codex turn/start.' })
const codexFast = { name: 'service_tier', label: 'Fast mode', type: 'enum', required: false, enum_values: ['fast'], description: 'Enable Codex Fast mode for this model. Default leaves Codex service tier unchanged.' }
const extraRuntimeSnapshot = (runtimeKind, providerId, providerName, models) => ({
  __typename: 'ProviderModelCatalogSnapshotObject',
  runtimeKind,
  ownerProvider: { __typename: 'CatalogProviderObject', id: providerId, name: providerName, providerType: 'mock', isCustom: false, baseUrl: 'mock://local', catalogMode: 'STATIC' },
  sources: [{ __typename: 'ModelSourceStatusObject', modelKind: 'LLM', state: 'READY', modelCount: models.length, successfulUnitCount: 1, failedUnitCount: 0, safeMessage: null }],
  llmModels: models.map(item => ({ __typename: 'ModelDetail', ...item })),
  audioModels: [], imageModels: [], videoModels: [],
})
const extraRuntimeSnapshots = {
  codex_app_server: extraRuntimeSnapshot('codex_app_server', 'openai', 'OpenAI', [
    extraRuntimeModel('codex_app_server', 'openai', 'OpenAI', 'gpt-5.6-sol', 'GPT-5.6 Sol', { parameters: [codexEffort(['low', 'medium', 'high', 'xhigh'], 'medium'), codexFast] }),
    extraRuntimeModel('codex_app_server', 'openai', 'OpenAI', 'gpt-5.6-mini', 'GPT-5.6 Mini', {}),
    extraRuntimeModel('codex_app_server', 'openai', 'OpenAI', 'gpt-5.6-instant', 'GPT-5.6 Instant', { parameters: [codexFast] }),
  ]),
  claude_agent_sdk: extraRuntimeSnapshot('claude_agent_sdk', 'anthropic', 'Anthropic', [
    extraRuntimeModel('claude_agent_sdk', 'anthropic', 'Anthropic', 'claude-sonnet-4.5', 'Claude Sonnet 4.5', {
      type: 'object',
      properties: {
        thinking_enabled: { type: 'boolean', title: 'Thinking', default: false },
        reasoning_effort: { type: 'string', title: 'Effort', enum: ['low', 'medium', 'high'], default: 'medium' },
      },
    }),
  ]),
}
const extraRuntimeKinds = (scenario) => scenario === 'empty' ? [] : Object.keys(extraRuntimeSnapshots)

const tool = {
  __typename: 'ToolDefinitionDetail',
  name: 'read_file',
  description: 'Reads a synthetic fixture file.',
  origin: 'LOCAL',
  category: 'File',
  argumentSchema: {
    __typename: 'ToolArgumentSchema',
    parameters: [{ __typename: 'ToolParameterDefinition', name: 'path', paramType: 'string', description: 'Synthetic file path', required: true, defaultValue: null, enumValues: null, jsonSchema: null }],
  },
}

const skill = {
  name: 'prototype-research',
  description: 'Demonstrates a deterministic synthetic skill.',
  content: '# Prototype Research\n\nUse only fixture evidence.',
  rootPath: '/synthetic/skills/prototype-research',
  fileCount: 2,
  isReadonly: false,
  isDisabled: false,
}

const memoryFlags = {
  latestMemoryAt: fixedNow,
  hasWorkingContext: true,
  hasEpisodic: true,
  hasSemantic: true,
  hasRawTraces: true,
  hasRawArchive: true,
}

const memoryStatus = {
  hub: { enabled: false, advertisedHubBaseUrl: 'http://127.0.0.1:4310', updatedAt: fixedNow },
  source: { enabled: false, memorySyncSourceId: 'prototype-node', displayName: 'Prototype Node', hubBaseUrl: '', hubTokenConfigured: false, hubTokenPreview: null, backgroundEnabled: false, intervalMs: 60000, batchSize: 50, updatedAt: fixedNow },
  connectionInfo: { hubEnabled: false, advertisedHubBaseUrl: 'http://127.0.0.1:4310', ingestEndpointUrl: 'http://127.0.0.1:4310/rest/memory-sync/ingest', healthEndpointUrl: 'http://127.0.0.1:4310/rest/health', secureTransportWarning: null, credentials: [] },
  sourceState: { jobState: 'IDLE', lastSuccessfulSyncAt: null, lastError: null, trackedFileCount: 0 },
  imports: [],
  oneTimePlaintextToken: null,
}

const gatewayStatus = (state, enabled = state.managedGatewayEnabled) => ({
  __typename: 'ManagedMessagingGatewayStatus',
  supported: true,
  enabled,
  lifecycleState: enabled ? 'RUNNING' : 'DISABLED',
  message: enabled ? 'Managed messaging gateway is running with synthetic fixtures.' : 'Managed messaging gateway is disabled.',
  lastError: null,
  activeVersion: enabled ? 'prototype-1.0.0' : null,
  desiredVersion: 'prototype-1.0.0',
  releaseTag: 'fixture',
  installedVersions: ['prototype-1.0.0'],
  bindHost: '127.0.0.1',
  bindPort: 4311,
  pid: enabled ? 4311 : null,
  providerConfig: {
    whatsappBusinessEnabled: false, whatsappBusinessSecret: '', wecomAppEnabled: false, wecomWebhookToken: '', wecomAppAccounts: [],
    discordEnabled: false, discordBotToken: '', discordAccountId: '', discordDiscoveryMaxCandidates: 50, discordDiscoveryTtlSeconds: 120,
    telegramEnabled: true, telegramBotToken: '', telegramAccountId: 'telegram-main', telegramPollingEnabled: true, telegramWebhookEnabled: false, telegramWebhookSecretToken: '',
  },
  providerStatusByProvider: {
    TELEGRAM: { provider: 'TELEGRAM', supported: true, selectedTransport: 'BUSINESS_API', configured: true, effectivelyEnabled: enabled, blockedReason: null, accountId: 'telegram-main' },
    DISCORD: { provider: 'DISCORD', supported: true, selectedTransport: 'BUSINESS_API', configured: false, effectivelyEnabled: false, blockedReason: 'Provider is not configured.', accountId: null },
  },
  supportedProviders: ['DISCORD', 'TELEGRAM'],
  excludedProviders: ['WHATSAPP', 'WECOM', 'WECHAT'],
  diagnostics: { fixture: true },
  runtimeReliabilityStatus: {
    runtime: {
      state: 'HEALTHY', criticalCode: null, updatedAt: fixedNow,
      workers: {
        inboundForwarder: { running: enabled, lastError: null, lastErrorAt: null },
        outboundSender: { running: enabled, lastError: null, lastErrorAt: null },
      },
      locks: {
        inbox: { ownerId: enabled ? 'prototype-gateway' : null, held: enabled, lost: false, lastHeartbeatAt: enabled ? fixedNow : null, lastError: null },
        outbox: { ownerId: enabled ? 'prototype-gateway' : null, held: enabled, lost: false, lastHeartbeatAt: enabled ? fixedNow : null, lastError: null },
      },
    },
    queue: { inboundDeadLetterCount: 0, inboundCompletedUnboundCount: 1, outboundDeadLetterCount: 0 },
  },
  runtimeRunning: enabled,
})

const paged = (entries) => ({ total: entries.length, page: 1, pageSize: 20, totalPages: entries.length ? 1 : 0, entries })

// Deterministic stored conversation projection shared by opened runs.
export const storedConversation = (request, reply) => [
  { kind: 'message', role: 'user', content: request, ts: '2026-08-22T04:01:00.000Z' },
  { kind: 'message', role: 'assistant', content: reply, ts: '2026-08-22T04:02:00.000Z' },
]

const writerDeliveryConversation = [
  { kind: 'inter_agent_message', role: 'user', content: 'You received a message from sender name: researcher, sender address: /researcher, sender id: team-member-researcher-001\nmessage:\nPlease document the synthetic review findings.', senderAgentRunId: 'team-member-researcher-001', senderAddress: '/researcher', ts: '2026-08-22T04:01:30.000Z' },
  { kind: 'message', role: 'assistant', content: 'The findings are documented in the synthetic review notes.', ts: '2026-08-22T04:02:30.000Z' },
]

// WEB-BASELINE-REFRESH-009 (f7fcf90, bd4c637, 3cc1713): invented load issues and definition problems
// for the definition_issues scenario. Every value is synthetic.
const packageRoot = '/synthetic/agents'
const fieldNotesRoot = '/synthetic/field-notes-pack'
const issue = (fields) => ({ code: 'DEFINITION_PARSE_FAILED', reason: 'The front matter is not valid YAML (line 4).', packageRoot, ...fields })
const definitionIssues = {
  agents: {
    'agent-researcher': issue({ definitionPath: `${packageRoot}/agents/research-assistant/agent.md` }),
    'agent-writer': issue({ code: 'DEFINITION_SOURCE_UNAVAILABLE', reason: `The package folder ${fieldNotesRoot} could not be found.`, definitionPath: `${fieldNotesRoot}/agents/documentation-writer/agent.md`, packageRoot: fieldNotesRoot }),
  },
  teams: {
    'team-product': [
      { kind: 'AGENT_TEAM', definitionId: 'team-product', name: 'Product Review Team', ...issue({ reason: 'The handoffs list is not a list.', definitionPath: `${packageRoot}/agent-teams/product-review-team/team.md` }), usingLastGood: true },
      { kind: 'AGENT', definitionId: 'release-checker', name: null, ...issue({ reason: 'The agent has no instructions.', definitionPath: `${packageRoot}/agent-teams/product-review-team/agents/release-checker/agent.md` }), usingLastGood: false },
    ],
  },
  orgs: {
    'org-product-launch': [
      { kind: 'AGENT', definitionId: 'launch-scribe', name: 'Launch Scribe', ...issue({ reason: 'The tool list names an unknown tool: post_to_wiki.', definitionPath: `${packageRoot}/agent-orgs/product-launch-org/agents/launch-scribe/agent.md` }), usingLastGood: true },
    ],
  },
  problems: {
    AGENT: [
      { kind: 'AGENT', definitionId: 'agent-researcher', ...issue({ definitionPath: `${packageRoot}/agents/research-assistant/agent.md` }), usingLastGood: true, dependencyChain: [] },
      { kind: 'AGENT', definitionId: 'pricing-analyst', ...issue({ reason: 'The agent has no name.', definitionPath: `${packageRoot}/agents/pricing-analyst/agent.md` }), usingLastGood: false, dependencyChain: [] },
    ],
    AGENT_TEAM: [
      { kind: 'AGENT_TEAM', definitionId: 'launch-squad', ...issue({ code: 'DEPENDENCY_UNAVAILABLE', reason: 'A member agent is not available.', definitionPath: `${packageRoot}/agent-teams/launch-squad/team.md` }), usingLastGood: false, dependencyChain: ['launch-squad', 'pricing-analyst'] },
    ],
    AGENT_ORG: [
      { kind: 'AGENT_ORG', definitionId: 'regional-launch-org', ...issue({ code: 'DUPLICATE_DEFINITION_ID', reason: 'The ID regional-launch-org exists in more than one package.', definitionPath: `${packageRoot}/agent-orgs/regional-launch-org/org.md` }), usingLastGood: false, dependencyChain: [] },
    ],
  },
}
const withDefinitionIssues = (state, kind, items) => {
  const issues = state.scenario === 'definition_issues'
  if (kind === 'agents') return items.map(item => ({ ...item, loadIssue: issues ? definitionIssues.agents[item.id] ?? null : null }))
  return items.map(item => ({ ...item, loadIssues: issues ? definitionIssues[kind][item.id] ?? [] : [] }))
}
// WEB-BASELINE-REFRESH-009 (6bd2b69): a Task worker's current Task is the open Task it is the root of
// (the latest one when none is open); a worker that is no Task's root answers null.
const currentTaskOf = (state, matches) => {
  const data = projectData(state)
  const tasks = [...data.tasks, ...data.tasksWithoutProject].filter(task => task.root && matches(task.root))
  const open = tasks.filter(task => task.status === 'TODO' || task.status === 'IN_PROGRESS')
  const task = [...(open.length ? open : tasks)].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0]
  return task ? { __typename: 'TaskWorkerTaskRef', taskId: task.taskId, projectId: task.projectId ?? null, title: task.projectId ? task.title : null, description: task.description, status: task.status } : null
}

// Server settings as this caller's node holds them (`state.serverSettings`, reset with the scenario): the card switches
// ("Show internal agents", the Claude one-hour cache) write them and read them back.
const serverSettingsOf = (state) => (state.serverSettings ??= [
  { __typename: 'ServerSetting', key: 'LOG_LEVEL', value: 'INFO', description: 'Synthetic log verbosity.', isEditable: true, isDeletable: true },
  { __typename: 'ServerSetting', key: 'DATA_DIR', value: '/synthetic/prototype-data', description: 'Isolated synthetic data directory.', isEditable: false, isDeletable: false },
])
// vault-settings-baseline-refresh-779: web search starts not set up, with the values the source's SearchConfigState allows.
const searchConfigOf = (state) => (state.searchConfig ??= { provider: '', vaultHealth: 'READY', instructionCode: null, serperStorageState: 'MISSING', serpapiStorageState: 'MISSING', vertexAiSearchStorageState: 'MISSING', vertexAiSearchServingConfig: null })
const SHOW_INTERNAL_AGENTS_KEY = 'AUTOBYTEUS_SHOW_INTERNAL_AGENTS'
// autobyteus-308: the system's own helper agent. The server lists it only while "Show internal agents" is on.
const internalAgent = {
  ...agent, id: 'autobyteus-agent-architect', name: 'Agent Architect', role: 'Drafts agent definitions for the system.',
  description: 'The system\'s own helper that drafts agent definitions.', instructions: 'Draft an agent definition from the request.',
  toolNames: ['read_file'], skillNames: [], skillScope: 'CONFIGURED', ownerPackageId: null, defaultLaunchConfig: null, internal: true,
}
// delegated-runtime-model-routing: the built-in Model Router is an internal agent like the one above; it is listed only while "Show internal agents" is on.
const modelRouterAgent = {
  ...internalAgent, id: 'autobyteus-model-router', name: 'Model Router', role: 'Chooses the runtime and model for delegated agents.',
  description: 'The built-in agent that chooses a runtime and model for delegated agents that have no default.', instructions: 'Choose a runtime and model for each agent you are asked about.',
  toolNames: ['list_available_agent_runtimes', 'read_routing_knowledge', 'update_routing_knowledge', 'submit_launch_choices'],
}
export function fixtureContext(state) {
  const empty = state.scenario === 'empty'
  const appsEnabled = state.scenario === 'apps_disabled' ? false : state.applicationsEnabled
  const showInternal = serverSettingsOf(state).some(setting => setting.key === SHOW_INTERNAL_AGENTS_KEY && String(setting.value).trim().toLowerCase() === 'true')
  const agents = empty ? [] : withDefinitionIssues(state, 'agents', [agent, secondAgent, dailyAssistant, ...(showInternal ? [internalAgent, modelRouterAgent] : [])])
  const teams = empty ? [] : withDefinitionIssues(state, 'teams', [team])
  const applications = empty ? [] : catalogApplicationsOf(state, APPLICATIONS)
  const workspaces = empty ? [] : [workspace, supplierWorkspace, tempWorkspace]
  const skills = empty ? [] : [skill]
  const tools = empty ? [] : [tool]
  const orgs = empty ? [] : withDefinitionIssues(state, 'orgs', [org])
  const data = projectData(state)
  const projects = empty ? [] : data.projects.map(item => withCounts(data, item))
  return { empty, appsEnabled, agents, teams, applications, workspaces, skills, tools, orgs, projects }
}

// The user's model choices for delegated copies, by `agent:<runId>` / `team:<runId>`; reset with the scenario.
const delegatedSelections = (state) => (state.delegatedSelections ??= {})
const withDelegatedSelections = (state, collaboration) => {
  const selections = delegatedSelections(state)
  if (!Object.keys(selections).length) return collaboration
  const next = structuredClone(collaboration)
  for (const task of next.root_agent.execution_tree.taskExecutions) {
    if (task.agentRunId && selections[`agent:${task.agentRunId}`]) task.userLaunchSelection = selections[`agent:${task.agentRunId}`]
    if (task.teamRunId && selections[`team:${task.teamRunId}`]) task.userTeamLaunchSelection = selections[`team:${task.teamRunId}`]
    for (const member of task.members || []) if (selections[`agent:${member.agentRunId}`]) member.userLaunchSelection = selections[`agent:${member.agentRunId}`]
    // run-settings-baseline-refresh-820: a stopped copy's saved agent runtime is its run's own launch from then on.
    const runtimes = state.delegatedRuntimeKinds || {}
    if (task.agentRunId && runtimes[`agent:${task.agentRunId}`] && task.source?.launchConfiguration) task.source.launchConfiguration.runtimeKind = runtimes[`agent:${task.agentRunId}`]
    if (task.teamRunId && runtimes[`team:${task.teamRunId}`] && task.source?.defaultLaunchConfiguration) task.source.defaultLaunchConfiguration.runtimeKind = runtimes[`team:${task.teamRunId}`]
    for (const member of task.members || []) {
      const runtime = runtimes[`agent:${member.agentRunId}`]
      const configured = runtime && task.source?.members?.find(item => item.address === member.address)
      if (configured?.launchConfiguration) configured.launchConfiguration.runtimeKind = runtime
    }
  }
  return next
}
export function delegatedMutationFixture(operationName, variables = {}, state) {
  const input = variables.input || {}
  if (operationName === 'StopDelegatedExecution') {
    // Scripted outcome: the stored run is not running, so its copies are already stopped.
    return { stopDelegatedExecution: { __typename: 'StopDelegatedExecutionResult', success: true, outcome: 'ALREADY_STOPPED', message: 'This copy is already stopped.', notStoppedUnattributed: 0 } }
  }
  const selections = delegatedSelections(state)
  for (const change of input.changes || []) {
    const key = change.agentRunId ? `agent:${change.agentRunId}` : `team:${change.teamRunId}`
    selections[key] = { llmModelIdentifier: change.selection.llmModelIdentifier, llmConfig: change.selection.llmConfig ?? null, selectedAt: fixedNow }
    if (change.selection.runtimeKind) (state.delegatedRuntimeKinds ??= {})[key] = change.selection.runtimeKind
  }
  return { updateDelegatedLaunchSelections: { __typename: 'UpdateDelegatedLaunchSelectionsResult', success: true, outcome: 'SAVED', message: 'Saved. A stopped copy uses its new model on its next message.', fieldErrors: [] } }
}

// WEB-BASELINE-REFRESH-010: the `live_runs` scenario. The two stored runs are active; their streams
// (live-streams.mjs) answer with these views. Statuses are invented; nothing runs.
const status = (agentRunId, memberAddress, value, extra = {}) => ({ member_address: memberAddress, agent_run_id: agentRunId, status: value, trigger: null, tool_name: null, error_message: null, error_details: null, recoverableBlock: null, ...extra })
export const LIVE_AGENT_STATUSES = [
  status('worker-writer-001', '/documentation_writer', 'running'),
  status('worker-team-review-researcher-001', '/product_review_team/researcher', 'idle'),
  status('worker-team-review-writer-001', '/product_review_team/writer', 'error', { error_message: 'The synthetic model call failed.' }),
  status('worker-temp-researcher-001', '/research_assistant', 'offline'),
]
export const LIVE_TEAM_STATUSES = [
  { agent_run_id: 'team-member-researcher-001', member_address: '/researcher', status: 'running', trigger: null, tool_name: null, error_message: null, error_details: null, recoverableBlock: null },
  { agent_run_id: 'team-member-writer-001', member_address: '/writer', status: 'idle', trigger: null, tool_name: null, error_message: null, error_details: null, recoverableBlock: null },
]
const LIVE_RUN_IDS = new Set(['run-research-001'])
const LIVE_TEAM_RUN_IDS = new Set(['team-run-001'])
function liveRunsOverlay(operationName, variables, result) {
  if (!result) return result
  const next = structuredClone(result)
  const liveHistory = (entry) => {
    for (const group of entry?.agentDefinitions || []) for (const item of group.runs || []) if (LIVE_RUN_IDS.has(item.runId)) Object.assign(item, { isActive: true, shouldConnectStream: true, status: 'IDLE', statusSource: 'live' })
    for (const group of entry?.teamDefinitions || []) for (const item of group.runs || []) if (LIVE_TEAM_RUN_IDS.has(item.teamRunId)) {
      Object.assign(item, { isActive: true, shouldConnectStream: true, status: 'RUNNING' })
      for (const member of item.members || []) member.status = member.agentRunId === 'team-member-researcher-001' ? 'RUNNING' : 'IDLE'
    }
  }
  if (operationName === 'ListWorkspaceRunHistory') for (const entry of next.listWorkspaceRunHistory || []) liveHistory(entry)
  if (operationName === 'GetWorkspaceRunHistory') liveHistory(next.workspaceRunHistory)
  if (operationName === 'GetAgentRunResumeConfig' && LIVE_RUN_IDS.has(next.getAgentRunResumeConfig?.runId)) next.getAgentRunResumeConfig.isActive = true
  if (operationName === 'GetTeamRunResumeConfig' && LIVE_TEAM_RUN_IDS.has(next.getTeamRunResumeConfig?.teamRunId)) next.getTeamRunResumeConfig.isActive = true
  if (operationName === 'GetAgentRunCollaboration' && next.agentRunCollaboration) Object.assign(next.agentRunCollaboration.root_agent, { is_active: true, agent_statuses: structuredClone(LIVE_AGENT_STATUSES) })
  if (operationName === 'StopDelegatedExecution') next.stopDelegatedExecution = { __typename: 'StopDelegatedExecutionResult', success: true, outcome: 'STOPPED', message: 'Stopped. Its next message resumes it.', notStoppedUnattributed: 0 }
  return next
}

// The Projects the embedding layer indexes: every Project (with its Task count), plus the busy or many-Projects scenario's index-only extras.
const embeddingProjects = (state) => {
  if (state.scenario === 'empty') return []
  const data = projectData(state)
  return [...data.projects.map(item => ({ projectId: item.projectId, name: item.name, tasks: data.tasks.filter(task => task.projectId === item.projectId).length })),
    // An index-only extra never shadows a real Project (the design-only example Projects use their own ids).
    ...embeddingExtraProjects(state.scenario).filter(extra => !data.projects.some(item => item.projectId === extra.projectId)).map(({ projectId, name, tasks }) => ({ projectId, name, tasks }))]
}
const embeddingOf = (state) => embeddingState(state, () => embeddingProjects(state))
const advanceEmbeddingOf = (state) => {
  const projects = embeddingProjects(state)
  advanceEmbedding(embeddingOf(state), id => projects.find(item => item.projectId === id)?.tasks ?? 0)
}

// WEB-BASELINE-REFRESH-011 (df15c43, c5161ed): bulk MCP import. An entry with neither a url nor a command fails
// with its reason (invented wording of the same kind); the rest import.
export const mcpImportResult = (jsonString) => {
  let servers = {}
  try { servers = JSON.parse(String(jsonString || '{}')).mcpServers || {} } catch { return { __typename: 'McpImportResult', success: false, message: 'The JSON could not be read.', importedCount: 0, failedCount: 0, failures: [] } }
  const failures = Object.entries(servers).filter(([, config]) => !config?.url && !config?.command)
    .map(([serverId]) => ({ __typename: 'McpImportFailure', serverId, reason: 'No transport: give a url (streamable_http) or a command (stdio).' }))
  const importedCount = Object.keys(servers).length - failures.length
  // A result with failed entries is not a success: the view then stays on the import with the failures listed.
  return { __typename: 'McpImportResult', success: failures.length === 0, message: failures.length ? 'Some server configurations could not be imported.' : 'Synthetic operation completed.', importedCount, failedCount: failures.length, failures }
}

// run-section-baseline-refresh-775 (2102e534b9): the run section's reads, in the source's current shapes, extend the existing
// world's answers with prototype/run-section/runSectionWorld.mjs (both the baseline and the observation node call this).
export function operationFixture(operationName, variables = {}, state) {
  const data = operationFixtureBeforeRunSection(operationName, variables, state)
  if (!isRunSectionOperation(operationName)) return data
  return runSectionAnswer(operationName, variables, data, state, (name, vars) => operationFixtureBeforeRunSection(name, vars, state))
}

// package-clone-auto-update-457: the definition lists and the three Reset mutations carry the personal settings.
export function operationFixtureBeforeRunSection(operationName, variables = {}, state) {
  const applicationsSettings = applicationsSettingsOperation(operationName, variables, state)
  if (applicationsSettings !== undefined) return applicationsSettings
  // applications-settings-baseline-refresh-774: Settings → Profile's picture (kept in memory, reset with the scenario; invented).
  if (operationName === 'GetPersonProfile') return { personProfile: { __typename: 'PersonProfile', avatarUrl: state.personAvatarUrl ?? null } }
  if (operationName === 'SetPersonAvatar') { state.personAvatarUrl = variables.avatarUrl ?? null; return { setPersonAvatar: { __typename: 'PersonProfile', avatarUrl: state.personAvatarUrl } } }
  // application-full-mode-exit-732 (design, DEC-013): a run an application started opens with its own conversation.
  const applicationRun = applicationAgentRunFixture(operationName, variables)
  if (applicationRun) return applicationRun
  const showApplicationRuns = serverSettingsOf(state).some(setting => setting.key === SHOW_APPLICATION_RUNS_KEY && String(setting.value).trim().toLowerCase() === 'true')
  return withApplicationRunsInHistory(operationName, personalSettingsOperation(operationName, variables, baseOperationFixture(operationName, variables, state), state, name => baseOperationFixture(name, {}, state)), showApplicationRuns)
}


/**
 * memory-layout-balance-608 (design, round 6): one run, Project Task Manager's "Rename the helper and update callers"
 * (project-task-manager_83dc9125), has three raw trace files (two closed segments and the active file) so the Raw
 * Traces file picker can be reviewed; every other run keeps the one active file. Invented and illustrative.
 */
const MULTI_TRACE_RUN = 'project-task-manager_83dc9125'
const traceEntry = (seq, traceType, content, extra = {}) => ({ scope: 'agent', id: `trace-${seq}`, traceType, sourceEvent: 'fixture', content, toolName: null, toolCallId: null, toolArgs: null, toolResult: null, toolError: null, media: null, turnId: `turn-${Math.ceil(seq / 3)}`, seq, ts: fixedNow, ...extra })
function memoryTraceFilesOf(runId, requested) {
  if (runId !== MULTI_TRACE_RUN) {
    return { rawTraceFiles: [{ fileName: 'segment-0001.jsonl', kind: 'active', recordCount: 1, segmentIndex: 1, firstTimestamp: fixedNow, lastTimestamp: fixedNow }], selectedRawTraceFileName: 'segment-0001.jsonl', rawTraces: [traceEntry(1, 'message', 'Deterministic trace entry')] }
  }
  const files = [
    { fileName: 'raw_traces_active.jsonl', kind: 'active', recordCount: 57, segmentIndex: 3, firstTimestamp: fixedNow, lastTimestamp: fixedNow },
    { fileName: 'raw_traces_000002.jsonl', kind: 'segment', recordCount: 388, segmentIndex: 2, firstTimestamp: fixedNow, lastTimestamp: fixedNow },
    { fileName: 'raw_traces_000001.jsonl', kind: 'segment', recordCount: 412, segmentIndex: 1, firstTimestamp: fixedNow, lastTimestamp: fixedNow },
  ]
  const selected = files.some(file => file.fileName === requested) ? requested : files[0].fileName
  const traces = {
    'raw_traces_active.jsonl': [
      traceEntry(801, 'message', 'User: Rename the helper to uploadWithRetry and update every caller.'),
      traceEntry(802, 'tool_call', 'Searching for callers of uploadHelper.', { toolName: 'run_bash', toolArgs: { command: 'grep -rn "uploadHelper(" src' } }),
      traceEntry(803, 'tool_result', 'Found 4 callers.', { toolName: 'run_bash', toolResult: { stdout: 'src/a.ts:12\nsrc/b.ts:40\nsrc/c.ts:7\nsrc/d.ts:88' } }),
      traceEntry(804, 'message', 'Agent: Renamed in four files; the tests pass.'),
    ],
    'raw_traces_000002.jsonl': [
      traceEntry(413, 'message', 'User: Keep the logs short.'),
      traceEntry(414, 'tool_call', 'Running the tests.', { toolName: 'run_bash', toolArgs: { command: 'pnpm test upload' } }),
      traceEntry(415, 'tool_result', 'Tests: 18 passed, 18 total', { toolName: 'run_bash', toolResult: { exitCode: 0 } }),
    ],
    'raw_traces_000001.jsonl': [
      traceEntry(1, 'message', 'User: Add a retry to the upload helper and keep the logs short.'),
      traceEntry(2, 'tool_call', 'Reading the upload helper.', { toolName: 'read_file', toolArgs: { path: 'src/upload.ts' } }),
      traceEntry(3, 'message', 'Agent: Added three retries with backoff.'),
    ],
  }
  return { rawTraceFiles: files, selectedRawTraceFileName: selected, rawTraces: traces[selected] }
}

function baseOperationFixture(operationName, variables = {}, state) {
  // one-nodes-tab (shipped): this node's remote-collaboration settings; the other nodes answer through the same world.
  const world = networkWorldOf(state)
  if (world.OPERATIONS.has(operationName)) {
    const { answer, delayMs } = world.graphql(world.boundNodeId, operationName, variables)
    state.lastDelayMs = delayMs
    return answer.errors ? { __projectError: answer.errors[0] } : answer.data
  }
  // WEB-BASELINE-REFRESH-012: Notification Center, Agent Runtimes and Remote Collaboration (node-settings-fixtures.mjs).
  const nodeSettings = nodeSettingsOperation(operationName, variables, state)
  if (nodeSettings !== undefined) return nodeSettings
  // WEB-BASELINE-REFRESH-014: Server Settings → Basics → GitHub (github-integration-fixtures.mjs).
  const github = githubOperation(operationName, variables, state)
  if (github !== undefined) return github
  if (operationName === 'UpdateServerSetting' && state.scenario === 'settings_save_fails') return { __projectError: { message: 'Synthetic server setting save failure.', extensions: { code: 'SETTING_SAVE_FAILED' } } }
  if (EMBEDDING_MUTATIONS.has(operationName)) return embeddingMutation(embeddingOf(state), operationName, variables, embeddingProjects(state))
  if (operationName === 'EmbeddingSettingsStatus') {
    const e = embeddingOf(state)
    e.statusReads += 1
    if (state.scenario === 'embedding_load_failed' && e.statusReads === 1) return { __projectError: { message: 'Synthetic embedding status failure.', extensions: { code: 'EMBEDDING_STATUS_FAILED' } } }
    if (e.statusReads > 1) advanceEmbeddingOf(state)
    return embeddingStatusOf(e, embeddingProjects(state))
  }
  if (operationName === 'SearchProjectTasks') {
    const tasks = projectData(state).tasks.filter(task => task.projectId === variables.projectId)
    return { searchProjectTasks: { __typename: 'ProjectTaskSearchResult', matches: searchTasks(tasks, variables.query), meaningSearch: { __typename: 'MeaningSearchStatus', ...meaningSearchOf(embeddingOf(state)) } } }
  }
  if (DELEGATED_MUTATIONS.has(operationName)) return delegatedMutationFixture(operationName, variables, state)
  if (PROJECT_MUTATIONS.has(operationName)) return projectMutationFixture(operationName, variables, state)
  if (SKILL_SOURCE_MUTATIONS.has(operationName)) return skillSourceMutationFixture(operationName, variables, state)
  const c = fixtureContext(state)
  const tokenRunStatistics = createTokenUsageRunStatistics(state.scenario)
  const teamLaunchScenario = state.scenario === 'team_launch'
  const success = { success: true, message: 'Synthetic operation completed.' }
  const agentInput = variables.input || agent
  const teamInput = variables.input || team
  const configuredMcp = { __typename: 'StdioMcpServerConfig', serverId: 'prototype-files', transportType: 'STDIO', enabled: true, toolNamePrefix: 'prototype', command: 'mock-adapter', args: [], env: {}, cwd: '/synthetic' }
  const applicationPackage = { __typename: 'ApplicationPackage', packageId: 'prototype-app-package', displayName: 'Prototype Applications', sourceKind: 'BUILT_IN', sourceSummary: 'Deterministic synthetic bundle', rootPath: '/synthetic/applications', source: 'fixture', managedInstallPath: null, bundledSourceRootPath: '/synthetic/applications', applicationCount: 1, isPlatformOwned: true, isRemovable: false }
  const agentPackage = { __typename: 'AgentPackage', packageId: 'package-prototype', displayName: 'Prototype Agents', path: '/synthetic/agents', sourceKind: 'BUILT_IN', source: 'fixture', sharedAgentCount: 2, teamLocalAgentCount: 0, agentTeamCount: 1, applicationCount: 1, isDefault: true, isRemovable: false, updateInfo: { status: 'UP_TO_DATE', canCheck: true, canUpdate: false, canReload: true, message: 'Fixture is current.', installedRevision: 'fixture-1', latestRevision: 'fixture-1', checkedAt: fixedNow, lastError: null },
    // WEB-BASELINE-REFRESH-009 (f7fcf90): the package's auto-refresh state.
    autoRefresh: state.scenario === 'definition_issues'
      ? { __typename: 'AgentPackageAutoRefresh', state: 'UNAVAILABLE', message: 'The agent-teams folder could not be read.' }
      : { __typename: 'AgentPackageAutoRefresh', state: 'WATCHING', message: null } }
  // definition_issues: a second, local package whose folder is gone.
  const fieldNotesPackage = { ...agentPackage, packageId: 'package-field-notes', displayName: 'Field Notes Agents', path: fieldNotesRoot, sourceKind: 'LOCAL_PATH', source: fieldNotesRoot, sharedAgentCount: 1, agentTeamCount: 0, applicationCount: 0, isDefault: false, isRemovable: true,
    updateInfo: { ...agentPackage.updateInfo, canCheck: false, message: null, installedRevision: null, latestRevision: null },
    autoRefresh: { __typename: 'AgentPackageAutoRefresh', state: 'FOLDER_MISSING', message: null } }
  const runMemoryView = { runId: variables.runId || variables.agentRunId || run.runId, workingContext: [{ role: 'user', content: 'Review the synthetic baseline.', reasoning: null, toolPayload: null, ts: fixedNow }, { role: 'assistant', content: 'The deterministic fixture is ready.', reasoning: 'Fixture reasoning', toolPayload: null, ts: fixedNow }], episodic: '# Episode\nValidated current-state navigation.', semantic: '# Facts\nAll data in this view is synthetic.', ...memoryTraceFilesOf(variables.runId || variables.agentRunId || run.runId, variables.rawTraceFileName) }
  const agentTokenSummary = createTokenUsageSummary({ runId: variables.runId || run.runId })
  const teamTokenSummary = createTokenUsageSummary({
    runId: variables.teamRunId || teamRun.teamRunId,
    rootTeamRunId: variables.teamRunId || teamRun.teamRunId,
    agentDefinitionId: null,
  })
  const teamMemberTokenSummary = createTokenUsageSummary({
    runId: variables.agentRunId || teamRun.members[0].agentRunId,
    rootTeamRunId: variables.teamRunId || teamRun.teamRunId,
    agentDefinitionId: teamRun.members[0].agentDefinitionId,
  })
  // An Org member's usage belongs to its own run; it has no Team root.
  const orgMemberTokenSummary = createTokenUsageSummary({ runId: variables.agentRunId || 'org-member-analyst-001' })
  const requestedFolderPath = String(variables.folderPath || '').replace(/^\/+|\/+$/g, '')
  const folderChildren = requestedFolderPath === 'docs'
    ? {
        id: 'node-docs',
        name: 'docs',
        path: 'docs',
        is_file: false,
        children: [
          { id: 'node-evidence', name: 'evidence.md', path: 'docs/evidence.md', is_file: true, children: [] },
        ],
      }
    : {
        id: 'root',
        name: workspace.displayName,
        path: '',
        is_file: false,
        children: [
          { id: 'node-docs', name: 'docs', path: 'docs', is_file: false, children: [{ id: 'node-evidence', name: 'evidence.md', path: 'docs/evidence.md', is_file: true, children: [] }] },
          { id: 'node-requirements', name: 'requirements.md', path: 'requirements.md', is_file: true, children: [] },
        ],
      }

  const runModel = { llmModelIdentifier: model.modelIdentifier, providerName: provider.name, displayName: model.name, canonicalName: model.canonicalName, description: model.description, configSchema: {}, recommended: true }
  const runModelOptions = { currentModelIdentifier: model.modelIdentifier, unavailableReason: null, currentModel: runModel, replacements: [runModel] }
  const orgMemoryTargets = [
    { memberAddress: '/analyst', displayName: 'analyst', agentRunId: 'org-member-analyst-001', agentDefinitionId: agent.id, lastUpdatedAt: fixedNow, memory: memoryFlags },
    { memberAddress: '/review-team/researcher', displayName: 'researcher', agentRunId: 'org-member-review-researcher-001', agentDefinitionId: agent.id, lastUpdatedAt: fixedNow, memory: memoryFlags },
    { memberAddress: '/review-team/writer', displayName: 'writer', agentRunId: 'org-member-review-writer-001', agentDefinitionId: secondAgent.id, lastUpdatedAt: fixedNow, memory: memoryFlags },
  ]
  const fixtures = {
    GetAgentDefinitions: { agentDefinitions: c.agents },
    GetAgentOrgDefinitions: { agentOrgDefinitions: c.orgs },
    GetAgentOrgEndpointCatalog: { agentOrgEndpointCatalog: { __typename: 'DefinitionEndpointCatalog', from: orgEndpoints, to: orgEndpoints } },
    GetAgentOrgReferencedAgent: { agentDefinition: [agent, secondAgent].find(item => item.id === variables.id) || null },
    GetAgentOrgReferencedTeam: { agentTeamDefinition: variables.id === team.id ? team : null },
    ListCollaborationRootHistory: { listCollaborationRootHistory: c.empty || teamLaunchScenario ? [] : [{ __typename: 'AgentOrgRootHistoryObject', root_subject_kind: 'agent_org', root_run_id: orgRunId, created_at: fixedNow, archived_at: null, is_active: false, summary: 'Coordinate the synthetic launch review', org: orgExecutionTree, closed_task_executions: [] }] },
    // 0a32261: one Org root's history row, re-read after the Org run is opened.
    GetAgentOrgRootHistory: { getAgentOrgRootHistory: variables.orgRunId === orgRunId && !c.empty ? { __typename: 'AgentOrgRootHistoryObject', root_subject_kind: 'agent_org', root_run_id: orgRunId, created_at: fixedNow, archived_at: null, is_active: false, summary: 'Coordinate the synthetic launch review', org: orgExecutionTree, closed_task_executions: [] } : null },
    AgentOrgRunConfig: { getAgentOrgRunConfig: { orgRunId, executionTree: orgExecutionTree, isActive: false, editability: { editable: true, reason: null } } },
    GetAgentOrgExecutionCheckpoint: { getAgentOrgExecutionCheckpoint: { orgRunId, changeSequence: 1, hasOpenExecutionWork: false } },
    GetAgentOrgMemberRunProjection: { getAgentOrgMemberRunProjection: { agentRunId: variables.agentRunId || 'org-member-analyst-001', memberAddress: variables.memberAddress || '/analyst', summary: 'Coordinate the synthetic launch review', lastActivityAt: fixedNow, conversation: storedConversation('Coordinate the synthetic launch review.', 'The launch review is coordinated with the review team.'), activities: [], hasEarlierActiveTraceEvents: false } },
    GetAgentOrgMemberEventMonitorActiveTracePage: { getAgentOrgMemberEventMonitorActiveTracePage: { beforeCursor: null, hasEarlier: false, loadedEarlierCount: 0, activeGeneration: 0, cursorStatus: 'IDLE', events: [] } },
    AgentRunModelOptions: { agentRunModelOptions: runModelOptions },
    TeamRunModelOptions: { teamRunModelOptions: [{ scopeKind: 'team', scopeAddress: '/', ...runModelOptions }] },
    AgentOrgRunModelOptions: { agentOrgRunModelOptions: [{ scopeKind: 'org', scopeAddress: '/', ...runModelOptions }] },
    RuntimeCurrentModelDescriptors: { runtimeCurrentModelDescriptors: (variables.identifiers || []).map(identifier => ({ identifier, model: identifier === model.modelIdentifier ? { modelIdentifier: model.modelIdentifier, name: model.name, canonicalName: model.canonicalName, providerName: provider.name, providerType: provider.providerType, description: model.description, configSchema: {} } : null })) },
    GetProjects: { projects: c.projects },
    GetProject: { project: c.projects.find(item => item.projectId === variables.projectId) || null },
    GetProjectTasks: { projectTasks: c.empty ? [] : projectData(state).tasks.filter(task => task.projectId === variables.projectId) },
    GetTasksWithoutProject: { tasksWithoutProject: c.empty ? [] : projectData(state).tasksWithoutProject },
    // WEB-BASELINE-REFRESH-009 (6bd2b69): the current Task of each Task worker the Workspaces tree lists.
    GetTaskWorkerTasks: { taskWorkerTasks: [
      ...(variables.agentRunIds || []).map(id => ({ __typename: 'TaskWorkerTask', workerKind: 'agent', workerRunId: id, task: c.empty ? null : currentTaskOf(state, root => root.kind === 'agent' && root.ingressAgentRunId === id) })),
      ...(variables.teamRunIds || []).map(id => ({ __typename: 'TaskWorkerTask', workerKind: 'team', workerRunId: id, task: c.empty ? null : currentTaskOf(state, root => root.kind === 'team' && root.teamRunId === id) })),
    ] },
    // WEB-BASELINE-REFRESH-009 (f7fcf90): definitions of one kind that cannot be used, or use their last working version.
    GetDefinitionProblems: { definitionProblems: state.scenario === 'definition_issues' ? definitionIssues.problems[variables.kind] ?? [] : [] },
    ReloadAgentPackageDefinitions: { reloadAgentPackageDefinitions: true },
    ListAgentOrgsWithMemory: { listAgentOrgsWithMemory: paged(c.empty ? [] : [{ orgDefinitionId: org.id, orgDefinitionName: org.name, orgRunCount: 1, memberMemoryCount: 3, latestMemoryAt: fixedNow, memory: memoryFlags }]) },
    ListAgentOrgRunsWithMemory: { listAgentOrgRunsWithMemory: paged(c.empty ? [] : [{ orgRunId, orgDefinitionId: org.id, orgDefinitionName: org.name, summary: 'Coordinate the synthetic launch review', workspaceRootPath: workspace.workspaceRootPath, createdAt: fixedNow, lastUpdatedAt: fixedNow, memory: memoryFlags, memberTargets: orgMemoryTargets }]) },
    GetAgentTeamDefinitions: { agentTeamDefinitions: c.teams },
    GetAgentCustomizationOptions: { availableToolNames: c.tools.map(item => item.name), availableOptionalInputProcessorNames: [], availableOptionalLlmResponseProcessorNames: [], availableOptionalToolExecutionResultProcessorNames: [], availableOptionalToolInvocationPreprocessorNames: [], availableOptionalLifecycleProcessorNames: [] },
    GetApplicationsCapability: { applicationsCapability: { __typename: 'ApplicationsCapability', enabled: c.appsEnabled, scope: 'BOUND_NODE', settingKey: 'ENABLE_APPLICATIONS', source: 'INITIALIZED_FROM_DISCOVERED_APPLICATIONS' } },
    SetApplicationsEnabled: { setApplicationsEnabled: { __typename: 'ApplicationsCapability', enabled: Boolean(variables.enabled), scope: 'BOUND_NODE', settingKey: 'ENABLE_APPLICATIONS', source: 'SERVER_SETTING' } },
    ListApplications: { listApplications: c.applications },
    GetApplicationById: { application: c.applications.find(item => item.id === variables.id) || null },
    GetAllWorkspaces: { workspaces: c.workspaces },
    GetWorkspaceMetadata: { workspaceMetadata: workspace },
    CreateWorkspace: { createWorkspace: operationName === 'CreateWorkspace' && variables.input?.rootPath ? createdWorkspaceFor(variables.input.rootPath) : { ...workspace, ...agentInput } },
    RemoveWorkspace: { removeWorkspace: { ...success, workspaceId: variables.input?.workspaceId || workspace.workspaceId, workspaceRootPath: variables.input?.workspaceRootPath || workspace.workspaceRootPath } },
    GetSkills: { skills: c.skills },
    GetSkillNameIssues: { skillNameIssues: state.scenario === 'skill_name_issues' ? [
      { name: 'prototype-research', usedPath: '/synthetic/skills/prototype-research', ignoredPaths: ['/synthetic/agent-packages/research-pack/skills/prototype-research'], kind: 'conflict' },
      { name: 'code-review', usedPath: '/synthetic/skills/code-review', ignoredPaths: ['/synthetic/runtime-defaults/codex/skills/code-review'], kind: 'shadowed_runtime_default' },
    ] : [] },
    GetSkill: { skill: c.skills.find(item => item.name === variables.name) || null },
    GetSkillFileTree: { skillFileTree: JSON.stringify([{ name: 'SKILL.md', path: 'SKILL.md', isDirectory: false }, { name: 'references', path: 'references', isDirectory: true, children: [{ name: 'fixture.md', path: 'references/fixture.md', isDirectory: false }] }]) },
    GetSkillFileContent: { skillFileContent: variables.path === 'SKILL.md' ? skill.content : '# Fixture reference\nSynthetic evidence only.' },
    GetSkillSources: { skillSources: structuredClone(skillSourceData(state).sources), skillSourceRegistryError: null },
    ReloadSkillCatalog: { reloadSkillCatalog: { skills: c.skills, skillSources: structuredClone(skillSourceData(state).sources), skillSourceRegistryError: null } },
    CreateSkill: { createSkill: { ...skill, ...(variables.input || {}) } },
    UpdateSkill: { updateSkill: { ...skill, ...(variables.input || {}) } },
    DeleteSkill: { deleteSkill: success },
    UploadSkillFile: { uploadSkillFile: true }, DeleteSkillFile: { deleteSkillFile: true },
    DisableSkill: { disableSkill: { name: variables.name, isDisabled: true } }, EnableSkill: { enableSkill: { name: variables.name, isDisabled: false } },
    GetTools: { tools: c.tools },
    GetToolsGroupedByCategory: { toolsGroupedByCategory: c.empty ? [] : [{ __typename: 'ToolCategoryGroup', categoryName: 'File', tools: c.tools }] },
    ReloadToolSchema: { reloadToolSchema: { ...success, tool } },
    GetMcpServers: { mcpServers: c.empty ? [] : [configuredMcp] },
    PreviewMcpServerTools: { previewMcpServerTools: c.tools },
    ConfigureMcpServer: { configureMcpServer: { savedConfig: configuredMcp } },
    DeleteMcpServer: { deleteMcpServer: { __typename: 'McpMutationResult', ...success } },
    DiscoverAndRegisterMcpServerTools: { discoverAndRegisterMcpServerTools: { __typename: 'McpDiscoveryResult', ...success, discoveredTools: c.tools } },
    ImportMcpServerConfigs: { importMcpServerConfigs: variables.jsonString !== undefined ? mcpImportResult(variables.jsonString) : { __typename: 'McpImportResult', ...success, importedCount: 1, failedCount: 0, failures: [] } },
    GetProviderSettings: { providerSettings: c.empty ? [] : [{ provider, llmModels: [model, thinkingModel], audioModels: [], imageModels: [], videoModels: [] }] },
    GetAvailableLLMProvidersWithModels: { availableLlmProvidersWithModels: c.empty ? [] : [{ provider, models: [model, thinkingModel] }], availableAudioProvidersWithModels: [], availableImageProvidersWithModels: [], availableVideoProvidersWithModels: [] },
    GetProviderCredentialSettings: { providerCredentialSettings: c.empty ? [] : [{ provider: providerCatalogSnapshot.ownerProvider, apiKeyConfigured: true }] },
    GetProviderModelCatalogSnapshots: { providerModelCatalogSnapshots: c.empty ? []
      : extraRuntimeSnapshots[variables.runtimeKind] ? [extraRuntimeSnapshots[variables.runtimeKind]] : [providerCatalogSnapshot] },
    EnsureProviderModelCatalog: { ensureProviderModelCatalog: providerCatalogSnapshot },
    ReloadProviderModelCatalog: { reloadProviderModelCatalog: providerCatalogSnapshot },
    GetGeminiSetupConfig: { getGeminiSetupConfig: { activeMode: null, aiStudioConfigured: false, vertexExpressConfigured: false, vertexProject: { project: '', location: '' } } },
    GetQwenSetupStatus: { qwenSetupStatus: { effectiveBaseUrl: 'mock://local', endpointSource: 'fixture', apiKeyConfigured: true } },
    SaveProviderApiKey: { saveProviderApiKey: true }, SaveQwenConfiguration: { saveQwenConfiguration: { effectiveBaseUrl: 'mock://local', endpointSource: 'fixture', apiKeyConfigured: true } },
    ReloadLLMModels: { reloadLlmModels: true }, ReloadLLMProviderModels: { reloadLlmProviderModels: true },
    ProbeCustomProvider: { probeCustomProvider: { discoveredModels: [{ id: 'mock/custom', name: 'Custom Fixture Model' }] } },
    CreateCustomProvider: { createCustomProvider: true }, DeleteCustomProvider: { deleteCustomProvider: true },
    SaveGeminiAiStudio: { saveGeminiAiStudio: { activeMode: 'AI_STUDIO', aiStudioConfigured: true, vertexExpressConfigured: false, vertexProject: { project: '', location: '' } } },
    SaveGeminiVertexExpress: { saveGeminiVertexExpress: { activeMode: 'VERTEX_EXPRESS', aiStudioConfigured: false, vertexExpressConfigured: true, vertexProject: { project: '', location: '' } } },
    SaveGeminiVertexProject: { saveGeminiVertexProject: { activeMode: 'VERTEX_PROJECT', aiStudioConfigured: false, vertexExpressConfigured: false, vertexProject: { project: variables.project || 'prototype-project', location: variables.location || 'us-central1' } } },
    UseGeminiMode: { useGeminiMode: { activeMode: variables.mode, aiStudioConfigured: true, vertexExpressConfigured: true, vertexProject: { project: 'prototype-project', location: 'us-central1' } } },
    GetRuntimeAvailabilities: { runtimeAvailabilities: [{ __typename: 'RuntimeAvailabilityObject', runtimeKind: 'autobyteus', enabled: true, reason: null }] },
    // 0a32261: runtime availability is read per runtime kind.
    GetRuntimeAvailabilityKinds: { runtimeAvailabilityKinds: ['autobyteus', ...extraRuntimeKinds(state.scenario), ...(['agy_runtime', 'agy_signed_out'].includes(state.scenario) ? ['antigravity_cli'] : [])] },
    GetRuntimeAvailability: { runtimeAvailability: { __typename: 'RuntimeAvailabilityObject', runtimeKind: variables.runtimeKind, enabled: variables.runtimeKind === 'autobyteus' || extraRuntimeKinds(state.scenario).includes(variables.runtimeKind) || (state.scenario === 'agy_runtime' && variables.runtimeKind === 'antigravity_cli'),
      // 87b246c: the server's recovery text for a signed-out CLI (synthetic wording of the same kind).
      reason: state.scenario === 'agy_signed_out' && variables.runtimeKind === 'antigravity_cli' ? "Antigravity CLI is not signed in. Run `agy` in this node's terminal and complete sign-in, then try again." : null } },
    // 0a32261: the live-run `@` menu offers shared Agents and Teams that are not in the run.
    GetCollaboratorMentionCandidates: { collaboratorMentionCandidates: { availability: 'AVAILABLE', candidates: c.empty ? [] : [
      { kind: 'agent', definitionId: secondAgent.id, name: secondAgent.name, description: secondAgent.description, memberCount: null, coordinatorName: null },
      { kind: 'agent_team', definitionId: team.id, name: team.name, description: team.description, memberCount: team.nodes?.length ?? 2, coordinatorName: team.coordinatorMemberName || 'researcher' },
    ] } },
    GetAgentRunCollaboration: { agentRunCollaboration: variables.runId === run.runId && !c.empty ? withDelegatedSelections(state, agentRootCollaboration) : null },
    // 3126536: model options of every editable delegated copy (agent and Team level) of the stored run.
    DelegatedLaunchModelOptions: { delegatedLaunchModelOptions: variables.rootRunId === run.runId && !c.empty ? (() => {
      const thinkingRunModel = { ...runModel, llmModelIdentifier: thinkingModel.modelIdentifier, displayName: thinkingModel.name, canonicalName: thinkingModel.canonicalName, description: thinkingModel.description, recommended: false }
      const selections = delegatedSelections(state)
      const row = (scope, id) => {
        const current = selections[`${scope}:${id}`]?.llmModelIdentifier ?? model.modelIdentifier
        return { __typename: 'DelegatedLaunchModelOptionsObject', scope, agentRunId: scope === 'agent' ? id : null, teamRunId: scope === 'team' ? id : null,
          currentModelIdentifier: current, unavailableReason: null, currentModel: current === thinkingModel.modelIdentifier ? thinkingRunModel : runModel, replacements: [runModel, thinkingRunModel] }
      }
      return [row('agent', 'worker-writer-001'), row('agent', 'worker-temp-researcher-001'), row('team', 'worker-team-review-001'),
        row('agent', 'worker-team-review-researcher-001'), row('agent', 'worker-team-review-writer-001')]
    })() : [] },
    GetAgentRunCollaborationMemberEventMonitorActiveTracePage: { agentRunCollaborationMemberEventMonitorActiveTracePage: variables.hostRunId === run.runId ? agentRootMemberEarlierPage(variables) : null },
    GetAgentRunCollaborationMemberProjection: { agentRunCollaborationMemberProjection: variables.hostRunId === run.runId ? agentRootMemberProjection(variables) : null },
    GetWorkingContextCompactionStrategies: { getWorkingContextCompactionStrategies: [{ id: 'default', name: 'Default' }] },
    ListWorkspaceRunHistory: { listWorkspaceRunHistory: c.empty || teamLaunchScenario ? [] : [{ workspaceRootPath: workspace.workspaceRootPath, workspaceName: workspace.displayName, agentDefinitions: state.archivedAgentGroup ? [] : [{ agentDefinitionId: agent.id, agentName: agent.name, runs: [run] }], teamDefinitions: [{ teamDefinitionId: team.id, teamDefinitionName: team.name, runs: state.launchedTeamRun ? [launchedTeamRunHistoryItem, teamRun] : [teamRun] }] }] },
    GetWorkspaceRunHistory: { workspaceRunHistory: c.empty ? null : { workspaceRootPath: workspace.workspaceRootPath, workspaceName: workspace.displayName, agentDefinitions: teamLaunchScenario || state.archivedAgentGroup ? [] : [{ agentDefinitionId: agent.id, agentName: agent.name, runs: [run] }], teamDefinitions: teamLaunchScenario ? [] : [{ teamDefinitionId: team.id, teamDefinitionName: team.name, runs: [teamRun] }] } },
    GetRunProjection: { getRunProjection: { runId: run.runId, summary: run.summary, lastActivityAt: fixedNow, conversation: [...storedConversation('Compare current navigation states.', 'The navigation states match the synthetic baseline.'),
      // 28fdf1d: the platform's skill update notice, replayed from history (labelled "Skill updated").
      { kind: 'system_task_notification', role: 'user', senderId: 'system', content: '[Platform notice — skill updated]\nThe following skills you use changed on disk since you last read them:\n- prototype-research (/synthetic/skills/prototype-research/SKILL.md): SKILL.md', ts: '2026-08-22T04:03:00.000Z' }], activities: [], hasEarlierActiveTraceEvents: false } },
    // 03f2d4d, 291545c: a delegated copy's and a Team member's artifact lists, read with their owner (none recorded here).
    GetAgentRunCollaborationMemberFileChanges: { agentRunCollaborationMemberFileChanges: [] },
    GetTeamMemberFileChanges: { getTeamMemberFileChanges: [] },
    GetRunFileChanges: { getRunFileChanges: [{ id: 'file-change-1', runId: run.runId, path: 'README.md', type: 'modified', status: 'ready', sourceTool: 'write_file', sourceInvocationId: 'tool-1', content: '# Fixture', createdAt: fixedNow, updatedAt: fixedNow }] },
    GetRunEventMonitorActiveTracePage: { getRunEventMonitorActiveTracePage: { beforeCursor: null, hasEarlier: false, loadedEarlierCount: 0, activeGeneration: 0, cursorStatus: 'IDLE', events: [] } },
    GetTeamMemberEventMonitorActiveTracePage: { getTeamMemberEventMonitorActiveTracePage: { beforeCursor: null, hasEarlier: false, loadedEarlierCount: 0, activeGeneration: 0, cursorStatus: 'IDLE', events: [] } },
    GetTeamRunResumeConfig: { getTeamRunResumeConfig: variables.teamRunId === createdTeamRunId
      ? { teamRunId: createdTeamRunId, isActive: true, executionTree: createdTeamExecutionTree, closedTaskExecutions: [], remoteTaskExecutions: [], modelConfigEditability: { editable: false, reason: null } }
      : { teamRunId: teamRun.teamRunId, isActive: false, executionTree: storedTeamExecutionTree, closedTaskExecutions: [], remoteTaskExecutions: [], modelConfigEditability: { editable: true, reason: null } } },
    GetAgentOrgRunInspection: { getAgentOrgRunInspection: {
      root_subject_kind: 'agent_org', root_run_id: orgRunId,
      root_org: {
        base_change_sequence: 1, is_active: false, execution_tree: orgExecutionTree,
        closed_task_executions: [],
        remote_task_executions: [],
        communication_messages: { schemaVersion: 1, subjectKind: 'agent_org', orgRunId, messages: [] },
        // A stored (inactive) root reports no live AgentRun statuses.
        agent_statuses: [],
        agent_input_states: [],
      },
    } },
    GetTeamRunExecutionCheckpoint: { getTeamRunExecutionCheckpoint: { rootTeamRunId: teamRun.teamRunId, changeSequence: 1, hasOpenExecutionWork: false } },
    GetTeamMemberRunProjection: { getTeamMemberRunProjection: { agentRunId: variables.agentRunId || 'team-member-researcher-001', summary: teamRun.summary, lastActivityAt: fixedNow, conversation: String(variables.agentRunId || '').endsWith('-created') ? []
      // 0a32261: an agent-to-agent delivery opens the receiver's block with "From <Sender>:".
      : variables.agentRunId === 'team-member-writer-001' ? writerDeliveryConversation
        : storedConversation('Review the current prototype baseline.', 'The baseline review is complete; no blocking differences were found.'), activities: [], hasEarlierActiveTraceEvents: false } },
    GetTeamCommunicationMessages: { getTeamCommunicationMessages: [] },
    GetAgentRunResumeConfig: { getAgentRunResumeConfig: variables.runId === 'run-prepared-fixture'
      // The Chat first send (57df63f): Daily Assistant in the temp workspace.
      ? { runId: 'run-prepared-fixture', isActive: true, metadataConfig: { agentDefinitionId: dailyAssistant.id, workspaceRootPath: tempWorkspace.workspaceRootPath, llmModelIdentifier: model.modelIdentifier, llmConfig: {}, autoExecuteTools: true, runtimeKind: 'autobyteus', runtimeReference: null }, editableFields: { llmModelIdentifier: false, llmConfig: false, autoExecuteTools: false, workspaceRootPath: false, runtimeKind: false }, modelConfigEditability: { editable: false, reason: null } }
      : { runId: run.runId, isActive: false, metadataConfig: { agentDefinitionId: agent.id, workspaceRootPath: workspace.workspaceRootPath, llmModelIdentifier: model.modelIdentifier, llmConfig: {}, autoExecuteTools: false, runtimeKind: 'autobyteus', runtimeReference: null }, editableFields: { llmModelIdentifier: true, llmConfig: true, autoExecuteTools: true, workspaceRootPath: true, runtimeKind: true }, modelConfigEditability: { editable: true, reason: null } } },
    DeleteStoredRun: { deleteStoredRun: success }, ArchiveStoredRun: { archiveStoredRun: success }, DeleteStoredTeamRun: { deleteStoredTeamRun: success }, ArchiveStoredTeamRun: { archiveStoredTeamRun: success },
    // 9faa6bc: "Archive all" on an agent group header archives that agent's saved runs in the workspace.
    // The archived runs leave this caller's in-memory history (reset with the scenario).
    ArchiveStoredAgentRunGroup: operationName === 'ArchiveStoredAgentRunGroup' && variables.agentDefinitionId === agent.id && !state.archivedAgentGroup
      ? (state.archivedAgentGroup = true, { archiveStoredAgentRunGroup: { archivedRunIds: [run.runId], activeRunIds: [], failedRunIds: [] } })
      : { archiveStoredAgentRunGroup: { archivedRunIds: [], activeRunIds: [], failedRunIds: [] } },
    CreateAgentRun: { createAgentRun: { agentRunId: 'run-created-fixture', runId: 'run-created-fixture', status: 'IDLE' } },
    PrepareAgentRun: { prepareAgentRun: { ...success, runId: 'run-prepared-fixture', activationState: 'PREPARED', preparedExpiresAt: null } },
    CancelPreparedAgentRun: { cancelPreparedAgentRun: success }, TerminateAgentRun: { terminateAgentRun: success }, RestoreAgentRun: { restoreAgentRun: { ...run, status: 'IDLE' } }, ApproveToolInvocation: { approveToolInvocation: success },
    CreateAgentTeamRun: { createAgentTeamRun: { __typename: 'CreateAgentTeamRunResult', ...success, teamRunId: createdTeamRunId, status: 'IDLE' } }, TerminateAgentTeamRun: { terminateAgentTeamRun: success }, RestoreAgentTeamRun: { restoreAgentTeamRun: { ...teamRun, status: 'IDLE' } },
    CreateAgentDefinition: { createAgentDefinition: { ...agent, ...agentInput, id: agentInput.id || 'agent-created-fixture' } }, UpdateAgentDefinition: { updateAgentDefinition: { ...agent, ...agentInput } }, DeleteAgentDefinition: { deleteAgentDefinition: success },
    CreateAgentTeamDefinition: { createAgentTeamDefinition: { ...team, ...teamInput, id: teamInput.id || 'team-created-fixture' } }, UpdateAgentTeamDefinition: { updateAgentTeamDefinition: { ...team, ...teamInput } }, DeleteAgentTeamDefinition: { deleteAgentTeamDefinition: success },
    GetServerSettings: {
      getServerSettings: structuredClone(serverSettingsOf(state)),
      getEffectiveWorkingContextCompactionStrategyId: 'default',
      getEffectiveStreamingContentFlushIntervalMs: Number(serverSettingsOf(state).find(setting => setting.key === 'AUTOBYTEUS_STREAMING_CONTENT_FLUSH_INTERVAL_MS')?.value ?? 500),
    },
    GetSearchConfig: { getSearchConfig: { ...searchConfigOf(state) } },
    UpdateServerSetting: { updateServerSetting: (() => {
      if (operationName !== 'UpdateServerSetting') return 'Server setting updated successfully.'
      const settings = serverSettingsOf(state)
      const existing = settings.find(setting => setting.key === variables.key)
      if (existing) existing.value = variables.value
      else settings.push({ __typename: 'ServerSetting', key: variables.key, value: variables.value, description: '', isEditable: true, isDeletable: true })
      return 'Server setting updated successfully.'
    })() },
    DeleteServerSetting: { deleteServerSetting: (() => { if (operationName === 'DeleteServerSetting') state.serverSettings = serverSettingsOf(state).filter(setting => setting.key !== variables.key); return 'Server setting deleted successfully.' })() },
    SetSearchConfig: { setSearchConfig: (() => {
      if (operationName === 'SetSearchConfig') {
        const config = searchConfigOf(state)
        config.provider = variables.provider
        // Only "a key is saved" is kept, never what was typed.
        for (const [key, field] of [['serperApiKey', 'serperStorageState'], ['serpapiApiKey', 'serpapiStorageState'], ['vertexAiSearchApiKey', 'vertexAiSearchStorageState']]) if (variables[key]) config[field] = 'CONFIGURED'
        if (variables.vertexAiSearchServingConfig) config.vertexAiSearchServingConfig = variables.vertexAiSearchServingConfig
      }
      return 'Search configuration updated successfully.'
    })() },
    GetAppDataMigrations: { getAppDataMigrations: c.empty ? [] : [{ migrationId: 'prototype-migration', displayName: 'Prototype fixture migration', description: 'No production data is touched.', status: 'COMPLETED', requiredOnStartup: false, recoveryAction: null, canRetry: false, attempts: 1, startedAt: fixedNow, completedAt: fixedNow, summary: 'Synthetic migration already complete.', errorMessage: null, logPath: null }] },
    RunAppDataMigration: { runAppDataMigration: { migrationId: variables.migrationId, status: 'COMPLETED', summary: 'Synthetic migration completed.' } },
    ManagedMessagingGatewayStatus: { managedMessagingGatewayStatus: gatewayStatus(state) },
    ManagedMessagingGatewayWeComAccounts: { managedMessagingGatewayWeComAccounts: [] },
    ManagedMessagingGatewayPeerCandidates: { managedMessagingGatewayPeerCandidates: { __typename: 'ManagedMessagingPeerCandidates', accountId: 'telegram-main', updatedAt: fixedNow, items: c.empty ? [] : [{ __typename: 'ManagedMessagingPeerCandidate', peerId: 'peer-prototype', peerType: 'direct', threadId: null, displayName: 'Prototype Reviewer', lastMessageAt: fixedNow }] } },
    EnableManagedMessagingGateway: { enableManagedMessagingGateway: gatewayStatus(state, true) }, DisableManagedMessagingGateway: { disableManagedMessagingGateway: gatewayStatus(state, false) }, UpdateManagedMessagingGateway: { updateManagedMessagingGateway: gatewayStatus(state) }, SaveManagedMessagingGatewayProviderConfig: { saveManagedMessagingGatewayProviderConfig: gatewayStatus(state) },
    ExternalChannelCapabilities: { externalChannelCapabilities: { __typename: 'ExternalChannelCapabilities', bindingCrudEnabled: true, reason: null, acceptedProviderTransportPairs: ['telegram:polling', 'discord:gateway'] } },
    ExternalChannelBindings: { externalChannelBindings: c.empty ? [] : [{ __typename: 'ExternalChannelBinding', id: 'binding-prototype', provider: 'telegram', transport: 'polling', accountId: 'telegram-main', peerId: 'peer-prototype', threadId: null, targetType: 'agent', targetAgentDefinitionId: agent.id, targetTeamDefinitionId: null, launchPreset: { workspaceRootPath: workspace.workspaceRootPath, llmModelIdentifier: model.modelIdentifier, runtimeKind: 'autobyteus', autoExecuteTools: false, llmConfig: {} }, teamLaunchPreset: null, teamRunId: null, updatedAt: fixedNow }] },
    ExternalChannelTeamDefinitionOptions: { externalChannelTeamDefinitionOptions: c.empty ? [] : [{ __typename: 'ExternalChannelTeamDefinitionOption', teamDefinitionId: team.id, teamDefinitionName: team.name, description: team.description, coordinatorMemberName: team.coordinatorMemberName, memberCount: team.nodes.length }] },
    UpsertExternalChannelBinding: { upsertExternalChannelBinding: { __typename: 'ExternalChannelBinding', id: 'binding-updated-fixture', ...(variables.input || {}), updatedAt: fixedNow } }, DeleteExternalChannelBinding: { deleteExternalChannelBinding: success },
    GetMemorySyncStatus: { getMemorySyncStatus: memoryStatus }, ListMemoryHubUrlCandidates: { listMemoryHubUrlCandidates: [{ id: 'current', kind: 'current', label: 'Current prototype node', baseUrl: 'http://127.0.0.1:4310', source: 'fixture' }] }, GetMemoryHubConnectionInfo: { getMemoryHubConnectionInfo: memoryStatus.connectionInfo },
    UpdateMemoryHubConfig: { updateMemoryHubConfig: memoryStatus }, UpdateMemorySyncSourceConfig: { updateMemorySyncSourceConfig: memoryStatus },
    CreateMemoryHubSourceCredential: { createMemoryHubSourceCredential: { plaintextToken: 'prototype_fixture_token', credential: { credentialId: 'credential-fixture', label: 'Prototype', boundMemorySyncSourceId: 'prototype-node', createdAt: fixedNow, lastUsedAt: null, revokedAt: null, status: 'ACTIVE' } } },
    RegenerateMemoryHubSourceCredential: { regenerateMemoryHubSourceCredential: { plaintextToken: 'prototype_fixture_token_regenerated', credential: { credentialId: variables.credentialId, label: 'Prototype', boundMemorySyncSourceId: 'prototype-node', createdAt: fixedNow, lastUsedAt: null, revokedAt: null, status: 'ACTIVE' } } },
    RevokeMemoryHubSourceCredential: { revokeMemoryHubSourceCredential: { credentialId: variables.credentialId, label: 'Prototype', boundMemorySyncSourceId: 'prototype-node', createdAt: fixedNow, lastUsedAt: null, revokedAt: fixedNow, status: 'REVOKED' } },
    TestMemoryHubConnection: { testMemoryHubConnection: { ok: true, hubEnabled: false, memorySyncSourceId: 'prototype-node', authenticated: true, message: 'Deterministic fixture connection succeeded.' } },
    StartMemorySync: { startMemorySync: { startedAt: fixedNow, finishedAt: fixedNow, scannedFiles: 2, changedFiles: 1, unchangedFiles: 1, deferredFiles: 0, committedBatches: 1, duplicateBatches: 0 } },
    ListMemoryExplorerSources: { listMemoryExplorerSources: [{ key: 'local', type: 'local', label: 'This node', memorySyncSourceId: 'prototype-node', displayName: 'Prototype Node', readOnly: false, lastImportedAt: null, lastSyncStatus: null }] },
    ListAgentsWithMemory: { listAgentsWithMemory: paged(c.empty ? [] : [{ attribution: 'local', agentDefinitionId: agent.id, displayName: agent.name, stableId: agent.id, runCount: 1, latestMemoryAt: fixedNow, memory: memoryFlags }]) },
    ListAgentRunsWithMemory: { listAgentRunsWithMemory: paged(c.empty ? [] : [{ ...run, memory: memoryFlags }]) },
    ListAgentTeamsWithMemory: { listAgentTeamsWithMemory: paged(c.empty ? [] : [{ teamDefinitionId: team.id, teamDefinitionName: team.name, teamRunCount: 1, memberMemoryCount: 2, latestMemoryAt: fixedNow, memory: memoryFlags }]) },
    ListAgentTeamRunsWithMemory: { listAgentTeamRunsWithMemory: paged(c.empty ? [] : [{ ...teamRun, memory: memoryFlags, memberTargets: teamRun.members.map(member => ({ memberAddress: member.memberAddress, displayName: member.memberName, agentRunId: member.agentRunId, agentDefinitionId: member.agentDefinitionId, lastUpdatedAt: fixedNow, memory: memoryFlags })) }]) },
    GetAgentRunMemoryView: { getAgentRunMemoryView: runMemoryView }, GetTeamMemberRunMemoryView: { getTeamMemberRunMemoryView: runMemoryView },
    GetAgentOrgMemberRunMemoryView: { getAgentOrgMemberRunMemoryView: runMemoryView },
    GetAgentOrgMemberTokenUsageSummary: { getAgentOrgMemberTokenUsageSummary: orgMemberTokenSummary },
    GetAgentRunTokenUsageSummary: { getAgentRunTokenUsageSummary: agentTokenSummary },
    // 4dee901: a standalone run's usage including its collaborators and task copies.
    GetStandaloneRunTokenUsageSummary: { getStandaloneRunTokenUsageSummary: agentTokenSummary }, GetTeamRunTokenUsageSummary: { getTeamRunTokenUsageSummary: teamTokenSummary }, GetTeamMemberTokenUsageSummary: { getTeamMemberTokenUsageSummary: teamMemberTokenSummary },
    GetTokenUsageAnalytics: { tokenUsageAnalytics: createTokenUsageAnalyticsResult(variables.input || {}, state.scenario) },
    GetTokenUsageTaskStatisticsInPeriod: { tokenUsageTaskStatisticsInPeriod: { rows: tokenRunStatistics.taskRows } },
    GetUsageStatisticsInPeriod: { usageStatisticsInPeriod: tokenRunStatistics.modelRows },
    GetSkillImprovementCapability: { skillImprovementCapability: { supported: true, enabled: true, reason: null } }, GetAgentRunSkillImprovementEligibility: { agentRunSkillImprovementEligibility: { eligible: true, reason: null } }, GetTeamMemberSkillImprovementEligibility: { teamMemberSkillImprovementEligibility: { eligible: true, reason: null } }, GetSkillImprovementRunRecord: { skillImprovementRunRecord: null },
    SetSkillImprovementEnabled: { setSkillImprovementEnabled: { supported: true, enabled: Boolean(variables.enabled), reason: null } }, StartAgentRunSkillImprovement: { startAgentRunSkillImprovement: { improvementRunId: 'improvement-fixture', improverRunId: 'run-improver-fixture', record: { improvementRunId: 'improvement-fixture', status: 'RUNNING', createdAt: fixedNow } } }, StartTeamMemberSkillImprovement: { startTeamMemberSkillImprovement: { improvementRunId: 'improvement-fixture', improverRunId: 'run-improver-fixture', record: { improvementRunId: 'improvement-fixture', status: 'RUNNING', createdAt: fixedNow } } },
    GetAgentPackages: { agentPackages: c.empty ? [] : state.scenario === 'definition_issues' ? [agentPackage, fieldNotesPackage] : [agentPackage] }, ImportAgentPackage: { importAgentPackage: agentPackage }, RemoveAgentPackage: { removeAgentPackage: agentPackage }, ReloadAgentPackage: { reloadAgentPackage: agentPackage }, CheckAgentPackageUpdates: { checkAgentPackageUpdates: [agentPackage] }, UpdateAgentPackage: { updateAgentPackage: agentPackage },
    GetApplicationPackages: { applicationPackages: c.empty ? [] : [applicationPackage] }, GetApplicationPackageDetails: { applicationPackageDetails: { ...applicationPackage, __typename: 'ApplicationPackageDetails' } }, ImportApplicationPackage: { importApplicationPackage: [applicationPackage] }, RemoveApplicationPackage: { removeApplicationPackage: [applicationPackage] },
    GetFileContent: { fileContent: '# Prototype Workspace\n\nThis content is synthetic.' }, SearchFiles: { searchFiles: JSON.stringify([{ path: 'README.md', name: 'README.md', isDirectory: false }]) }, GetFolderChildren: { folderChildren: JSON.stringify(folderChildren) },
    WriteFileContent: { writeFileContent: true }, DeleteFileOrFolder: { deleteFileOrFolder: true }, MoveFileOrFolder: { moveFileOrFolder: true }, RenameFileOrFolder: { renameFileOrFolder: true }, CreateFileOrFolder: { createFileOrFolder: true },
  }

  // WEB-BASELINE-REFRESH-012: the package update from the Notification Center (a side effect, so not in the table).
  if (operationName === 'UpdateAgentPackage') return agentPackageUpdate(state, variables.packageId, fixtures.GetAgentPackages.agentPackages)
  const result = fixtures[operationName] || null
  return state.scenario === 'live_runs' ? liveRunsOverlay(operationName, variables, result) : result
}

export { applicationLaunchConfigurationView, applicationAvailableExecutionResources, applicationPageHtml } from '../applications/applicationsWorld.mjs'

export const exposedFixtures = Object.freeze({ agent, secondAgent, dailyAssistant, team, org, orgExecutionTree, project, projectTasks, workspace, tempWorkspace, application, run, teamRun, createdTeamExecutionTree, provider, model, thinkingModel, tool, skill, fixedNow })
