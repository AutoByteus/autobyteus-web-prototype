<template>
  <!-- New chat's page for the Agent Builder: its message field with everything in it. The app's tools beside it have one more tab, Builder,
       with the agents and teams he has (BuilderList.vue). One of them is put into the field by a click, or by dragging it
       anywhere onto this page. -->
  <div
    class="relative flex h-full min-h-0 min-w-0 flex-1 bg-white "
    :class="[membersLayout.open ? 'lg:pr-[var(--members-panel-width)]' : '', membersLayout.resizing ? '' : 'transition-[padding] duration-200 ease-out motion-reduce:transition-none']"
    :style="{ '--members-panel-width': `${Math.max(0, membersLayout.width - (side?.width.value ?? 0))}px` }"
    data-testid="builder-main"
  >
    <div
      class="relative flex min-w-0 flex-1 flex-col overflow-y-auto"
      :class="$style.page"
      @dragenter.capture="over"
      @dragover.capture="over"
      @dragleave="leave"
      @drop.capture="drop"
    >
      <!-- Title and field meet at a height that follows only from the window's: what is put into the field makes it longer downwards, and
           nothing above it moves. The free height is shared out: above what one can do here, between it and the title, and at the end. -->
      <div class="flex shrink-0 flex-col items-center px-4 sm:px-6" :class="$style.top">
        <div class="grow-[4]" />
        <BuilderInfo />
        <div class="grow-[5]" />
        <BuilderTitle class="relative pt-8 [@media(min-height:720px)_and_(max-height:800px)]:pt-6 [@media(max-height:719px)]:pt-3" :builders="store.builders" :current="builder" @choose="chooseBuilder" />
      </div>
      <div class="flex flex-1 shrink-0 flex-col items-center px-4 pb-6 pt-10 sm:px-6 [@media(min-height:720px)_and_(max-height:800px)]:pb-4 [@media(min-height:720px)_and_(max-height:800px)]:pt-8 [@media(max-height:719px)]:pb-2 [@media(max-height:719px)]:pt-3">
        <div v-if="store.canBuild" class="w-full max-w-3xl">
          <ChatComposer
            :key="draft.id"
            ref="composerRef"
            class="transition-shadow"
            :class="store.dragged ? (above ? '!border-blue-500 !ring-4 !ring-blue-500/30' : '!border-blue-400 !ring-2 !ring-blue-500/20') : ''"
            :target="target"
            :placeholder="t(draft.subject ? 'agentBuilder.field.better' : 'agentBuilder.field.empty')"
            :skill-options="builder?.kind === 'team' ? null : options.skillOptions.value"
            :skills-all-installed="options.skillsAllInstalled.value"
            :mention-source="mentionSource"
            :sendable="Boolean(draft.subject)"
            :send-blocked-reason="config.llmModelIdentifier ? null : t('chat.model.chooseModel')"
            autofocus
          >
            <template v-if="draft.subject" #chips>
              <span class="inline-flex max-w-full items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 py-1 pl-1.5 pr-1 text-sm font-medium text-gray-900" data-testid="builder-chip">
                <BuilderAvatar :target="draft.subject" size="small" />
                <span class="min-w-0 truncate">{{ draft.subject.name }}</span>
                <button type="button" class="shrink-0 rounded p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40" :aria-label="t('agentBuilder.field.remove', { name: draft.subject.name })" data-testid="builder-chip-remove" @click="store.put(null)"><Icon icon="heroicons:x-mark" class="h-3.5 w-3.5" aria-hidden="true" /></button>
              </span>
            </template>
            <!-- From here on as in New chat (ChatNewSurface.vue). -->
            <template #footer-left>
              <ChatWorkspaceMenu :workspace="draft.workspace" :project-folder="project ? firstFolderOf(project) : null" :projects="projectsTree.projects" :project-id="draft.projectId" @select="(choice) => { draft.workspace = choice }" @select-project="(id) => { draft.projectId = id }" />
              <ChatApprovalToggle :model-value="effectiveAutoExecuteTools(config.runtimeKind, draft.autoExecuteTools)" :locked="isAutoApproveLockedForRuntime(config.runtimeKind)" @update:model-value="(on) => { draft.autoExecuteTools = on }" />
            </template>
            <template #footer-right>
              <ChatModelMenu :runtime-kind="config.runtimeKind" :llm-model-identifier="config.llmModelIdentifier" :model-label="catalog.modelLabel(config.runtimeKind, config.llmModelIdentifier)" @select="chooseModel" />
              <ChatThinkingControl class="flex-shrink-0" :schema="schema" :llm-config="config.llmConfig ?? null" @update="chooseConfig" />
              <ChatModelOptionControl v-for="option in modelOptions" :key="option.key" class="flex-shrink-0" :option="option" compact-on-phone @update="chooseConfig(applyModelOption(config.llmConfig ?? null, option.key, $event))" />
            </template>
          </ChatComposer>
          <!-- A team as builder: its members follow the field unless one gets its own settings, as in New chat (ChatNewSurface.vue). -->
          <RunMembersLine
            v-if="team"
            :key="team.id"
            class="mt-2.5"
            subject-kind="team"
            :subject-name="team.name"
            :nodes="teamMembers"
            @change="changeMember"
            @reset="resetMember"
            @reset-all="draft.members = {}"
            @layout="membersLayout = $event"
          />
          <BuilderIdeas :key="`${draft.id} ${draft.subject?.id}`" class="mt-8 [@media(min-height:720px)_and_(max-height:800px)]:mt-6 [@media(max-height:719px)]:mt-3" :kind="draft.subject?.kind ?? null" :current="store.ideaInField" @choose="(key) => store.writeIdea(key, t(`agentBuilder.ideas.${key}`))" />
        </div>
        <BuilderPackage v-else />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import ChatApprovalToggle from '~/components/chat/ChatApprovalToggle.vue'
