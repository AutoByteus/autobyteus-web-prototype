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
    <!-- turn-failure-error-and-continue: the complete message the agent received (the hand-over first, then this notice's text),
         exactly as sent, behind a toggle so the chat stays calm. -->
    <details v-if="fullMessage" class="mt-1 text-xs" data-testid="turn-continue-full-message">
      <summary class="cursor-pointer select-none font-medium text-gray-500 hover:text-gray-700 dark:text-slate-400">{{ $t('turnFailure.notice.showFullMessage') }}</summary>
      <pre class="mt-1 whitespace-pre-wrap break-words rounded bg-gray-50 p-2 font-mono text-[0.75rem] leading-5 text-gray-700 dark:bg-gray-800 dark:text-gray-200" data-testid="turn-continue-full-message-text">{{ fullMessage }}</pre>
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

/**
 * The one rule: a notice row whose record carries a `preface` (the platform text the agent received in front of it) offers the
 * complete message: preface, a blank line, the notice's own text. A row without a preface offers nothing.
 */
const fullMessage = computed(() => {
  const preface = (props.segment.preface ?? '').trim();
  return preface ? `${preface}\n\n${props.segment.content.trim()}` : '';
});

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
const body = computed(() => {
  if (isTurnContinue.value) return props.segment.content.trim();
  if (isRestartReminder.value) return restartReminderInLocalTime(props.segment.content, resolvedLocale.value);
  if (!isToolsUpdate.value) return props.segment.content;
  let text = props.segment.content;
  if (text.startsWith(TOOL_LIST_UPDATE_NOTICE_HEADER)) text = text.slice(TOOL_LIST_UPDATE_NOTICE_HEADER.length);
  text = text.trim();
  if (text.startsWith(TOOL_LIST_UPDATE_NOTICE_LEAD)) text = text.slice(TOOL_LIST_UPDATE_NOTICE_LEAD.length).trim();
  return text;
});
</script>
