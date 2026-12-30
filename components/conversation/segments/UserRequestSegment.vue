<template>
  <!-- request-user-action-1016 (design): what an agent asks the user for. While the request is open it is a card, in place
       of the tool call's own line; afterwards it is that line, quiet, with the request's name. -->
  <ToolCallSegment v-if="segment.status !== 'success' || !request" :segment="segment" :conversation-id="conversationId" />

  <section
    v-else-if="open"
    ref="cardRef"
    class="my-2 w-full max-w-xl rounded-lg border border-amber-300 bg-white px-4 py-3"
    :aria-labelledby="titleId"
    data-testid="user-request-card"
    :data-action="request.action"
  >
    <h3 :id="titleId" class="flex items-start gap-2 text-sm font-semibold leading-5 text-gray-900">
      <Icon icon="heroicons:hand-raised-20-solid" class="h-5 w-5 flex-shrink-0 text-amber-500" aria-hidden="true" />
      <span class="min-w-0 break-words" data-testid="user-request-name">{{ name }}</span>
    </h3>

    <form class="mt-3" novalidate @submit.prevent="submit">
      <!-- Questions: a choice, several, or his own words. -->
      <div v-if="request.action === 'answer_questions'" class="space-y-4">
        <div
          v-for="(question, index) in request.questions"
          :key="index"
          :role="question.choices ? (question.multiple ? 'group' : 'radiogroup') : undefined"
          :aria-labelledby="question.choices ? questionId(index) : undefined"
          :aria-required="question.choices && !question.multiple && !question.optional ? 'true' : undefined"
          class="scroll-my-3"
          data-testid="user-request-question"
        >
          <p class="break-words text-sm leading-5 text-gray-800">
            <label :id="questionId(index)" :for="question.choices ? undefined : fieldId(index)">{{ question.text }}</label>
            <span v-if="hintOf(question)" class="ml-1.5 text-xs text-gray-500">{{ hintOf(question) }}</span>
          </p>
          <div v-if="question.choices" class="mt-1.5 flex flex-wrap gap-2">
            <button
              v-for="(choice, place) in question.choices"
              :key="choice"
              type="button"
              :role="question.multiple ? 'checkbox' : 'radio'"
              :aria-checked="isPicked(index, choice) ? 'true' : 'false'"
              :tabindex="question.multiple || place === stopOf(index, question.choices) ? 0 : -1"
              :disabled="draft.sending"
              :data-question="index"
              class="inline-flex max-w-full items-center gap-2 rounded-md border px-3 text-left text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-60"
              :class="[
                phone ? 'min-h-11 py-2' : 'min-h-9 py-1.5',
                isPicked(index, choice) ? 'border-blue-600 bg-blue-50 text-blue-900'
                  : isMissing(index) ? 'border-red-400 bg-white text-gray-800' : 'border-gray-300 bg-white text-gray-800 enabled:hover:bg-gray-50',
              ]"
              data-testid="user-request-choice"
              @click="pick(index, choice, Boolean(question.multiple))"
              @keydown="!question.multiple && moveChoice($event, index, question.choices)"
            >
              <span
                class="flex h-4 w-4 flex-shrink-0 items-center justify-center border"
                :class="[question.multiple ? 'rounded' : 'rounded-full', isPicked(index, choice) ? 'border-blue-600 bg-blue-600 text-white' : 'border-gray-400 bg-white']"
                aria-hidden="true"
              >
                <Icon v-if="isPicked(index, choice) && question.multiple" icon="heroicons:check-20-solid" class="h-3.5 w-3.5" />
                <span v-else-if="isPicked(index, choice)" class="h-1.5 w-1.5 rounded-full bg-white" />
              </span>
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
            :class="[FIELD, isMissing(index) ? 'border-red-400' : 'border-gray-300']"
            data-testid="user-request-field"
            @input="write(index, $event.target as HTMLTextAreaElement)"
            @keydown.enter="onEnter($event)"
          />
          <p v-if="isMissing(index)" :id="missingId(index)" class="mt-1 text-xs text-red-600" data-testid="user-request-missing">{{ t('userRequest.missing') }}</p>
        </div>
      </div>

      <!-- Files: each opens in the app's own viewer; then they are fine, or he says what to change. -->
      <template v-else-if="request.action === 'review_files'">
        <ul class="divide-y divide-gray-200 overflow-hidden rounded-md border border-gray-200">
          <li v-for="path in request.reference_files" :key="path">
            <button
              type="button"
              class="flex w-full min-w-0 items-center gap-2 px-3 text-left text-sm text-blue-700 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
              :class="phone ? 'min-h-11 py-2.5' : 'min-h-9 py-1.5'"
              :title="path"
              :aria-label="t('userRequest.openFile', { name: fileName(path) })"
              data-testid="user-request-file"
              @click="openFile(path)"
            >
              <Icon icon="heroicons:document-text" class="h-4 w-4 flex-shrink-0 text-gray-500" aria-hidden="true" />
              <span class="min-w-0 truncate">{{ fileName(path) }}</span>
            </button>
          </li>
        </ul>
        <textarea
          v-auto-grow
          rows="1"
          :value="draft.review"
          :disabled="draft.sending"
          :placeholder="t('userRequest.change')"
          :aria-label="t('userRequest.change')"
          :class="[FIELD, 'mt-3 border-gray-300']"
          data-testid="user-request-field"
          @input="writeReview($event.target as HTMLTextAreaElement)"
          @keydown.enter="onEnter($event)"
        />
      </template>

      <p v-if="draft.failed" class="mt-3 flex items-start gap-1.5 text-sm text-amber-800" role="alert" data-testid="user-request-failed">
        <Icon icon="heroicons:exclamation-triangle-20-solid" class="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-500" aria-hidden="true" />
        <span class="min-w-0">{{ t(draft.failed === 'not_sent' ? 'userRequest.notSent' : 'userRequest.unknown') }}</span>
      </p>

      <div ref="sendRowRef" class="flex scroll-my-4 flex-wrap items-center gap-2" :class="request.action === 'answer_questions' ? 'mt-4' : request.action === 'other' && !draft.failed ? '' : 'mt-3'">
        <TurnFailureButton v-if="computerId" variant="secondary" :class="{ 'min-h-11 !px-5': phone }" :title="t('userRequest.showTitle')" data-testid="user-request-show" @click="show">
          <Icon icon="heroicons:computer-desktop" class="h-4 w-4" aria-hidden="true" />
          {{ t('userRequest.show') }}
        </TurnFailureButton>
        <TurnFailureButton type="submit" variant="primary" :class="{ 'min-h-11 !px-5': phone }" :disabled="draft.sending" data-testid="user-request-send">
          <Icon v-if="draft.sending" icon="heroicons:arrow-path" class="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
          {{ draft.sending ? t('userRequest.sending') : sendLabel }}
        </TurnFailureButton>
      </div>
    </form>
  </section>

  <button
    v-else
    type="button"
    class="my-2 flex w-full items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-left hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
    data-testid="user-request-closed"
    @click="openActivity"
  >
    <Icon icon="heroicons:hand-raised-20-solid" class="h-5 w-5 flex-shrink-0 text-gray-400" aria-hidden="true" />
    <span class="flex min-w-0 flex-1 items-baseline gap-2">
      <span class="truncate text-sm font-medium text-gray-700" :class="closedDetail ? 'flex-shrink-0' : ''">{{ name }}</span>
      <span class="sr-only">{{ t('userRequest.closed') }}</span>
      <span v-if="closedDetail" class="min-w-0 truncate text-xs text-gray-500" :title="closedDetail">· {{ closedDetail }}</span>
    </span>
    <Icon icon="heroicons:chevron-right" class="ml-1 h-4 w-4 flex-shrink-0 text-gray-400" aria-hidden="true" />
  </button>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, useId } from 'vue';
