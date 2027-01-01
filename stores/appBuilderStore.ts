import { defineStore } from 'pinia'
import { computed, reactive, ref, watch, type Ref } from 'vue'
import {
  APP_BUILDER, answer, deleteWork, listApps, listWorks, setLanguage, startWork, stopWork,
  type AppWork, type AppWorkLine, type AppWorkStart, type BuiltApp,
} from '~/prototype/appBuilder/appBuilderWorld.mjs'
import type { Builder } from '~/prototype/builder/builderWorld.mjs'
import { localizationRuntime } from '~/localization/runtime/localizationRuntime'
import { useAgentActivityStore } from '~/stores/agentActivityStore'
import { builderContext, useAgentBuilderStore, type BuilderDraft } from '~/stores/agentBuilderStore'
import { useAgentContextsStore } from '~/stores/agentContextsStore'
import { useAgentDefinitionStore } from '~/stores/agentDefinitionStore'
import { useAgentTeamDefinitionStore } from '~/stores/agentTeamDefinitionStore'
import { useApplicationStore } from '~/stores/applicationStore'
import { useWorkspaceStore } from '~/stores/workspace'
import type { AgentContext } from '~/types/agent/AgentContext'
import { AgentStatus } from '~/types/agent/AgentStatus'
import type { AIMessage, Message, UserMessage } from '~/types/conversation'
import type { AIResponseSegment } from '~/types/segments'
import type { AppIdeaKey } from '~/utils/appBuilderIdeas'
import { APP_BUILDER_RUN_PREFIX } from '~/utils/builderRuns'
import { TEMP_WORKSPACE_ID } from '~/utils/chat/chatDefaults'

export const appBuilderRunId = (workId: string) => `${APP_BUILDER_RUN_PREFIX}${workId}`
const workIdOf = (runId: string) => runId.slice(APP_BUILDER_RUN_PREFIX.length)
/** The agents and teams that can do the work here say so by their category, as for the Agent Builder. */
const BUILDER_CATEGORY = 'app-builder'

const segmentOf = ({ part }: AppWorkLine): AIResponseSegment => {
  if (part.type === 'text') return { type: 'text', content: part.text }
  const call = { invocationId: part.id, toolName: part.name, arguments: part.arguments, status: part.status, logs: [], result: part.status === 'error' ? null : part.result, error: part.status === 'error' ? String(part.result) : null }
  return part.type === 'command' ? { type: 'terminal_command', ...call, command: String(part.arguments.command ?? ''), description: '' } : { type: 'tool_call', ...call }
}
/** What the App Builder wrote without a word from the user in between is one message, as in every chat. */
const messagesOf = (work: AppWork): Message[] => {
  const messages: (UserMessage | AIMessage)[] = []
  for (const line of work.log) {
    if (line.from === 'user') { messages.push({ type: 'user', text: line.part.type === 'text' ? line.part.text : '', timestamp: new Date(line.at), messageId: line.id, contextFilePaths: line.files } as UserMessage); continue }
    let last = messages.at(-1)
    if (last?.type !== 'ai') { last = { type: 'ai', text: '', segments: [], isComplete: true, timestamp: new Date(line.at) } as AIMessage; messages.push(last) }
    ;(last as AIMessage).segments.push(segmentOf(line))
  }
  return messages
}

/** What the message field holds until it is sent; it is still there when he comes back from another page. */
export interface AppBuilderDraft extends Pick<BuilderDraft, 'id' | 'context' | 'workspace' | 'projectId' | 'autoExecuteTools'> {
  /** The app he put into the field. */
  subject: BuiltApp | null
  /** The sentence he clicked, below his own words if there were any. As long as the field holds exactly `whole`, it is not his yet. */
  idea: { key: AppIdeaKey; own: string; whole: string } | null
}
let drafts = 0
const newDraft = (): AppBuilderDraft => {
  const id = `temp-app-builder-${++drafts}`
  const context = builderContext(id)
  Object.assign(context.config, { agentDefinitionId: APP_BUILDER.id, agentDefinitionName: APP_BUILDER.name, runtimeKind: '', llmModelIdentifier: '' })
  return { id, subject: null, context, idea: null, workspace: { kind: 'existing', workspaceId: useWorkspaceStore().tempWorkspaceId ?? TEMP_WORKSPACE_ID }, projectId: null, autoExecuteTools: true }
}

