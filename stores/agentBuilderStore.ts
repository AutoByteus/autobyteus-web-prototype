import { defineStore } from 'pinia'
import { computed, reactive, ref, watch } from 'vue'
import {
  AGENT_BUILDER, answer as answerWork, computersNow, createdSubjects, deleteWork, listWorks, setLanguage, setNode, signInComputer, signInPagesIn, startWithTarget, startWithWords, stopWork,
  type BuilderTarget, type ComputersNow, type Work,
} from '~/prototype/builder/builderWorld.mjs'
import { createBuilderScreen } from '~/prototype/builder/builderScreen.mjs'
import { liveScreens } from '~/prototype/computers/computersWorld.mjs'
import { useComputerFocus } from '~/composables/useComputerFocus'
import { GetExtensions } from '~/graphql/queries/extensionsQueries'
import { localizationRuntime } from '~/localization/runtime/localizationRuntime'
import { boundNode, loadWorld } from '~/prototype/vault/vaultWorld'
import type { ExtensionList } from '~/types/extensions'
import { getApolloClient } from '~/utils/apolloClient'
import { firstDownload, useManagedComputersStore } from '~/stores/managedComputersStore'
import { useAgentDefinitionStore } from '~/stores/agentDefinitionStore'
import { useAgentTeamDefinitionStore } from '~/stores/agentTeamDefinitionStore'
import { AgentContext } from '~/types/agent/AgentContext'
import { AgentRunState } from '~/types/agent/AgentRunState'
import { DEFAULT_AGENT_RUNTIME_KIND } from '~/types/agent/AgentRunConfig'
import type { AIMessage, Message, UserMessage } from '~/types/conversation'
import type { AIResponseSegment } from '~/types/segments'

const runIdOf = (id: string) => `builder-${id}`

/** A context of the app's conversation parts, in no run list: a piece of work lives only here (REQ-010). */
export const builderContext = (runId: string, name: string): AgentContext => {
  const now = new Date().toISOString()
  return reactive(new AgentContext({
    agentDefinitionId: 'autobyteus-agent-builder', agentDefinitionName: name, agentAvatarUrl: null, llmModelIdentifier: '', runtimeKind: DEFAULT_AGENT_RUNTIME_KIND,
    workspaceId: null, workspaceMetadata: null, autoExecuteTools: true, isLocked: false, llmConfig: null,
  }, new AgentRunState(runId, { id: runId, messages: [], createdAt: now, updatedAt: now, agentDefinitionId: 'autobyteus-agent-builder' }))) as AgentContext
}

/** What the builder wrote without a word from the user in between is one message, as in every chat. */
const messagesOf = (work: Work): Message[] => {
  const messages: (UserMessage | AIMessage)[] = []
  for (const line of work.log) {
    if (line.from === 'user') { messages.push({ type: 'user', text: line.text ?? '', timestamp: new Date(line.at), messageId: line.id } as UserMessage); continue }
    let last = messages.at(-1)
    if (last?.type !== 'ai') { last = { type: 'ai', text: '', segments: [], isComplete: true, timestamp: new Date(line.at) } as AIMessage; messages.push(last) }
    const segments: AIResponseSegment[] = (last as AIMessage).segments
    if (line.text) segments.push({ type: 'text', content: line.text })
    if (line.card?.type === 'tool') segments.push({
      type: 'tool_call', invocationId: line.id, toolName: 'create_computer', arguments: { name: line.card.name }, status: line.card.status, logs: [],
      result: line.card.status === 'success' ? { computerId: line.card.computerId } : null, error: null,
    })
    else if (line.card) segments.push({ type: 'builder', part: 'card', workId: work.id, lineId: line.id })
    if (line.choices.length) segments.push({ type: 'builder', part: 'choices', workId: work.id, lineId: line.id })
  }
  return messages
}

