<!-- request-user-action-1016 (design), direction B "Note": the agent holds out a warm note. The whole surface is amber, the
     question is large, and what can be picked, written or opened lies on it as white tiles. -->
<template>
  <section class="my-2 w-full max-w-xl rounded-2xl bg-gradient-to-b from-[#fff4da] to-[#fff9ec] ring-1 ring-inset ring-amber-200/60" :class="card.phone ? 'p-4' : 'p-5'" :aria-labelledby="card.titleId" data-testid="user-request-card">
    <form novalidate @submit.prevent="card.submit()">
      <div class="flex flex-wrap items-center gap-x-4 gap-y-4">
        <div class="flex min-w-0 flex-1 basis-52 items-start gap-3">
          <span class="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-amber-400 text-white shadow-sm" aria-hidden="true"><Icon icon="heroicons:hand-raised-20-solid" class="h-5 w-5" /></span>
          <h3 :id="card.titleId" class="min-w-0 break-words pt-1 text-lg font-semibold leading-7 tracking-tight text-gray-900"><span :id="card.single ? card.questionId(0) : undefined" data-testid="user-request-name">{{ card.name }}</span>{{ ' ' }}
            <span v-if="card.single && hint(0)" class="inline-block text-sm font-normal tracking-normal text-amber-900/70">{{ hint(0) }}</span></h3>
        </div>
        <div v-if="card.request?.action === 'other'" class="flex gap-2" data-send-row>
          <button v-if="card.computerId" type="button" :class="[BUTTON, PRIMARY]" :title="card.t('userRequest.showTitle')" data-testid="user-request-show" @click="card.show()"><Icon icon="heroicons:computer-desktop" class="h-4 w-4" aria-hidden="true" />{{ card.t('userRequest.show') }}</button>
          <button type="submit" :class="[BUTTON, card.computerId ? SECONDARY : PRIMARY]" :disabled="card.draft.sending" data-testid="user-request-send">{{ card.t(card.draft.sending ? 'userRequest.sending' : 'userRequest.done') }}</button>
        </div>
      </div>

      <!-- Questions -->
      <div v-for="(question, index) in card.questions" :key="index" v-bind="card.groupAttrs(index)" class="scroll-my-4" :class="card.single ? 'mt-4' : 'mt-5'">
        <div v-if="!card.single" class="mb-2 flex items-baseline justify-between gap-3">
          <p class="min-w-0 break-words text-[0.9375rem] font-medium leading-6 text-gray-900"><label :id="card.questionId(index)" :for="question.choices ? undefined : card.fieldId(index)">{{ question.text }}</label></p>
          <span v-if="card.isMissing(index)" :id="card.missingId(index)" class="flex-shrink-0 text-xs font-semibold text-red-700" data-testid="user-request-missing">{{ card.t('userRequest.missing') }}</span>
          <span v-else-if="hint(index)" class="flex-shrink-0 text-xs text-amber-900/70">{{ hint(index) }}</span>
        </div>
        <div v-if="question.choices" class="space-y-2">
          <button
            v-for="(choice, place) in question.choices"
            :key="choice"
            v-bind="card.choiceAttrs(index, choice)"
            class="group flex w-full items-center gap-3 rounded-xl bg-white pl-2.5 pr-4 text-left text-sm leading-5 text-gray-900 shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
            :class="[card.phone ? 'min-h-12 py-2.5' : 'min-h-11 py-2', card.isPicked(index, choice) ? 'ring-2 ring-amber-500' : 'ring-1 ring-black/5 enabled:hover:shadow-md enabled:hover:ring-amber-400']"
          >
            <span class="flex h-6 w-6 flex-shrink-0 items-center justify-center text-xs font-semibold transition-colors" :class="[question.multiple ? 'rounded-md' : 'rounded-full', card.isPicked(index, choice) ? 'bg-amber-500 text-white' : question.multiple ? 'border-2 border-amber-300 bg-white' : 'bg-amber-100 text-amber-800']" aria-hidden="true">
              <Icon v-if="card.isPicked(index, choice)" icon="heroicons:check-20-solid" class="h-4 w-4" />
              <template v-else-if="!question.multiple">{{ String.fromCharCode(65 + place) }}</template>
            </span>
            <span class="min-w-0 break-words">{{ choice }}</span>
          </button>
        </div>
        <div v-else :class="TILE">
          <textarea v-auto-grow v-bind="card.fieldAttrs(index)" :placeholder="card.t('userRequest.yourAnswer')" :aria-labelledby="card.questionId(index)" :class="[FIELD, !card.single ? 'my-1' : card.phone ? 'my-2.5' : 'my-1.5']" />
          <button v-if="card.single" type="submit" :class="[BUTTON, card.ready ? PRIMARY : PALE]" :disabled="card.draft.sending" data-send-row data-testid="user-request-send">{{ card.t(card.draft.sending ? 'userRequest.sending' : 'userRequest.send') }}</button>
        </div>
      </div>

      <!-- Files: sheets of paper -->
      <ul v-if="card.files.length" class="mt-4 space-y-2">
        <li v-for="path in card.files" :key="path">
          <button v-bind="card.fileAttrs(path)" class="group flex w-full items-center gap-3 rounded-xl bg-white p-2.5 pr-4 text-left shadow-sm ring-1 ring-black/5 transition hover:shadow-md hover:ring-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
            <span class="flex h-10 w-8 flex-shrink-0 items-center justify-center rounded bg-amber-100 text-amber-700" aria-hidden="true"><Icon icon="heroicons:document-text" class="h-5 w-5" /></span>
            <span class="min-w-0 truncate text-sm font-medium text-gray-900">{{ card.fileName(path) }}</span>
          </button>
        </li>
      </ul>
      <div v-if="card.files.length && card.draft.changing" class="mt-2 scroll-my-4" data-testid="user-request-question">
        <div :class="TILE"><textarea v-auto-grow v-bind="card.fieldAttrs(0)" :placeholder="card.t('userRequest.change')" :aria-label="card.t('userRequest.change')" :class="[FIELD, 'my-1']" /></div>
      </div>

      <UserRequestNotice v-if="card.draft.failed && !foot" class="mt-4" :failed="card.draft.failed" />

      <div v-if="foot || singleMissing" class="mt-4 flex items-center justify-end gap-2" data-send-row>
        <UserRequestNotice v-if="card.draft.failed && foot" class="min-w-0 flex-1" :failed="card.draft.failed" />
        <span v-else-if="singleMissing" :id="card.missingId(0)" class="mr-auto text-xs font-semibold text-red-700" data-testid="user-request-missing">{{ card.t('userRequest.missing') }}</span>
        <button v-if="card.files.length" type="button" :class="[BUTTON, SECONDARY]" :disabled="card.draft.sending" data-testid="user-request-change" @click="card.toggleChange()">{{ card.t(card.draft.changing ? 'userRequest.back' : 'userRequest.askForChanges') }}</button>
        <button v-if="foot" type="submit" :class="[BUTTON, card.ready ? PRIMARY : PALE]" :disabled="card.draft.sending" data-testid="user-request-send">{{ card.t(card.draft.sending ? 'userRequest.sending' : card.files.length && !card.draft.changing ? 'userRequest.looksGood' : 'userRequest.send') }}</button>
      </div>
    </form>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import UserRequestNotice from '~/components/conversation/segments/UserRequestNotice.vue'
