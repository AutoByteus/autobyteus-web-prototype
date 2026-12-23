<template>
  <!-- One piece of work: the app's conversation, with the agent it is about in the head. -->
  <div class="flex h-full min-h-0 flex-col bg-white" data-testid="builder-conversation">
    <!-- The run view's head. pr: the tools icon of a start surface stands at the right. -->
    <div class="flex min-w-0 shrink-0 items-center gap-3 border-b border-gray-100 py-2 pl-3 pr-14 sm:pl-4">
      <BuilderAvatar v-if="work.subject" :target="work.subject" size="header" />
      <span v-else class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-dashed border-gray-300 text-gray-400"><Icon icon="heroicons:plus" class="h-4 w-4" aria-hidden="true" /></span>
      <h1 class="min-w-0 truncate text-base font-medium text-gray-800">{{ work.subject?.name ?? t(work.newKind === 'team' ? 'agentBuilder.rows.newTeam' : 'agentBuilder.rows.newAgent') }}</h1>
      <span class="flex shrink-0 items-center gap-1.5 text-sm text-gray-600" data-testid="builder-state"><BuilderStateDot :state="work.state" />{{ t(`agentBuilder.state.${work.state}`) }}</span>
      <BuilderComputers class="ml-auto shrink-0" />
    </div>
    <div class="flex min-h-0 flex-1 flex-col gap-3 p-4">
      <AgentConversationFeed
        class="min-h-0 flex-1"
        :conversation="context.state.conversation"
        :run-id="context.state.runId"
        :agent-name="AGENT_BUILDER.name"
        :user-avatar-url="person.avatarUrl"
        :presentation-revision="context.state.eventMonitorPresentationRevision"
        :show-token-costs="false"
        :show-total-usage="false"
      />
      <ChatComposer ref="composer" :key="work.id" class="shrink-0" :target="target" :placeholder="t('agentBuilder.answer.placeholder', { name: AGENT_BUILDER.name })" :skill-options="null" autofocus />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted } from 'vue'
import { Icon } from '@iconify/vue'
import ChatComposer from '~/components/chat/ChatComposer.vue'
import AgentConversationFeed from '~/components/workspace/agent/AgentConversationFeed.vue'
import BuilderAvatar from './BuilderAvatar.vue'
import BuilderComputers from './BuilderComputers.vue'
import BuilderStateDot from './BuilderStateDot.vue'
import type { ComposerTarget } from '~/composables/agentInput/useComposerTarget'
import { useLocalization } from '~/composables/useLocalization'
import { AGENT_BUILDER, type Work } from '~/prototype/builder/builderWorld.mjs'
import { useAgentBuilderStore } from '~/stores/agentBuilderStore'
import { usePersonProfileStore } from '~/stores/personProfileStore'
import { buildAgentDraftContextFileOwner } from '~/utils/contextFiles/contextFileOwner'

const props = defineProps<{ work: Work }>()
const { t } = useLocalization()
const store = useAgentBuilderStore()
const person = usePersonProfileStore()
void person.ensureLoaded()

// While something is missing, the card shows by itself when it is there (set up in this window or another one).
let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => { void store.checkNode(); timer = setInterval(() => { if (props.work.log.at(-1)?.card?.type === 'need') void store.checkNode() }, 1500) })
onBeforeUnmount(() => clearInterval(timer))

const context = computed(() => store.contextOf(props.work))
const target = computed<ComposerTarget>(() => {
  const own = context.value
  const id = props.work.id
  return {
    key: own.state.runId, context: own, draftOwner: buildAgentDraftContextFileOwner(own.state.runId), access: 'live',
    send: async () => { const text = own.requirement.trim(); if (!text) return; own.requirement = ''; own.contextFilePaths = []; store.answer(id, text) },
    interrupt: () => store.stop(id),
  }
})
</script>
