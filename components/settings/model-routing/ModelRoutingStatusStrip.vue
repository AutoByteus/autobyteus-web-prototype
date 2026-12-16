<template>
  <!-- Shown only when something needs attention (the router is on but cannot answer, or its last request failed), or in a peer node's window. -->
  <p v-if="detail || lastFailed || !ownNode" class="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm" role="status" data-testid="model-routing-status" :data-status="status?.reasonCode ?? (status?.active ? 'ACTIVE' : '')">
    <template v-if="detail">
      <span class="inline-block h-2 w-2 flex-shrink-0 rounded-full bg-amber-500" aria-hidden="true"></span>
      <span class="text-amber-800">{{ detail }}</span>
      <button v-if="setupLink" type="button" class="font-medium text-blue-700 hover:text-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="model-routing-status-setup" @click="emit('show-setup')">{{ t('settings.modelRouting.status.goToSetup') }}</button>
    </template>
    <!-- model-routing-telemetry-314 (design): the router's last request failed (contract C, `lastFailedRequest`). -->
    <template v-else-if="lastFailed">
      <span class="inline-block h-2 w-2 flex-shrink-0 translate-y-[7px] self-start rounded-full bg-amber-500" aria-hidden="true"></span>
      <span class="min-w-0 flex-1 text-amber-800" data-testid="model-routing-status-last-failed">
        {{ lastFailed.text }}
        <span class="whitespace-nowrap text-gray-500">· {{ lastFailed.time }}</span>
        <button v-if="lastFailed.requestId" type="button" class="ml-2 whitespace-nowrap font-medium text-blue-700 hover:text-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="model-routing-status-see-request" @click="emit('see-request', lastFailed.requestId)">{{ t('settings.modelRouting.status.seeRequest') }}</button>
      </span>
    </template>
    <span v-if="!ownNode" class="ml-auto font-medium text-gray-700" data-testid="model-routing-node">{{ nodeName }}</span>
  </p>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ModelRoutingStatus } from '~/types/modelRouting'
import { decisionTime, failureDetail, failureWords, routerProblem } from './modelRoutingPresentation'
import { useModelRoutingNames } from './modelRoutingNames'

const props = defineProps<{ status: ModelRoutingStatus | null; nodeName: string; ownNode: boolean; setupLink: boolean }>()
const emit = defineEmits<{ (event: 'show-setup'): void; (event: 'see-request', requestId: string): void }>()
const { t, resolvedLocale } = useLocalization()
const locale = computed(() => String(resolvedLocale.value || 'en'))

/** Why the router cannot answer while Model Routing is on (by the server's reason code); '' otherwise. */
const names = useModelRoutingNames(() => (props.status?.routerLaunch ? [props.status.routerLaunch.runtimeKind] : []))
const detail = computed(() => routerProblem(props.status, t, locale.value, names.modelLabel))

/** The last failed request: its code in words, then its detail when there is one (D-3'), its time, and the request to open. */
const lastFailed = computed(() => {
  const status = props.status
  const failed = status?.enabled && status.active ? status.lastFailedRequest : null
  if (!failed) return null
  return {
    // Mid-sentence after the colon: lower-case the words' first letter (no effect on Chinese).
    text: [
      t('settings.modelRouting.problem.lastRequestFailed', { reason: failureWords(failed, t).replace(/^\p{Lu}(?!\p{Lu})/u, (letter) => letter.toLowerCase()) }),
      failureDetail(failed, t),
    ].filter(Boolean).reduce((sentence, part) => (/[。！？：]$/.test(sentence) ? sentence + part : `${sentence} ${part}`)),
    time: decisionTime(failed.at, locale.value, t),
    requestId: failed.requestId,
  }
})
</script>
