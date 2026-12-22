<template>
  <!-- One line: icon, name and a status badge; run actions (the stop icon) follow the badge. -->
  <div class="mb-5 flex items-center gap-3" data-test="run-subject-header">
    <span
      class="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-semibold text-slate-600"
      aria-hidden="true"
    >
      <Icon v-if="kind === 'org'" icon="heroicons:building-office-2" class="h-[1.125rem] w-[1.125rem]" />
      <Icon v-else-if="kind === 'team'" icon="heroicons:user-group" class="h-[1.125rem] w-[1.125rem]" />
      <template v-else>{{ initialsFor(name) }}</template>
    </span>
    <div class="min-w-0">
    <!-- team-member-stop-729: the name row keeps the stop icon's height, so stopping does not move the switch below. -->
    <div class="flex min-h-[1.75rem] min-w-0 items-center gap-2">
      <h2 class="truncate text-[0.9375rem] font-semibold leading-5 text-gray-900" data-test="run-subject-name">{{ name }}</h2>
      <span
        class="inline-flex flex-shrink-0 items-center gap-1 rounded-full px-1.5 py-px text-[0.6875rem] font-medium"
        :class="BADGE_CLASS[status]"
        data-test="run-subject-status"
        :data-status="status"
      >
        <span class="h-1.5 w-1.5 rounded-full" :class="DOT_CLASS[status]" aria-hidden="true"></span>
        {{ $t(LABEL_KEY[status]) }}
      </span>
      <slot />
    </div>
    <!-- What the name alone does not say: the agent's group, its role, the node that runs it. -->
    <div v-if="$slots.details" class="mt-0.5 flex min-w-0 flex-wrap items-center gap-1.5 text-xs text-gray-500" data-test="run-subject-details">
      <slot name="details" />
    </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { initialsFor } from '~/components/chat/chatComposerMenus'

defineProps<{
  kind: 'agent' | 'team' | 'org'
  name: string
  /** `error`: the run's shown status is Error (a live agent in error, or a stopped run whose latest turn failed, autobyteus-83). */
  /** team-member-stop-729: `stopping` while its stop is pending ("Stopping…"). */
  status: Status
}>()

/**
 * team-member-stop-729 (UIR-03, UIR-06): a Team and its member show what they do, in the members' dot colours: `running`
 * (working, blue) and `idle` (waiting, green). `active` stays the product's emerald "Running" of a other live run.
 */
type Status = 'active' | 'stopped' | 'error' | 'stopping' | 'running' | 'idle'
const BADGE_CLASS: Readonly<Record<Status, string>> = {
  error: 'bg-red-50 text-red-700', active: 'bg-emerald-50 text-emerald-700', running: 'bg-blue-50 text-blue-700',
  idle: 'bg-green-50 text-green-700', stopping: 'bg-gray-100 text-gray-600', stopped: 'bg-gray-100 text-gray-600',
}
const DOT_CLASS: Readonly<Record<Status, string>> = {
  error: 'bg-red-500', active: 'bg-emerald-500', running: 'bg-blue-500', idle: 'bg-green-500',
  stopping: 'bg-gray-400 animate-pulse motion-reduce:animate-none', stopped: 'bg-gray-400',
}
const LABEL_KEY: Readonly<Record<Status, string>> = {
  error: 'runSettings.status.error', active: 'runSettings.status.active', running: 'runSettings.memberStatus.running',
  idle: 'runSettings.memberStatus.idle', stopping: 'runSettings.status.stopping', stopped: 'runSettings.status.stopped',
}
</script>
