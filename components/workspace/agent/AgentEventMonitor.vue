<template>
  <!-- On the phone (autobyteus-506): the phone conversation layout, at the phone's Text size through the root font size
       (autobyteus-525); the desktop keeps its own. -->
  <div
    ref="monitorRoot"
    class="relative flex h-full min-h-0 flex-col gap-3 overflow-hidden overscroll-none p-4"
    :class="{ 'phone-conversation': phoneConversation, 'composer-folded': composerFolded }"
    data-testid="agent-event-monitor"
    @mousedown="justUnfolded && $event.preventDefault()"
  >
    <AgentConversationFeed
      class="min-h-0 flex-1"
      :conversation="conversation"
      :pending-messages="historyContext?.state.pendingMessages ?? []"
      :run-id="effectiveRunId"
      :agent-name="agentName"
      :agent-avatar-url="agentAvatarUrl"
      :user-avatar-url="userAvatarUrl"
      :peer-run-node="peerRunNode"
      :inter-agent-sender-name-by-id="interAgentSenderNameById"
      :compaction-activities="compactionActivities"
      :presentation-revision="presentationRevision"
      :history-state="earlier.state.value"
      :open-request="openRequest"
      :form-request-id="form.formRequestId"
      :can-load-earlier="earlier.canLoadEarlier.value"
      :earlier-pages-loaded="historyContext?.state.earlierPagesLoaded === true"
      :enable-event-monitor-file-actions="true"
      @file-path-action="handleFilePathAction"
      @load-earlier="earlier.loadEarlier"
      @back-to-latest="earlier.backToLatest"
      @pointerdown.capture="foldTap.onPointerDown"
      @click="onConversationClick"
    />

    <!-- Why a file link did not open: on read-only conversations too (autobyteus-426 REQ-019). -->
    <div v-if="filePreviewStatus" class="shrink-0">
      <p
        class="mb-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800"
        role="status"
        aria-live="polite"
        data-testid="event-monitor-file-preview-status"
      >
        {{ filePreviewStatus }}
      </p>
    </div>
    <!-- autobyteus-732 (DEC-013): a run an application started is read-only here; the application gives it its work. -->
    <!-- evaluations-927 (design): no builder on this node: what is missing stands where he would write. -->
    <BuilderPackage v-if="builderMissing" class="shrink-0" />
    <ApplicationOwnedRunNotice v-else-if="!readOnly && owningApplication" class="m-3 shrink-0" :application-id="owningApplication.applicationId" />
    <!-- phone-fold-composer-836: on a phone the box folds into the bottom-right button and back; it stays mounted (hidden),
         so the draft, its files and skill tags stay exactly as they were, and the field can take focus in the same tap. -->
    <div v-else-if="!readOnly" v-show="!composerFolded" :id="composerRegionId" ref="composerRegion" class="shrink-0" :class="{ 'pointer-events-none': justUnfolded }" data-testid="agent-event-monitor-composer">
      <!-- agent-definition-reconnect-ui: the run's agent no longer exists → Reconnect; then "Reconnected". -->
      <AgentReconnectComposerNotice />
      <slot name="composerContext" />
      <!-- A mentioned unit that could not be involved in this run (REQ-008); hidden otherwise. -->
      <CollaboratorAddFailureNotice />
      <!-- A message that did not reach the node (autobyteus-540): its draft is back below; hidden otherwise. -->
      <MessageNotDeliveredNotice />
      <slot name="composer">
        <AgentUserInputForm :before-send="beforeSend" :skill-tagging="skillTagging" :placeholder="composerPlaceholder" />
      </slot>
    </div>
    <PhoneFoldedComposer v-if="composerFolded" v-show="!answeringInConversation" :controls="composerRegionId" @unfold="unfoldComposer" />
  </div>
</template>

