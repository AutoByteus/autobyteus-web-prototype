<template>
  <!-- request-user-action-1016 (design): what an agent asks the user for. While the request is open it is a card, in place
       of the tool call's own line; afterwards one small line says what was asked. -->
  <ToolCallSegment v-if="segment.status !== 'success' || !request" :segment="segment" :conversation-id="conversationId" />

  <!-- The hand stands in the card's left margin; everything else lines up beside it. A short action is only as wide as it needs. -->
  <section
    v-else-if="open"
    ref="cardRef"
    class="my-2 max-w-xl rounded-lg border border-gray-200 bg-white py-3.5 pl-[2.875rem] pr-4"
    :class="request.action === 'other' ? 'w-fit' : 'w-full'"
    :aria-labelledby="titleId"
    data-testid="user-request-card"
    :data-action="request.action"
  >
    <!-- An action: its name and the buttons on one line; a long name puts them below it. -->
    <form v-if="request.action === 'other'" ref="sendRowRef" class="scroll-my-4" novalidate @submit.prevent="submit">
      <div class="flex flex-wrap items-center gap-x-6 gap-y-2">
        <h3 :id="titleId" class="relative min-w-0 break-words text-sm font-semibold leading-5 text-gray-900">
          <Icon icon="heroicons:hand-raised-20-solid" class="absolute -left-[1.875rem] top-0 h-5 w-5 text-amber-500" aria-hidden="true" />
          <span data-testid="user-request-name">{{ name }}</span>
        </h3>
        <div class="flex flex-wrap items-center gap-2">
          <TurnFailureButton v-if="computerId" variant="primary" :class="BUTTON" :title="t('userRequest.showTitle')" data-testid="user-request-show" @click="show">
            <Icon icon="heroicons:computer-desktop" class="h-4 w-4" aria-hidden="true" />
            {{ t('userRequest.show') }}
          </TurnFailureButton>
          <TurnFailureButton type="submit" :variant="computerId ? 'secondary' : 'primary'" :class="BUTTON" :disabled="draft.sending" data-testid="user-request-send">
            <Icon v-if="draft.sending" icon="heroicons:arrow-path" class="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
            {{ draft.sending ? t('userRequest.sending') : t('userRequest.done') }}
          </TurnFailureButton>
        </div>
      </div>
      <UserRequestNotice v-if="draft.failed" class="mt-2" :failed="draft.failed" />
    </form>

    <form v-else novalidate @submit.prevent="submit">
      <!-- One question is its own heading. -->
      <h3 v-if="!single" :id="titleId" class="relative break-words text-sm font-semibold leading-5 text-gray-900">
        <Icon icon="heroicons:hand-raised-20-solid" class="absolute -left-[1.875rem] top-0 h-5 w-5 text-amber-500" aria-hidden="true" />
        <span data-testid="user-request-name">{{ name }}</span>
      </h3>

      <!-- Questions: a choice, several, or his own words. -->
      <div v-if="request.action === 'answer_questions'" class="space-y-6" :class="single ? '' : 'mt-4'">
        <div
          v-for="(question, index) in request.questions"
          :key="index"
          :role="question.choices ? (question.multiple ? 'group' : 'radiogroup') : undefined"
          :aria-labelledby="question.choices ? questionId(index) : undefined"
          :aria-describedby="question.choices && isMissing(index) ? missingId(index) : undefined"
          :aria-invalid="question.choices && isMissing(index) ? 'true' : undefined"
          :aria-required="question.choices && !question.multiple && !question.optional ? 'true' : undefined"
          class="scroll-my-4"
          data-testid="user-request-question"
        >
          <div class="relative flex items-baseline justify-between gap-3">
            <Icon v-if="single" icon="heroicons:hand-raised-20-solid" class="absolute -left-[1.875rem] top-0 h-5 w-5 text-amber-500" aria-hidden="true" />
            <component :is="single ? 'h3' : 'p'" :id="single ? titleId : undefined" class="min-w-0 break-words text-sm leading-5 text-gray-900" :class="single ? 'font-semibold' : 'font-medium'">
              <label :id="questionId(index)" :for="question.choices ? undefined : fieldId(index)" :data-testid="single ? 'user-request-name' : undefined">{{ question.text }}</label>
              <span v-if="question.multiple" class="ml-1.5 inline-block text-xs font-normal text-gray-500">{{ t('userRequest.multiple') }}</span>
            </component>
            <UserRequestSlot v-if="!single || question.optional" :id="missingId(index)" :optional="Boolean(question.optional)" :missing="isMissing(index)" />
          </div>

          <div v-if="question.choices" class="mt-2 flex gap-2" :class="isLong(question.choices) ? 'flex-col' : 'flex-wrap'">
            <button
              v-for="(choice, place) in question.choices"
              :key="choice"
              type="button"
              :role="question.multiple ? 'checkbox' : 'radio'"
              :aria-checked="isPicked(index, choice) ? 'true' : 'false'"
              :aria-describedby="isMissing(index) ? missingId(index) : undefined"
              :tabindex="question.multiple || place === stopOf(index, question.choices) ? 0 : -1"
              :disabled="draft.sending"
              :data-question="index"
              class="inline-flex max-w-full items-center rounded-md border text-left text-sm leading-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-60"
              :class="[
                phone ? 'min-h-11 py-2' : 'min-h-9 py-1.5',
                isPicked(index, choice) ? 'border-blue-500 bg-blue-50 text-blue-900' : 'border-gray-300 bg-white text-gray-800 enabled:hover:bg-gray-50',
                isLong(question.choices) ? 'w-full justify-between gap-3 pl-3 pr-2.5' : isPicked(index, choice) ? 'gap-1 pl-2 pr-2.5' : 'px-[1.1875rem]',
              ]"
              data-testid="user-request-choice"
              @click="pick(index, choice, Boolean(question.multiple))"
              @keydown="!question.multiple && moveChoice($event, index, question.choices)"
            >
              <!-- Picked: the tint and a check mark. A choice keeps its size, so nothing moves. -->
              <Icon v-if="isPicked(index, choice) || isLong(question.choices)" icon="heroicons:check-20-solid" class="h-4 w-4 flex-shrink-0 text-blue-600" :class="{ 'order-last': isLong(question.choices), invisible: !isPicked(index, choice) }" aria-hidden="true" />
              <span class="min-w-0 break-words">{{ choice }}</span>
            </button>
          </div>
          <textarea
            v-else
            :id="fieldId(index)"
            v-auto-grow
            rows="1"
            :value="String(draft.answers[index] ?? '')"
            :disabled="draft.sending"
            :aria-invalid="isMissing(index) ? 'true' : undefined"
            :aria-describedby="isMissing(index) ? missingId(index) : undefined"
            :aria-required="question.optional ? undefined : 'true'"
            :data-question="index"
            :class="[FIELD, isMissing(index) ? 'border-red-300' : 'border-gray-200']"
            data-testid="user-request-field"
            @input="write(index, $event.target as HTMLTextAreaElement)"
            @keydown.enter="onEnter($event)"
          />
        </div>
      </div>

      <!-- Files: each opens in the app's own viewer. Then two ways: they are fine, or he says what to change. -->
      <template v-else>
        <ul class="mt-1">
          <li v-for="path in request.reference_files" :key="path">
            <button
              type="button"
              class="-mx-2 flex max-w-[calc(100%+1rem)] items-center gap-2 rounded-md px-2 text-left text-sm text-blue-700 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
              :class="phone ? 'min-h-11 py-2.5' : 'min-h-8 py-1'"
              :title="path"
              :aria-label="t('userRequest.openFile', { name: fileName(path) })"
              data-testid="user-request-file"
              @click="openFile(path)"
            >
              <Icon icon="heroicons:document-text" class="h-4 w-4 flex-shrink-0 text-gray-400" aria-hidden="true" />
              <span class="min-w-0 truncate">{{ fileName(path) }}</span>
            </button>
          </li>
        </ul>
        <div v-if="draft.changing" class="mt-4 scroll-my-4" data-testid="user-request-question">
          <div class="flex items-baseline justify-between gap-3">
            <label :for="fieldId(0)" class="min-w-0 text-sm font-medium leading-5 text-gray-900">{{ t('userRequest.change') }}</label>
            <UserRequestSlot :id="missingId(0)" :optional="false" :missing="isMissing(0)" />
          </div>
          <textarea
            :id="fieldId(0)"
            v-auto-grow
            rows="1"
            :value="draft.review"
            :disabled="draft.sending"
            :aria-invalid="isMissing(0) ? 'true' : undefined"
            :aria-describedby="isMissing(0) ? missingId(0) : undefined"
            aria-required="true"
            data-question="0"
            :class="[FIELD, isMissing(0) ? 'border-red-300' : 'border-gray-200']"
            data-testid="user-request-field"
            @input="writeReview($event.target as HTMLTextAreaElement)"
            @keydown.enter="onEnter($event)"
          />
        </div>
      </template>

      <UserRequestNotice v-if="draft.failed" class="mt-4" :failed="draft.failed" />

      <div ref="sendRowRef" class="flex scroll-my-4 flex-wrap items-center gap-2" :class="[draft.failed ? 'mt-3' : request.action === 'answer_questions' && !single ? 'mt-6' : 'mt-4']">
        <TurnFailureButton type="submit" variant="primary" :class="BUTTON" :disabled="draft.sending" data-testid="user-request-send">
          <Icon v-if="draft.sending" icon="heroicons:arrow-path" class="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
          {{ draft.sending ? t('userRequest.sending') : request.action === 'review_files' && !draft.changing ? t('userRequest.looksGood') : t('userRequest.send') }}
        </TurnFailureButton>
        <TurnFailureButton v-if="request.action === 'review_files'" variant="secondary" :class="BUTTON" :disabled="draft.sending" data-testid="user-request-change" @click="toggleChange">
          {{ t(draft.changing ? 'userRequest.back' : 'userRequest.askForChanges') }}
        </TurnFailureButton>
        <!-- One question's "Please answer" stands beside Send, where he just was: its heading keeps the whole line. -->
        <UserRequestSlot v-if="single && isMissing(0)" :id="missingId(0)" :optional="false" missing class="ml-1" />
      </div>
    </form>
  </section>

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
import { computed, nextTick, ref, useId } from 'vue';
import { Icon } from '@iconify/vue';
import type { ToolCallSegment as ToolCall } from '~/types/segments';
import type { RequestQuestion, UserRequest } from '~/prototype/user-requests/userRequestsFixture';
import ToolCallSegment from '~/components/conversation/segments/ToolCallSegment.vue';
import TurnFailureButton from '~/components/conversation/TurnFailureButton.vue';
import UserRequestNotice from '~/components/conversation/segments/UserRequestNotice.vue';
import UserRequestSlot from '~/components/conversation/segments/UserRequestSlot.vue';
import { deliverAnswer, draftOf, exampleOfRun, openRequestIdOf, travel } from '~/prototype/user-requests/userRequestsWorld';
import { askedLine, filledIn, requestName } from '~/utils/userRequests/requestAnswers';
import { useRequestInView } from '~/composables/useRequestInView';
import { useLocalization } from '~/composables/useLocalization';
import { useActiveContextStore } from '~/stores/activeContextStore';
import { useAgentActivityStore } from '~/stores/agentActivityStore';
import { useRightSideTabs } from '~/composables/useRightSideTabs';
import { useComputerFocus } from '~/composables/useComputerFocus';
import { useMobileNavigation } from '~/composables/mobile/useMobileNavigation';
import { useWorkspaceToolReveal } from '~/composables/layout/useWorkspaceToolReveal';
import { isMobileRemoteAccessRuntime } from '~/utils/remoteAccess/mobileRuntime';
import { determineFilePreviewType } from '~/utils/fileExplorer/fileTypePolicy';
import type { ConversationFileLink } from '~/utils/eventMonitorFilePaths/absoluteFilePathAction';