import ChatComposer from '~/components/chat/ChatComposer.vue'
import ChatModelMenu from '~/components/chat/ChatModelMenu.vue'
import ChatModelOptionControl from '~/components/chat/ChatModelOptionControl.vue'
import ChatThinkingControl from '~/components/chat/ChatThinkingControl.vue'
import ChatWorkspaceMenu from '~/components/chat/ChatWorkspaceMenu.vue'
import RunMembersLine from '~/components/run-settings/RunMembersLine.vue'
import BuilderAvatar from './BuilderAvatar.vue'
import BuilderIdeas from './BuilderIdeas.vue'
import BuilderInfo from './BuilderInfo.vue'
import BuilderPackage from './BuilderPackage.vue'
import BuilderTitle from './BuilderTitle.vue'
import type { ComposerTarget } from '~/composables/agentInput/useComposerTarget'
import { useChatComposerOptions } from '~/composables/chat/useChatComposerOptions'
import { START_SURFACE_SIDE } from '~/composables/layout/useStartSurfaceTools'
import { useChatModelCatalog } from '~/composables/chat/useChatModelCatalog'
import type { MentionCandidateSource } from '~/composables/runSettings/useMentionCandidates'
import { useLocalization } from '~/composables/useLocalization'
import type { Builder } from '~/prototype/builder/builderWorld.mjs'
import { sameRunWorkspaceChoice } from '~/services/workspace/runWorkspaceChoice'
import { startModelCatalog } from '~/services/runSettings/startModelCatalog'
import { useAgentBuilderStore } from '~/stores/agentBuilderStore'
import { useAgentDefinitionStore } from '~/stores/agentDefinitionStore'
import { useAgentTeamDefinitionStore } from '~/stores/agentTeamDefinitionStore'
import { firstFolderOf, useProjectsTreeStore } from '~/stores/projectsTreeStore'
import { useWorkspaceStore } from '~/stores/workspace'
import { DEFAULT_AGENT_RUNTIME_KIND } from '~/types/agent/AgentRunConfig'
import type { AgentConfigOverride } from '~/types/agent/TeamRunConfig'
import type { RunMemberSettingChange, RunMemberSettingReset } from '~/types/runSettings/RunSettings'
import { effectiveAutoExecuteTools, isAutoApproveLockedForRuntime } from '~/utils/agentRunRuntimeDraftPolicy'
import { readChatLastModel, type ChatLastModel } from '~/utils/chat/chatLastModelPreference'
import { buildAgentDraftContextFileOwner } from '~/utils/contextFiles/contextFileOwner'
import { explicitChatModelConfig } from '~/utils/runSettings/explicitModelConfig'
import { editMemberOverride, resetMemberOverride, type MemberOverrideDeps } from '~/utils/runSettings/memberOverrides'
import { buildTeamMemberTree } from '~/utils/runSettings/runMemberTree'
import { applyModelOption, buildModelOptions } from '~/utils/runSettings/modelOptions'
import { definitionStartOrder, resolveStartModel } from '~/utils/runSettings/startModelDefaults'

