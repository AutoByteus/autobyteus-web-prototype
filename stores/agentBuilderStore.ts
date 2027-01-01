import type { AgentLaunchConfigurationDto, TeamRunExecutionTreeDto } from '@autobyteus/team-stream-contracts'
import { defineStore } from 'pinia'
import { computed, reactive, ref, watch, type Ref } from 'vue'
import {
  AGENT_BUILDER, BUILDER_FOLDER, PACKAGED, answer as answerWork, answerReviewer, createdSubjects, deleteWork, fileText, listWorks, setLanguage, startWithTarget, startWithWords, stopWork,
  type Builder, type BuilderTarget, type Work, type WorkLine, type WorkPart, type WorkStart,
} from '~/prototype/builder/builderWorld.mjs'
import { APP_BUILDER } from '~/prototype/appBuilder/appBuilderWorld.mjs'
import { localizationRuntime } from '~/localization/runtime/localizationRuntime'
import { useAgentActivityStore } from '~/stores/agentActivityStore'
import { useAgentContextsStore } from '~/stores/agentContextsStore'
import { useAgentTeamContextsStore } from '~/stores/agentTeamContextsStore'
import { useAgentDefinitionStore } from '~/stores/agentDefinitionStore'
import { useAgentTeamDefinitionStore, type AgentTeamDefinition } from '~/stores/agentTeamDefinitionStore'
import { useAgentPackagesStore } from '~/stores/agentPackagesStore'
import { useRunFileChangesStore } from '~/stores/runFileChangesStore'
import { useWorkspaceStore } from '~/stores/workspace'
import { buildRunHistoryTeamExecutionRows } from '~/stores/runHistoryTeamExecutionRows'
import { buildTeamRowsFromContext } from '~/stores/runHistoryTeamRows'
import type { TeamTreeNode } from '~/stores/runHistoryTypes'
import { createTeamAgentContext, createTeamConfigurationView } from '~/services/teamExecution/teamExecutionContextFactory'
import { createTeamExecutionViewState } from '~/services/teamExecution/teamExecutionViewState'
import { AgentContext } from '~/types/agent/AgentContext'
import type { AgentTeamAddress } from '~/types/agent/AgentTeamAddress'
import type { AgentTeamContext } from '~/types/agent/AgentTeamContext'
import type { AgentConfigOverride } from '~/types/agent/TeamRunConfig'
import { resolveMemberSettings } from '~/utils/runSettings/memberOverrides'
import { AgentRunState } from '~/types/agent/AgentRunState'
import { AgentStatus } from '~/types/agent/AgentStatus'
import type { RunWorkspaceChoice } from '~/types/runSettings/RunWorkspaceChoice'
import type { AIMessage, Message, UserMessage } from '~/types/conversation'
import type { AIResponseSegment } from '~/types/segments'
import { TEMP_WORKSPACE_ID } from '~/utils/chat/chatDefaults'
import { ideasFor, type IdeaKey } from '~/utils/builderIdeas'
import { DEFAULT_CHAT_AGENT_DEFINITION_ID } from '~/utils/chat/chatDefaults'
import { BUILDER_RUN_PREFIX, isBuilderRun } from '~/utils/builderRuns'

export const builderRunId = (workId: string) => `${BUILDER_RUN_PREFIX}${workId}`
/** A member of a team as builder has its own run in the team's. */
const memberRunId = (teamRunId: string, member: string) => `${teamRunId}.${member}`
const workIdOf = (runId: string) => runId.slice(BUILDER_RUN_PREFIX.length).split('.')[0]!
/** The agents and teams that can do the work here say so by their category (REQ-015, DEC-020). */
const BUILDER_CATEGORY = 'agent-builder'
/** Ours, of the package `autobyteus-agents`. */
const OURS = 'team-agent-package-creator'
/** Its two members, as the package has them; he writes to the first. */
const CREATOR = 'agent-package-creator'
const REVIEWER = `team-local-agent:${OURS}:agent-package-reviewer`
const OUR_TEAM = {
  id: OURS, name: 'Agent Package Creator Team', coordinatorMemberName: 'agent_package_creator',
  nodes: [{ memberName: 'agent_package_creator', ref: CREATOR, refScope: 'SHARED' }, { memberName: 'agent_package_reviewer', ref: REVIEWER, refScope: 'TEAM_LOCAL' }],
}
type TeamOfBuilder = Pick<AgentTeamDefinition, 'id' | 'name' | 'coordinatorMemberName'> & { nodes: readonly { memberName: string; ref: string }[] }
export const BUILDER_PACKAGE_URL = 'https://github.com/AutoByteus/autobyteus-agents'
export const APP_BUILDER_AVATAR = '/prototype-assets/app-builder-avatar.png'
const ROOT = BUILDER_FOLDER.replace(/\/[^/]+$/, '')