<script setup lang="ts">
import AgentReconnectComposerNotice from '~/components/workspace/reconnect/AgentReconnectComposerNotice.vue';
import { computed, nextTick, onBeforeUnmount, provide, ref, useId, watch } from 'vue';
import PhoneFoldedComposer from '~/components/agentInput/PhoneFoldedComposer.vue';
import { onScreenKeyboardShowing, useConversationTapToFold, useOnScreenKeyboardShowing, usePhoneFoldAvailable, useStayAtLatest } from '~/composables/agentInput/usePhoneComposerFold';
import { useComposerTarget } from '~/composables/agentInput/useComposerTarget';
import { useVoiceInputStore } from '~/stores/voiceInputStore';
import { useWorkspaceToolReveal } from '~/composables/layout/useWorkspaceToolReveal';
import { useMobileNavigation } from '~/composables/mobile/useMobileNavigation';
import { isMobileRemoteAccessRuntime } from '~/utils/remoteAccess/mobileRuntime';
import '~/assets/css/phone-conversation.css';
import type { Conversation } from '~/types/conversation';
import AgentUserInputForm from '~/components/agentInput/AgentUserInputForm.vue';
import BuilderPackage from '~/components/builder/BuilderPackage.vue';
import { useAgentBuilderStore } from '~/stores/agentBuilderStore';
import { isBuilderRun } from '~/utils/builderRuns';
import ApplicationOwnedRunNotice from '~/components/applications/ApplicationOwnedRunNotice.vue';
import type { RunOwnerApplication } from '~/stores/runHistoryTypes';
import CollaboratorAddFailureNotice from '~/components/agentInput/CollaboratorAddFailureNotice.vue';
import MessageNotDeliveredNotice from '~/components/agentInput/MessageNotDeliveredNotice.vue';
import type { SkillTaggingCapability } from '~/composables/agentInput/useSkillTagMenu';
import { useUserActionFormStore } from '~/stores/userActionFormStore';
import { useShownOpenRequest } from '~/composables/userActionRequests/useShownOpenRequest';
import AgentConversationFeed from '~/components/workspace/agent/AgentConversationFeed.vue';
import { useAgentActivityStore } from '~/stores/agentActivityStore';
import type { ConversationFileLink } from '~/utils/eventMonitorFilePaths/absoluteFilePathAction';
import { useEarlierHistory } from '~/services/agentStreaming/earlierHistory';
import type { AgentContext } from '~/types/agent/AgentContext';
import type { AgentRunReadSubject } from '~/types/agent/agentRunReadSubject';
import { FILE_ON_OTHER_NODE_MESSAGE_KEY, RUN_VIEW_FILES_KEY, remoteRunFileNode } from '~/composables/remoteRuns/remoteRunFile';
import { resolveConversationImage } from '~/utils/eventMonitorFilePaths/conversationImage';
import { useWindowNodeContextStore } from '~/stores/windowNodeContextStore';
import { useLocalization } from '~/composables/useLocalization';
import { usePersonProfileStore } from '~/stores/personProfileStore';

const props = defineProps<{
  conversation: Conversation;
  readOnly?: boolean;
  runId?: string;
  agentName?: string;
  agentAvatarUrl?: string | null;
  interAgentSenderNameById?: Record<string, string>;
  beforeSend?: () => void | Promise<void>;
  presentationRevision?: number;
  /** The view whose earlier history scrolling up reads (autobyteus-688 C-4); none: no earlier history here. */
  historyContext?: AgentContext | null;
  browseSubject: AgentRunReadSubject;
  /** `/` skill tags in the box; standalone agent runs only. */
  skillTagging?: SkillTaggingCapability | null;
  /** Composer placeholder when there are no skill tags (e.g. "Message code reviewer…"). */
  composerPlaceholder?: string | null;
  /** The installed application that started this run: its notice replaces the box (autobyteus-732, G). */
  owningApplication?: RunOwnerApplication | null;
}>();

const activityStore = useAgentActivityStore();
const windowNodeContextStore = useWindowNodeContextStore();
const effectiveRunId = computed(() => props.runId || props.conversation.id);
const form = useUserActionFormStore();
const builderMissing = computed(() => isBuilderRun(effectiveRunId.value) && !useAgentBuilderStore().canBuild);
const openRequest = useShownOpenRequest(() => effectiveRunId.value);
// The person's picture beside their messages (autobyteus-674 W-3), read once per page. `UserMessage` shows it only on a
// message this node's person wrote: in a run another node runs, the message that node marks as this node's owner's
// (autobyteus-685 D2); every other message shows the default icon.
const personProfileStore = usePersonProfileStore();
void personProfileStore.ensureLoaded();
/** The node that runs this run, as this node labels it, when another node runs it. */
const peerRunNode = computed(() => remoteRunFileNode(effectiveRunId.value));
const userAvatarUrl = computed(() => personProfileStore.avatarUrl);
const compactionActivities = computed(() => activityStore.getCompactionActivities(effectiveRunId.value));
const filePreviewStatus = ref('');
// The monitor is reused across runs: a status line about one run's file does not stay on another (autobyteus-647 D-6).
watch(effectiveRunId, () => { filePreviewStatus.value = ''; });
const revealTool = useWorkspaceToolReveal();
// Taken in setup: it reads the route through inject, which the lazily created opener cannot (autobyteus-427).
const mobileNavigation = isMobileRemoteAccessRuntime() ? useMobileNavigation() : null;
/** The phone's conversation layout; never on the desktop. */
const phoneConversation = isMobileRemoteAccessRuntime();
let isLive = true;
onBeforeUnmount(() => { isLive = false; });
/* phone-fold-composer-836: folding the box on a phone. A run screen always opens with the box open; the fold lasts
   while this run stays on screen (nothing is saved); sending never folds. */
