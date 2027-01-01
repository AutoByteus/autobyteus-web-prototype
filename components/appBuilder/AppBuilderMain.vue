<template>
  <!-- The App Builder's page: the Agent Builder's (BuilderMain.vue), for apps. Beside it the tab Apps with the apps he has
       (AppBuilderApps.vue); one of them is put into the field by a click, or by dragging it anywhere onto this page. -->
  <div class="relative flex h-full min-h-0 min-w-0 flex-1 bg-white" data-testid="app-builder-main">
    <div
      class="relative flex min-w-0 flex-1 flex-col overflow-y-auto"
      :class="$style.page"
      @dragenter.capture="over"
      @dragover.capture="over"
      @dragleave="leave"
      @drop.capture="drop"
    >
      <!-- Title and field meet at a height that follows only from the window's, as in the Agent Builder. -->
      <div class="flex shrink-0 flex-col items-center px-4 sm:px-6" :class="$style.top">
        <div class="grow-[4]" />
        <BuilderInfo :ways="ways" />
        <div class="grow-[5]" />
        <BuilderTitle class="relative pt-8 [@media(min-height:720px)_and_(max-height:800px)]:pt-6 [@media(max-height:719px)]:pt-3" :title="APP_BUILDER.name" :builders="store.builders" :current="builder" @choose="(choice) => { store.chosenBuilder = choice.id; focus() }" />
      </div>
      <div class="flex flex-1 shrink-0 flex-col items-center px-4 pb-6 pt-10 sm:px-6 [@media(min-height:720px)_and_(max-height:800px)]:pb-4 [@media(min-height:720px)_and_(max-height:800px)]:pt-8 [@media(max-height:719px)]:pb-2 [@media(max-height:719px)]:pt-3">
        <div v-if="store.canBuild" class="w-full max-w-3xl">
          <ChatComposer
            :key="draft.id"
            ref="composerRef"
            class="transition-shadow"
            :class="store.dragged ? (above ? '!border-blue-500 !ring-4 !ring-blue-500/30' : '!border-blue-400 !ring-2 !ring-blue-500/20') : ''"
            :target="target"
            :placeholder="t(draft.subject ? 'appBuilder.field.change' : 'appBuilder.field.empty')"
            :skill-options="options.skillOptions.value"
            :skills-all-installed="options.skillsAllInstalled.value"
            :send-blocked-reason="continues || config.llmModelIdentifier ? null : t('chat.model.chooseModel')"
            autofocus
          >
            <template v-if="draft.subject" #chips>
              <span class="inline-flex max-w-full items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 py-1 pl-1.5 pr-1 text-sm font-medium text-gray-900" data-testid="app-builder-chip">
                <AppTile :id="draft.subject.id" :name="draft.subject.name" size="bar" />
                <span class="min-w-0 truncate">{{ draft.subject.name }}</span>
                <button type="button" class="shrink-0 rounded p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40" :aria-label="t('agentBuilder.field.remove', { name: draft.subject.name })" data-testid="app-builder-chip-remove" @click="store.put(null)"><Icon icon="heroicons:x-mark" class="h-3.5 w-3.5" aria-hidden="true" /></button>
              </span>
            </template>
            <!-- A conversation that exists keeps its own folder, approval and model: nothing to choose, as in its own field. -->
            <template v-if="!continues" #footer-left>
              <ChatWorkspaceMenu :workspace="draft.workspace" :project-folder="project ? firstFolderOf(project) : null" :projects="projectsTree.projects" :project-id="draft.projectId" @select="(choice) => { draft.workspace = choice }" @select-project="(id) => { draft.projectId = id }" />
              <ChatApprovalToggle :model-value="effectiveAutoExecuteTools(config.runtimeKind, draft.autoExecuteTools)" :locked="isAutoApproveLockedForRuntime(config.runtimeKind)" @update:model-value="(on) => { draft.autoExecuteTools = on }" />
            </template>
            <template v-if="!continues" #footer-right>
              <ChatModelMenu :runtime-kind="config.runtimeKind" :llm-model-identifier="config.llmModelIdentifier" :model-label="catalog.modelLabel(config.runtimeKind, config.llmModelIdentifier)" @select="chooseModel" />
              <ChatThinkingControl class="flex-shrink-0" :schema="schema" :llm-config="config.llmConfig ?? null" @update="chooseConfig" />
              <ChatModelOptionControl v-for="option in modelOptions" :key="option.key" class="flex-shrink-0" :option="option" compact-on-phone @update="chooseConfig(applyModelOption(config.llmConfig ?? null, option.key, $event))" />
            </template>
          </ChatComposer>
          <BuilderIdeas :key="`${draft.id} ${draft.subject?.id}`" scope="appBuilder" :ideas="appIdeasFor(draft.subject)" class="mt-8 [@media(min-height:720px)_and_(max-height:800px)]:mt-6 [@media(max-height:719px)]:mt-3" :current="store.ideaInField" @choose="(key) => store.writeIdea(key, t(`appBuilder.ideas.${key}`))" />
          <!-- The tab Apps is not there to see (a narrow window, or he closed it): the way to his apps. -->
          <button v-if="appsHidden && store.apps.length && !draft.subject" type="button" class="mt-3 rounded-lg px-[0.8125rem] py-[0.3125rem] text-left text-sm font-medium leading-[1.375rem] text-blue-700 hover:text-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40" data-testid="app-builder-choose-app" @click="showApps">{{ t('appBuilder.apps.choose') }}</button>
        </div>
        <BuilderPackage v-else of="appBuilder" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import AppTile from './AppTile.vue'
