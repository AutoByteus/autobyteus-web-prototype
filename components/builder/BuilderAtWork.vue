<template>
  <!-- Old and new beside each other, each in its computer: what the agent does there now, from its own steps. The screen
       can stay empty (the agent works in the background), so it is one click away and not the view itself. -->
  <div class="grid divide-gray-100 border-t border-gray-100" :class="card.compare ? 'sm:grid-cols-2 sm:divide-x' : ''" data-testid="builder-at-work">
    <section v-for="(side, index) in card.activity" :key="index" class="min-w-0 px-4 py-3" :aria-label="labels[index]" :data-testid="`builder-side-${index + 1}`">
      <div class="flex items-center gap-2">
        <h4 v-if="card.compare" class="min-w-0 flex-1 truncate text-[0.8125rem] font-semibold text-gray-900">{{ labels[index] }}</h4>
        <span v-else class="flex-1 text-[0.8125rem] text-gray-500">{{ t('agentBuilder.work.now') }}</span>
        <button type="button" class="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-gray-200 bg-white px-2 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" :data-testid="`builder-open-screen-${index + 1}`" @click="watching = index + 1"><Icon icon="heroicons:computer-desktop" class="h-4 w-4 text-gray-500" aria-hidden="true" />{{ t('agentBuilder.work.screen') }}</button>
      </div>
      <!-- A fixed height: the steps come and go without moving the page. -->
      <ul class="mt-2 h-[6.75rem] space-y-0.5 overflow-hidden text-[0.8125rem] leading-5" aria-live="off">
        <li v-if="!side.steps.length" class="flex items-center gap-2 text-gray-500"><StatusDot status="running" />{{ t('agentBuilder.work.starting') }}</li>
        <li v-for="(step, at) in side.steps" :key="step" class="flex items-center gap-2" :class="isNow(side, at) ? 'text-gray-900' : 'text-gray-500'">
          <StatusDot v-if="isNow(side, at)" status="running" /><Icon v-else icon="heroicons:check-20-solid" class="-mx-0.5 h-3.5 w-3.5 shrink-0 text-gray-400" aria-hidden="true" />
          <span class="min-w-0 truncate" :title="step">{{ step }}</span>
        </li>
        <li v-if="side.done && card.compare" class="text-gray-500">{{ t('agentBuilder.work.waitsForOther') }}</li>
      </ul>
    </section>
    <BuilderScreen v-if="watching" :numbers="card.compare ? [1, 2] : [1]" :first="watching" :labels="labels" @close="watching = null" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import BuilderScreen from './BuilderScreen.vue'
import StatusDot from '~/components/workspace/common/StatusDot.vue'
import { useLocalization } from '~/composables/useLocalization'
import type { TestCard } from '~/prototype/builder/builderWorld.mjs'

const props = defineProps<{ card: TestCard; versions: { before: string; now: string } | null; name: string }>()
const { t } = useLocalization()
const labels = computed(() => (props.versions ? [props.versions.before, props.versions.now] : [props.name]))
const watching = ref<number | null>(null)
const isNow = (side: { steps: string[]; done: boolean }, at: number) => !side.done && at === side.steps.length - 1
</script>
