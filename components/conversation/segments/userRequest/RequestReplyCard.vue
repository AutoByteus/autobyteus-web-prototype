<!-- request-user-action-1016 (design), direction C "Conversation": no card. The agent asks in the chat, in large type, and
     under the question stand the user's possible replies in blue, as in a messenger. Several questions come one at a time;
     what he answered stays above, and a click changes it. -->
<template>
  <section class="my-4 w-full max-w-xl" :aria-labelledby="card.titleId" data-testid="user-request-card">
    <form novalidate @submit.prevent="forward">
      <!-- What he answered so far -->
      <ul v-if="answeredBefore.length" class="mb-5 space-y-1.5">
        <li v-for="index in answeredBefore" :key="index">
          <button type="button" class="group -mx-2 flex w-[calc(100%+1rem)] items-baseline justify-between gap-4 rounded-lg px-2 py-1 text-left text-sm leading-5 transition-colors hover:bg-gray-25 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" :disabled="card.draft.sending" :aria-label="card.t('userRequest.changeAnswer', { question: card.questions[index]!.text, answer: replyOf(index) || card.t('userRequest.noAnswer') })" data-testid="user-request-back" @click="goTo(index)">
            <span class="min-w-0 break-words text-gray-500">{{ card.questions[index]!.text }}</span>
            <span class="flex min-w-0 max-w-[60%] flex-shrink-0 items-baseline gap-1.5 text-right font-medium" :class="replyOf(index) ? 'text-blue-700' : 'text-gray-400'"><span class="min-w-0 truncate">{{ replyOf(index) || '–' }}</span></span>
          </button>
        </li>
      </ul>

      <div class="flex items-start gap-2.5">
        <Icon icon="heroicons:hand-raised-20-solid" class="mt-0.5 h-6 w-6 flex-shrink-0 text-amber-500" aria-hidden="true" />
        <div class="min-w-0 flex-1">
          <h3 :id="card.titleId" class="break-words text-lg font-semibold leading-7 tracking-tight text-gray-900"><span :id="current ? card.questionId(step) : undefined" data-testid="user-request-name">{{ current ? current.text : card.name }}</span>{{ ' ' }}
            <span v-if="hint" class="inline-block text-sm font-normal tracking-normal text-gray-500">{{ hint }}</span></h3>
        </div>
        <span v-if="card.questions.length > 1" class="flex-shrink-0 pt-1 text-sm tabular-nums text-gray-400" data-testid="user-request-step">{{ card.t('userRequest.step', { step: step + 1, count: card.questions.length }) }}</span>
      </div>

      <div v-if="current" :key="step" v-bind="card.groupAttrs(step)" class="mt-3 scroll-my-4">
        <!-- Send comes beside the reply he picked: one click picks, the next sends. With several it stands beside the last. -->
        <div v-if="current.choices" class="space-y-2">
          <div v-for="(choice, place) in current.choices" :key="choice" class="flex items-center gap-2">
            <button
              v-bind="card.choiceAttrs(step, choice)"
              class="inline-flex min-w-0 items-center gap-1.5 rounded-[1.25rem] text-left text-sm font-medium leading-5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
              :class="[card.phone ? 'min-h-11 max-w-[calc(100%-3.25rem)] py-2.5' : 'min-h-10 max-w-[calc(100%-2.75rem)] py-2', current.multiple || card.isPicked(step, choice) ? 'pl-3 pr-4' : 'px-[1.4375rem]', card.isPicked(step, choice) ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-800 enabled:hover:bg-blue-100']"
              @click="onChoice(choice)"
            >
              <Icon v-if="current.multiple || card.isPicked(step, choice)" :icon="card.isPicked(step, choice) ? 'heroicons:check-20-solid' : 'heroicons:plus-20-solid'" class="h-4 w-4 flex-shrink-0" :class="card.isPicked(step, choice) ? '' : 'text-blue-400'" aria-hidden="true" />
              <span class="min-w-0 break-words">{{ choice }}</span>
            </button>
            <RequestSendButton v-if="current.multiple ? place === current.choices.length - 1 : last && card.isPicked(step, choice)" :card="card" :ready="stepReady" :label="forwardLabel" :icon="forwardIcon" data-send-row />
          </div>
        </div>
        <div v-else :class="BUBBLE">
          <textarea v-auto-grow v-bind="card.fieldAttrs(step)" :placeholder="card.t('userRequest.yourAnswer')" :aria-labelledby="card.questionId(step)" :class="FIELD" @keydown.enter.capture="onFieldEnter" />
          <RequestSendButton :card="card" :ready="stepReady" :label="forwardLabel" :icon="forwardIcon" data-send-row />
        </div>
      </div>

      <!-- Files -->
      <template v-if="card.files.length">
        <ul class="mt-3 flex flex-wrap gap-2">
          <li v-for="path in card.files" :key="path" class="max-w-full">
            <button v-bind="card.fileAttrs(path)" class="flex max-w-full items-center gap-2 rounded-xl border border-gray-200 bg-white pl-3 pr-4 text-sm font-medium text-gray-900 shadow-sm transition-colors hover:border-blue-300 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" :class="card.phone ? 'h-12' : 'h-11'"><Icon icon="heroicons:document-text" class="h-5 w-5 flex-shrink-0 text-blue-600" aria-hidden="true" /><span class="min-w-0 truncate">{{ card.fileName(path) }}</span></button>
          </li>
        </ul>
        <div v-if="card.draft.changing" class="mt-3 scroll-my-4" data-testid="user-request-question">
          <div :class="BUBBLE">
            <textarea v-auto-grow v-bind="card.fieldAttrs(0)" :placeholder="card.t('userRequest.change')" :aria-label="card.t('userRequest.change')" :class="FIELD" />
            <RequestSendButton :card="card" :ready="card.ready" :label="card.t('userRequest.send')" data-send-row />
          </div>
        </div>
      </template>

      <UserRequestNotice v-if="card.draft.failed" class="mt-3" :failed="card.draft.failed" />

      <div v-if="foot || card.isMissing(step)" class="mt-3 flex flex-wrap items-center gap-2" data-send-row>
        <template v-if="card.request?.action === 'other'">
          <button v-if="card.computerId" type="button" :class="[PILL, SOLID]" :title="card.t('userRequest.showTitle')" data-testid="user-request-show" @click="card.show()"><Icon icon="heroicons:computer-desktop" class="h-4 w-4" aria-hidden="true" />{{ card.t('userRequest.show') }}</button>
          <button type="submit" :class="[PILL, card.computerId ? SOFT : SOLID]" :disabled="card.draft.sending" data-testid="user-request-send">{{ card.t(card.draft.sending ? 'userRequest.sending' : 'userRequest.done') }}</button>
        </template>
        <template v-else-if="card.files.length">
          <button v-if="!card.draft.changing" type="submit" :class="[PILL, SOLID]" :disabled="card.draft.sending" data-testid="user-request-send">{{ card.t(card.draft.sending ? 'userRequest.sending' : 'userRequest.looksGood') }}</button>
          <button type="button" :class="[PILL, SOFT]" :disabled="card.draft.sending" data-testid="user-request-change" @click="card.toggleChange()">{{ card.t(card.draft.changing ? 'userRequest.back' : 'userRequest.askForChanges') }}</button>
        </template>
        <button v-else-if="skips" type="submit" :class="[PILL, SOFT]" :disabled="card.draft.sending" data-testid="user-request-skip">{{ card.t('userRequest.skip') }}</button>
        <span v-if="card.isMissing(step)" :id="card.missingId(step)" class="text-sm font-medium text-red-600" data-testid="user-request-missing">{{ card.t('userRequest.missing') }}</span>
      </div>
    </form>
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick } from 'vue'
import { Icon } from '@iconify/vue'
import UserRequestNotice from '~/components/conversation/segments/UserRequestNotice.vue'
import RequestSendButton from '~/components/conversation/segments/userRequest/RequestSendButton.vue'
import { answerText } from '~/utils/userRequests/requestAnswers'
import type { UserRequestCard } from '~/composables/useUserRequestCard'

