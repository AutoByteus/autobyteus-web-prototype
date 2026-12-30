<!-- closed-request-card-1047 (design): what an agent asked, in full, where the call's details are read: the questions with
     their choices, the files, or the act. Several questions have the numbers that his answers carry. -->
<template>
  <div class="break-words text-sm leading-relaxed" data-testid="asked-request">
    <ol v-if="asked.kind === 'questions'" class="grid gap-x-2 gap-y-3" :class="several ? 'grid-cols-[auto_minmax(0,1fr)]' : ''">
      <li v-for="(question, index) in asked.questions" :key="index" class="contents">
        <span v-if="several" class="tabular-nums">{{ index + 1 }}.</span>
        <div>
          <p class="whitespace-pre-wrap">{{ question.text }}</p>
          <ul v-if="question.choices.length" class="mt-1 list-disc space-y-0.5 pl-5 text-gray-600">
            <li v-for="choice in question.choices" :key="choice">{{ choice }}</li>
          </ul>
        </div>
      </li>
    </ol>
    <ul v-else-if="asked.kind === 'files'" class="space-y-1 font-mono [overflow-wrap:anywhere] text-[0.8125rem]">
      <li v-for="path in asked.paths" :key="path" :title="path">{{ shortPathOf(path) }}</li>
    </ul>
    <p v-else>{{ asked.name }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { shortPathOf, type AskedRequest } from '~/utils/userRequests/askedRequest'

const props = defineProps<{ asked: AskedRequest }>()
const several = computed(() => props.asked.kind === 'questions' && props.asked.questions.length > 1)
</script>
