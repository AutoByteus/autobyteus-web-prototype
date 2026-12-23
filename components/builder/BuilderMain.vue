<template>
  <!-- Two ways in beside the list of what he has: a sentence for a new one, or one of his by dragging or a click. Below them the
       work. An agent can be dropped anywhere left of the list. -->
  <div class="flex h-full min-h-0 min-w-0 flex-1 bg-white max-md:flex-col max-md:overflow-y-auto" data-testid="builder-main">
    <div
      class="min-w-0 flex-1 px-5 pb-12 pt-6 md:overflow-y-auto lg:px-8"
      @dragenter="over"
      @dragover="over"
      @dragleave="leave"
      @drop.prevent="drop"
    >
      <div class="mx-auto max-w-5xl">
        <header class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <h1 class="text-2xl font-semibold tracking-tight text-gray-900">{{ AGENT_BUILDER.name }}</h1>
          <!-- For both ways: who does the work, only with several builders, and the model it works with. -->
          <div v-if="store.canBuild" class="-mr-2 flex min-w-0 items-center gap-0.5">
            <BuilderChoice v-if="builder && store.builders.length > 1" :builders="store.builders" :current="builder" @choose="(choice) => { chosen = choice.id }" />
            <ChatModelMenu :runtime-kind="model.runtimeKind" :llm-model-identifier="model.llmModelIdentifier" :model-label="modelLabel" @select="(choice) => { model = choice }" />
          </div>
        </header>

        <BuilderPackage v-if="!store.canBuild" class="mt-6" />
        <div v-else class="mt-6 grid gap-x-6 gap-y-7 [grid-template-columns:repeat(auto-fit,minmax(min(20rem,100%),1fr))]">
          <section class="flex min-w-0 flex-col" aria-labelledby="builder-create-title">
            <h2 id="builder-create-title" class="mb-2.5 text-[0.9375rem] font-semibold text-gray-900">{{ t('agentBuilder.create.title') }}</h2>
            <ChatComposer class="builder-create min-h-[13.5rem] flex-1" :target="target" :placeholder="t('agentBuilder.create.placeholder')" :skill-options="null" />
          </section>
          <section class="flex min-w-0 flex-col" aria-labelledby="builder-improve-title">
            <h2 id="builder-improve-title" class="mb-2.5 text-[0.9375rem] font-semibold text-gray-900">{{ t('agentBuilder.improve.title') }}</h2>
            <BuilderOrder v-model:text="better" class="min-h-[13.5rem] flex-1" :subject="ready" :dragging="dragging" :starting="starting" @remove="ready = null" @start="start" />
          </section>
        </div>
        <p class="sr-only" role="status">{{ told }}</p>

        <BuilderWorkList class="mt-9" :fresh="fresh" />
      </div>
    </div>
    <BuilderList v-if="store.canBuild" :subjects="own" :chosen="ready?.id ?? null" @choose="put" @drag="(subject) => { dragged = subject }" />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import ChatComposer from '~/components/chat/ChatComposer.vue'
import ChatModelMenu from '~/components/chat/ChatModelMenu.vue'
import BuilderChoice from './BuilderChoice.vue'
import BuilderList from './BuilderList.vue'
import BuilderOrder from './BuilderOrder.vue'
import BuilderPackage from './BuilderPackage.vue'
import BuilderWorkList from './BuilderWorkList.vue'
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

const { t } = useLocalization()
const router = useRouter()
const store = useAgentBuilderStore()
const agents = useAgentDefinitionStore()
const teams = useAgentTeamDefinitionStore()
const catalog = useChatModelCatalog()

/** All he can evaluate or improve; the app's own Daily Assistant is not his to change. */
const own = computed<BuilderTarget[]>(() => [
  ...agents.sharedAgentDefinitions.filter((entry) => entry.id !== DEFAULT_CHAT_AGENT_DEFINITION_ID).map((entry) => ({ kind: 'agent' as const, id: entry.id, name: entry.name, description: entry.description })),
  ...teams.sharedAgentTeamDefinitions.map((entry) => ({ kind: 'team' as const, id: entry.id, name: entry.name, description: entry.description })),
].sort((a, b) => a.name.localeCompare(b.name)))

// ---- One he has ----
const ready = ref<BuilderTarget | null>(null)
const better = ref('')
const put = (subject: BuilderTarget) => { ready.value = subject }
/** What is on its way from the list; anything else that is dragged over the page is not ours. */
const dragged = ref<BuilderTarget | null>(null)
const above = ref(false)
const dragging = computed(() => (!dragged.value ? 'no' : above.value ? 'over' : 'away'))
const over = (event: DragEvent) => { if (!dragged.value || !store.canBuild) return; event.preventDefault(); above.value = true }
const leave = (event: DragEvent) => { if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) above.value = false }
const drop = () => { if (dragged.value && store.canBuild) put(dragged.value); dragged.value = null; above.value = false }

const starting = ref(false)
const fresh = ref<string | null>(null)
const told = ref('')
/** He stays here, so that he can start the next one. */
const start = async () => {
  const subject = ready.value
  if (!subject || starting.value) return
  starting.value = true
  try {
    fresh.value = await store.startTarget(subject, better.value.trim(), settings())
    told.value = t('agentBuilder.improve.started', { name: subject.name })
    ready.value = null
    better.value = ''
  } finally { starting.value = false }
}

// ---- A new one ----
/** Ours at first. */
const chosen = ref('')
const builder = computed(() => store.builders.find((entry) => entry.id === chosen.value) ?? store.builders[0] ?? null)
/** Where there is a choice, the conversation names whom he chose; else it is the Agent Builder. */
const settings = () => ({ model: model.value, builder: store.builders.length > 1 ? builder.value : null })
const context = builderContext('temp-agent-builder')
/** Creating needs him to go on writing: its conversation opens at once. */
const target: ComposerTarget = {
  key: 'temp-agent-builder', context, draftOwner: buildAgentDraftContextFileOwner('temp-agent-builder'), access: 'draft',
  send: async () => {
    const text = context.requirement.trim()
    if (!text) return
    const files = [...context.contextFilePaths]
    context.requirement = ''
    context.contextFilePaths = []
    await router.push(`/agent-builder/${store.startWords(text, { ...settings(), files })}`)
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

<style scoped>
/* The box fills its half: the writing field takes the height, the buttons stay at the bottom. */
.builder-create { display: flex; flex-direction: column; }
.builder-create > :deep(:nth-child(2)) { flex: 1 1 auto; }
</style>