const props = defineProps<{ segment: ToolCall; conversationId: string }>();
const emit = defineEmits<{ (event: 'file-path-action', action: ConversationFileLink): void }>();

const { t } = useLocalization();
const phone = isMobileRemoteAccessRuntime();
const uid = useId();
const titleId = `user-request-${uid}`;
const questionId = (index: number) => `${titleId}-q${index}`;
const fieldId = (index: number) => `${titleId}-f${index}`;
const missingId = (index: number) => `${titleId}-m${index}`;
const BUTTON = phone ? 'min-h-11 !px-5' : '';
/** A quiet field; 16 px on the phone, so it does not zoom in on the field. */
const FIELD = `mt-1.5 block scroll-my-3 w-full resize-none overflow-hidden rounded-md border bg-white px-3 text-gray-900 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500 ${phone ? 'min-h-11 py-2.5 text-base leading-6' : 'min-h-9 py-[0.4375rem] text-sm leading-5'}`;

const request = computed<UserRequest | null>(() => {
  const input = props.segment.arguments as Record<string, unknown> | undefined;
  return input?.action ? ({ id: props.segment.invocationId, ...input } as UserRequest) : null;
});
const name = computed(() => (request.value ? requestName(request.value, t) : ''));
const single = computed(() => request.value?.action === 'answer_questions' && request.value.questions.length === 1);
const closedLine = computed(() => (request.value ? askedLine(request.value, t) : ''));
const open = computed(() => openRequestIdOf(props.conversationId) === props.segment.invocationId);
const draft = computed(() => draftOf(props.segment.invocationId));
const cardRef = ref<HTMLElement | null>(null);
const sendRowRef = ref<HTMLElement | null>(null);
useRequestInView(cardRef, phone);

