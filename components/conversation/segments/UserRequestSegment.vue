<template>
  <RequestCard v-if="open && request" ref="cardRef" :card="card" :data-action="request.action" />
  <ToolCallSegment v-else :segment="segment" :conversation-id="conversationId" />
</template>

<script setup lang="ts">
/**
 * request-user-action-1016, closed-request-card-1047 (design): what an agent asks the user for. While the request is open it
 * is a form in place of the tool call's card; before and afterwards the call is the ordinary card of any tool.
 */
import { computed, getCurrentInstance, ref, type ComponentPublicInstance } from 'vue';
import type { ToolCallSegment as ToolCall } from '~/types/segments';
import type { UserRequest } from '~/prototype/user-requests/userRequestsFixture';
import ToolCallSegment from '~/components/conversation/segments/ToolCallSegment.vue';
import RequestCard from '~/components/conversation/segments/userRequest/RequestCard.vue';
import { shownRequestIdOf } from '~/prototype/user-requests/userRequestsWorld';
import { useUserRequestCard } from '~/composables/useUserRequestCard';
import { useRequestInView } from '~/composables/useRequestInView';
import { isMobileRemoteAccessRuntime } from '~/utils/remoteAccess/mobileRuntime';
import type { ConversationFileLink } from '~/utils/eventMonitorFilePaths/absoluteFilePathAction';

const props = defineProps<{ segment: ToolCall; conversationId: string }>();
const emit = defineEmits<{ (event: 'file-path-action', action: ConversationFileLink): void }>();

const phone = isMobileRemoteAccessRuntime();
const request = computed<UserRequest | null>(() => {
  const input = props.segment.arguments as Record<string, unknown> | undefined;
  return input?.action ? ({ id: props.segment.invocationId, ...input } as UserRequest) : null;
});
const open = computed(() => props.segment.status === 'success' && shownRequestIdOf(props.conversationId) === props.segment.invocationId);

const cardRef = ref<ComponentPublicInstance | null>(null);
const root = computed(() => (cardRef.value?.$el as HTMLElement | undefined) ?? null);
const card = useUserRequestCard({ request, runId: () => props.conversationId, root, openFile: (action) => emit('file-path-action', action) });
// One root element: the form or the card that stands in its place.
const self = getCurrentInstance();
useRequestInView(root, phone, { open, place: () => (self?.proxy?.$el as HTMLElement | undefined) ?? null });
</script>
