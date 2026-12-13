<template>
  <!-- applications-on-phone-781: the node's installed applications (UC-001). A screen of the phone like a run's views:
       the 48 px bar with ← and the title, the phone's "Not reachable" banner, then one row per application (icon, name,
       Running mark, short description). Nothing to install, update, remove or configure: those stay on the computer. -->
  <section class="fixed inset-0 z-20 flex h-[100dvh] flex-col bg-white text-slate-900" data-testid="mobile-applications">
    <MobileScreenBar title="Applications" @back="$emit('back')" />

    <div v-if="!connected" class="flex flex-shrink-0 items-center gap-3 border-b border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900" role="alert" data-testid="mobile-applications-offline-banner">
      <Icon icon="heroicons:exclamation-triangle-20-solid" class="h-5 w-5 flex-shrink-0 text-amber-500" aria-hidden="true" />
      <p class="min-w-0 flex-1">Can’t reach {{ nodeName }}.</p>
      <button type="button" class="h-11 flex-shrink-0 rounded-lg px-3 text-sm font-semibold text-amber-900 underline active:bg-amber-100" data-testid="mobile-applications-offline-check" @click="$emit('open-connection')">Check</button>
    </div>

    <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-8" data-testid="mobile-applications-scroll">
      <div v-if="world.listState === 'loading'" class="animate-pulse" role="status" aria-label="Loading applications" data-testid="mobile-applications-loading">
        <div v-for="n in 3" :key="n" class="flex items-center gap-3 px-4 py-3.5">
          <span class="h-11 w-11 flex-shrink-0 rounded-xl bg-slate-100" />
          <span class="flex-1 space-y-2"><span class="block h-3.5 w-2/5 rounded bg-slate-100" /><span class="block h-3 w-4/5 rounded bg-slate-100" /></span>
        </div>
      </div>

      <div v-else-if="world.listState === 'error'" class="flex flex-col items-center px-8 pt-24 text-center" role="alert" data-testid="mobile-applications-error">
        <Icon icon="heroicons:exclamation-triangle-20-solid" class="h-8 w-8 text-slate-400" aria-hidden="true" />
        <p class="mt-3 text-base font-semibold">Couldn’t load applications.</p>
        <button type="button" class="mt-4 h-12 rounded-xl border border-slate-300 px-6 text-sm font-semibold text-slate-700 active:bg-slate-100" data-testid="mobile-applications-retry" @click="retry">Retry</button>
      </div>

      <div v-else-if="world.applications.length === 0" class="flex flex-col items-center px-8 pt-24 text-center" data-testid="mobile-applications-empty">
        <p class="text-base font-semibold">No applications on {{ nodeName }}</p>
        <p class="mt-1 text-sm text-slate-500">Install them from AutoByteus on your computer.</p>
      </div>

      <ul v-else aria-label="Applications" data-testid="mobile-applications-list">
        <li v-for="app in world.applications" :key="app.id" class="border-b border-slate-100 last:border-b-0">
          <button
            type="button"
            class="flex w-full items-start gap-3 px-4 py-3.5 text-left active:bg-slate-50 focus:outline-none focus-visible:bg-slate-50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
            :aria-label="`${app.name}${statusLabel(app.id) ? `, ${statusLabel(app.id)}` : ''}`"
            :data-testid="`mobile-application-row-${app.id}`"
            @click="$emit('open', app.id)"
          >
            <MobileApplicationIcon :application="app" class="mt-0.5" />
            <span class="min-w-0 flex-1">
              <span class="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5">
                <span class="min-w-0 truncate text-base font-semibold leading-6 text-slate-900">{{ app.name }}</span>
                <!-- The desktop's running mark (ApplicationRunningChip): green dot + "Running"; "Starting…" while it starts. -->
                <span
                  v-if="world.running[app.id]"
                  class="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium"
                  :class="world.running[app.id] === 'running' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'"
                  :data-testid="`mobile-application-running-${app.id}`"
                >
                  <span class="h-1.5 w-1.5 rounded-full" :class="world.running[app.id] === 'running' ? 'bg-emerald-500' : 'animate-pulse bg-slate-400 motion-reduce:animate-none'" aria-hidden="true" />
                  {{ statusLabel(app.id) }}
                </span>
                <!-- DEC-016: installed but not set up yet: a quiet note where Running sits (setup is on the computer). -->
                <span v-else-if="world.notSetUp[app.id]" class="shrink-0 text-xs font-medium text-slate-500" :data-testid="`mobile-application-not-set-up-${app.id}`">Not set up</span>
              </span>
              <span class="mt-0.5 line-clamp-2 block text-sm leading-5 text-slate-500">{{ app.description }}</span>
            </span>
          </button>
        </li>
        <!-- refused-app-look-816 (design, autobyteus-816 UC-003): then the applications the node refused, which do not open -->
        <li v-for="application in refusedApps" :key="`unavailable:${application.id}`" class="border-b border-slate-100 last:border-b-0">
          <MobileUnavailableApplicationRow :application="application" />
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue';
import MobileScreenBar from '~/components/mobile/MobileScreenBar.vue';
import MobileApplicationIcon from '~/components/mobile/applications/MobileApplicationIcon.vue';
import MobileUnavailableApplicationRow from '~/components/mobile/applications/MobileUnavailableApplicationRow.vue';
import { REFUSED_PHONE_APPS, refusedAppsSeeded } from '~/prototype/applications/refusedApplications';
import { loadPhoneApplications, usePhoneApplications } from '~/prototype/phone-applications/phoneApplicationsWorld';

defineProps<{ nodeName: string; connected: boolean }>();
defineEmits<{ (event: 'back'): void; (event: 'open', id: string): void; (event: 'open-connection'): void }>();

const world = usePhoneApplications();
const refusedApps = refusedAppsSeeded() ? REFUSED_PHONE_APPS : [];
const statusLabel = (id: string): string => (world.running[id] === 'running' ? 'Running' : world.running[id] === 'starting' ? 'Starting…' : world.notSetUp[id] ? 'Not set up' : '');
const retry = (): void => loadPhoneApplications();
</script>