import type { UserRequestCard } from '~/composables/useUserRequestCard'

const props = defineProps<{ card: UserRequestCard }>()
const vAutoGrow = props.card.vAutoGrow
const FIELD = `block min-w-0 flex-1 resize-none overflow-hidden border-0 bg-transparent p-0 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-0 disabled:text-gray-500 ${props.card.phone ? 'text-base leading-6' : 'text-sm leading-6'}`
const TILE = 'flex items-end gap-2 rounded-xl bg-white py-1.5 pl-4 pr-1.5 shadow-sm ring-1 ring-black/5 transition focus-within:shadow-md focus-within:ring-2 focus-within:ring-amber-500'
const BUTTON = `inline-flex flex-shrink-0 items-center justify-center gap-1.5 rounded-lg text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed ${props.card.phone ? 'h-11 px-5' : 'h-9 px-4'}`
const PRIMARY = 'bg-gray-900 text-white shadow-sm enabled:hover:bg-gray-700'
const PALE = 'bg-gray-900/10 text-gray-900/50 enabled:hover:bg-gray-900/20'
const SECONDARY = 'bg-white text-gray-900 shadow-sm ring-1 ring-black/10 enabled:hover:ring-amber-400'
const foot = computed(() => props.card.files.length > 0 || (props.card.questions.length > 0 && !(props.card.single && !props.card.questions[0]!.choices)))
const singleMissing = computed(() => (props.card.single || props.card.files.length > 0) && props.card.isMissing(0))
const hint = (index: number): string => {
  const question = props.card.questions[index]!
  return [question.multiple && props.card.t('userRequest.multiple'), question.optional && props.card.t('userRequest.optional')].filter(Boolean).join(' · ')
}
</script>
