import { defineStore } from 'pinia'
import { computed, reactive, ref, watch, type Ref } from 'vue'
import {
  AGENT_BUILDER, BUILDER_FOLDER, PACKAGED, answer as answerWork, createdSubjects, deleteWork, fileText, listWorks, setLanguage, startWithTarget, startWithWords, stopWork,
  type Builder, type BuilderTarget, type Work, type WorkPart, type WorkStart,
} from '~/prototype/builder/builderWorld.mjs'
import { localizationRuntime } from '~/localization/runtime/localizationRuntime'
import { useAgentActivityStore } from '~/stores/agentActivityStore'
import { useAgentContextsStore } from '~/stores/agentContextsStore'
import { useAgentDefinitionStore } from '~/stores/agentDefinitionStore'
import { useAgentTeamDefinitionStore } from '~/stores/agentTeamDefinitionStore'
import { useAgentPackagesStore } from '~/stores/agentPackagesStore'
import { useRunFileChangesStore } from '~/stores/runFileChangesStore'
import { useWorkspaceStore } from '~/stores/workspace'
import { AgentContext } from '~/types/agent/AgentContext'
import { AgentRunState } from '~/types/agent/AgentRunState'
import { AgentStatus } from '~/types/agent/AgentStatus'
import type { RunWorkspaceChoice } from '~/types/runSettings/RunWorkspaceChoice'
import type { AIMessage, Message, UserMessage } from '~/types/conversation'
import type { AIResponseSegment } from '~/types/segments'
import { TEMP_WORKSPACE_ID } from '~/utils/chat/chatDefaults'
import { BUILDER_RUN_PREFIX, isBuilderRun } from '~/utils/builderRuns'

export const builderRunId = (workId: string) => `${BUILDER_RUN_PREFIX}${workId}`
/** The agents and teams that can do the work here say so by their category (REQ-015, DEC-020). */
const BUILDER_CATEGORY = 'agent-builder'
/** Ours, of the package `autobyteus-agents`. */
const OURS = 'agent-package-creator'
export const BUILDER_PACKAGE_URL = 'https://github.com/AutoByteus/autobyteus-agents'
const ROOT = BUILDER_FOLDER.replace(/\/[^/]+$/, '')

/** A run context of the app, as every conversation has one. */
export const builderContext = (runId: string, work: Pick<Work, 'builder' | 'model'> | null = null): AgentContext => {
  const now = new Date().toISOString()
  const agentDefinitionId = work?.builder?.id ?? OURS
  return reactive(new AgentContext({
    agentDefinitionId, agentDefinitionName: work?.builder?.name ?? AGENT_BUILDER.name, agentAvatarUrl: null,
    llmModelIdentifier: work?.model?.llmModelIdentifier || 'claude-sonnet-4.5', runtimeKind: work?.model?.runtimeKind ?? 'claude_agent_sdk',
    workspaceId: 'workspace-prototype', workspaceMetadata: { workspaceId: 'workspace-prototype', workspaceRootPath: ROOT, displayName: 'prototype-workspace', kind: 'filesystem' },
    autoExecuteTools: true, isLocked: false, llmConfig: null,
  }, new AgentRunState(runId, { id: runId, messages: [], createdAt: now, updatedAt: now, agentDefinitionId }))) as AgentContext
}