const props = defineProps<{ card: UserRequestCard }>()
const vAutoGrow = props.card.vAutoGrow
const FIELD = `block min-w-0 flex-1 resize-none overflow-hidden border-0 bg-transparent p-0 text-gray-900 placeholder:text-blue-900/40 focus:outline-none focus:ring-0 disabled:text-gray-500 ${props.card.phone ? 'my-2.5 text-base leading-6' : 'my-1.5 text-sm leading-6'}`
const BUBBLE = 'flex items-end gap-2 rounded-3xl border border-transparent bg-blue-50 py-[0.3125rem] pl-5 pr-[0.3125rem] transition focus-within:border-blue-300 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/20'
const PILL = `inline-flex items-center justify-center gap-1.5 rounded-full text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${props.card.phone ? 'h-11 px-5' : 'h-10 px-5'}`
const SOLID = 'bg-blue-600 text-white enabled:hover:bg-blue-700'
const SOFT = 'bg-blue-50 text-blue-800 enabled:hover:bg-blue-100'

const step = computed(() => Math.min(props.card.draft.step, Math.max(0, props.card.questions.length - 1)))
const current = computed(() => props.card.questions[step.value] ?? null)
const last = computed(() => step.value === props.card.questions.length - 1)
const stepReady = computed(() => (last.value ? props.card.ready : props.card.isAnswered(step.value) || Boolean(current.value?.optional)))
const forwardLabel = computed(() => props.card.t(last.value ? 'userRequest.send' : 'userRequest.next'))
const forwardIcon = computed(() => (last.value ? 'heroicons:paper-airplane-solid' : 'heroicons:arrow-right-solid'))
/** A choice he may leave out. */
const skips = computed(() => Boolean(current.value?.choices && current.value.optional && !current.value.multiple && !props.card.isAnswered(step.value)))
const foot = computed(() => !current.value || skips.value)
const answeredBefore = computed(() => props.card.questions.map((_, index) => index).filter((index) => index < step.value))
const replyOf = (index: number) => answerText(props.card.draft, index, props.card.t)
const hint = computed(() => [current.value?.multiple && props.card.t('userRequest.multiple'), current.value?.optional && props.card.t('userRequest.optional')].filter(Boolean).join(' · '))

const goTo = async (index: number) => {
  props.card.draft.step = index
  props.card.draft.missing = []
  await nextTick()
  if (!props.card.phone) void props.card.focusQuestion(index)
}
/** The next question, or Send from the last one. */
const forward = () => {
  if (!current.value || last.value) { props.card.submit(); return }
  if (!current.value.optional && !props.card.isAnswered(step.value)) { props.card.draft.missing = [step.value]; void props.card.focusQuestion(step.value); return }
  void goTo(step.value + 1)
}
/** One choice of several questions needs no second click: the next question comes by itself. */
const onChoice = (choice: string) => {
  if (current.value?.multiple || last.value) return
  if (!props.card.isPicked(step.value, choice)) props.card.pick(step.value, choice)
  const from = step.value
  window.setTimeout(() => { if (step.value === from && props.card.isAnswered(from)) void goTo(from + 1) }, 260)
}
const onFieldEnter = (event: KeyboardEvent) => {
  if (event.shiftKey || event.isComposing || props.card.phone) return
  event.preventDefault()
  event.stopImmediatePropagation()
  forward()
}
</script>
