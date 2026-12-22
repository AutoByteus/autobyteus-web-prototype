<template>
  <!-- Shown only when something needs attention (the router is on but cannot answer, or its last request failed), or in a peer node's window. -->
  <p v-if="detail || lastFailed || !ownNode" class="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm" role="status" data-testid="model-routing-status" :data-status="status?.reasonCode ?? (status?.active ? 'ACTIVE' : '')">
    <template v-if="detail">
      <Icon icon="heroicons:exclamation-triangle-20-solid" class="h-4 w-4 flex-shrink-0 text-amber-500" aria-hidden="true" />
      <span class="text-amber-800">{{ detail }}</span>
      <button v-if="setupLink" type="button" class="font-medium text-blue-700 hover:text-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="model-routing-status-setup" @click="emit('show-setup')">{{ t('settings.modelRouting.status.goToSetup') }}</button>
    </template>
    <!-- model-routing-telemetry-314 (design): the router's last request failed (contract C, `lastFailedRequest`). -->
    <template v-else-if="lastFailed">
      <span class="flex min-w-0 flex-1 items-center gap-1.5" data-testid="model-routing-status-last-failed" :title="lastFailed.full">
        <Icon icon="heroicons:exclamation-triangle-20-solid" class="h-4 w-4 flex-shrink-0 text-amber-500" aria-hidden="true" />
        <span class="min-w-0 truncate text-amber-800">{{ lastFailed.text }}</span>
        <span class="whitespace-nowrap text-gray-500" :title="lastFailed.fullTime">· {{ lastFailed.time }}</span>
        <button v-if="lastFailed.requestId" type="button" class="ml-1 whitespace-nowrap font-medium text-blue-700 hover:text-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="model-routing-status-see-request" @click="emit('see-request', lastFailed.requestId)">{{ t('settings.modelRouting.status.seeRequest') }}</button>
      </span>
    </template>
    <span v-if="!ownNode" class="ml-auto font-medium text-gray-700" data-testid="model-routing-node">{{ nodeName }}</span>
  </p>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import type { ModelRoutingStatus } from '~/types/modelRouting'
import { compactTime, decisionTime, failureDetail, failureShort, routerProblem } from './modelRoutingPresentation'
import { useModelRoutingNames } from './modelRoutingNames'

const props = defineProps<{ status: ModelRoutingStatus | null; nodeName: string; ownNode: boolean; setupLink: boolean }>()
const emit = defineEmits<{ (event: 'show-setup'): void; (event: 'see-request', requestId: string): void }>()
const { t, resolvedLocale } = useLocalization()
const locale = computed(() => String(resolvedLocale.value || 'en'))

/** Why the router cannot answer while Model Routing is on (by the server's reason code); '' otherwise. */
const names = useModelRoutingNames(() => (props.status?.routerLaunch ? [props.status.routerLaunch.runtimeKind] : []))
const detail = computed(() => routerProblem(props.status, t, locale.value, names.modelLabel))

/** The last failed request, one line: "Router failed: <few words> · 10:31 · See". The whole detail is the title, and the row. */
const lastFailed = computed(() => {
  const status = props.status
  const failed = status?.enabled && status.active ? status.lastFailedRequest : null
  if (!failed) return null
  const text = t('settings.modelRouting.problem.lastRequestFailed', { reason: failureShort(failed, t) })
  const detail = failureDetail(failed, t)
  return {
    text,
    full: detail ? `${text} — ${detail}` : text,
    time: compactTime(failed.at, locale.value, t),
    fullTime: decisionTime(failed.at, locale.value, t),
    requestId: failed.requestId,
  }
})
</script>