import { Icon } from '@iconify/vue';
import type { ToolCallSegment as ToolCall } from '~/types/segments';
import type { RequestQuestion, UserRequest } from '~/prototype/user-requests/userRequestsFixture';
import ToolCallSegment from '~/components/conversation/segments/ToolCallSegment.vue';
import TurnFailureButton from '~/components/conversation/TurnFailureButton.vue';
import { deliverAnswer, draftOf, exampleOfRun, openRequestIdOf, travel } from '~/prototype/user-requests/userRequestsWorld';
import { filledIn, requestName } from '~/utils/userRequests/requestAnswers';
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
/** The app's text field; 16 px on the phone, so it does not zoom in on the field. */
const FIELD = `mt-1.5 block scroll-my-3 w-full resize-none overflow-hidden rounded-md border bg-white px-3 text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500 ${phone ? 'min-h-11 py-2.5 text-base leading-6' : 'min-h-9 py-2 text-sm leading-5'}`;

const request = computed<UserRequest | null>(() => {
  const input = props.segment.arguments as Record<string, unknown> | undefined;
  return input?.action ? ({ id: props.segment.invocationId, ...input } as UserRequest) : null;
});
const name = computed(() => (request.value ? requestName(request.value, t) : ''));
const open = computed(() => openRequestIdOf(props.conversationId) === props.segment.invocationId);
const draft = computed(() => draftOf(props.segment.invocationId));
const cardRef = ref<HTMLElement | null>(null);
const sendRowRef = ref<HTMLElement | null>(null);
useRequestInView(cardRef, phone);

