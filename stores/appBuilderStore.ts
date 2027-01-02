import { defineStore } from 'pinia'
import { computed, reactive, ref, watch, type Ref } from 'vue'
import {
  APP_BUILDER, answer, deleteWork, listApps, listWorks, restoreWork, setLanguage, startWork, stopTeam, stopWork, tellMember,
  type AppWork, type AppWorkLine, type AppWorkStart, type BuiltApp,
} from '~/prototype/appBuilder/appBuilderWorld.mjs'
import { keepStates, teamPictureOf, teamStateOf, teamsView } from '~/prototype/appBuilder/appBuilderTeams'
import { exampleOfRun, requestsWorld, stateOf } from '~/prototype/user-requests/userRequestsWorld'
import type { Builder } from '~/prototype/builder/builderWorld.mjs'
import { localizationRuntime } from '~/localization/runtime/localizationRuntime'
import { useAgentActivityStore } from '~/stores/agentActivityStore'
import { builderContext, useAgentBuilderStore, type BuilderDraft } from '~/stores/agentBuilderStore'
import { useAgentRunCollaborationStore } from '~/stores/agentRunCollaborationStore'
import { useAgentContextsStore } from '~/stores/agentContextsStore'
import { useAgentDefinitionStore } from '~/stores/agentDefinitionStore'
import { useAgentTeamDefinitionStore } from '~/stores/agentTeamDefinitionStore'
import { useApplicationRunsStore } from '~/stores/applicationRunsStore'
import { useApplicationStore } from '~/stores/applicationStore'
import { useProjectStore } from '~/stores/projectStore'
import { useRunStatusStore } from '~/stores/runStatusStore'
import { useWorkspaceStore } from '~/stores/workspace'
import type { AgentContext } from '~/types/agent/AgentContext'
import { AgentStatus } from '~/types/agent/AgentStatus'
import type { AIMessage, Message, UserMessage } from '~/types/conversation'
import type { AIResponseSegment } from '~/types/segments'
import type { AppIdeaKey } from '~/utils/appBuilderIdeas'
import { APP_BUILDER_RUN_PREFIX } from '~/utils/builderRuns'
import { TEMP_WORKSPACE_ID } from '~/utils/chat/chatDefaults'

