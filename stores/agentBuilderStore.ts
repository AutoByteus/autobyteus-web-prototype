import { defineStore } from 'pinia'
import { computed, reactive, ref, watch } from 'vue'
import {
  answer as answerWork, createdSubjects, deleteWork, listWorks, startWithTarget, startWithWords, stopWork,
  type BuilderTarget, type Work,
} from '~/prototype/builder/builderWorld.mjs'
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
    if (line.card) segments.push({ type: 'builder', part: 'card', workId: work.id, lineId: line.id })
    if (line.choices.length) segments.push({ type: 'builder', part: 'choices', workId: work.id, lineId: line.id })
  }
  return messages
}

/** evaluations-927 (design, round 3): the pieces of work with the Agent Builder (prototype/builder/builderWorld.mjs). */
export const useAgentBuilderStore = defineStore('agentBuilder', () => {
  const works = ref<Work[]>([])
  const contexts = new Map<string, AgentContext>()
  const revisions = new Map<string, string>()
  const agents = useAgentDefinitionStore()
  const teams = useAgentTeamDefinitionStore()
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
    if (!context) { context = builderContext(runIdOf(work.id), work.builder.name); contexts.set(work.id, context) }
    return context
  }
  const refresh = () => {
    works.value = listWorks()
    listCreated()
    for (const work of works.value) {
      const context = contextOf(work)
      const revision = work.log.map((line) => `${line.id}:${line.choices.length}`).join()
      if (revisions.get(work.id) !== revision) { revisions.set(work.id, revision); context.state.conversation.messages = messagesOf(work); context.state.markEventMonitorPresentationChanged() }
      context.state.currentStatus = (work.state === 'working' || work.state === 'waitsForComputer' ? 'running' : 'idle') as typeof context.state.currentStatus
    }
    const active = works.value.some((work) => work.state === 'working' || work.state === 'waitsForComputer')
    if (active && !timer) timer = setInterval(refresh, 500)
    if (!active && timer) { clearInterval(timer); timer = null }
  }

  const byId = (id: string) => works.value.find((work) => work.id === id) ?? null
  const needsAnswer = computed(() => works.value.some((work) => work.state === 'needsAnswer'))
  const targets = (): BuilderTarget[] => [
    ...agents.sharedAgentDefinitions.map((entry) => ({ kind: 'agent' as const, id: entry.id, name: entry.name })),
    ...teams.sharedAgentTeamDefinitions.map((entry) => ({ kind: 'team' as const, id: entry.id, name: entry.name })),
  ]
  const startWords = (text: string, builder: BuilderTarget) => { const id = startWithWords(text, targets(), builder); refresh(); return id }
  const startTarget = (target: BuilderTarget, builder: BuilderTarget) => { const id = startWithTarget(target, builder); refresh(); return id }
  const answer = (id: string, text: string) => { answerWork(id, text); refresh() }
  const stop = (id: string) => { stopWork(id); refresh() }
  const remove = (id: string) => { deleteWork(id); contexts.delete(id); refresh() }

  return { works, needsAnswer, refresh, byId, contextOf, startWords, startTarget, answer, stop, remove }
})