/** evaluations-927 (design, round 3): the pieces of work with the Agent Builder (prototype/builder/builderWorld.mjs). */
export const useAgentBuilderStore = defineStore('agentBuilder', () => {
  const works = ref<Work[]>([])
  const computers = ref<ComputersNow | null>(null)
  const contexts = new Map<string, AgentContext>()
  const revisions = new Map<string, string>()
  const heights = new Map<string, string>()
  const agents = useAgentDefinitionStore()
  const teams = useAgentTeamDefinitionStore()
  const managed = useManagedComputersStore()
  let timer: ReturnType<typeof setInterval> | null = null

  /** What was created here stands under Agents and Agent Teams like any other. */
  const listCreated = () => {
    for (const subject of createdSubjects()) {
      const list: any[] = subject.kind === 'team' ? teams.agentTeamDefinitions : agents.agentDefinitions
      const model = list.find((entry) => entry.id === (subject.kind === 'team' ? 'team-product' : 'agent-writer'))
      if (!model || list.some((entry) => entry.id === subject.id)) continue
      const copy = JSON.parse(JSON.stringify(model))
      copy.nodes?.forEach((node: any, index: number) => { node.memberName = subject.members[index] ?? node.memberName })
      list.push({ ...copy, id: subject.id, name: subject.name, description: subject.description ?? '', avatarUrl: null, role: '', category: null, instructions: subject.description ?? '', skillNames: [] })
    }
  }
  watch([() => agents.agentDefinitions.length, () => teams.agentTeamDefinitions.length], listCreated)

  const contextOf = (work: Work) => {
    let context = contexts.get(work.id)
    if (!context) { context = builderContext(runIdOf(work.id), AGENT_BUILDER.name); contexts.set(work.id, context) }
    return context
  }
  /** What an evaluation needs from this node, as its own pages show it: Settings → Extensions and Settings → Key Vault. */
  const checkNode = async () => {
    const keyrings = loadWorld().nodes[boundNode()].keyrings as Record<string, { inUse: string | null } | undefined>
    setNode({ download: managed.downloaded.autobyteus ? null : firstDownload('autobyteus', managed.downloaded.plain), keys: [...(keyrings.ANTHROPIC?.inUse ? ['Claude'] : []), ...(keyrings.OPENAI?.inUse ? ['ChatGPT'] : [])] })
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
    if (!computers.value?.there) return
    managed.addMade(computers.value.computers.map(({ id, name }) => ({ id, name, kind: 'autobyteus', kept: true, forEvaluations: true, state: 'running', folders: [] })))
    for (const { id, number } of computers.value.computers) {
      if (!liveScreens.has(id)) liveScreens.set(id, createBuilderScreen(() => signInPagesIn(number), (account) => { signInComputer(number, account, 'mia@example.com'); refresh() }))
    }
    const now = JSON.stringify([signInPagesIn(1), signInPagesIn(2)])
    if (now !== pages) { pages = now; for (const { id } of computers.value.computers) liveScreens.get(id)?.redraw() }
  }

  const refresh = () => {
    works.value = listWorks()
    computers.value = computersNow()
    showComputers()
    listCreated()
    for (const work of works.value) {
      const context = contextOf(work)
      const revision = work.log.map((line) => `${line.id}:${line.choices.length}:${line.card?.type === 'tool' ? line.card.status : ''}`).join()
      if (revisions.get(work.id) !== revision) { revisions.set(work.id, revision); context.state.conversation.messages = messagesOf(work); context.state.markEventMonitorPresentationChanged() }
      // A card that grows keeps the end of the conversation in view, as a message that grows does.
      const last = work.log.at(-1)?.card
      const height = last?.type === 'test' ? last.state : ''
      if (heights.get(work.id) !== height) { heights.set(work.id, height); context.state.markEventMonitorPresentationChanged() }
      context.state.currentStatus = (work.state === 'working' || work.state === 'waitsForComputer' ? 'running' : 'idle') as typeof context.state.currentStatus
    }
    const active = works.value.some((work) => work.state === 'working' || work.state === 'waitsForComputer')
    if (active && !timer) timer = setInterval(refresh, 500)
    if (!active && timer) { clearInterval(timer); timer = null }
  }

  /** One way to a screen, as from a chat: the Computers tab beside the conversation. The page's shell opens it. */
  const { openComputer } = useComputerFocus()
  const openScreen = (number: number) => { const computer = computers.value?.computers[number - 1]; if (computer) void openComputer(computer.id, () => undefined) }

  const byId = (id: string) => works.value.find((work) => work.id === id) ?? null
  const needsAnswer = computed(() => works.value.some((work) => work.state === 'needsAnswer'))
  const targets = (): BuilderTarget[] => [
    ...agents.sharedAgentDefinitions.map((entry) => ({ kind: 'agent' as const, id: entry.id, name: entry.name })),
    ...teams.sharedAgentTeamDefinitions.map((entry) => ({ kind: 'team' as const, id: entry.id, name: entry.name })),
  ]
  const startWords = (text: string) => { const id = startWithWords(text, targets()); refresh(); return id }
  const startTarget = (target: BuilderTarget) => { const id = startWithTarget(target); refresh(); return id }
  const answer = (id: string, text: string) => { answerWork(id, text, targets()); refresh() }
  const stop = (id: string) => { stopWork(id); refresh() }
  const remove = (id: string) => { deleteWork(id); contexts.delete(id); refresh() }


  return { works, computers, needsAnswer, refresh, checkNode, openScreen, byId, contextOf, startWords, startTarget, answer, stop, remove }
})
