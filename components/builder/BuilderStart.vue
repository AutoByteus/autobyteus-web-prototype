<template>
  <!-- New chat's page: a new agent in the box, or one the user has by a click. -->
  <div class="relative flex min-w-0 flex-1 flex-col overflow-y-auto bg-white" data-testid="builder-start">
    <div class="flex flex-1 flex-col items-center justify-center px-4 pb-10 pt-[12vh] sm:px-6">
      <h1 class="text-center text-3xl font-semibold tracking-tight text-gray-900">{{ AGENT_BUILDER.name }}</h1>
      <p class="mt-4 text-center text-lg text-gray-600">{{ t('agentBuilder.start.what') }}</p>
      <BuilderPackage v-if="!store.canBuild" class="mt-8 w-full max-w-3xl" />
      <div v-else class="mt-6 w-full max-w-3xl">
        <ChatComposer :target="target" :placeholder="t('agentBuilder.start.placeholder')" :skill-options="null" autofocus>
          <template #footer-right>
            <!-- With one builder, the normal case, nothing is to choose. -->
            <BuilderChoice v-if="builder && store.builders.length > 1" :builders="store.builders" :current="builder" @choose="(choice) => { chosen = choice.id }" />
            <ChatModelMenu :runtime-kind="model.runtimeKind" :llm-model-identifier="model.llmModelIdentifier" :model-label="modelLabel" @select="(choice) => { model = choice }" />
          </template>
        </ChatComposer>

        <div v-if="mine.length" class="mt-9 text-center" data-testid="builder-existing">
          <h2 class="text-center text-lg text-gray-600">{{ t('agentBuilder.start.existing') }}</h2>
          <div class="mt-3 flex flex-wrap justify-center gap-2">
            <button
              v-for="item in mine"
              :key="item.id"
              type="button"
              class="inline-flex min-h-9 max-w-full items-center gap-2 rounded-full border border-gray-200 bg-white py-1 pl-1.5 pr-3.5 text-[0.8125rem] font-medium text-gray-800 transition-colors hover:border-gray-300 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
              :data-testid="`builder-existing-${item.id}`"
              @click="start(item)"
            >
              <BuilderAvatar :target="item" size="small" /><span class="truncate">{{ item.name }}</span>
            </button>
            <RunTargetSwitcher v-if="more" chip :name="t('agentBuilder.start.more')" current-key="" no-orgs :exclude-ids="[DEFAULT_CHAT_AGENT_DEFINITION_ID]" @choose="chooseMine" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import ChatComposer from '~/components/chat/ChatComposer.vue'
import ChatModelMenu from '~/components/chat/ChatModelMenu.vue'
import RunTargetSwitcher, { type RunTargetChoice } from '~/components/run-settings/RunTargetSwitcher.vue'
import BuilderAvatar from './BuilderAvatar.vue'
import BuilderChoice from './BuilderChoice.vue'
import BuilderPackage from './BuilderPackage.vue'
import type { ComposerTarget } from '~/composables/agentInput/useComposerTarget'
import { useChatModelCatalog } from '~/composables/chat/useChatModelCatalog'
import { useLocalization } from '~/composables/useLocalization'
import { AGENT_BUILDER, type BuilderTarget } from '~/prototype/builder/builderWorld.mjs'
import { startModelCatalog } from '~/services/runSettings/startModelCatalog'
import { builderContext, useAgentBuilderStore } from '~/stores/agentBuilderStore'
import { useAgentDefinitionStore } from '~/stores/agentDefinitionStore'
import { useAgentTeamDefinitionStore } from '~/stores/agentTeamDefinitionStore'
import { DEFAULT_AGENT_RUNTIME_KIND } from '~/types/agent/AgentRunConfig'
import { DEFAULT_CHAT_AGENT_DEFINITION_ID } from '~/utils/chat/chatDefaults'
import { readChatLastModel } from '~/utils/chat/chatLastModelPreference'
import { buildAgentDraftContextFileOwner } from '~/utils/contextFiles/contextFileOwner'
import { definitionStartOrder, resolveStartModel } from '~/utils/runSettings/startModelDefaults'

