<template>
  <!-- New chat's page, with the one question this place asks: a new agent in the box, or one the user has by a click. -->
  <div class="flex min-w-0 flex-1 flex-col overflow-y-auto bg-white" data-testid="builder-start">
    <div class="flex flex-1 flex-col items-center justify-center px-4 pb-10 pt-[12vh] sm:px-6">
      <div class="relative -top-6 flex max-w-full items-center justify-center sm:-top-10">
        <RunTargetSwitcher :name="builder.name" :avatar-url="builderAvatar" :current-key="`${builder.kind}:${builder.id}`" :leading="{ ...AGENT_BUILDER, description: t('agentBuilder.builder.description') }" no-orgs @choose="chooseBuilder" />
      </div>
      <h1 class="text-center text-lg text-gray-600">{{ t('agentBuilder.start.question') }}</h1>
      <div class="mt-6 w-full max-w-3xl">
        <ChatComposer :target="target" :placeholder="t('agentBuilder.start.placeholder')" :skill-options="null" autofocus>
          <template #footer-right>
            <ChatModelMenu :runtime-kind="model.runtimeKind" :llm-model-identifier="model.llmModelIdentifier" :model-label="modelLabel" @select="(choice) => { model = { ...choice, llmConfig: null } }" />
            <ChatThinkingControl class="flex-shrink-0" :schema="catalog.schemaFor(model.runtimeKind, model.llmModelIdentifier)" :llm-config="model.llmConfig" @update="(next) => { model = { ...model, llmConfig: next } }" />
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
import { computed, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import ChatComposer from '~/components/chat/ChatComposer.vue'
import ChatModelMenu from '~/components/chat/ChatModelMenu.vue'
import ChatThinkingControl from '~/components/chat/ChatThinkingControl.vue'
import RunTargetSwitcher, { type RunTargetChoice } from '~/components/run-settings/RunTargetSwitcher.vue'
import BuilderAvatar from './BuilderAvatar.vue'
import type { ComposerTarget } from '~/composables/agentInput/useComposerTarget'
import { useChatModelCatalog } from '~/composables/chat/useChatModelCatalog'
import { useLocalization } from '~/composables/useLocalization'
import { AGENT_BUILDER, type BuilderTarget } from '~/prototype/builder/builderWorld.mjs'
import { startModelCatalog } from '~/services/runSettings/startModelCatalog'
import { builderContext, useAgentBuilderStore } from '~/stores/agentBuilderStore'
import { useAgentDefinitionStore } from '~/stores/agentDefinitionStore'
import { useAgentTeamDefinitionStore } from '~/stores/agentTeamDefinitionStore'
import { DEFAULT_AGENT_RUNTIME_KIND } from '~/types/agent/AgentRunConfig'
import { normalizeDefaultLaunchConfig } from '~/types/launch/defaultLaunchConfig'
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
const builder = ref<BuilderTarget>(AGENT_BUILDER)
const builderAvatar = computed(() => (builder.value.kind === 'team' ? null : agents.getAgentDefinitionById(builder.value.id)?.avatarUrl ?? null))
const chooseBuilder = (choice: RunTargetChoice) => { builder.value = choice.definitionId === AGENT_BUILDER.id ? AGENT_BUILDER : targetOf(choice) }

const open = (id: string) => router.push(`/agent-builder/${id}`)
const start = (item: BuilderTarget) => open(store.startTarget(item, builder.value))
const chooseMine = (choice: RunTargetChoice) => start(targetOf(choice))

const context = builderContext('temp-agent-builder', AGENT_BUILDER.name)
const target: ComposerTarget = {
  key: 'temp-agent-builder', context, draftOwner: buildAgentDraftContextFileOwner('temp-agent-builder'), access: 'draft',
  send: async () => { const text = context.requirement.trim(); if (!text) return; context.requirement = ''; await open(store.startWords(text, builder.value)) },
}

// The model starts as in New chat: the chosen agent's own, else the last one used.
const model = ref<{ runtimeKind: string; llmModelIdentifier: string; llmConfig: Record<string, unknown> | null }>({ runtimeKind: DEFAULT_AGENT_RUNTIME_KIND, llmModelIdentifier: '', llmConfig: null })
const modelLabel = computed(() => catalog.modelLabel(model.value.runtimeKind, model.value.llmModelIdentifier))
watch(() => builder.value.id, async (id) => {
  const definition = builder.value.kind === 'team' ? teams.agentTeamDefinitions.find((entry) => entry.id === id) : agents.getAgentDefinitionById(id)
  const choice = await resolveStartModel(definitionStartOrder({ definitionDefaults: normalizeDefaultLaunchConfig(definition?.defaultLaunchConfig), lastChatModel: readChatLastModel() }), startModelCatalog(), DEFAULT_AGENT_RUNTIME_KIND).catch(() => null)
  if (choice && builder.value.id === id) model.value = { runtimeKind: choice.runtimeKind, llmModelIdentifier: choice.llmModelIdentifier, llmConfig: choice.llmConfig ?? null }
}, { immediate: true })

onMounted(() => {
  if (!agents.agentDefinitions.length) void agents.fetchAllAgentDefinitions().catch(() => undefined)
  if (!teams.agentTeamDefinitions.length) void teams.fetchAllAgentTeamDefinitions().catch(() => undefined)
})
</script>