const vAutoGrow = { mounted: (el: HTMLTextAreaElement) => grow(el) };
const grow = (el: HTMLTextAreaElement) => { el.style.height = 'auto'; el.style.height = `${el.scrollHeight + 2}px`; };

// --- Questions ---
/** Long choices stand one under the other, short ones beside each other. A Chinese character is as wide as two letters. */
const isLong = (choices: string[]) => choices.some((choice) => [...choice].reduce((width, char) => width + (char > '\u2E7F' ? 2 : 1), 0) > (phone ? 24 : 32));
const isMissing = (index: number) => draft.value.missing.includes(index);
const answered = (index: number) => { draft.value.missing = draft.value.missing.filter((item) => item !== index); draft.value.failed = null; };
const isPicked = (index: number, choice: string) => {
  const answer = draft.value.answers[index];
  return Array.isArray(answer) && answer.includes(choice);
};
const pick = (index: number, choice: string, multiple: boolean) => {
  const before = Array.isArray(draft.value.answers[index]) ? draft.value.answers[index] as string[] : [];
  const choices = request.value?.action === 'answer_questions' ? request.value.questions[index]?.choices ?? [] : [];
  const next = before.includes(choice) ? before.filter((item) => item !== choice) : multiple ? [...before, choice] : [choice];
  // In the order the agent listed them, whatever the order he picked them in.
  draft.value.answers[index] = choices.filter((item) => next.includes(item));
  answered(index);
};
/** One stop per question in the tab order: the picked choice, else the first. */
const stopOf = (index: number, choices: string[]) => Math.max(0, choices.findIndex((choice) => isPicked(index, choice)));
const moveChoice = (event: KeyboardEvent, index: number, choices: string[]) => {
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
  if (!step) return;
  event.preventDefault();
  const buttons = [...((event.currentTarget as HTMLElement).parentElement?.querySelectorAll<HTMLButtonElement>('[role="radio"]') ?? [])];
  const next = (buttons.indexOf(event.currentTarget as HTMLButtonElement) + step + choices.length) % choices.length;
  if (!isPicked(index, choices[next]!)) pick(index, choices[next]!, false);
  buttons[next]?.focus();
};
const write = (index: number, field: HTMLTextAreaElement) => { draft.value.answers[index] = field.value; answered(index); grow(field); };
const writeReview = (field: HTMLTextAreaElement) => { draft.value.review = field.value; answered(0); grow(field); };