const segmentOf = (part: WorkPart): AIResponseSegment => {
  if (part.type === 'text') return { type: 'text', content: part.text }
  const call = { invocationId: part.id, toolName: part.name, arguments: part.arguments, status: part.status, logs: [], result: part.result, error: null }
  if (part.type === 'command') return { type: 'terminal_command', ...call, command: String(part.arguments.command ?? ''), description: '' }
  return part.path ? { type: 'write_file', ...call, path: part.path, originalContent: String(part.arguments.content ?? ''), language: '' } : { type: 'tool_call', ...call }
}
/** What the builder wrote without a word from the user in between is one message, as in every chat. */
const messagesOf = (work: Work): Message[] => {
  const messages: (UserMessage | AIMessage)[] = []
  for (const line of work.log) {
    if (line.from === 'user') { messages.push({ type: 'user', text: line.parts[0]?.type === 'text' ? line.parts[0].text : '', timestamp: new Date(line.at), messageId: line.id, contextFilePaths: line.files } as UserMessage); continue }
    let last = messages.at(-1)
    if (last?.type !== 'ai') { last = { type: 'ai', text: '', segments: [], isComplete: true, timestamp: new Date(line.at) } as AIMessage; messages.push(last) }
    (last as AIMessage).segments.push(...line.parts.map(segmentOf))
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
  workspace: RunWorkspaceChoice
  projectId: string | null
  autoExecuteTools: boolean
}
let drafts = 0
const newDraft = (): BuilderDraft => {
  const id = `temp-agent-builder-${++drafts}`
  const context = builderContext(id)
  Object.assign(context.config, { runtimeKind: '', llmModelIdentifier: '' })
  return { id, subject: null, context, workspace: { kind: 'existing', workspaceId: useWorkspaceStore().tempWorkspaceId ?? TEMP_WORKSPACE_ID }, projectId: null, autoExecuteTools: true }
}

/** evaluations-927 (design): the conversations with the Agent Builder (prototype/builder/builderWorld.mjs), shown as runs of the app. */
export const useAgentBuilderStore = defineStore('agentBuilder', () => {
  const works = ref<Work[]>([])
  const contexts = new Map<string, AgentContext>()
  const revisions = new Map<string, string>()
  const agents = useAgentDefinitionStore()
  const teams = useAgentTeamDefinitionStore()
  const packages = useAgentPackagesStore()
  const activities = useAgentActivityStore()
  const files = useRunFileChangesStore()
  let timer: ReturnType<typeof setInterval> | null = null

  /** Seeds: `missing` has no builder until the user imported the package in Settings; `two` has a second builder. */
  const packageThere = ref(seededPackage() !== 'missing')
  /** Who can do the work on this node, ours first. */
  const builders = computed<Builder[]>(() => [
    ...agents.sharedAgentDefinitions.map((entry) => ({ kind: 'agent' as const, entry })),
    ...teams.sharedAgentTeamDefinitions.map((entry) => ({ kind: 'team' as const, entry })),
  ].filter(({ entry }) => entry.category === BUILDER_CATEGORY)
    .map(({ kind, entry }) => ({ kind, id: entry.id, name: entry.name, description: entry.description }))
    .sort((a, b) => Number(b.id === OURS) - Number(a.id === OURS)))
  /** Until the lists were read, nothing is known to be missing. */
  const canBuild = computed(() => (agents.agentDefinitions.length ? builders.value.length > 0 : packageThere.value))
  /** Settings → Agent Packages imported our package (utils/apolloClient.ts). */
  const imported = () => { localStorage.setItem(PACKAGE_KEY, 'added'); packageThere.value = true; refresh(); return JSON.parse(JSON.stringify(packages.agentPackages)) }
  const packaged: any[] = []
  /** The baseline's examples say only that they are synthetic; here the user chooses by what an agent does. */
  const WHAT: Record<string, string> = {
    'agent-writer': 'Writes release notes and short guides.', 'agent-researcher': 'Looks things up and sums them up.', 'team-product': 'Looks at a page and writes a review.',
  }
  const copyOf = (model: any, more: Record<string, unknown>) => ({ ...JSON.parse(JSON.stringify(model)), avatarUrl: null, role: '', category: null, skillNames: [], ...more })
  /** The package's agents come and go with the package. */
  const listBuilder = () => {
    const [model] = packages.agentPackages
    if (model && seededPackage() === 'added' && !packages.agentPackages.some((entry) => entry.source === BUILDER_PACKAGE_URL)) {
      packages.agentPackages.push({
        ...model, packageId: 'package-autobyteus-agents', displayName: 'autobyteus-agents', path: '/synthetic/managed/autobyteus-agents', sourceKind: 'GITHUB_REPOSITORY',
        source: BUILDER_PACKAGE_URL, sharedAgentCount: 21, teamLocalAgentCount: 14, agentTeamCount: 8, applicationCount: 0, isDefault: false, isRemovable: true,
        updateInfo: { ...model.updateInfo, status: 'UP_TO_DATE', canCheck: true, canReload: false, message: 'Up to date.' }, autoRefresh: null,
      })
    }
    for (const entry of [...agents.agentDefinitions, ...teams.agentTeamDefinitions]) if (WHAT[entry.id]) entry.description = WHAT[entry.id]!
    // A copy of the example team; its picture is not its own.
    for (const entry of teams.agentTeamDefinitions) if (entry.name === 'Video Team' && entry.avatarUrl) entry.avatarUrl = null
    if (!packageThere.value) for (const id of [OURS, ...Object.keys(PACKAGED)]) { const at = agents.agentDefinitions.findIndex((entry) => entry.id === id); if (at >= 0) packaged.push(...agents.agentDefinitions.splice(at, 1)) }
    if (packageThere.value) for (const entry of packaged.splice(0)) if (!agents.agentDefinitions.some((other) => other.id === entry.id)) agents.agentDefinitions.push(entry)
    const ours = agents.agentDefinitions.find((entry) => entry.id === OURS)
    if (ours && ours.category !== BUILDER_CATEGORY) ours.category = BUILDER_CATEGORY
    if (ours && seededPackage() === 'two' && !agents.agentDefinitions.some((entry) => entry.id === 'agent-house-style')) {
      const description = 'Creates agents that follow the rules of our studio.'
      agents.agentDefinitions.push(copyOf(ours, { id: 'agent-house-style', name: 'House Style Builder', description, instructions: description, category: BUILDER_CATEGORY }))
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
      copy.nodes?.forEach((node: any, index: number) => { node.memberName = subject.members?.[index] ?? node.memberName })
      if (subject.kind === 'team') copy.coordinatorMemberName = subject.members?.[0] ?? copy.coordinatorMemberName
      list.push(copy)
    }
  }
  // Also when a list is read again with the same length: its entries are new ones then.
  watch([() => agents.agentDefinitions, () => teams.agentTeamDefinitions, () => agents.agentDefinitions.length, () => teams.agentTeamDefinitions.length, () => packages.agentPackages.length], listCreated, { flush: 'sync' })

  watch(localizationRuntime.resolvedLocale, (locale) => { setLanguage(locale === 'zh-CN' ? 'zh' : 'en'); if (works.value.length) refresh() }, { immediate: true })

  /** Its tool calls stand in the Activity tab and its files in Artifacts, as for every run. */
  const showSteps = (work: Work) => {
    const runId = builderRunId(work.id)
    for (const line of work.log) for (const part of line.parts) {
      if (part.type === 'text') continue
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
    if (!context) { context = builderContext(builderRunId(work.id), work); contexts.set(work.id, context) }
    return context
  }

  const refresh = () => {
    works.value = listWorks()
    listCreated()
    for (const work of works.value) {
      const context = contextOf(work)
      const revision = work.log.map((line) => line.parts.map((part) => (part.type === 'text' ? part.type : `${part.id}:${part.status}`)).join()).join(';')
      if (revisions.get(work.id) !== revision) {
        revisions.set(work.id, revision)
        context.state.conversation.messages = messagesOf(work)
        context.state.markEventMonitorPresentationChanged()
        showSteps(work)
      }
      context.state.currentStatus = statusOf(work)
    }
    const active = works.value.some((work) => work.state === 'working')
    if (active && !timer) timer = setInterval(refresh, 500)
    if (!active && timer) { clearInterval(timer); timer = null }
  }

  const byId = (id: string) => works.value.find((work) => work.id === id) ?? null
  /** The conversation becomes the run the app's run view shows. */
  const show = (id: string) => {
    const work = byId(id)
    if (work) { useAgentContextsStore().runs.set(builderRunId(id), contextOf(work)); showSteps(work) }
    return Boolean(work)
  }
  const openBefore = ref<{ runId: string; type: 'agent' | 'team' } | null>(null)
  const targets = (): BuilderTarget[] => [
    ...agents.sharedAgentDefinitions.map((entry) => ({ kind: 'agent' as const, id: entry.id, name: entry.name })),
    ...teams.sharedAgentTeamDefinitions.map((entry) => ({ kind: 'team' as const, id: entry.id, name: entry.name })),
  ]
  const startWords = (text: string, more: WorkStart) => { const id = startWithWords(text, targets(), more); refresh(); return id }
  const startTarget = (target: BuilderTarget, text: string, more: WorkStart) => { const id = startWithTarget(target, text, more); refresh(); return id }
  /** The run view's own send and stop, for a run of the builder (plugins/00.prototype-state.client.ts). */
  const send = async (runId: string) => {
    const id = runId.slice(BUILDER_RUN_PREFIX.length)
    const work = byId(id)
    if (!work) return
    const context = contextOf(work)
    const text = context.requirement.trim()
    const attached = [...context.contextFilePaths]
    if (!text) return
    context.requirement = ''
    context.contextFilePaths = []
    answerWork(id, text, attached)
    refresh()
  }
  const stop = (runId: string) => { stopWork(runId.slice(BUILDER_RUN_PREFIX.length)); refresh() }
  const remove = (id: string) => { deleteWork(id); contexts.delete(id); useAgentContextsStore().runs.delete(builderRunId(id)); refresh() }

  /** With several builders: whom he talks to. */
  const chosenBuilder = ref('')
  const draft = ref<BuilderDraft>(newDraft()) as Ref<BuilderDraft>
  /** A new message starts empty; the settings stay. */
  const clearDraft = () => {
    const { config } = draft.value.context
    const next = { ...newDraft(), workspace: draft.value.workspace, projectId: draft.value.projectId, autoExecuteTools: draft.value.autoExecuteTools }
    Object.assign(next.context.config, { runtimeKind: config.runtimeKind, llmModelIdentifier: config.llmModelIdentifier, llmConfig: config.llmConfig })
    draft.value = next
  }

  return { builders, canBuild, imported, chosenBuilder, draft, clearDraft, works, statusOf, refresh, byId, show, openBefore, startWords, startTarget, send, stop, remove, isBuilderRun, fileText }
})
