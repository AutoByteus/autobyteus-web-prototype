<template>
  <!-- Choices to click under a question: the same as writing it. Gone once the user answered. -->
  <div v-if="line && segment.part === 'choices' && store.canBuild" class="mb-1 mt-3 flex flex-wrap gap-2" data-testid="builder-choices">
    <button
      v-for="(choice, index) in line.choices"
      :key="choice"
      type="button"
      class="rounded-md border px-3.5 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1"
      :class="index === 0 && !line.even ? 'border-blue-600 bg-blue-600 text-white hover:bg-blue-700' : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'"
      @click="store.answer(segment.workId, choice)"
    >{{ choice }}</button>
  </div>

  <!-- A created agent or team: where it is, and a way to use it at once. -->
  <div v-else-if="line?.card?.type === 'created' && work?.subject" class="my-3 flex max-w-2xl flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-gray-200 bg-white px-4 py-3" data-testid="builder-created">
    <BuilderAvatar :target="work.subject" />
    <div class="min-w-[12rem] flex-1">
      <p class="text-sm font-semibold text-gray-900">{{ work.subject.name }}</p>
      <p class="mt-0.5 text-[0.8125rem] leading-5 text-gray-600">{{ work.subject.description }}</p>
      <p v-if="work.subject.members?.length" class="mt-0.5 text-xs text-gray-500">{{ work.subject.members.join(' · ') }}</p>
    </div>
    <div class="flex gap-2">
      <button type="button" :class="plainButton" data-testid="builder-created-chat" @click="chat">{{ t('agentBuilder.created.chat') }}</button>
      <NuxtLink :to="work.subject.kind === 'team' ? `/agent-teams?view=team-detail&id=${work.subject.id}` : `/agents?view=detail&id=${work.subject.id}`" :class="plainButton" data-testid="builder-created-open">{{ t('agentBuilder.created.open') }}</NuxtLink>
    </div>
  </div>

  <!-- What only the user can do. PLACEHOLDER: only the action and the description; how a request looks for every agent
       comes from autobyteus-54 (request_user_action). -->
  <section v-else-if="line?.card?.type === 'request'" class="my-3 max-w-2xl rounded-xl border border-gray-200 bg-white px-4 py-3" data-testid="builder-request">
    <h3 class="text-sm font-semibold text-gray-900">{{ line.card.action }}</h3>
    <p class="mt-0.5 text-sm leading-6 text-gray-700">{{ line.card.description }}</p>
  </section>
  <p v-else-if="line?.card?.type === 'never'" class="my-3 max-w-2xl rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm leading-6 text-gray-700" data-testid="builder-never">
    {{ t('agentBuilder.never.text') }}
    <NuxtLink to="/settings?section=extensions&extension=computer-engine" class="font-medium text-blue-700 hover:underline">{{ t('agentBuilder.never.why') }}</NuxtLink>
  </p>

  <!-- One card from the first task to the verdict. -->
  <section v-else-if="test" class="my-3 max-w-4xl overflow-hidden rounded-xl border border-gray-200 bg-white" :data-testid="`builder-test-${test.state}`">
    <div class="px-4 pb-3 pt-3.5" aria-live="polite">
      <template v-if="test.state === 'done'">
        <h3 class="flex flex-wrap items-baseline gap-x-2">
          <span class="text-lg font-semibold" :class="VERDICT_CLASS[test.verdict]" data-testid="builder-verdict">{{ t(`agentBuilder.verdict.${test.verdict}`) }}</span>
          <span class="min-w-0 break-words text-[0.8125rem] font-normal text-gray-500">{{ !test.compare ? t(test.total === 1 ? 'agentBuilder.test.one' : 'agentBuilder.test.many', { count: test.total }) : test.names ? t('agentBuilder.test.comparedNamed', test.names) : t('agentBuilder.test.compared') }}</span>
        </h3>
        <p class="mt-1 max-w-[75ch] text-[0.9375rem] leading-6 text-gray-800">{{ test.why }}</p>
      </template>
      <template v-else>
        <h3 class="flex items-center gap-2 text-sm font-semibold text-gray-900">
          <Icon v-if="test.state === 'failed'" icon="heroicons:exclamation-circle-20-solid" class="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <BuilderStateDot v-else-if="test.state !== 'stopped'" :state="test.state === 'running' ? 'working' : 'waitsForComputer'" />{{ headline }}
        </h3>
        <p v-if="test.failure" class="mt-0.5 text-[0.8125rem] leading-5 text-gray-700" data-testid="builder-failure">{{ test.failure.kind === 'keyRefused' ? t('agentBuilder.test.keyRefused', { provider: test.failure.provider }) : t('agentBuilder.test.noSpace') }}
          <NuxtLink v-if="test.failure.kind === 'keyRefused'" to="/settings?section=vault" class="font-medium text-blue-700 hover:underline" data-testid="builder-open-vault">{{ t('agentBuilder.test.openVault') }}</NuxtLink>
        </p>
        <p v-if="test.state === 'waiting'" class="mt-0.5 text-[0.8125rem] leading-5 text-gray-600 sm:pl-4">{{ t('agentBuilder.test.waitingWhy') }}
          <NuxtLink v-if="test.waitsFor" :to="`/agent-builder/${test.waitsFor.id}`" class="font-medium text-blue-700 hover:underline" data-testid="builder-waits-for">{{ t('agentBuilder.test.waitingOpen', { name: test.waitsFor.name }) }}</NuxtLink>
        </p>
      </template>
    </div>
    <BuilderAtWork v-if="test.state === 'running'" :card="test" :versions="labels" :name="work?.subject?.name ?? ''" />
    <ul v-if="!test.failure" class="divide-y divide-gray-100 border-t border-gray-100">
      <BuilderTestRun v-for="run in test.runs" :key="run.index" :run="run" :open="open.has(run.index)" :live="test.state === 'running'" :labels="labels" :models="modelsText" @toggle="toggle(run.index)" />
    </ul>
    <div v-if="!test.failure" class="flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-gray-100 px-4 py-2 text-xs text-gray-500">
      <p v-if="test.state === 'done' && test.untested.length" data-testid="builder-untested"><span class="font-medium text-gray-600">{{ t('agentBuilder.test.untested') }}</span> {{ test.untested.join(' · ') }}</p>
      <!-- The model once; a team's different ones on hover and in an opened run. -->
      <p class="ml-auto" :title="modelsText || undefined" data-testid="builder-models">{{ modelsText ? t('agentBuilder.test.models', { count: modelCount }) : test.models[0]?.model }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue'
import { Icon } from '@iconify/vue'
import BuilderAvatar from './BuilderAvatar.vue'
import BuilderAtWork from './BuilderAtWork.vue'
import BuilderStateDot from './BuilderStateDot.vue'
import BuilderTestRun from './BuilderTestRun.vue'
import { useLocalization } from '~/composables/useLocalization'
import { useRunStart } from '~/composables/runSettings/useRunStart'
import type { TestCard, Verdict } from '~/prototype/builder/builderWorld.mjs'
import { useAgentBuilderStore } from '~/stores/agentBuilderStore'
import type { BuilderSegment } from '~/types/segments'

const props = defineProps<{ segment: BuilderSegment }>()
const { t } = useLocalization()
const store = useAgentBuilderStore()
const runStart = useRunStart()

const work = computed(() => store.byId(props.segment.workId))
const line = computed(() => work.value?.log.find((entry) => entry.id === props.segment.lineId) ?? null)
const test = computed<TestCard | null>(() => (line.value?.card?.type === 'test' ? line.value.card : null))
const headline = computed(() => {
  const card = test.value!
  if (card.state === 'waiting') return card.waitsFor ? t('agentBuilder.test.waiting', { name: card.waitsFor.name }) : t('agentBuilder.test.waitingSoon')
  const counts = { done: card.done, total: card.total }
  return card.state === 'failed' ? t('agentBuilder.test.failed') : card.state === 'stopped' ? t('agentBuilder.test.stopped', counts) : card.names ? t('agentBuilder.test.runningNamed', { ...counts, ...card.names }) : t(card.compare ? 'agentBuilder.test.runningCompare' : 'agentBuilder.test.running', counts)
})
const labels = computed(() => (!test.value?.compare ? null : test.value.names ?? { before: t('agentBuilder.test.old'), now: t('agentBuilder.test.new') }))
const modelCount = computed(() => new Set(test.value?.models.map((entry) => entry.model)).size)
const modelsText = computed(() => (modelCount.value > 1 ? test.value!.models.map((entry) => `${entry.member}: ${entry.model}`).join(' · ') : ''))

const open = reactive(new Set<number>())
const toggle = (index: number) => { if (!open.delete(index)) open.add(index) }
const chat = () => { const subject = work.value!.subject!; void (subject.kind === 'team' ? runStart.runTeam(subject.id) : runStart.runAgent(subject.id)) }

const VERDICT_CLASS: Record<Verdict, string> = { good: 'text-emerald-700', better: 'text-emerald-700', mixed: 'text-amber-700', poor: 'text-red-700', worse: 'text-red-700', same: 'text-slate-800', unclear: 'text-slate-800' }
const plainButton = 'inline-flex items-center rounded-md border border-gray-300 bg-white px-3 py-1.5 text-[0.8125rem] font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'
</script>