/** Enter goes to the next empty question, and sends from the last one; Shift+Enter is a new line. On the phone it is a new line, as in the message box. */
const onEnter = (event: KeyboardEvent) => {
  if (event.shiftKey || event.isComposing || phone) return;
  event.preventDefault();
  const stops = [...(cardRef.value?.querySelectorAll<HTMLElement>('textarea, [role="radio"][tabindex="0"], [role="checkbox"]') ?? [])];
  const index = Number((event.target as HTMLElement).dataset.question);
  const next = stops.find((stop) => Number(stop.dataset.question) > index);
  if (next) next.focus();
  else void submit();
};

// --- Files and the computer ---
const fileName = (path: string) => path.split('/').filter(Boolean).at(-1) ?? path;
const openFile = (path: string) => emit('file-path-action', {
  kind: 'absolute', id: path, rawCandidate: path, normalizedCandidate: path, sourceKind: 'inline-code', displayLabel: fileName(path), previewType: determineFilePreviewType(path),
} as ConversationFileLink);

const activeContextStore = useActiveContextStore();
const { setActiveTab } = useRightSideTabs();
const revealTool = useWorkspaceToolReveal();
const { openComputer } = useComputerFocus();
const phoneNavigation = phone ? useMobileNavigation() : null;
const computerId = computed(() => (request.value?.action === 'other' ? request.value.computer_id ?? null : null));
const show = () => {
  if (!computerId.value) return;
  if (phoneNavigation) void phoneNavigation.openComputer(computerId.value);
  else void openComputer(computerId.value, (tab) => (revealTool ? revealTool(tab) : setActiveTab(tab)));
};