const vAutoGrow = { mounted: (el: HTMLTextAreaElement) => grow(el) };
const grow = (el: HTMLTextAreaElement) => { el.style.height = 'auto'; el.style.height = `${el.scrollHeight + 2}px`; };

// --- Questions ---
const hintOf = (question: RequestQuestion) => [question.optional ? t('userRequest.optional') : '', question.multiple ? t('userRequest.multiple') : ''].filter(Boolean).join(' · ');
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
const writeReview = (field: HTMLTextAreaElement) => { draft.value.review = field.value; draft.value.failed = null; grow(field); };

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

// --- Send ---
const sendLabel = computed(() => {
  if (request.value?.action === 'other') return t('userRequest.done');
  return request.value?.action === 'review_files' && !draft.value.review.trim() ? t('userRequest.looksGood') : t('userRequest.send');
});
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
  let parts = filledIn(asked, draft.value, t);
  if (asked.action === 'answer_questions') {
    const missing = asked.questions.flatMap((question, index) => {
      const answer = draft.value.answers[index];
      return !question.optional && !(Array.isArray(answer) ? answer.length : answer?.trim()) ? [index] : [];
    });
    draft.value.missing = missing;
    if (missing.length) { void focusQuestion(missing[0]!); return; }
  }
  // Nothing filled in: every question was optional, the files are fine, or the thing is done.
  if (!parts.length) parts = [{ ask: name.value, answer: t({ answer_questions: 'userRequest.noAnswer', review_files: 'userRequest.looksGood', other: 'userRequest.done' }[asked.action]) }];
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
  deliverAnswer(example, parts, '', asked.action !== 'review_files' || !mine.review.trim());
};

// --- Closed ---
const closedDetail = computed(() => {
  if (request.value?.action === 'answer_questions') return request.value.questions.map((question) => question.text).join(' ');
  if (request.value?.action === 'review_files') return request.value.reference_files.map(fileName).join(', ');
  return '';
});
const openActivity = () => {
  setActiveTab('progress');
  const runId = activeContextStore.activeAgentContext?.state.runId;
  if (runId) useAgentActivityStore().setHighlightedActivity(runId, props.segment.invocationId);
};
</script>
