import { defineStore } from 'pinia'
import { computed, reactive, ref, watch } from 'vue'
import {
  AGENT_BUILDER, BUILDER_FOLDER, answer as answerWork, computersMade, createdSubjects, deleteWork, fileText, listWorks, setLanguage, setNode, signInComputer, signInPagesIn, startWithTarget, startWithWords, stopWork,
  type Builder, type BuilderTarget, type Work, type WorkPart, type WorkStart,
} from '~/prototype/builder/builderWorld.mjs'
import type { TabName } from '~/composables/useRightSideTabs'
import { createBuilderScreen } from '~/prototype/builder/builderScreen.mjs'
import { liveScreens } from '~/prototype/computers/computersWorld.mjs'
import { GetExtensions } from '~/graphql/queries/extensionsQueries'
import { localizationRuntime } from '~/localization/runtime/localizationRuntime'
import { boundNode, loadWorld } from '~/prototype/vault/vaultWorld'
import type { ExtensionList } from '~/types/extensions'
import { getApolloClient } from '~/utils/apolloClient'
import { firstDownload, useManagedComputersStore } from '~/stores/managedComputersStore'
import { useAgentActivityStore } from '~/stores/agentActivityStore'
import { useAgentContextsStore } from '~/stores/agentContextsStore'
import { useAgentDefinitionStore } from '~/stores/agentDefinitionStore'
import { useAgentTeamDefinitionStore } from '~/stores/agentTeamDefinitionStore'
import { useAgentPackagesStore } from '~/stores/agentPackagesStore'
import { useRunFileChangesStore } from '~/stores/runFileChangesStore'
import { useUpdateAutomationStore } from '~/stores/updateAutomationStore'
import { AgentContext } from '~/types/agent/AgentContext'
import { AgentRunState } from '~/types/agent/AgentRunState'
import { DEFAULT_AGENT_RUNTIME_KIND } from '~/types/agent/AgentRunConfig'
import type { AIMessage, Message, UserMessage } from '~/types/conversation'
import type { AIResponseSegment } from '~/types/segments'
import { BUILDER_RUN_PREFIX, isBuilderRun } from '~/utils/builderRuns'

export const builderRunId = (workId: string) => `${BUILDER_RUN_PREFIX}${workId}`
/** The agents and teams that can do the work here say so by their category (REQ-015, DEC-020). */
const BUILDER_CATEGORY = 'agent-builder'
/** Ours, of the package `autobyteus-agents`. */
const OURS = 'agent-package-creator'
const ROOT = BUILDER_FOLDER.replace(/\/[^/]+$/, '')

/** A run context of the app, as every conversation has one. */
export const builderContext = (runId: string, work: Pick<Work, 'builder' | 'model'> | null = null): AgentContext => {
  const now = new Date().toISOString()
  const agentDefinitionId = work?.builder?.id ?? OURS
  return reactive(new AgentContext({
    agentDefinitionId, agentDefinitionName: work?.builder?.name ?? AGENT_BUILDER.name, agentAvatarUrl: null,
    llmModelIdentifier: work?.model?.llmModelIdentifier || 'mock/claude', runtimeKind: (work?.model?.runtimeKind ?? DEFAULT_AGENT_RUNTIME_KIND) as typeof DEFAULT_AGENT_RUNTIME_KIND,
    workspaceId: 'workspace-prototype', workspaceMetadata: { workspaceId: 'workspace-prototype', workspaceRootPath: ROOT, displayName: 'prototype-workspace', kind: 'filesystem' },
    autoExecuteTools: true, isLocked: false, llmConfig: null,
  }, new AgentRunState(runId, { id: runId, messages: [], createdAt: now, updatedAt: now, agentDefinitionId }))) as AgentContext
}