const WORKSPACE = { workspaceId: 'workspace-prototype', workspaceRootPath: ROOT, displayName: 'prototype-workspace', kind: 'filesystem' as const }

/** A run context of the app, as every conversation has one. */
export const builderContext = (runId: string, work: Pick<Work, 'builder' | 'model'> | null = null): AgentContext => {
  const now = new Date().toISOString()
  const agentDefinitionId = work?.builder?.id ?? CREATOR
  return reactive(new AgentContext({
    agentDefinitionId, agentDefinitionName: work?.builder?.name ?? AGENT_BUILDER.name, agentAvatarUrl: null,
    llmModelIdentifier: work?.model?.llmModelIdentifier || 'claude-sonnet-4.5', runtimeKind: work?.model?.runtimeKind ?? 'claude_agent_sdk',
    workspaceId: 'workspace-prototype', workspaceMetadata: WORKSPACE,
    autoExecuteTools: work?.model?.autoExecuteTools ?? true, isLocked: false, llmConfig: work?.model?.llmConfig ?? null,
  }, new AgentRunState(runId, { id: runId, messages: [], createdAt: now, updatedAt: now, agentDefinitionId }))) as AgentContext
}

/** A Team run of the app, when the builder is a team: every member with its own settings, he writes to the coordinator (REQ-024). */
const teamContextOf = (work: Work, team: TeamOfBuilder): AgentTeamContext => {
  const teamRunId = builderRunId(work.id)
  const root = {
    runtimeKind: work.model?.runtimeKind ?? 'claude_agent_sdk', llmModelIdentifier: work.model?.llmModelIdentifier || 'claude-sonnet-4.5',
    llmConfig: work.model?.llmConfig ?? null, autoExecuteTools: work.model?.autoExecuteTools ?? true,
  } as Parameters<typeof resolveMemberSettings>[0]
  const launch = (settings: typeof root) => ({
    runtime_kind: settings.runtimeKind, llm_model_identifier: settings.llmModelIdentifier,
    llm_config: settings.llmConfig ? JSON.parse(JSON.stringify(settings.llmConfig)) : null, auto_execute_tools: settings.autoExecuteTools, workspace_root_path: ROOT,
  }) as AgentLaunchConfigurationDto
  const members = team.nodes.map((node) => ({
    kind: 'configured_agent' as const, address: `/${node.memberName}`, agent_definition_id: node.ref, role: null, description: null,
    agent_run_id: memberRunId(teamRunId, node.memberName), platform_agent_run_id: null, launch_configuration: launch(resolveMemberSettings(root, work.members[`/${node.memberName}`])),
  }))
  const tree: TeamRunExecutionTreeDto = {
    created_at: new Date(work.createdAt).toISOString(), archived_at: null, application_binding: null, handoffs: [],
    root_team: {
      address: '/', team_definition_id: team.id, team_definition_name: team.name, team_run_id: teamRunId, coordinator_address: `/${team.coordinatorMemberName}`,
      default_launch_configuration: launch(root), members, task_executions: [],
    },
  }
  const createAgentContext = (agentRunId: string, address: string) => createTeamAgentContext({ tree, agentRunId, address: address as AgentTeamAddress, workspaceMetadata: WORKSPACE })
  return {
    view: createTeamExecutionViewState({
      rootTeamRunId: teamRunId, rootActive: !work.offline, executionTree: tree, closedTaskExecutions: [],
      configuration: createTeamConfigurationView({ tree, workspaceMetadataByAddress: new Map(['/', ...members.map((member) => member.address)].map((address) => [address as AgentTeamAddress, WORKSPACE])) }),
      initialFocusedAgentRunId: memberRunId(teamRunId, String(team.coordinatorMemberName)),
      agentContexts: members.map((member) => ({ agentRunId: member.agent_run_id, memberAddress: member.address as AgentTeamAddress, agentContext: createAgentContext(member.agent_run_id, member.address)! })),
      createAgentContext,
    }),
  }
}