const SHOWN = 3
const { t } = useLocalization()
const router = useRouter()
const store = useAgentBuilderStore()
const agents = useAgentDefinitionStore()
const teams = useAgentTeamDefinitionStore()
const catalog = useChatModelCatalog()

/** The user's own agents and teams, the last created first; the app's own Daily Assistant is not his to change. */
const own = computed<BuilderTarget[]>(() => [
  ...agents.sharedAgentDefinitions.filter((entry) => entry.id !== DEFAULT_CHAT_AGENT_DEFINITION_ID).map((entry) => ({ kind: 'agent' as const, id: entry.id, name: entry.name })),
  ...teams.sharedAgentTeamDefinitions.map((entry) => ({ kind: 'team' as const, id: entry.id, name: entry.name })),
].sort((a, b) => Number(b.id.startsWith('built-')) - Number(a.id.startsWith('built-'))))
/** A few to click, a team among them when there is one. */
const mine = computed(() => {
  const first = own.value.slice(0, SHOWN)
  const team = own.value.find((entry) => entry.kind === 'team')
  return team && !first.includes(team) ? [...first.slice(0, SHOWN - 1), team] : first
})
const more = computed(() => own.value.length > SHOWN)

const targetOf = (choice: RunTargetChoice): BuilderTarget => ({
  kind: choice.kind === 'team' ? 'team' : 'agent', id: choice.definitionId,
  name: (choice.kind === 'team' ? teams.agentTeamDefinitions.find((entry) => entry.id === choice.definitionId) : agents.getAgentDefinitionById(choice.definitionId))?.name ?? '',
})
const open = (id: string) => router.push(`/agent-builder/${id}`)
const start = (item: BuilderTarget) => open(store.startTarget(item, settings()))
const chooseMine = (choice: RunTargetChoice) => start(targetOf(choice))

/** Ours at first. */
const chosen = ref('')
const builder = computed(() => store.builders.find((entry) => entry.id === chosen.value) ?? store.builders[0] ?? null)
/** Where there is a choice, the conversation names whom he chose; else it is the Agent Builder. */
const settings = () => ({ model: model.value, builder: store.builders.length > 1 ? builder.value : null })

const context = builderContext('temp-agent-builder')
const target: ComposerTarget = {
  key: 'temp-agent-builder', context, draftOwner: buildAgentDraftContextFileOwner('temp-agent-builder'), access: 'draft',
  send: async () => {
    const text = context.requirement.trim()
    if (!text) return
    const files = [...context.contextFilePaths]
    context.requirement = ''
    context.contextFilePaths = []
    await open(store.startWords(text, { ...settings(), files }))
  },
}

// The model starts as in New chat: the last one used, else the node's default.
const model = ref({ runtimeKind: DEFAULT_AGENT_RUNTIME_KIND as string, llmModelIdentifier: '' })
const modelLabel = computed(() => catalog.modelLabel(model.value.runtimeKind, model.value.llmModelIdentifier))
void resolveStartModel(definitionStartOrder({ definitionDefaults: null, lastChatModel: readChatLastModel() }), startModelCatalog(), DEFAULT_AGENT_RUNTIME_KIND).catch(() => null).then((choice) => {
  if (choice && !model.value.llmModelIdentifier) model.value = { runtimeKind: choice.runtimeKind, llmModelIdentifier: choice.llmModelIdentifier }
})

onMounted(() => {
  void store.checkNode()
  if (!agents.agentDefinitions.length) void agents.fetchAllAgentDefinitions().catch(() => undefined)
  if (!teams.agentTeamDefinitions.length) void teams.fetchAllAgentTeamDefinitions().catch(() => undefined)
})
</script>