const segmentOf = (part: WorkPart): AIResponseSegment => {
  if (part.type === 'text') return { type: 'text', content: part.text }
  if (part.type === 'request') return { type: 'user_request', action: part.action, description: part.description }
  const call = { invocationId: part.id, toolName: part.name, arguments: part.arguments, status: part.status, logs: [], result: part.result, error: null }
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

/** evaluations-927 (design): the conversations with the Agent Builder (prototype/builder/builderWorld.mjs), shown as runs of the app. */
export const useAgentBuilderStore = defineStore('agentBuilder', () => {
  const works = ref<Work[]>([])
  const contexts = new Map<string, AgentContext>()
  const revisions = new Map<string, string>()
  const agents = useAgentDefinitionStore()
  const teams = useAgentTeamDefinitionStore()
  const managed = useManagedComputersStore()
  const packages = useAgentPackagesStore()
  const activities = useAgentActivityStore()
  const files = useRunFileChangesStore()
  let timer: ReturnType<typeof setInterval> | null = null

  /** Seeds: `missing` has no builder until the package is added; `offline` lets the first try fail, `others` has another GitHub package already; `two` has a second builder. */
  const builderPackage = ref<'there' | 'missing' | 'adding' | 'failed'>(['missing', 'offline', 'others'].includes(seededPackage() ?? '') ? 'missing' : 'there')
  /** Who can do the work on this node, ours first. */
  const builders = computed<Builder[]>(() => [
    ...agents.sharedAgentDefinitions.map((entry) => ({ kind: 'agent' as const, entry })),
    ...teams.sharedAgentTeamDefinitions.map((entry) => ({ kind: 'team' as const, entry })),
  ].filter(({ entry }) => entry.category === BUILDER_CATEGORY)
    .map(({ kind, entry }) => ({ kind, id: entry.id, name: entry.name, description: entry.description }))
    .sort((a, b) => Number(b.id === OURS) - Number(a.id === OURS)))
  /** Until the lists were read, nothing is known to be missing. */
  const canBuild = computed(() => (agents.agentDefinitions.length ? builders.value.length > 0 : builderPackage.value === 'there'))
  const addPackage = async () => {
    if (builderPackage.value === 'adding' || canBuild.value) return
    builderPackage.value = 'adding'
    await new Promise((done) => setTimeout(done, 3000))
    if (seededPackage() === 'offline') { localStorage.setItem(PACKAGE_KEY, 'missing'); builderPackage.value = 'failed'; return }
    localStorage.setItem(PACKAGE_KEY, 'added')
    await useUpdateAutomationStore().setAutomatic('agent_package', true).catch(() => undefined)
    builderPackage.value = 'there'
    refresh()
  }
  const packaged: any[] = []
  /** The baseline's examples say only that they are synthetic; here the user chooses by what an agent does. */
  const WHAT: Record<string, string> = {
    'agent-writer': 'Writes release notes and short guides.', 'agent-researcher': 'Looks things up and sums them up.', 'team-product': 'Looks at a page and writes a review.',
  }
  const copyOf = (model: any, more: Record<string, unknown>) => ({ ...JSON.parse(JSON.stringify(model)), avatarUrl: null, role: '', category: null, skillNames: [], ...more })
  /** The package's agents come and go with the package. */
  const listBuilder = () => {
    const [model] = packages.agentPackages
    const name = seededPackage() === 'added' ? 'autobyteus-agents' : seededPackage() === 'others' ? 'field-notes-agents' : null
    if (model && name && !packages.agentPackages.some((entry) => entry.displayName === name)) {
      packages.agentPackages.push({
        ...model, packageId: `package-${name}`, displayName: name, path: `/synthetic/managed/${name}`, sourceKind: 'GITHUB_REPOSITORY',
        source: `https://github.com/${name === 'autobyteus-agents' ? 'AutoByteus' : 'example'}/${name}`, sharedAgentCount: 1, agentTeamCount: 1, applicationCount: 0, isDefault: false, isRemovable: true, updateInfo: { ...model.updateInfo, canReload: false },
      })
    }
    for (const entry of [...agents.agentDefinitions, ...teams.agentTeamDefinitions]) if (WHAT[entry.id]) entry.description = WHAT[entry.id]!
    const there = builderPackage.value === 'there'
    const at = agents.agentDefinitions.findIndex((entry) => entry.id === OURS)
    if (!there && at >= 0) packaged.push(...agents.agentDefinitions.splice(at, 1))
    if (there && packaged.length) agents.agentDefinitions.push(...packaged.splice(0))
    const ours = agents.agentDefinitions.find((entry) => entry.id === OURS)
    if (ours && ours.category !== BUILDER_CATEGORY) ours.category = BUILDER_CATEGORY
    if (ours && seededPackage() === 'two' && !agents.agentDefinitions.some((entry) => entry.id === 'agent-house-style')) {
      const description = 'Creates agents that follow the rules of our studio.'
      agents.agentDefinitions.push(copyOf(ours, { id: 'agent-house-style', name: 'House Style Builder', description, instructions: description, category: BUILDER_CATEGORY }))
    }
  }

  /** What was created here stands under Agents and Agent Teams like any other. */
  const listCreated = () => {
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

  /** What an evaluation needs from this node, as its own pages show it: Settings → Extensions and Settings → Key Vault. */
  const checkNode = async () => {
    const keyrings = loadWorld().nodes[boundNode()].keyrings as Record<string, { inUse: string | null } | undefined>
    setNode({
      download: managed.downloaded.autobyteus ? null : firstDownload('autobyteus', managed.downloaded.plain),
      keys: [...(keyrings.ANTHROPIC?.inUse ? ['Claude'] : []), ...(keyrings.OPENAI?.inUse ? ['ChatGPT'] : [])],
      packaged: packages.agentPackages.some((entry) => entry.displayName === 'field-notes-agents') ? { 'agent-researcher': 'field-notes-agents' } : {},
    })
    let context = 'desktop'
    try { context = localStorage.getItem('autobyteus.prototype.context') || 'desktop' } catch { /* default */ }
    // The plain browser window of the reference has no Extensions page: its node counts as having the engine.
    if (context !== 'desktop') {
      try {
        const { data } = await getApolloClient().query({ query: GetExtensions, variables: { refreshCatalog: false } })
        const item = (data.extensions as ExtensionList).extensions.find((entry) => entry.id === 'computer-engine')
        setNode({ engine: !item || item.state === 'notAvailableHere' ? 'notHere'
          : item.state === 'installing' || item.state === 'updating' ? 'busy'
            : item.state !== 'installed' ? 'missing' : item.enabled ? 'ready' : 'off' })
      } catch { setNode({ engine: 'notHere' }) }
    }
    refresh()
  }
  watch(localizationRuntime.resolvedLocale, (locale) => { setLanguage(locale === 'zh-CN' ? 'zh' : 'en'); if (works.value.length) refresh() }, { immediate: true })

  /** The two computers stand in the Computers tab and in Settings like any other he has; their screens take his clicks. */
  let pages = ''
  const showComputers = () => {
    const made = computersMade()
    if (!made.length) return
    managed.addMade(made.map(({ id, name }) => ({ id, name, kind: 'autobyteus', kept: true, forEvaluations: true, state: 'running', folders: [] })))
    for (const { id, number } of made) {
      if (!liveScreens.has(id)) liveScreens.set(id, createBuilderScreen(() => signInPagesIn(number), (account) => { signInComputer(number, account, 'mia@example.com'); refresh() }))
    }
    const now = JSON.stringify([signInPagesIn(1), signInPagesIn(2)])
    if (now !== pages) { pages = now; for (const { id } of made) liveScreens.get(id)?.redraw() }
  }

  /** Its tool calls stand in the Activity tab and its files in Artifacts, as for every run. */
  const showSteps = (work: Work) => {
    const runId = builderRunId(work.id)
    for (const line of work.log) for (const part of line.parts) {
      if (part.type !== 'tool') continue
      const known = activities.addToolActivity(runId, {
        kind: 'tool', activityId: part.id, invocationId: part.id, timestamp: new Date(line.at), toolName: part.name, type: part.path ? 'write_file' : 'tool_call',
        status: part.status, arguments: part.arguments, logs: [], result: part.result, error: null,
      })
      if (!known) { activities.updateToolActivityStatus(runId, part.id, part.status); if (part.result) activities.setToolActivityResult(runId, part.id, part.result) }
      if (part.path && !files.getArtifactsForRun(runId).some((entry) => entry.path === part.path)) {
        const at = new Date(line.at).toISOString()
        files.upsertFromLivePayload({ id: part.id, runId, path: part.path, type: 'file', status: 'available', sourceTool: 'write_file', sourceInvocationId: part.id, createdAt: at, updatedAt: at })
      }
    }
  }
  const contextOf = (work: Work) => {
    let context = contexts.get(work.id)
    if (!context) { context = builderContext(builderRunId(work.id), work); contexts.set(work.id, context) }
    return context
  }

  const refresh = () => {
    works.value = listWorks()
    showComputers()
    listCreated()
    for (const work of works.value) {
      const context = contextOf(work)
      const revision = work.log.map((line) => line.parts.map((part) => (part.type === 'tool' ? `${part.id}:${part.status}` : part.type)).join()).join(';')
      if (revisions.get(work.id) !== revision) {
        revisions.set(work.id, revision)
        context.state.conversation.messages = messagesOf(work)
        context.state.markEventMonitorPresentationChanged()
        showSteps(work)
      }
      context.state.currentStatus = (work.state === 'working' ? 'running' : work.offline ? 'offline' : 'idle') as typeof context.state.currentStatus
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
  /** The right panel as he left it, for each conversation with computers. */
  const panels = new Map<string, { tab: TabName; open: boolean }>()
  const openBefore = ref<{ runId: string; type: 'agent' | 'team' } | null>(null)
  const needsAnswer = computed(() => works.value.some((work) => work.state === 'needsAnswer'))
  const targets = (): BuilderTarget[] => [
    ...agents.sharedAgentDefinitions.map((entry) => ({ kind: 'agent' as const, id: entry.id, name: entry.name })),
    ...teams.sharedAgentTeamDefinitions.map((entry) => ({ kind: 'team' as const, id: entry.id, name: entry.name })),
  ]
  const startWords = (text: string, more: WorkStart) => { const id = startWithWords(text, targets(), more); refresh(); return id }
  const startTarget = async (target: BuilderTarget, text: string, more: WorkStart) => { await checkNode(); const id = startWithTarget(target, text, more); refresh(); return id }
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
    await checkNode()
    answerWork(id, text, targets(), attached)
    refresh()
  }
  const stop = (runId: string) => { stopWork(runId.slice(BUILDER_RUN_PREFIX.length)); refresh() }
  const remove = (id: string) => { deleteWork(id); contexts.delete(id); useAgentContextsStore().runs.delete(builderRunId(id)); refresh() }

  return { builderPackage, builders, canBuild, addPackage, works, needsAnswer, refresh, checkNode, byId, show, panels, openBefore, startWords, startTarget, send, stop, remove, isBuilderRun, fileText }
})