/** autobyteus-1083 (design): the conversations with the App Builder and the apps it built (prototype/appBuilder/appBuilderWorld.mjs). */
export const useAppBuilderStore = defineStore('appBuilder', () => {
  const works = ref<AppWork[]>([])
  const apps = ref<BuiltApp[]>([])
  const contexts = new Map<string, AgentContext>()
  const revisions = new Map<string, number>()
  const agents = useAgentDefinitionStore()
  const teams = useAgentTeamDefinitionStore()
  const agentBuilder = useAgentBuilderStore()
  const activities = useAgentActivityStore()
  let timer: ReturnType<typeof setInterval> | null = null

  const builders = computed<Builder[]>(() => [
    ...agents.sharedAgentDefinitions.map((entry) => ({ kind: 'agent' as const, entry })),
    ...teams.sharedAgentTeamDefinitions.map((entry) => ({ kind: 'team' as const, entry })),
  ].filter(({ entry }) => entry.category === BUILDER_CATEGORY)
    .map(({ kind, entry }) => ({ kind, id: entry.id, name: entry.name, description: entry.description }))
    .sort((a, b) => Number(b.id === APP_BUILDER.id) - Number(a.id === APP_BUILDER.id)))
  /** Until the lists were read, nothing is known to be missing. */
  const canBuild = computed(() => (agents.agentDefinitions.length && teams.agentTeamDefinitions.length ? builders.value.length > 0 : !agentBuilder.packageMissing && !agentBuilder.packageOlder))

  const statusOf = (work: AppWork) => (work.writing ? AgentStatus.Running : work.offline ? AgentStatus.Offline : AgentStatus.Idle)
  /** Its row: the highest state of the App Builder and of the team it gave a part to. */
  const rowStatusOf = (work: AppWork) => (work.working ? AgentStatus.Running : statusOf(work))
  const contextOf = (work: AppWork) => {
    let context = contexts.get(work.id)
    if (!context) {
      context = reactive(builderContext(appBuilderRunId(work.id), { builder: work.builder ?? { ...APP_BUILDER, description: '' }, model: work.model })) as AgentContext
      context.config.agentAvatarUrl = agents.getAgentDefinitionById(APP_BUILDER.id)?.avatarUrl ?? null
      contexts.set(work.id, context)
    }
    return context
  }
  /** Its tool calls stand in the Activity tab, as for every run. */
  const showSteps = (work: AppWork) => {
    for (const { at, part } of work.log) {
      if (part.type === 'text') continue
      activities.addToolActivity(appBuilderRunId(work.id), {
        kind: 'tool', activityId: part.id, invocationId: part.id, timestamp: new Date(at), toolName: part.name, type: part.type === 'command' ? 'terminal_command' : 'tool_call',
        status: part.status, arguments: part.arguments, logs: [], result: part.status === 'error' ? null : part.result, error: part.status === 'error' ? String(part.result) : null,
      })
    }
  }
  const refresh = () => {
    works.value = listWorks()
    const before = apps.value.map((app) => app.id).join()
    apps.value = listApps().sort((a, b) => a.name.localeCompare(b.name))
    // An app that is new on the node, or gone, is so under Applications too.
    if (before !== apps.value.map((app) => app.id).join() && before) void useApplicationStore().fetchApplications(true).catch(() => undefined)
    if (draft.value.subject) draft.value.subject = apps.value.find((app) => app.id === draft.value.subject!.id) ?? null
    for (const work of works.value) {
      const context = contextOf(work)
      if (revisions.get(work.id) !== work.log.length) {
        revisions.set(work.id, work.log.length)
        context.state.conversation.messages = messagesOf(work)
        context.state.markEventMonitorPresentationChanged()
        showSteps(work)
      }
      context.state.currentStatus = statusOf(work)
    }
    const active = works.value.some((work) => work.working)
    if (active && !timer) timer = setInterval(refresh, 500)
    if (!active && timer) { clearInterval(timer); timer = null }
  }

  const byId = (id: string) => works.value.find((work) => work.id === id) ?? null
  /** The conversation becomes the run the app's run view shows. */
  const show = (id: string) => {
    const work = byId(id)
    if (!work) return false
    useAgentContextsStore().runs.set(appBuilderRunId(id), contextOf(work))
    showSteps(work)
    return true
  }
  const openBefore = ref<{ runId: string; type: 'agent' | 'team' } | null>(null)
  const start = (target: BuiltApp | null, text: string, more: AppWorkStart) => { const id = startWork(target && { id: target.id, name: target.name }, text, more); refresh(); return id }
  /** The run view's own send and stop, for a run of the App Builder (plugins/00.prototype-state.client.ts). */
  const send = async (runId: string) => {
    const work = byId(workIdOf(runId))
    if (!work) return
    const context = contextOf(work)
    const text = context.requirement.trim()
    if (!text) return
    const files = [...context.contextFilePaths]
    context.requirement = ''
    context.contextFilePaths = []
    answer(work.id, text, files)
    refresh()
  }
  const stop = (runId: string) => { stopWork(workIdOf(runId)); refresh() }
  const remove = (id: string) => { deleteWork(id); contexts.delete(id); useAgentContextsStore().runs.delete(appBuilderRunId(id)); refresh() }

  // ---- The message field, as the Agent Builder's ----
  const chosenBuilder = ref('')
  const draft = ref<AppBuilderDraft>(newDraft()) as Ref<AppBuilderDraft>
  const clearDraft = () => {
    const { config } = draft.value.context
    const next = { ...newDraft(), workspace: draft.value.workspace, projectId: draft.value.projectId, autoExecuteTools: draft.value.autoExecuteTools }
    Object.assign(next.context.config, { runtimeKind: config.runtimeKind, llmModelIdentifier: config.llmModelIdentifier, llmConfig: config.llmConfig })
    draft.value = next
  }
  const dragged = ref<BuiltApp | null>(null)
  const carrying = ref(false)
  const focusField = ref(0)
  const ideaInField = computed(() => (draft.value.idea && draft.value.context.requirement === draft.value.idea.whole ? draft.value.idea.key : null))
  const ownWords = () => (ideaInField.value ? draft.value.idea!.own : draft.value.context.requirement)
  const writeIdea = (key: AppIdeaKey, text: string) => {
    const own = ownWords()
    const whole = own.trim() ? `${own.trimEnd()}\n${text}` : text
    draft.value.idea = { key, own, whole }
    draft.value.context.requirement = whole
    focusField.value += 1
  }
  /** Another app, or none. A sentence nobody changed was meant for the one before and goes; his own words stay. */
  const put = (subject: BuiltApp | null) => {
    if (ideaInField.value && subject?.id !== draft.value.subject?.id) { draft.value.context.requirement = ownWords(); draft.value.idea = null }
    draft.value.subject = subject
    focusField.value += 1
  }

  watch(localizationRuntime.resolvedLocale, (locale) => { setLanguage(locale === 'zh-CN' ? 'zh' : 'en'); if (works.value.length || apps.value.length) { revisions.clear(); refresh() } }, { immediate: true })
  refresh()

  return { works, apps, builders, canBuild, statusOf, rowStatusOf, refresh, byId, show, openBefore, start, send, stop, remove, chosenBuilder, draft, clearDraft, dragged, carrying, focusField, ideaInField, writeIdea, put }
})