const foldAvailable = usePhoneFoldAvailable(phoneConversation);
const folded = ref(false);
const monitorRoot = ref<HTMLElement | null>(null);
useStayAtLatest(monitorRoot, foldAvailable);
const composerRegion = ref<HTMLElement | null>(null);
const composerRegionId = `run-composer-${useId()}`;
/** No box, no button: read-only and application-owned runs, and an Agent Builder run whose notice stands in its place. */
const hasComposer = computed(() => !props.readOnly && !props.owningApplication && !builderMissing.value);
const composerFolded = computed(() => foldAvailable.value && hasComposer.value && folded.value);
watch(effectiveRunId, () => { folded.value = false; });
watch(foldAvailable, (available) => { if (!available) folded.value = false; });
const composerField = () => composerRegion.value?.querySelector('textarea') ?? null;
const composerHasFocus = () => Boolean(composerRegion.value && document.activeElement instanceof HTMLElement
  && composerRegion.value.contains(document.activeElement));
const isTextField = (el: Element | null) => el instanceof HTMLTextAreaElement
  || (el instanceof HTMLInputElement && !['checkbox', 'radio', 'button', 'submit'].includes(el.type));
/** The person types in a request card with the keyboard up: the folded buttons stay away until the keyboard is gone, so
    they never lie over the card's Send (not even in the tap on Send, which takes the focus out of the field). */
const keyboardShowing = useOnScreenKeyboardShowing();
const answeringInConversation = ref(false);
watch(keyboardShowing, (showing) => { answeringInConversation.value = showing && folded.value && isTextField(document.activeElement); });
const voiceInput = useVoiceInputStore();
const foldTap = useConversationTapToFold({
  // The keyboard is open only when a text field of this screen has focus and the keyboard really shows (round 2: on
  // Android the keyboard can be put away while the field keeps focus; that tap folds).
  keyboardOpen: () => isTextField(document.activeElement) && onScreenKeyboardShowing(),
  mayFold: () => !folded.value && !(voiceInput.isStarting || voiceInput.isRecording || voiceInput.isTranscribing),
  closeKeyboard: () => { (document.activeElement as HTMLElement | null)?.blur(); },
  fold: () => {
    if (composerHasFocus()) (document.activeElement as HTMLElement).blur();
    folded.value = true;
  },
});
const onConversationClick = (event: MouseEvent) => {
  if (!foldAvailable.value || !hasComposer.value) return;
  foldTap.onClick(event);
};
/** The box's Send stands where the button was: for its first half second the box takes no tap (as a request card does),
    so the second tap of a double tap never sends a waiting draft; the field keeps the focus and the keyboard. */
const justUnfolded = ref(false);
let justUnfoldedTimer: ReturnType<typeof setTimeout> | undefined;
onBeforeUnmount(() => clearTimeout(justUnfoldedTimer));
/** The button brings the box back with the cursor in its field, so the keyboard opens with it. The box is shown and the
    field focused synchronously inside the tap: iOS opens the keyboard only for a focus made within the gesture. */
const unfoldComposer = () => {
  justUnfolded.value = true;
  clearTimeout(justUnfoldedTimer);
  justUnfoldedTimer = setTimeout(() => { justUnfolded.value = false; }, 500);
  const region = composerRegion.value;
  if (region) region.style.display = '';
  folded.value = false;
  composerField()?.focus();
  void nextTick(() => { if (document.activeElement !== composerField()) composerField()?.focus(); });
};
/** A notice about the box (a message that did not reach the node: its draft is back in the box) opens it. */
const composerTarget = useComposerTarget();
watch(() => composerTarget.value?.context.messageNotDelivered, (notice) => { if (notice) folded.value = false; });
const earlier = useEarlierHistory({ context: () => props.historyContext ?? null, subject: () => props.browseSubject });

const { t } = useLocalization();
// A path attachment of a message in a remote run is on that run's node: this status line says so and nothing is read
// (autobyteus-471 REQ-003). File links decide the same in `useEventMonitorFilePreview`, pictures in the resolver here.
provide(RUN_VIEW_FILES_KEY, {
  refuseRemoteRunPath: () => {
    const node = remoteRunFileNode(effectiveRunId.value);
    if (node) filePreviewStatus.value = t(FILE_ON_OTHER_NODE_MESSAGE_KEY, { node });
    return node !== null;
  },
  imageResourceResolver: (source) => resolveConversationImage(source, {
    restBaseUrl: windowNodeContextStore.boundEndpoints.rest,
    onOtherNode: peerRunNode.value !== null,
  }),
});
const handleFilePathAction = async (action: ConversationFileLink): Promise<void> => {
  // Keep the launcher effect boundary out of Markdown rendering and passive
  // message arrival. It is created only for explicit user activation.
  const originRunId = effectiveRunId.value;
  const isOriginCurrent = () => isLive && effectiveRunId.value === originRunId;
  const { useEventMonitorFilePreview } = await import('~/composables/useEventMonitorFilePreview');
  if (!isOriginCurrent()) return;
  const result = await useEventMonitorFilePreview({ revealTool, mobileNavigation, isOriginCurrent, originRunId: () => originRunId }).openPath(action);
  if (!isOriginCurrent()) return;
  filePreviewStatus.value = result.status === 'opened' ? '' : result.message;
};
</script>
