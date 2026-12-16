<template>
  <!-- model-routing-telemetry-314 (SR-009): one short line on the failed turn's card, the router's progress. It changes by
       itself (events); nothing waits on it. No router state: no line. -->
  <div v-if="kind" class="mt-2 text-sm" role="status" aria-live="polite" :data-router-state="kind" data-testid="turn-failure-router">
    <p class="flex items-start gap-1.5">
      <Icon
        :icon="ICON[kind]"
        class="mt-0.5 h-4 w-4 flex-shrink-0"
        :class="[kind === 'asking' ? 'animate-spin motion-reduce:animate-none text-red-700 dark:text-red-300' : kind === 'failed' ? 'text-amber-600' : 'text-red-700 dark:text-red-300']"
        aria-hidden="true"
      />
      <span class="min-w-0 break-words text-red-900 dark:text-red-200">
        <template v-if="kind === 'asking'">{{ t('turnFailure.router.asking') }}</template>
        <template v-else-if="kind === 'answered'">
          <span>{{ t('turnFailure.router.suggests') }}</span><span v-if="launch" class="whitespace-nowrap"><span class="mx-1 inline-block h-2.5 w-2.5 rounded-[3px] align-[-1px]" :style="{ backgroundColor: runtimeColor(launch.runtimeKind) }" aria-hidden="true"></span><span class="font-medium" data-testid="turn-failure-router-model">{{ model }}</span></span>
        </template>
        <span v-else class="font-medium" data-testid="turn-failure-router-failure">{{ t('turnFailure.router.failed', { reason: short }) }}</span>
      </span>
    </p>
    <!-- The second line: the router's one-sentence reason, or the failure's detail (one line; full text on hover). -->
    <p v-if="kind === 'answered' && reason" class="ml-[1.375rem] mt-0.5 break-words text-xs text-red-700 dark:text-red-300" data-testid="turn-failure-router-reason">{{ reason }}</p>
    <p v-if="kind === 'failed' && extra" class="ml-[1.375rem] mt-0.5 truncate text-xs text-red-700 dark:text-red-300" :title="extra" data-testid="turn-failure-router-detail">{{ extra }}</p>
    <!-- Failed: which model Switch model preselects (the agent's usual one). -->
    <p v-if="kind === 'failed' && launch" class="ml-[1.375rem] mt-0.5 text-xs text-red-700 dark:text-red-300" data-testid="turn-failure-router-usual">{{ t('turnFailure.router.usual') }}<span class="whitespace-nowrap"><span class="mx-1 inline-block h-2.5 w-2.5 rounded-[3px] align-[-1px]" :style="{ backgroundColor: runtimeColor(launch.runtimeKind) }" aria-hidden="true"></span><span class="font-medium text-red-900 dark:text-red-200" data-testid="turn-failure-router-model">{{ model }}</span></span></p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { Icon } from '@iconify/vue';
import { useLocalization } from '~/composables/useLocalization';
import { failureExtra, failureShort, runtimeColor } from '~/components/settings/model-routing/modelRoutingPresentation';
import { useModelRoutingNames } from '~/components/settings/model-routing/modelRoutingNames';
import type { SwitchProposalState } from '~/services/runContinuation/switchProposalReading';

const props = defineProps<{ state: SwitchProposalState | null }>();
const { t } = useLocalization();

const ICON = { asking: 'heroicons:arrow-path', answered: 'heroicons:sparkles-20-solid', failed: 'heroicons:exclamation-triangle-20-solid' } as const;

/** asking | answered | failed; '' = no router state (a revision-0 read: routing off, or the server restarted). */
const kind = computed<'' | keyof typeof ICON>(() => {
  const state = props.state;
  if (!state || state.revision === 0) return '';
  if (state.status === 'asking') return 'asking';
  if (state.routerFailure) return 'failed';
  return state.proposedBy === 'model_router' ? 'answered' : '';
});
const launch = computed(() => props.state?.proposal ?? null);
const names = useModelRoutingNames(() => (launch.value ? [launch.value.runtimeKind] : []));
const model = computed(() => (launch.value ? names.modelLabel(launch.value.runtimeKind, launch.value.llmModelIdentifier) : ''));
const reason = computed(() => props.state?.reason?.trim() ?? '');
// The same failure words as the Decisions page (messages are cut to 300 characters by the server).
const short = computed(() => (props.state?.routerFailure ? failureShort(props.state.routerFailure, t) : ''));
const extra = computed(() => (props.state?.routerFailure ? failureExtra(props.state.routerFailure, t) : ''));
</script>