// --- The two ways of a review ---
/** Opens the field, or goes back to the two ways (it is one button, so the focus stays on it); what he typed stays until he sends something. */
const toggleChange = async () => {
  draft.value.changing = !draft.value.changing;
  draft.value.missing = [];
  draft.value.failed = null;
  if (draft.value.changing) await focusQuestion(0);
  await nextTick();
  sendRowRef.value?.scrollIntoView({ block: 'nearest' });
};

// --- Send ---
const focusQuestion = async (index: number) => {
  await nextTick();
  const field = cardRef.value?.querySelector<HTMLElement>(`textarea[data-question="${index}"], [data-question="${index}"][tabindex="0"]`);
  field?.focus({ preventScroll: true });
  field?.closest('[data-testid="user-request-question"]')?.scrollIntoView({ block: 'nearest' });
};
const submit = async () => {
  const asked = request.value;
  const example = exampleOfRun(props.conversationId);
  if (!asked || !example || draft.value.sending) return;
  const parts = filledIn(asked, draft.value, t);
  if (asked.action === 'answer_questions') {
    const missing = asked.questions.flatMap((question, index) => {
      const answer = draft.value.answers[index];
      return !question.optional && !(Array.isArray(answer) ? answer.length : answer?.trim()) ? [index] : [];
    });
    draft.value.missing = missing;
    if (missing.length) { void focusQuestion(missing[0]!); return; }
  }
  if (asked.action === 'review_files' && draft.value.changing && !parts.length) { draft.value.missing = [0]; void focusQuestion(0); return; }
  // Nothing filled in: every question was optional, the files are fine, or the thing is done.
  if (!parts.length) parts.push({ ask: name.value, answer: t({ answer_questions: 'userRequest.noAnswer', review_files: 'userRequest.looksGood', other: 'userRequest.done' }[asked.action]) });
  const mine = draft.value;
  mine.sending = true;
  mine.failed = null;
  const outcome = await travel();
  mine.sending = false;
  if (outcome !== 'arrived') {
    mine.failed = outcome;
    // The line above the button pushes it down: keep both in view.
    await nextTick();
    sendRowRef.value?.scrollIntoView({ block: 'nearest' });
    return;
  }
  deliverAnswer(example, parts, '', asked.action !== 'review_files' || !mine.changing);
};

// --- Closed ---
/** The whole request, in the activity beside the chat (computer only). */
const openActivity = () => {
  const runId = activeContextStore.activeAgentContext?.state.runId;
  if (runId) useAgentActivityStore().setHighlightedActivity(runId, props.segment.invocationId);
  setActiveTab('progress');
};
</script>
