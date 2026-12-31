<!-- closed-request-card-1047 (design): what an agent asked, in full, where the call's details are read: the questions with
     their choices, the links and files, or the act. Several questions have the numbers that his answers carry. -->
<template>
  <div class="break-words text-sm leading-relaxed" data-testid="asked-request">
    <ol v-if="asked.kind === 'questions'" class="grid gap-x-2 gap-y-3" :class="several ? 'grid-cols-[auto_minmax(0,1fr)]' : ''">
      <li v-for="(question, index) in asked.questions" :key="index" class="contents">
        <span v-if="several" class="tabular-nums">{{ index + 1 }}.</span>
        <div>
          <p class="whitespace-pre-wrap">{{ question.text }}</p>
          <ul v-if="question.choices.length" class="mt-1 list-disc space-y-0.5 pl-5 text-gray-600">
            <li v-for="choice in question.choices" :key="choice">{{ choice }}<RecommendedMark v-if="choice === question.recommended" /></li>
          </ul>
          <p v-else-if="question.recommended" class="mt-1 whitespace-pre-wrap text-gray-600">{{ question.recommended }}<RecommendedMark /></p>
        </div>
      </li>
    </ol>
    <template v-else-if="asked.kind === 'review'">
      <p v-if="asked.description" class="mb-2 whitespace-pre-line">{{ asked.description }}</p>
      <ul class="space-y-1">
      <li v-for="url in asked.links" :key="url">
        <a v-if="!onlyOn(url)" class="text-blue-600 hover:underline" :href="url" target="_blank" rel="noopener noreferrer" @click.prevent="openExternalLink(url)"><AddressText :text="url" /></a>
        <template v-else><AddressText class="block" :text="url" /><p class="text-gray-600">{{ $t('userRequest.opensOnlyOn', { node: onlyOn(url) }) }}</p></template>
      </li>
      <li v-for="path in asked.paths" :key="path" class="font-mono text-[0.8125rem] [overflow-wrap:anywhere]" :title="path">{{ shortPathOf(path) }}</li>
    </ul>
    </template>
    <template v-else>
      <p>{{ asked.name }}</p>
      <p v-if="asked.description" class="mt-2 whitespace-pre-line text-gray-600">{{ asked.description }}</p>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { openExternalLink } from '~/utils/externalLink'
import { useAddressReach } from '~/composables/useAddressReach'
import RecommendedMark from '~/components/conversation/segments/userRequest/RecommendedMark.vue'
import AddressText from '~/components/conversation/segments/userRequest/AddressText.vue'
import { shortPathOf, type AskedRequest } from '~/utils/userRequests/askedRequest'

const props = defineProps<{ asked: AskedRequest }>()
const { onlyOn } = useAddressReach()
const several = computed(() => props.asked.kind === 'questions' && props.asked.questions.length > 1)
</script>