const segmentOf = (part: WorkPart, runId: string): AIResponseSegment => {
  if (part.type === 'text') return { type: 'text', content: part.text }
  if (part.type === 'message') return { type: 'inter_agent_message', messageId: part.id, senderAgentRunId: memberRunId(runId, part.sender ? 'agent_package_creator' : 'agent_package_reviewer'), recipientRoleName: part.sender ? 'agent_package_reviewer' : 'agent_package_creator', messageType: 'agent_message', content: part.text }
  const call = { invocationId: part.id, toolName: part.name, arguments: part.arguments, status: part.status, logs: [], result: part.result, error: null }
  if (part.type === 'command') return { type: 'terminal_command', ...call, command: String(part.arguments.command ?? ''), description: '' }
  return part.path ? { type: 'write_file', ...call, path: part.path, originalContent: String(part.arguments.content ?? ''), language: '' } : { type: 'tool_call', ...call }
}
/** What the builder wrote without a word from the user in between is one message, as in every chat. */
const messagesOf = (work: Work, log: readonly WorkLine[] = work.log): Message[] => {
  const messages: (UserMessage | AIMessage)[] = []
  for (const line of log) {
    if (line.from === 'user') { messages.push({ type: 'user', text: line.parts[0]?.type === 'text' ? line.parts[0].text : '', timestamp: new Date(line.at), messageId: line.id, contextFilePaths: line.files } as UserMessage); continue }
    let last = messages.at(-1)
    if (last?.type !== 'ai') { last = { type: 'ai', text: '', segments: [], isComplete: true, timestamp: new Date(line.at) } as AIMessage; messages.push(last) }
    (last as AIMessage).segments.push(...line.parts.map((part) => segmentOf(part, builderRunId(work.id))))
  }
  return messages
}

const PACKAGE_KEY = 'autobyteus.prototype.builderPackage'
const seededPackage = () => { try { return localStorage.getItem(PACKAGE_KEY) } catch { return null } }

/** What the message field holds until it is sent; it is still there when he comes back from another page. */
export interface BuilderDraft {
  id: string
  /** The agent or team he put into the field. */
  subject: BuilderTarget | null
  context: AgentContext
  /** The idea he clicked, below his own words if there were any. As long as the field holds exactly `whole`, it is not his yet. */
  idea: { key: IdeaKey; own: string; whole: string } | null
  workspace: RunWorkspaceChoice
  projectId: string | null
  autoExecuteTools: boolean
  /** With a team as builder: what single members run with, by address. */
  members: Record<string, AgentConfigOverride>
}
let drafts = 0
const newDraft = (): BuilderDraft => {
  const id = `temp-agent-builder-${++drafts}`
  const context = builderContext(id)
  Object.assign(context.config, { runtimeKind: '', llmModelIdentifier: '' })
  return { id, subject: null, context, idea: null, workspace: { kind: 'existing', workspaceId: useWorkspaceStore().tempWorkspaceId ?? TEMP_WORKSPACE_ID }, projectId: null, autoExecuteTools: true, members: {} }
}

