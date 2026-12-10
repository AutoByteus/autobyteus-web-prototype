<template>
  <div
    class="system-task-notification mb-4 text-gray-900 dark:text-slate-100"
    data-testid="system-task-notification-segment"
    role="note"
    :aria-label="label || $t('workspace.components.conversation.segments.SystemTaskNotificationSegment.system_task_notification')"
  >
    <div
      v-if="label"
      class="mb-1 text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-slate-400"
      data-testid="system-task-notification-label"
    >
      {{ label }}
    </div>
    <MarkdownRenderer
      :content="body"
      :enable-event-monitor-file-actions="enableEventMonitorFileActions"
      @file-path-action="emit('file-path-action', $event)"
    />
    <!-- turn-failure-error-and-continue: the failed turn's request is quoted for the agent; the row keeps it behind a
         disclosure so a long request does not fill the chat. -->
    <details v-if="continuedRequest" class="mt-1 text-xs" data-testid="turn-continue-request">
      <summary class="cursor-pointer select-none font-medium text-gray-500 hover:text-gray-700 dark:text-slate-400">{{ $t('turnFailure.notice.showRequest') }}</summary>
      <MarkdownRenderer
        class="mt-1"
        :content="continuedRequest"
        :enable-event-monitor-file-actions="enableEventMonitorFileActions"
        @file-path-action="emit('file-path-action', $event)"
      />
    </details>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { SystemTaskNotificationSegment } from '~/types/segments';
import MarkdownRenderer from '~/components/conversation/segments/renderer/MarkdownRenderer.vue';
import type { AbsoluteFilePathAction } from '~/utils/eventMonitorFilePaths/absoluteFilePathAction';
import { useLocalization } from '~/composables/useLocalization';
import {
  RESTART_REMINDER_NOTICE_HEADER,
  RESTART_REMINDER_NOTICE_SENDER_ID,
  restartReminderInLocalTime,
} from '~/utils/restartReminderLocalTime';

/** The platform's skill update notice: its sender, or its header (replayed history, Team streams). */
const SKILL_UPDATE_NOTICE_SENDER_ID = 'system.skill_update_notifier';
const SKILL_UPDATE_NOTICE_HEADER = '[Platform notice — skill updated]';
/** The platform's tool list notice: its sender, or its header (replayed history, Team streams). */
const TOOL_LIST_UPDATE_NOTICE_SENDER_ID = 'system.tool_list_update_notifier';
const TOOL_LIST_UPDATE_NOTICE_HEADER = '[Platform notice — tools updated]';
const TOOL_LIST_UPDATE_NOTICE_LEAD = 'Your tools changed.';
/** The agent runtime switch marker: its sender (live notice and recorded marker). */
const RUNTIME_HANDOVER_NOTICE_SENDER_ID = 'system.runtime_handover';
/** turn-failure-error-and-continue: the continue notice stored when a failed turn is continued (server: FAILED_TURN_CONTINUE_SENDER_ID). */
const FAILED_TURN_CONTINUE_SENDER_ID = 'system.failed_turn_continue';
/** The fixed line that opens the quoted request in that notice's text. */
const FAILED_TURN_REQUEST_LINE = 'The request of that turn (the task in progress, not a new request):';

const props = withDefaults(defineProps<{
  segment: SystemTaskNotificationSegment;
  enableEventMonitorFileActions?: boolean;
}>(), { enableEventMonitorFileActions: false });

const emit = defineEmits<{
  (event: 'file-path-action', action: AbsoluteFilePathAction): void;
}>();

const { t, resolvedLocale } = useLocalization();

const isSkillUpdate = computed(() =>
  props.segment.senderId === SKILL_UPDATE_NOTICE_SENDER_ID
  || props.segment.content.startsWith(SKILL_UPDATE_NOTICE_HEADER));

const isToolsUpdate = computed(() =>
  props.segment.senderId === TOOL_LIST_UPDATE_NOTICE_SENDER_ID
  || props.segment.content.startsWith(TOOL_LIST_UPDATE_NOTICE_HEADER));

const isRuntimeChange = computed(() => props.segment.senderId === RUNTIME_HANDOVER_NOTICE_SENDER_ID);

const isRestartReminder = computed(() =>
  props.segment.senderId === RESTART_REMINDER_NOTICE_SENDER_ID
  || props.segment.content.startsWith(RESTART_REMINDER_NOTICE_HEADER));

const isTurnContinue = computed(() => props.segment.senderId === FAILED_TURN_CONTINUE_SENDER_ID);

const label = computed(() => {
  if (isTurnContinue.value) return t('turnFailure.notice.label');
  if (isRuntimeChange.value) return t('workspace.components.conversation.segments.SystemTaskNotificationSegment.runtimeChanged');
  if (isSkillUpdate.value) return t('workspace.components.conversation.segments.SystemTaskNotificationSegment.skillUpdated');
  if (isToolsUpdate.value) return t('workspace.components.conversation.segments.SystemTaskNotificationSegment.toolsUpdated');
  return '';
});

/**
 * A tool list notice shows only what changed: "Now available: a, b. No longer available: c." The restart reminder shows
 * its restart time in the viewer's time zone (autobyteus-526); the agent's text keeps UTC.
 */
/** The row shows what the agent read first; the quoted request after the fixed line is folded under "Show the request". */
const turnContinueParts = computed(() => {
  const text = props.segment.content.trim();
  const at = text.indexOf(FAILED_TURN_REQUEST_LINE);
  return at < 0
    ? { instruction: text, request: '' }
    : { instruction: text.slice(0, at).trim(), request: text.slice(at + FAILED_TURN_REQUEST_LINE.length).trim() };
});
const continuedRequest = computed(() => (isTurnContinue.value ? turnContinueParts.value.request : ''));

const body = computed(() => {
  if (isTurnContinue.value) return turnContinueParts.value.instruction;
  if (isRestartReminder.value) return restartReminderInLocalTime(props.segment.content, resolvedLocale.value);
  if (!isToolsUpdate.value) return props.segment.content;
  let text = props.segment.content;
  if (text.startsWith(TOOL_LIST_UPDATE_NOTICE_HEADER)) text = text.slice(TOOL_LIST_UPDATE_NOTICE_HEADER.length);
  text = text.trim();
  if (text.startsWith(TOOL_LIST_UPDATE_NOTICE_LEAD)) text = text.slice(TOOL_LIST_UPDATE_NOTICE_LEAD.length).trim();
  return text;
});
</script>