import BuilderIdeas from '~/components/builder/BuilderIdeas.vue'
import BuilderInfo from '~/components/builder/BuilderInfo.vue'
import BuilderPackage from '~/components/builder/BuilderPackage.vue'
import BuilderTitle from '~/components/builder/BuilderTitle.vue'
import ChatApprovalToggle from '~/components/chat/ChatApprovalToggle.vue'
import ChatComposer from '~/components/chat/ChatComposer.vue'
import ChatModelMenu from '~/components/chat/ChatModelMenu.vue'
import ChatModelOptionControl from '~/components/chat/ChatModelOptionControl.vue'
import ChatThinkingControl from '~/components/chat/ChatThinkingControl.vue'
import ChatWorkspaceMenu from '~/components/chat/ChatWorkspaceMenu.vue'
import type { ComposerTarget } from '~/composables/agentInput/useComposerTarget'
import { useChatComposerOptions } from '~/composables/chat/useChatComposerOptions'
import { useChatModelCatalog } from '~/composables/chat/useChatModelCatalog'
import { START_SURFACE_SIDE } from '~/composables/layout/useStartSurfaceTools'
import { useLocalization } from '~/composables/useLocalization'
import { useRightSideTabs } from '~/composables/useRightSideTabs'
import { APP_BUILDER } from '~/prototype/appBuilder/appBuilderWorld.mjs'
import { useAgentDefinitionStore } from '~/stores/agentDefinitionStore'
import { useAgentTeamDefinitionStore } from '~/stores/agentTeamDefinitionStore'
import { useAppBuilderStore } from '~/stores/appBuilderStore'
import { firstFolderOf, useProjectsTreeStore } from '~/stores/projectsTreeStore'
import { useWorkspaceStore } from '~/stores/workspace'
import { effectiveAutoExecuteTools, isAutoApproveLockedForRuntime } from '~/utils/agentRunRuntimeDraftPolicy'
import { appIdeasFor } from '~/utils/appBuilderIdeas'
import { readChatLastModel, type ChatLastModel } from '~/utils/chat/chatLastModelPreference'
import { buildAgentDraftContextFileOwner } from '~/utils/contextFiles/contextFileOwner'
import { explicitChatModelConfig } from '~/utils/runSettings/explicitModelConfig'
import { applyModelOption, buildModelOptions } from '~/utils/runSettings/modelOptions'