/** evaluations-927 (design): the conversations with the Agent Builder (prototype/builder/builderWorld.mjs), shown as runs of the app. */
export const useAgentBuilderStore = defineStore('agentBuilder', () => {
  const works = ref<Work[]>([])
  const contexts = new Map<string, AgentContext>()
  const teamRuns = new Map<string, AgentTeamContext>()
  const revisions = new Map<string, string>()
  const agents = useAgentDefinitionStore()
  const teams = useAgentTeamDefinitionStore()
  const packages = useAgentPackagesStore()
  const activities = useAgentActivityStore()
  const files = useRunFileChangesStore()
  let timer: ReturnType<typeof setInterval> | null = null

  /** Seeds: `missing` has no builder until the user imported the package in Settings; `two` has a second builder; `older` has the package from before the App Builder (autobyteus-1083). */
  const packageThere = ref(seededPackage() !== 'missing')
  const packageOlder = ref(seededPackage() === 'older')
  /** Who can do the work on this node, ours first. */
  const builders = computed<Builder[]>(() => [
    ...agents.sharedAgentDefinitions.map((entry) => ({ kind: 'agent' as const, entry })),
    ...teams.sharedAgentTeamDefinitions.map((entry) => ({ kind: 'team' as const, entry })),
  ].filter(({ entry }) => entry.category === BUILDER_CATEGORY)
    .map(({ kind, entry }) => ({ kind, id: entry.id, name: entry.name, description: entry.description }))
    .sort((a, b) => Number(b.id === OURS) - Number(a.id === OURS)))
  /** Until the lists were read, nothing is known to be missing. */
  const canBuild = computed(() => (agents.agentDefinitions.length && teams.agentTeamDefinitions.length ? builders.value.length > 0 : packageThere.value))
  /** Settings → Agent Packages imported our package (utils/apolloClient.ts). */
  const imported = () => { localStorage.setItem(PACKAGE_KEY, 'added'); packageThere.value = true; packageOlder.value = false; refresh(); return JSON.parse(JSON.stringify(packages.agentPackages)) }
  const updated = imported
  /** autobyteus-1068 (design): Settings → Agent Packages removed our package. */
  const removed = () => {
    localStorage.setItem(PACKAGE_KEY, 'missing'); packageThere.value = false; refresh()
    return JSON.parse(JSON.stringify(packages.agentPackages.filter((entry) => entry.source !== BUILDER_PACKAGE_URL)))
  }
  /** What New chat's hint follows; the app reads it from the node's list of packages. */
  const packageMissing = computed(() => !packageThere.value)
  /** Another window of the same browser imported or removed it. */
  if (typeof window !== 'undefined') window.addEventListener('storage', (event) => {
    if (event.key !== PACKAGE_KEY || (event.newValue !== 'missing') === packageThere.value) return
    packageThere.value = event.newValue !== 'missing'
    packageOlder.value = event.newValue === 'older'
    if (!packageThere.value) packages.agentPackages = packages.agentPackages.filter((entry) => entry.source !== BUILDER_PACKAGE_URL)
    listCreated()
  })
  const packaged: any[] = []
  /** The baseline's examples say only that they are synthetic; here the user chooses by what an agent does. */
  const WHAT: Record<string, string> = {
    'agent-writer': 'Writes release notes and short guides.', 'agent-researcher': 'Looks things up and sums them up.', 'team-product': 'Looks at a page and writes a review.',
  }
  const copyOf = (model: any, more: Record<string, unknown>) => ({ ...JSON.parse(JSON.stringify(model)), avatarUrl: null, role: '', category: null, skillNames: [], ...more })
  /** Our team and its own reviewer: there with the package, gone without it. */
  const listOurs = () => {
    const at = teams.agentTeamDefinitions.findIndex((entry) => entry.id === OURS)
    if (!packageThere.value) { if (at >= 0) teams.agentTeamDefinitions.splice(at, 1); return }
    const team = teams.agentTeamDefinitions.find((entry) => entry.id === 'team-product')
    if (at < 0 && team) teams.agentTeamDefinitions.push(copyOf(team, { ...OUR_TEAM, description: 'Creates, evaluates and improves agents.', instructions: '', category: BUILDER_CATEGORY, defaultLaunchConfig: null, nodes: OUR_TEAM.nodes.map((node) => ({ ...node, __typename: 'TeamMember' })) }))
    const creator = agents.agentDefinitions.find((entry) => entry.id === CREATOR)
    if (!creator) return
    if (creator.defaultLaunchConfig) creator.defaultLaunchConfig = null
    if (!agents.agentDefinitions.some((entry) => entry.id === REVIEWER)) agents.agentDefinitions.push(copyOf(creator, { id: REVIEWER, name: 'Agent Package Reviewer', description: "Checks the creator's work.", instructions: '', ownershipScope: 'TEAM_LOCAL', ownerTeamId: OURS, ownerTeamName: OUR_TEAM.name }))
  }
  /** autobyteus-1083 (design): the App Builder, one agent of the same package. */
  const listAppBuilder = () => {
    const at = agents.agentDefinitions.findIndex((entry) => entry.id === APP_BUILDER.id)
    if (!packageThere.value || packageOlder.value) { if (at >= 0) agents.agentDefinitions.splice(at, 1); return }
    const model = agents.agentDefinitions.find((entry) => entry.id === 'agent-writer')
    const description = 'Builds apps for you and changes the ones you have.'
    if (at < 0 && model) agents.agentDefinitions.push(copyOf(model, { id: APP_BUILDER.id, name: APP_BUILDER.name, description, instructions: description, category: 'app-builder', avatarUrl: APP_BUILDER_AVATAR, defaultLaunchConfig: null }))
  }
  /** The package's agents come and go with the package. */
  const listBuilder = () => {
    const [model] = packages.agentPackages
    if (model && packageThere.value && !packages.agentPackages.some((entry) => entry.source === BUILDER_PACKAGE_URL)) {
      packages.agentPackages.push({
        ...model, packageId: 'package-autobyteus-agents', displayName: 'autobyteus-agents', path: '/synthetic/managed/autobyteus-agents', sourceKind: 'GITHUB_REPOSITORY',
        source: BUILDER_PACKAGE_URL, sharedAgentCount: 21, teamLocalAgentCount: 14, agentTeamCount: 8, applicationCount: 0, isDefault: false, isRemovable: true,
        updateInfo: { ...model.updateInfo, status: 'UP_TO_DATE', canCheck: true, canReload: false, message: 'Up to date.' }, autoRefresh: null,
      })
    }
    for (const entry of [...agents.agentDefinitions, ...teams.agentTeamDefinitions]) if (WHAT[entry.id]) entry.description = WHAT[entry.id]!
    listAppBuilder()
    const own = packages.agentPackages.find((entry) => entry.source === BUILDER_PACKAGE_URL)
    if (own) {
      own.updateInfo = { ...own.updateInfo, status: packageOlder.value ? 'UPDATE_AVAILABLE' : 'UP_TO_DATE', canUpdate: packageOlder.value, message: packageOlder.value ? 'Update available.' : 'Up to date.' } as typeof own.updateInfo
      own.sharedAgentCount = packageOlder.value ? 21 : 22
    }
    // A copy of the example team; its picture is not its own.
    for (const entry of teams.agentTeamDefinitions) if (entry.name === 'Video Team' && entry.avatarUrl) entry.avatarUrl = null
    listOurs()
    if (!packageThere.value) for (const id of [CREATOR, ...Object.keys(PACKAGED)]) { const at = agents.agentDefinitions.findIndex((entry) => entry.id === id); if (at >= 0) packaged.push(...agents.agentDefinitions.splice(at, 1)) }
    if (packageThere.value) for (const entry of packaged.splice(0)) if (!agents.agentDefinitions.some((other) => other.id === entry.id)) agents.agentDefinitions.push(entry)
    const creator = agents.agentDefinitions.find((entry) => entry.id === CREATOR)
    if (creator && seededPackage() === 'two' && !agents.agentDefinitions.some((entry) => entry.id === 'agent-house-style')) {
      const description = 'Creates agents that follow the rules of our studio.'
      agents.agentDefinitions.push(copyOf(creator, { id: 'agent-house-style', name: 'House Style Builder', description, instructions: description, category: BUILDER_CATEGORY }))
    }
  }

  /** What was created here stands under Agents and Agent Teams like any other. */
  let teamsRead: any[] = []
  const listCreated = () => {
    // The reference empties the teams list on pages that were captured without it, such as Settings.
    if (teams.agentTeamDefinitions.length) teamsRead = teams.agentTeamDefinitions
    else if (teamsRead.length) teams.agentTeamDefinitions = teamsRead as typeof teams.agentTeamDefinitions
    listBuilder()
    for (const subject of createdSubjects()) {
      const list: any[] = subject.kind === 'team' ? teams.agentTeamDefinitions : agents.agentDefinitions
      const model = list.find((entry) => entry.id === (subject.kind === 'team' ? 'team-product' : 'agent-writer'))
      if (!model || list.some((entry) => entry.id === subject.id)) continue
      const copy = copyOf(model, { id: subject.id, name: subject.name, description: subject.description ?? '', instructions: subject.description ?? '' })
      if (copy.nodes && subject.members?.length) copy.nodes = subject.members.map((memberName, index) => ({ ...copy.nodes[index % copy.nodes.length], memberName }))
      if (subject.kind === 'team') copy.coordinatorMemberName = subject.members?.[0] ?? copy.coordinatorMemberName
      list.push(copy)
    }
  }
  // Also when a list is read again with the same length: its entries are new ones then.
  watch([() => agents.agentDefinitions, () => teams.agentTeamDefinitions, () => agents.agentDefinitions.length, () => teams.agentTeamDefinitions.length, () => packages.agentPackages.length], listCreated, { flush: 'sync' })
  listCreated()

  watch(localizationRuntime.resolvedLocale, (locale) => { setLanguage(locale === 'zh-CN' ? 'zh' : 'en'); if (works.value.length) refresh() }, { immediate: true })

  /** Its tool calls stand in the Activity tab and its files in Artifacts, as for every run. */
  const showSteps = (work: Work, { runId } = contextOf(work).state, log: readonly WorkLine[] = work.log) => {
    for (const line of log) for (const part of line.parts) {
      if (part.type === 'text' || part.type === 'message') continue
      const known = activities.addToolActivity(runId, {
        kind: 'tool', activityId: part.id, invocationId: part.id, timestamp: new Date(line.at), toolName: part.name, type: part.type === 'command' ? 'terminal_command' : part.path ? 'write_file' : 'tool_call',
        status: part.status, arguments: part.arguments, logs: [], result: part.result, error: null,
      })
      if (!known) { activities.updateToolActivityStatus(runId, part.id, part.status); if (part.result) activities.setToolActivityResult(runId, part.id, part.result) }
      if (part.path && !files.getArtifactsForRun(runId).some((entry) => entry.path === part.path)) {
        const at = new Date(line.at).toISOString()
        files.upsertFromLivePayload({ id: part.id, runId, path: part.path, type: 'file', status: 'available', sourceTool: 'write_file', sourceInvocationId: part.id, createdAt: at, updatedAt: at })
      }
    }
  }
  /** The status of its run, as every run of the app has one. */
  const statusOf = (work: Work) => (work.state === 'working' ? AgentStatus.Running : work.offline ? AgentStatus.Offline : AgentStatus.Idle)
  const contextOf = (work: Work) => {
    let context = contexts.get(work.id)
    if (context) return context
    const team: TeamOfBuilder | null = !work.builder || work.builder.id === OURS ? OUR_TEAM : work.builder.kind === 'team' ? teams.agentTeamDefinitions.find((entry) => entry.id === work.builder!.id) ?? null : null
    if (team) { const run = teamContextOf(work, team); teamRuns.set(work.id, run); context = run.view.getFocusedAgentContext()! }
    else context = builderContext(builderRunId(work.id), work)
    contexts.set(work.id, context)
    return context
  }
  const reviewerOf = (id: string) => teamRuns.get(id)?.view.listAgentContextEntries().find((entry) => entry.memberAddress === '/agent_package_reviewer') ?? null
  /** What the members wrote to each other stands in the Team tab; the reviewer has its own conversation, as every member. */
  const showMessages = (work: Work) => {
    const view = teamRuns.get(work.id)?.view
    const reviewer = reviewerOf(work.id)
    if (!view || !reviewer) return
    const { state } = reviewer.agentContext
    state.currentStatus = work.offline ? AgentStatus.Offline : work.reviewing ? AgentStatus.Running : AgentStatus.Idle
    const revision = revisionOf(work.reviewer)
    if (revisions.get(`${work.id} reviewer`) !== revision) {
      revisions.set(`${work.id} reviewer`, revision)
      state.conversation.messages = messagesOf(work, work.reviewer)
      state.markEventMonitorPresentationChanged()
      showSteps(work, state, work.reviewer)
    }
    const creator = contextOf(work).state.runId
    for (const line of work.log) for (const part of line.parts) {
      const sent = part.type === 'tool' && part.message
      if ((!sent && part.type !== 'message') || view.listCommunicationMessages().some((entry) => entry.message_id === part.id)) continue
      view.applyMessage({ type: 'TEAM_COMMUNICATION_MESSAGE', payload: { change_sequence: view.getChangeSequence() + 1, message: {
        message_id: part.id, sender_agent_run_id: sent ? creator : reviewer.agentRunId, receiver_agent_run_id: sent ? reviewer.agentRunId : creator,
        content: sent || (part as { text: string }).text, message_type: 'agent_message', reference_files: [], created_at: new Date(line.at).toISOString(),
      } } } as unknown as Parameters<typeof view.applyMessage>[0])
    }
  }

  const revisionOf = (log: readonly WorkLine[]) => log.map((line) => line.parts.map((part) => ('status' in part ? `${part.id}:${part.status}` : part.type)).join()).join(';')
  const refresh = () => {
    works.value = listWorks()
    listCreated()
    for (const work of works.value) {
      const context = contextOf(work)
      const revision = revisionOf(work.log)
      if (revisions.get(work.id) !== revision) {
        revisions.set(work.id, revision)
        context.state.conversation.messages = messagesOf(work)
        context.state.markEventMonitorPresentationChanged()
        showSteps(work)
      }
      showMessages(work)
      // The highest state of all members is the row's; the creator's own is its conversation's.
      context.state.currentStatus = teamRuns.has(work.id) && !work.offline ? (work.creating ? AgentStatus.Running : AgentStatus.Idle) : statusOf(work)
    }
    const active = works.value.some((work) => work.state === 'working')
    if (active && !timer) timer = setInterval(refresh, 500)
    if (!active && timer) { clearInterval(timer); timer = null }
  }

  /** The saved settings of a team's conversation, for its settings view (utils/apolloClient.ts). */
  const treeOf = (runId: string) => teamRuns.get(workIdOf(runId))?.view.getExecutionTree() ?? null
  /** Its member rows, as the server builds them (`runTree`, utils/apolloClient.ts). */
  const treeRowsOf = (runId: string) => {
    const root = treeOf(runId)?.root_team
    if (!root) return []
    const key = `team:${runId}`
    const target = (agentRunId: string) => ({ runKind: 'agent_team', runId, agentRunId })
    const members = root.members.flatMap((member) => (member.kind === 'configured_agent' ? [member] : []))
    return [
      { key, parentKey: null, depth: 0, kind: 'team', name: runId, address: null, openTarget: target(members.find((member) => member.address === root.coordinator_address)?.agent_run_id ?? ''), statusIds: [runId], definitionId: root.team_definition_id },
      ...members.map((member) => ({ key: `team_member:${runId}:${member.agent_run_id}`, parentKey: key, depth: 1, kind: 'team_member', name: member.address.slice(1), address: member.address, openTarget: target(member.agent_run_id), statusIds: [member.agent_run_id], definitionId: member.agent_definition_id })),
    ]
  }
  const isWorking = (runId: string) => byId(workIdOf(runId))?.state === 'working'

  const byRun = (runId: string) => byId(workIdOf(runId))
  const byId = (id: string) => works.value.find((work) => work.id === id) ?? null
  /** The conversation becomes the run the app's run view shows. */
  const show = (id: string) => {
    const work = byId(id)
    if (!work) return null
    const context = contextOf(work)
    const team = teamRuns.get(id)
    if (!team) useAgentContextsStore().runs.set(builderRunId(id), context)
    else if (!useAgentTeamContextsStore().getTeamContextById(builderRunId(id))) useAgentTeamContextsStore().addTeamContext(team)
    showSteps(work)
    return team ? 'team' as const : 'agent' as const
  }
  /** A team's conversation as the app's run lists have it, for its member rows; null for a single agent. */
  const teamOf = (work: Work): TeamTreeNode | null => {
    const view = teamRuns.get(work.id)?.view
    if (!view) return null
    const lastActivityAt = new Date(work.lastAt).toISOString()
    const { root_team } = view.getExecutionTree()
    const children = buildTeamRowsFromContext(teamRuns.get(work.id)!, work.sentence, lastActivityAt, () => ROOT)
    const node = {
      teamRunId: builderRunId(work.id), teamDefinitionId: root_team.team_definition_id, teamDefinitionName: root_team.team_definition_name ?? '', workspaceRootPath: ROOT, summary: work.sentence,
      lastActivityAt, isActive: !work.offline, deleteLifecycle: 'READY', focusedAgentRunId: view.getFocusedAgentRunId(), rootTeam: { children } as unknown as TeamTreeNode['rootTeam'], members: children, executionRows: [],
    } as TeamTreeNode
    return { ...node, executionRows: buildRunHistoryTeamExecutionRows(node) }
  }
  const focusMember = (id: string, agentRunId: string) => { teamRuns.get(id)?.view.focusAgent(agentRunId) }
  const openBefore = ref<{ runId: string; type: 'agent' | 'team' } | null>(null)
  const targets = (): BuilderTarget[] => [
    ...agents.sharedAgentDefinitions.map((entry) => ({ kind: 'agent' as const, id: entry.id, name: entry.name })),
    ...teams.sharedAgentTeamDefinitions.map((entry) => ({ kind: 'team' as const, id: entry.id, name: entry.name })),
  ]
  const startWords = (text: string, more: WorkStart) => { const id = startWithWords(text, targets(), more); refresh(); return id }
  const startTarget = (target: BuilderTarget, text: string, more: WorkStart) => { const id = startWithTarget(target, text, more); refresh(); return id }
  /** The run view's own send and stop, for a run of the builder (plugins/00.prototype-state.client.ts). */
  const send = async (runId: string) => {
    const id = workIdOf(runId)
    const work = byId(id)
    if (!work) return
    // To the member whose conversation is open, as in every team.
    const reviewer = reviewerOf(id)
    const toReviewer = Boolean(reviewer) && teamRuns.get(id)!.view.getFocusedAgentRunId() === reviewer!.agentRunId
    const context = toReviewer ? reviewer!.agentContext : contextOf(work)
    const text = context.requirement.trim()
    const attached = [...context.contextFilePaths]
    if (!text) return
    context.requirement = ''
    context.contextFilePaths = []
    if (toReviewer) answerReviewer(id, text, attached)
    else answerWork(id, text, attached)
    refresh()
  }
  const stop = (runId: string) => { stopWork(workIdOf(runId)); refresh() }
  const remove = (id: string) => { deleteWork(id); contexts.delete(id); teamRuns.delete(id); useAgentContextsStore().runs.delete(builderRunId(id)); useAgentTeamContextsStore().removeTeamContext(builderRunId(id)); refresh() }

  /** With several builders: whom he talks to. */
  const chosenBuilder = ref('')
  const draft = ref<BuilderDraft>(newDraft()) as Ref<BuilderDraft>
  /** A new message starts empty; the settings stay. */
  const clearDraft = () => {
    const { config } = draft.value.context
    const next = { ...newDraft(), workspace: draft.value.workspace, projectId: draft.value.projectId, autoExecuteTools: draft.value.autoExecuteTools, members: draft.value.members }
    Object.assign(next.context.config, { runtimeKind: config.runtimeKind, llmModelIdentifier: config.llmModelIdentifier, llmConfig: config.llmConfig })
    draft.value = next
  }

  /** All he can improve; the app's own Daily Assistant is not his to change. */
  const subjects = computed<BuilderTarget[]>(() => [
    ...agents.sharedAgentDefinitions.filter((entry) => entry.id !== DEFAULT_CHAT_AGENT_DEFINITION_ID).map((entry) => ({ kind: 'agent' as const, id: entry.id, name: entry.name, description: entry.description })),
    ...teams.sharedAgentTeamDefinitions.map((entry) => ({ kind: 'team' as const, id: entry.id, name: entry.name, description: entry.description })),
  ].sort((a, b) => a.name.localeCompare(b.name)))
  /** On its way from the list to the field; `carrying` once the browser has its picture. */
  const dragged = ref<BuilderTarget | null>(null)
  const carrying = ref(false)
  /** The page puts the cursor into the field each time this changes. */
  const focusField = ref(0)
  const ideaInField = computed(() => (draft.value.idea && draft.value.context.requirement === draft.value.idea.whole ? draft.value.idea.key : null))
  /** The words that are his: all of the field without an idea nobody changed. */
  const ownWords = () => (ideaInField.value ? draft.value.idea!.own : draft.value.context.requirement)
  const writeIdea = (key: IdeaKey, text: string) => {
    const own = ownWords()
    const whole = own.trim() ? `${own.trimEnd()}\n${text}` : text
    draft.value.idea = { key, own, whole }
    draft.value.context.requirement = whole
    focusField.value += 1
  }
  /** Another agent or team, or none. An idea nobody changed was meant for the one before and goes; his own words stay. */
  const put = (subject: BuilderTarget | null, { focus = true } = {}) => {
    if (ideaInField.value && subject?.id !== draft.value.subject?.id) { draft.value.context.requirement = ownWords(); draft.value.idea = null }
    draft.value.subject = subject
    if (focus) focusField.value += 1
  }

  return { subjects, dragged, carrying, focusField, ideaInField, writeIdea, put, builders, canBuild, imported, updated, removed, packageMissing, packageOlder, chosenBuilder, draft, clearDraft, works, statusOf, treeOf, treeRowsOf, isWorking, refresh, byId, byRun, show, teamOf, focusMember, openBefore, startWords, startTarget, send, stop, remove, isBuilderRun, fileText }
})