export const appBuilderRunId = (workId: string) => `${APP_BUILDER_RUN_PREFIX}${workId}`
const runIdOf = (work: AppWork) => work.chat ?? appBuilderRunId(work.id)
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
  const all = ref<AppWork[]>([])
  /** Those of this page; one begun in New chat with the App Builder is a chat like any other. */
  const works = computed(() => all.value.filter((work) => !work.chat))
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
  /** What its row and its heading say: the highest state of the App Builder and of the team it gave a part to. */
  const shownStatusOf = (work: AppWork) => (work.working ? AgentStatus.Running : statusOf(work))
  /** The heading of its run view. The message field keeps to the App Builder's own state: he can write while the team builds. */
  const headingStatusOf = (runId: string) => { const work = ofRun(runId); return work ? shownStatusOf(work) : null }
  const contextOf = (work: AppWork) => {
    if (work.chat) return useAgentContextsStore().getRun(work.chat) ?? null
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
      activities.addToolActivity(runIdOf(work), {
        kind: 'tool', activityId: part.id, invocationId: part.id, timestamp: new Date(at), toolName: part.name, type: part.type === 'command' ? 'terminal_command' : 'tool_call',
        status: part.status, arguments: part.arguments, logs: [], result: part.status === 'error' ? null : part.result, error: part.status === 'error' ? String(part.result) : null,
      })
    }
  }
  /** The folder its teams work in, as its own. */
  const rootOf = (work: AppWork) => contextOf(work)?.config.workspaceMetadata?.workspaceRootPath || '/Users/sample/AutoByteus-Apps'
  const teamsViewOf = (runId: string) => {
    // The stream brings a stopped conversation back, as in the app.
    if (ofRun(runId)?.offline) { restoreWork(ofRun(runId)!.id); refresh() }
    const work = ofRun(runId)
    return work ? JSON.parse(JSON.stringify(teamsView(runId, work, rootOf(work)))) : null
  }
  /** What the node told last of the teams under a conversation; when something changed it tells it again: their rows, states, messages and conversations. */
  const told = new Map<string, string>()
  const tellTeams = () => {
    keepStates(all.value)
    for (const work of all.value) {
      const before = told.get(work.id)
      const now = JSON.stringify(work.teams.map((team) => [team.runId, team.done, team.atWork, team.held, team.messages.length, team.members.map((member) => [exampleOfRun(member.agentRunId) ? stateOf(exampleOfRun(member.agentRunId)!).status : member.status, member.log.length])]))
      if (before === now) continue
      told.set(work.id, now)
      if (before === undefined || !work.teams.length) continue
      const runId = runIdOf(work)
      const runStatus = useRunStatusStore()
      runStatus.apply({ type: 'RUN_STATUS_SNAPSHOT', payload: { runs: work.teams.map((team) => teamStateOf({ kind: 'agent_team', runId: team.runId })) } } as any)
      runStatus.apply({ type: 'RUN_TREE_CHANGED', payload: { kind: 'agent', runId } } as any)
      window.dispatchEvent(new CustomEvent('prototype-app-teams-changed', { detail: runId }))
      void useAgentRunCollaborationStore().inspect(runId)
    }
  }
  const showPictures = () => {
    for (const work of all.value) for (const { agentRunId } of work.teams.flatMap((team) => team.members)) {
      const context = useAgentRunCollaborationStore().contextFor(runIdOf(work))?.getAgentContext(agentRunId)
      if (context && !context.config.agentAvatarUrl) context.config.agentAvatarUrl = teamPictureOf(agentRunId)
    }
  }
  const refresh = () => {
    all.value = listWorks()
    tellTeams()
    const before = apps.value.map((app) => app.id).join()
    const partsBefore = new Map(apps.value.map((app) => [app.id, app.parts]))
    apps.value = listApps().sort((a, b) => a.name.localeCompare(b.name))
    // An app that is new on the node, or gone, is so under Applications too.
    if (before !== apps.value.map((app) => app.id).join() && before) void useApplicationStore().fetchApplications(true).catch(() => undefined)
    // An app that gets a new part is started anew: its open page shows the part.
    for (const { id, parts } of apps.value) if (partsBefore.has(id) && partsBefore.get(id) !== parts) useApplicationRunsStore().reloadPage(id)
    if (draft.value.subject) draft.value.subject = apps.value.find((app) => app.id === draft.value.subject!.id) ?? null
    for (const work of all.value) {
      const context = contextOf(work)
      if (!context) continue
      if (revisions.get(work.id) !== work.log.length) {
        revisions.set(work.id, work.log.length)
        context.state.conversation.messages = messagesOf(work)
        context.state.markEventMonitorPresentationChanged()
        showSteps(work)
      }
      context.state.currentStatus = statusOf(work)
    }
    const active = all.value.some((work) => work.working)
    if (active && !timer) timer = setInterval(refresh, 500)
    if (!active && timer) { clearInterval(timer); timer = null }
  }

  /** The red square of a team's row, and a word of his to one of its members. */
  const stopTeamOf = (teamRunId: string) => { stopTeam(teamRunId); refresh() }
  /** The red button of a member's own field. */
  const interruptMemberOf = (agentRunId: string) => { stopTeam(agentRunId, true); refresh() }
  const tellMemberOf = (agentRunId: string, text: string, files: any[] = []) => { tellMember(agentRunId, text, files); refresh() }
  const byId = (id: string) => all.value.find((work) => work.id === id) ?? null
  const ofRun = (runId: string) => all.value.find((work) => runIdOf(work) === runId) ?? null
  /** The conversation becomes the run the app's run view shows. */
  const show = (id: string) => {
    const work = byId(id)
    if (!work) return false
    useAgentContextsStore().runs.set(appBuilderRunId(id), contextOf(work)!)
    showSteps(work)
    return true
  }
  /** The conversations whose team is unfolded in the left menu. Kept here, because the menu is built anew when it opens in a narrow window. */
  const unfolded = ref<Record<string, boolean>>({})
  const openBefore = ref<{ runId: string; type: 'agent' | 'team' } | null>(null)
  /** What he wrote goes into the conversation that handed out the app's open parts; with none open, or the conversation gone, into a new one. */
  const openWorkOf = (target: BuiltApp | null) => { const owner = target?.openWork ? byId(target.openWork) : null; return owner && contextOf(owner) ? owner.id : null }
  const start = (target: BuiltApp | null, text: string, more: AppWorkStart) => {
    const open = openWorkOf(target)
    if (open) { answer(open, text, more.files); useAgentRunCollaborationStore().selectStandaloneRun(runIdOf(byId(open)!)) }
    const id = open ?? startWork(target && { id: target.id, name: target.name }, text, more)
    refresh()
    return id
  }
  /** The run view's own send and stop, for a run of the App Builder (plugins/00.prototype-state.client.ts). */
  const send = async (runId: string) => {
    const work = ofRun(runId)
    const context = work && contextOf(work)
    if (!context) return
    const text = context.requirement.trim()
    if (!text) return
    const files = [...context.contextFilePaths]
    context.requirement = ''
    context.contextFilePaths = []
    answer(work.id, text, files)
    refresh()
  }
  const stop = (runId: string) => { const work = ofRun(runId); if (work) stopWork(work.id); refresh() }
  const pathOf = (id: string) => { const chat = byId(id)?.chat; return chat ? `/chat?id=${encodeURIComponent(chat)}` : `/app-builder/${id}` }
  /** The App Builder answers in New chat as it does here. */
  const answerChat = (runId: string) => {
    const message = useAgentContextsStore().getRun(runId)?.state.conversation.messages.findLast((entry) => entry.type === 'user') as UserMessage | undefined
    if (!message?.text) return
    // It arrived: he can write the next one.
    useAgentContextsStore().getRun(runId)!.submissionPending = false
    startWork(null, message.text, { builder: null, model: null, files: message.contextFilePaths ?? [], chat: runId })
    refresh()
  }
  const runIdOfWork = (workId: string) => { const work = byId(workId); return work ? runIdOf(work) : appBuilderRunId(workId) }
  const remove = (id: string) => { deleteWork(id); told.delete(id); useAgentRunCollaborationStore().release(appBuilderRunId(id)); contexts.delete(id); useAgentContextsStore().runs.delete(appBuilderRunId(id)); refresh() }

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

  watch(localizationRuntime.resolvedLocale, (locale) => { setLanguage(locale === 'zh-CN' ? 'zh' : 'en'); if (all.value.length || apps.value.length) { revisions.clear(); refresh() } }, { immediate: true })
  refresh()
  // A member that waits for him: its state is kept with the other examples of prototype/user-requests/.
  watch(() => Object.values(requestsWorld.examples).map((state) => state.status).join(), () => refresh())
  watch(() => useAgentRunCollaborationStore().contexts, showPictures)
  // A new app's Project, and its Tasks.
  watch(() => apps.value.map((app) => [app.id, app.state !== 'new']).join(), () => { if (useProjectStore().hasFetched) void useProjectStore().fetchProjects(true).catch(() => undefined) })

  return { rootOf, teamsViewOf, stopTeamOf, interruptMemberOf, tellMemberOf, runIdOfWork, works, apps, builders, canBuild, statusOf, shownStatusOf, headingStatusOf, refresh, byId, show, unfolded, openBefore, openWorkOf, start, pathOf, answerChat, ofRun, send, stop, remove, chosenBuilder, draft, clearDraft, dragged, carrying, focusField, ideaInField, writeIdea, put }
})
