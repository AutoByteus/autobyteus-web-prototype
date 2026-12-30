<template>
  <!-- request-user-action-1016 (design): what an agent asks the user for. While the request is open it is a card, in place
       of the tool call's own line; afterwards one small line says what was asked. -->
  <ToolCallSegment v-if="segment.status !== 'success' || !request" :segment="segment" :conversation-id="conversationId" />

  <!-- Three directions until one is chosen (prototype/user-requests/cardDirection.ts). -->
  <component :is="CARDS[cardDirection]" v-else-if="open" ref="cardRef" :card="card" :data-action="request.action" />

  <!-- On the phone it is plain text: his message under it shows what he answered, and the phone's activity has no details. -->
  <component
    :is="phone ? 'p' : 'button'"
    v-else
    :type="phone ? undefined : 'button'"
    class="my-2 flex max-w-full items-center gap-1.5 py-0.5 text-left text-xs leading-5 text-gray-500 sm:max-w-xl"
    :class="phone ? '' : 'rounded hover:text-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'"
    data-testid="user-request-closed"
    v-on="phone ? {} : { click: openActivity }"
  >
    <Icon icon="heroicons:hand-raised-20-solid" class="h-4 w-4 flex-shrink-0 text-gray-400" aria-hidden="true" />
    <span class="min-w-0" :class="phone ? 'break-words' : 'truncate'">{{ closedLine }}</span>
    <Icon v-if="!phone" icon="heroicons:chevron-right-20-solid" class="h-4 w-4 flex-shrink-0 text-gray-400" aria-hidden="true" />
  </component>
</template>

<script setup lang="ts">
import { computed, ref, type ComponentPublicInstance } from 'vue';
import { Icon } from '@iconify/vue';
import type { ToolCallSegment as ToolCall } from '~/types/segments';
import type { UserRequest } from '~/prototype/user-requests/userRequestsFixture';
import ToolCallSegment from '~/components/conversation/segments/ToolCallSegment.vue';
import RequestBoxCard from '~/components/conversation/segments/userRequest/RequestBoxCard.vue';
import RequestNoteCard from '~/components/conversation/segments/userRequest/RequestNoteCard.vue';
import RequestReplyCard from '~/components/conversation/segments/userRequest/RequestReplyCard.vue';
import { cardDirection } from '~/prototype/user-requests/cardDirection';
import { openRequestIdOf } from '~/prototype/user-requests/userRequestsWorld';
import { askedLine } from '~/utils/userRequests/requestAnswers';
import { useUserRequestCard } from '~/composables/useUserRequestCard';
import { useRequestInView } from '~/composables/useRequestInView';
import { useLocalization } from '~/composables/useLocalization';
import { useActiveContextStore } from '~/stores/activeContextStore';
import { useAgentActivityStore } from '~/stores/agentActivityStore';
import { useRightSideTabs } from '~/composables/useRightSideTabs';
import { isMobileRemoteAccessRuntime } from '~/utils/remoteAccess/mobileRuntime';
import type { ConversationFileLink } from '~/utils/eventMonitorFilePaths/absoluteFilePathAction';

const props = defineProps<{ segment: ToolCall; conversationId: string }>();
const emit = defineEmits<{ (event: 'file-path-action', action: ConversationFileLink): void }>();

const CARDS = { a: RequestBoxCard, b: RequestNoteCard, c: RequestReplyCard };
const { t } = useLocalization();
const phone = isMobileRemoteAccessRuntime();
const request = computed<UserRequest | null>(() => {
  const input = props.segment.arguments as Record<string, unknown> | undefined;
  return input?.action ? ({ id: props.segment.invocationId, ...input } as UserRequest) : null;
});
const closedLine = computed(() => (request.value ? askedLine(request.value, t) : ''));
const open = computed(() => openRequestIdOf(props.conversationId) === props.segment.invocationId);

const cardRef = ref<ComponentPublicInstance | null>(null);
const root = computed(() => (cardRef.value?.$el as HTMLElement | undefined) ?? null);
const card = useUserRequestCard({ request, runId: () => props.conversationId, root, openFile: (action) => emit('file-path-action', action) });
useRequestInView(root, phone);

/** The whole request, in the activity beside the chat (computer only). */
const activeContextStore = useActiveContextStore();
const { setActiveTab } = useRightSideTabs();
const openActivity = () => {
  const runId = activeContextStore.activeAgentContext?.state.runId;
  if (runId) useAgentActivityStore().setHighlightedActivity(runId, props.segment.invocationId);
  setActiveTab('progress');
};
</script>