const LAST_MODEL_KEY = 'autobyteus.appBuilder.lastModel'
/** The reference's stand-in for the model he used last, before he chose one. */
const FIRST_MODEL: ChatLastModel = { runtimeKind: 'claude_agent_sdk', llmModelIdentifier: 'claude-sonnet-4.5' }
const { t } = useLocalization()
const router = useRouter()
const store = useAppBuilderStore()
const agents = useAgentDefinitionStore()
const teams = useAgentTeamDefinitionStore()
const workspaces = useWorkspaceStore()
const projectsTree = useProjectsTreeStore()
const catalog = useChatModelCatalog()
const composerRef = ref<InstanceType<typeof ChatComposer> | null>(null)
const side = inject(START_SURFACE_SIDE, null)
const { selectTabExplicitly } = useRightSideTabs()
const appsHidden = computed(() => side?.width.value === 0)
const showApps = () => { selectTabExplicitly('apps'); side?.open() }
const draft = computed(() => store.draft)
const config = computed(() => draft.value.context.config)
/** What he writes goes into the conversation that handed out the app's open parts. */
const continues = computed(() => Boolean(store.openWorkOf(draft.value.subject)))
const project = computed(() => (draft.value.projectId ? projectsTree.projectById(draft.value.projectId) : null))
const builder = computed(() => store.builders.find((entry) => entry.id === store.chosenBuilder) ?? store.builders[0] ?? null)
const options = useChatComposerOptions(computed(() => (builder.value?.kind === 'agent' ? builder.value.id : null)))

/** Without an app there is nothing to continue yet; without an App Builder his apps are not beside the page. */
const ways = computed(() => (store.apps.length && store.canBuild ? ['create', 'continue'] : ['create']).map((way) => ({ word: t(`appBuilder.way.${way}`), text: t(`appBuilder.way.${way}Text`) })))

/** Behind the text, and after a panel that lay over the page gave the focus back. */
const focus = () => { setTimeout(() => composerRef.value?.focusEnd(), 0) }
watch(() => store.focusField, focus)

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

/** An app alone says nothing of what should be different: his words are needed (the Agent Builder can decide by itself). */
const target = computed<ComposerTarget>(() => ({
  key: draft.value.id, context: draft.value.context, draftOwner: buildAgentDraftContextFileOwner(draft.value.id), access: 'draft',
  send: async () => {
    const { subject, context } = draft.value
    const text = [...context.requestedSkillNames.map((name) => `/${name}`), context.requirement.trim()].filter(Boolean).join(' ')
    if (!text || !(continues.value || config.value.llmModelIdentifier)) return
    const id = store.start(subject, text, {
      builder: builder.value,
      model: { runtimeKind: config.value.runtimeKind, llmModelIdentifier: config.value.llmModelIdentifier, llmConfig: config.value.llmConfig ?? null, autoExecuteTools: draft.value.autoExecuteTools },
      files: [...context.contextFilePaths],
    })
    store.clearDraft()
    await router.push(store.pathOf(id))
  },
}))

// ---- The model he used here last; before the first time, as in New chat ----
const schema = computed(() => catalog.schemaFor(config.value.runtimeKind, config.value.llmModelIdentifier))
const modelOptions = computed(() => buildModelOptions(schema.value, config.value.llmConfig ?? null, { default: t('chat.modelOption.default'), on: t('chat.modelOption.on'), off: t('chat.modelOption.off') }))
const useModel = (choice: ChatLastModel) => Object.assign(config.value, { runtimeKind: choice.runtimeKind, llmModelIdentifier: choice.llmModelIdentifier, llmConfig: explicitChatModelConfig(catalog.schemaFor(choice.runtimeKind, choice.llmModelIdentifier), null) })
const chooseModel = (choice: ChatLastModel) => { useModel(choice); try { localStorage.setItem(LAST_MODEL_KEY, JSON.stringify({ runtimeKind: choice.runtimeKind, llmModelIdentifier: choice.llmModelIdentifier })) } catch { /* not kept */ } }
const chooseConfig = (next: Record<string, unknown> | null) => { config.value.llmConfig = next }
const lastChoice = (): ChatLastModel | null => { try { return JSON.parse(localStorage.getItem(LAST_MODEL_KEY) || 'null') } catch { return null } }
if (!config.value.llmModelIdentifier) useModel(lastChoice() ?? readChatLastModel() ?? FIRST_MODEL)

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
