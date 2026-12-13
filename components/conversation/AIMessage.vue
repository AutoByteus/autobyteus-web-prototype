<template>
  <div>
    <div class="conv-turn flex items-start gap-3 pr-8">
      <!-- turn-failure-error-and-continue: a message that is only a platform notice (the runtime-switch marker, the continue notice) is
           not the agent speaking: an information icon takes the avatar's place, as in the product's notice rows. -->
      <div v-if="noticeOnly" class="conv-avatar flex h-9 w-9 shrink-0 items-center justify-center text-slate-400" aria-hidden="true" data-testid="notice-row-icon">
        <Icon icon="heroicons:information-circle" class="h-5 w-5" />
      </div>
      <div v-else class="conv-avatar h-9 w-9 shrink-0 overflow-hidden rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center">
        <img
          v-if="showAvatarImage"
          :src="avatarUrl"
          :alt="`${displayAgentName} avatar`"
          class="h-full w-full object-cover"
          @error="avatarLoadError = true"
        />
        <span v-else class="text-xs font-semibold tracking-wide text-slate-600">{{ avatarInitials }}</span>
      </div>

      <!-- The phone's speaker line (autobyteus-506); hidden on the desktop. -->
      <span v-if="!noticeOnly" class="conv-speaker" aria-hidden="true">{{ displayAgentName }}</span>
      <div class="conv-body min-w-0 flex-1 pt-0.5">
        <span v-if="!noticeOnly" class="sr-only">{{ displayAgentName }}</span>
        <div>
          <template v-for="(segment, segmentIndex) in message.segments" :key="segmentIndex">
            <TextSegment
              v-if="segment.type === 'text'"
              :content="segment.content"
              :enable-event-monitor-file-actions="enableEventMonitorFileActions"
              @file-path-action="emit('file-path-action', $event)"
            />
            <WriteFileCommandSegment
              v-else-if="segment.type === 'write_file'"
              :segment="segment"
              :conversation-id="runId"
            />
            <EditFileCommandSegment
              v-else-if="segment.type === 'edit_file'"
              :segment="segment"
              :conversation-id="runId"
            />
            <TerminalCommandSegment
              v-else-if="segment.type === 'terminal_command'"
              :segment="segment"
              :conversation-id="runId"
            />
            <ThinkSegment
              v-else-if="segment.type === 'think'"
              :content="segment.content"
              :enable-event-monitor-file-actions="enableEventMonitorFileActions"
              @file-path-action="emit('file-path-action', $event)"
            />
            <ToolCallSegment
              v-else-if="segment.type === 'tool_call'"
              :segment="segment"
              :conversation-id="runId"
            />
            <SystemTaskNotificationSegment
              v-else-if="segment.type === 'system_task_notification'"
              :segment="segment"
              :enable-event-monitor-file-actions="enableEventMonitorFileActions"
              @file-path-action="emit('file-path-action', $event)"
            />
            <InterAgentMessageSegment
              v-else-if="segment.type === 'inter_agent_message'"
              :segment="segment"
              :sender-display-name="resolveInterAgentSenderDisplayName(segment.senderAgentRunId)"
              :enable-event-monitor-file-actions="enableEventMonitorFileActions"
              @file-path-action="emit('file-path-action', $event)"
            />
            <MediaSegment
              v-else-if="segment.type === 'media'"
              :segment="segment"
            />
            <ErrorSegment
              v-else-if="segment.type === 'error'"
              :segment="segment"
            />
            <TurnFailureSegment
              v-else-if="segment.type === 'turn_failure'"
              :segment="segment"
              :run-id="runId"
              :message-index="messageIndex"
            />
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { Icon } from '@iconify/vue';
import type { AIMessage } from '~/types/conversation';
import TextSegment from '~/components/conversation/segments/TextSegment.vue';
import TerminalCommandSegment from '~/components/conversation/segments/TerminalCommandSegment.vue';
import ThinkSegment from '~/components/conversation/segments/ThinkSegment.vue';
import ToolCallSegment from '~/components/conversation/segments/ToolCallSegment.vue';
import WriteFileCommandSegment from '~/components/conversation/segments/WriteFileCommandSegment.vue';
import SystemTaskNotificationSegment from '~/components/conversation/segments/SystemTaskNotificationSegment.vue';
import InterAgentMessageSegment from '~/components/conversation/segments/InterAgentMessageSegment.vue';
import MediaSegment from '~/components/conversation/segments/MediaSegment.vue';
import ErrorSegment from '~/components/conversation/segments/ErrorSegment.vue';
import TurnFailureSegment from '~/components/conversation/segments/TurnFailureSegment.vue';
import EditFileCommandSegment from '~/components/conversation/segments/EditFileCommandSegment.vue';
import type { AbsoluteFilePathAction } from '~/utils/eventMonitorFilePaths/absoluteFilePathAction';

const props = defineProps<{
  message: AIMessage;
  runId: string;
  agentName?: string;
  agentAvatarUrl?: string | null;
  interAgentSenderNameById?: Record<string, string>;
  messageIndex: number;
  enableEventMonitorFileActions?: boolean;
}>();

const emit = defineEmits<{
  (event: 'file-path-action', action: AbsoluteFilePathAction): void;
}>();

const avatarLoadError = ref(false);

/** Only platform notices in this message: it is not the agent speaking. */
const noticeOnly = computed(() => {
  const segments = props.message.segments ?? [];
  return segments.length > 0 && segments.every((segment) => segment.type === 'system_task_notification');
});

const displayAgentName = computed(() => {
  const raw = props.agentName?.trim() || '';
  return raw || 'Agent';
});

const avatarUrl = computed(() => props.agentAvatarUrl || '');
const showAvatarImage = computed(() => Boolean(avatarUrl.value) && !avatarLoadError.value);

const avatarInitials = computed(() => {
  const parts = displayAgentName.value.split(/\s+/).filter(Boolean).slice(0, 2);
  const initials = parts.map(part => part[0]?.toUpperCase() || '').join('');
  return initials || 'AI';
});

watch(() => props.agentAvatarUrl, () => {
  avatarLoadError.value = false;
});

const resolveInterAgentSenderDisplayName = (senderAgentRunId: string): string | undefined => {
  const normalizedSenderRunId = String(senderAgentRunId || '').trim();
  if (!normalizedSenderRunId) {
    return undefined;
  }
  return props.interAgentSenderNameById?.[normalizedSenderRunId];
};

</script>

<style scoped>
pre {
  white-space: pre-wrap;
  word-wrap: break-word;
}
</style>