const LAST_MODEL_KEY = 'autobyteus.agentBuilder.lastModel'
/** The reference's stand-in for the model he used last, before he chose one. */
const FIRST_MODEL: ChatLastModel = { runtimeKind: 'claude_agent_sdk', llmModelIdentifier: 'claude-sonnet-4.5' }
const { t } = useLocalization()
const router = useRouter()
const store = useAgentBuilderStore()
const agents = useAgentDefinitionStore()
const teams = useAgentTeamDefinitionStore()
const workspaces = useWorkspaceStore()
const projectsTree = useProjectsTreeStore()
const catalog = useChatModelCatalog()
const composerRef = ref<InstanceType<typeof ChatComposer> | null>(null)
const side = inject(START_SURFACE_SIDE, null)
const draft = computed(() => store.draft)
const config = computed(() => draft.value.context.config)
const project = computed(() => (draft.value.projectId ? projectsTree.projectById(draft.value.projectId) : null))

/** Behind the text, and after a panel that lay over the page gave the focus back. */
const focus = () => { setTimeout(() => composerRef.value?.focusEnd(), 0) }
watch(() => store.focusField, focus)

/** What is on its way from the list; a file that is dragged over the field stays the field's own. */
const above = ref(false)
const over = (event: DragEvent) => { if (!store.dragged || !store.canBuild) return; event.preventDefault(); event.stopPropagation(); above.value = true }
const leave = (event: DragEvent) => { if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) above.value = false }
const drop = (event: DragEvent) => {
  if (!store.dragged || !store.canBuild) return
  event.preventDefault()
  event.stopPropagation()
  store.put(store.dragged)
  side?.closeDrawer()
  if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy'
  store.dragged = null
  store.carrying = false
  above.value = false
}
watch(() => store.dragged, () => { above.value = false })

/** Ours at first; his choice is kept. */
const builder = computed(() => store.builders.find((entry) => entry.id === store.chosenBuilder) ?? store.builders[0] ?? null)
const chooseBuilder = (choice: Builder) => { if (choice.id !== builder.value?.id) draft.value.members = {}; store.chosenBuilder = choice.id; focus() }
const team = computed(() => (builder.value?.kind === 'team' ? teams.agentTeamDefinitions.find((entry) => entry.id === builder.value!.id) ?? null : null))
const options = useChatComposerOptions(computed(() => (builder.value?.kind === 'agent' ? builder.value.id : null)))
const mentionSource = computed<MentionCandidateSource | null>(() => (builder.value ? {
  kind: 'draft', focusedName: team.value?.coordinatorMemberName || builder.value.name,
  target: builder.value.kind === 'team' ? { kind: 'team', teamDefinitionId: builder.value.id } : { kind: 'agent', agentDefinitionId: builder.value.id },
} : null))

const target = computed<ComposerTarget>(() => ({
  key: draft.value.id, context: draft.value.context, draftOwner: buildAgentDraftContextFileOwner(draft.value.id), access: 'draft',
  send: async () => {
    const { subject, context } = draft.value
    const text = [...context.requestedSkillNames.map((name) => `/${name}`), context.requirement.trim()].filter(Boolean).join(' ')
    if ((!text && !subject) || !config.value.llmModelIdentifier) return
    const more = {
      builder: builder.value,
      model: { runtimeKind: config.value.runtimeKind, llmModelIdentifier: config.value.llmModelIdentifier, llmConfig: config.value.llmConfig ?? null, autoExecuteTools: draft.value.autoExecuteTools },
      members: team.value ? { ...draft.value.members } : {}, files: [...context.contextFilePaths],
    }
    const id = subject ? store.startTarget(subject, text, more) : store.startWords(text, more)
    store.clearDraft()
    await router.push(`/agent-builder/${id}`)
  },
}))

