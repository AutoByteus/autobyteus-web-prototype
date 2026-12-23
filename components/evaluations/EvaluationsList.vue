<template>
  <div class="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8" data-testid="evaluations-index">
    <header class="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-3xl font-semibold text-slate-900">{{ t('evaluations.title') }}</h1>
        <p class="mt-1 text-sm text-slate-600">{{ t('evaluations.description') }}</p>
      </div>
      <NuxtLink
        to="/evaluations/new"
        class="inline-flex flex-shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        data-testid="evaluations-new-button"
      >
        <Icon icon="heroicons:plus" class="h-4 w-4" aria-hidden="true" />
        {{ t('evaluations.new') }}
      </NuxtLink>
    </header>

    <template v-if="evaluations.length">
      <div class="mb-5 flex flex-col gap-3 sm:flex-row">
        <div class="relative w-full max-w-md">
          <Icon icon="heroicons:magnifying-glass" class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            v-model="query"
            type="search"
            data-testid="evaluations-search"
            class="block w-full rounded-md border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            :placeholder="t('evaluations.list.search')"
            :aria-label="t('evaluations.list.search')"
          />
        </div>
        <!-- One agent or team; no choice while there is only one. -->
        <div v-if="subjects.length > 1" class="relative w-full sm:w-64">
          <select
            v-model="only"
            data-testid="evaluations-filter"
            :aria-label="t('evaluations.list.filter')"
            class="block w-full appearance-none truncate rounded-md border border-slate-300 bg-white py-2 pl-3 pr-9 text-sm text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">{{ t('evaluations.list.all') }}</option>
            <option v-for="subject in subjects" :key="subject.id" :value="subject.id">{{ subject.name }}</option>
          </select>
          <Icon icon="heroicons:chevron-down" class="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        </div>
      </div>

      <ul v-if="shown.length" class="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm" data-testid="evaluations-rows">
        <li v-for="item in shown" :key="item.id">
          <NuxtLink
            :to="`/evaluations/${item.id}`"
            class="flex items-center gap-4 px-4 py-3.5 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 sm:px-5"
            :data-testid="`evaluation-row-${item.id}`"
          >
            <EvaluationAvatar :target="item.subject" />
            <span class="min-w-0 flex-1">
              <span class="block truncate text-sm font-semibold text-slate-900">{{ item.subject.name }}</span>
              <span class="mt-0.5 block truncate text-sm text-slate-600">{{ item.question }}</span>
            </span>
            <span class="flex flex-shrink-0 flex-col items-end gap-1 sm:flex-row-reverse sm:items-center sm:gap-4">
              <EvaluationStatus :item="item" class="order-1 sm:order-none" />
              <span class="text-xs text-slate-500 sm:order-first sm:w-24 sm:text-right">{{ whenOf(item.startedAt, locale, t) }}</span>
            </span>
          </NuxtLink>
        </li>
      </ul>
      <div v-else class="rounded-xl border border-slate-200 bg-white py-14 text-center" role="status" data-testid="evaluations-no-match">
        <p class="text-sm text-slate-600">{{ t('evaluations.list.noMatch') }}</p>
        <button
          type="button"
          class="mt-3 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          @click="query = ''; only = ''"
        >{{ t('evaluations.list.clear') }}</button>
      </div>
    </template>

    <!-- None yet: what one could ask. A question opens New evaluation with it. -->
    <section v-else class="rounded-xl border border-slate-200 bg-white px-5 py-14 text-center shadow-sm" data-testid="evaluations-empty">
      <h2 class="text-xl font-semibold text-slate-900">{{ t('evaluations.empty.title') }}</h2>
      <ul class="mt-6 flex flex-wrap justify-center gap-2.5">
        <li v-for="example in EXAMPLES" :key="example">
          <NuxtLink
            :to="{ path: '/evaluations/new', query: { question: t(example) } }"
            class="inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-800 hover:border-blue-300 hover:bg-blue-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            :data-testid="`evaluations-${example.split('.').pop()}`"
          >{{ t(example) }}</NuxtLink>
        </li>
      </ul>
      <p class="mx-auto mt-7 max-w-lg text-sm leading-6 text-slate-600">{{ t('evaluations.empty.help') }}</p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { Icon } from '@iconify/vue'
import EvaluationAvatar from './EvaluationAvatar.vue'
import EvaluationStatus from './EvaluationStatus.vue'
import { useEvaluationsStore } from '~/stores/evaluationsStore'
import { useLocalization } from '~/composables/useLocalization'
import { useAgentDefinitionStore } from '~/stores/agentDefinitionStore'
import { whenOf } from '~/utils/evaluations/evaluationPresentation'

const EXAMPLES = ['evaluations.example.facts', 'evaluations.example.asks', 'evaluations.example.writing'] as const

const { t, resolvedLocale: locale } = useLocalization()
const store = useEvaluationsStore()
const { evaluations } = storeToRefs(store)
const query = ref('')
const only = ref('')
const subjects = computed(() => [...new Map(evaluations.value.map((item) => [item.subject.id, item.subject])).values()].sort((a, b) => a.name.localeCompare(b.name)))
const shown = computed(() => {
  const text = query.value.trim().toLocaleLowerCase()
  return evaluations.value.filter((item) => (!only.value || item.subject.id === only.value)
    && (!text || item.subject.name.toLocaleLowerCase().includes(text) || item.question.toLocaleLowerCase().includes(text)))
})
onMounted(() => {
  store.refresh()
  const agents = useAgentDefinitionStore()
  if (!agents.agentDefinitions.length) void agents.fetchAllAgentDefinitions().catch(() => undefined)
})
</script>