// ---- The model he used here last; before the first time, as in New chat ----
const schema = computed(() => catalog.schemaFor(config.value.runtimeKind, config.value.llmModelIdentifier))
const modelOptions = computed(() => buildModelOptions(schema.value, config.value.llmConfig ?? null, { default: t('chat.modelOption.default'), on: t('chat.modelOption.on'), off: t('chat.modelOption.off') }))
const useModel = (choice: ChatLastModel) => Object.assign(config.value, { runtimeKind: choice.runtimeKind, llmModelIdentifier: choice.llmModelIdentifier, llmConfig: explicitChatModelConfig(catalog.schemaFor(choice.runtimeKind, choice.llmModelIdentifier), null) })
const chooseModel = (choice: ChatLastModel) => { useModel(choice); try { localStorage.setItem(LAST_MODEL_KEY, JSON.stringify({ runtimeKind: choice.runtimeKind, llmModelIdentifier: choice.llmModelIdentifier })) } catch { /* not kept */ } }
const chooseConfig = (next: Record<string, unknown> | null) => { config.value.llmConfig = next }
// ---- The members of a team, as in New chat (chatDraftStore.ts): only what differs from the field is kept ----
const membersLayout = ref({ open: false, width: 0, resizing: false })
const rootSettings = computed(() => ({
  workspace: draft.value.workspace, runtimeKind: config.value.runtimeKind, llmModelIdentifier: config.value.llmModelIdentifier,
  llmConfig: config.value.llmConfig ?? null, autoExecuteTools: draft.value.autoExecuteTools,
}))
const teamMembers = computed(() => (team.value ? buildTeamMemberTree({ team: team.value, root: rootSettings.value, agentOverrides: draft.value.members },
  { schemaFor: catalog.schemaFor, sameWorkspace: sameRunWorkspaceChoice }) : []))
const memberDeps: MemberOverrideDeps = { defaultConfigFor: (choice) => explicitChatModelConfig(catalog.schemaFor(choice.runtimeKind, choice.llmModelIdentifier), null), schemaFor: catalog.schemaFor }
const keepMember = (address: string, override: AgentConfigOverride | null) => {
  const { [address]: _, ...others } = draft.value.members
  draft.value.members = override ? { ...others, [address]: override } : others
}
const changeMember = (address: string, change: RunMemberSettingChange) => { if (change.field !== 'workspace') keepMember(address, editMemberOverride(draft.value.members[address], rootSettings.value, change, memberDeps)) }
const resetMember = (address: string, reset: RunMemberSettingReset) => keepMember(address, resetMemberOverride(draft.value.members[address], rootSettings.value, reset, memberDeps))

const lastChoice = (): ChatLastModel | null => { try { return JSON.parse(localStorage.getItem(LAST_MODEL_KEY) || 'null') } catch { return null } }
if (!config.value.llmModelIdentifier) {
  const first = lastChoice() ?? readChatLastModel() ?? FIRST_MODEL
  useModel(first)
  void resolveStartModel(definitionStartOrder({ definitionDefaults: null, lastChatModel: first }), startModelCatalog(), DEFAULT_AGENT_RUNTIME_KIND).catch(() => null)
    .then((choice) => { if (choice && config.value.llmModelIdentifier === first.llmModelIdentifier) useModel(choice) })
}

onMounted(() => {
  if (!agents.agentDefinitions.length) void agents.fetchAllAgentDefinitions().catch(() => undefined)
  if (!teams.agentTeamDefinitions.length) void teams.fetchAllAgentTeamDefinitions().catch(() => undefined)
  if (!workspaces.workspacesFetched) void workspaces.fetchAllWorkspaces().catch(() => undefined)
})
</script>

<style module>
.page { container-type: inline-size; }
/* A little more than half of the free height goes above the field. The second value leaves below it what an agent in the field, its sentences
   and More need, so that a lower window does not scroll. */
.top { min-height: min(64% - 12rem, 100% - 30.375rem); }
@media (max-height: 800px) { .top { min-height: min(64% - 12rem, 100% - 28.875rem); } }
/* Here the field's lower row takes two lines. */
@container (max-width: 47.5rem) {
  .top { min-height: min(64% - 14.2rem, 100% - 32.25rem); }
  @media (max-height: 800px) { .top { min-height: min(64% - 14.2rem, 100% - 30.75rem); } }
}
</style>

<style scoped>
/* Where the field is narrow, the runtime's name gives way before the model's. */
:deep([data-test='chat-model-trigger'] > span:nth-child(2)) { flex-shrink: 100000; }
</style>
