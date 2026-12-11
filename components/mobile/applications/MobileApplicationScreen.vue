<template>
  <!-- applications-on-phone-781: an application open on the phone (UC-002). The phone's 48 px bar (←, the application's
       icon and name) and, below it, the application's own page filling the rest of the screen. While the page is not
       there the same area shows the state: Starting… / Opening…, Not running (DEC-003 b), Couldn't start / Couldn't open
       with the node's reason, and "<node> restarted". The phone's "Not reachable" banner sits under the bar. -->
  <section class="fixed inset-0 z-20 flex h-[100dvh] flex-col bg-white text-slate-900" data-testid="mobile-application-screen" :data-state="state?.kind ?? 'none'">
    <!-- The frame's only row: one quiet "← Applications". The application's own page names itself right below, so the
         bar does not repeat its icon and name; the state screens name it instead. Same 48 px bar, ← at the same place,
         as every phone screen (MobileScreenBar). -->
    <header class="flex h-12 flex-shrink-0 items-center border-b border-slate-200 bg-white pl-1 pr-1" data-testid="mobile-application-bar">
      <button
        type="button"
        class="flex h-12 min-w-0 items-center gap-2 rounded-full pl-3 pr-4 text-slate-600 active:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        data-testid="mobile-application-back"
        @click="$emit('back')"
      >
        <Icon icon="heroicons:arrow-left-20-solid" class="h-6 w-6 flex-shrink-0" aria-hidden="true" />
        <span class="truncate text-base font-medium text-slate-700">Applications</span>
      </button>
      <h1 class="sr-only" data-testid="mobile-application-title">{{ app?.name ?? 'Application' }}</h1>
      <!-- DEC-013: the phone's ⋮ at the row's right end, with the desktop's one client-only action, Reload page. Shown
           while the page is there; the state screens have Try again instead. -->
      <div v-if="state?.kind === 'open'" class="relative ml-auto flex-shrink-0">
        <button
          ref="menuButton"
          type="button"
          class="flex h-12 w-12 items-center justify-center rounded-full text-slate-600 active:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          aria-label="More"
          aria-haspopup="menu"
          :aria-expanded="menuOpen"
          data-testid="mobile-application-menu-button"
          @click="menuOpen = !menuOpen"
        >
          <svg viewBox="0 0 20 20" class="h-6 w-6" fill="currentColor" aria-hidden="true"><circle cx="10" cy="4" r="1.6" /><circle cx="10" cy="10" r="1.6" /><circle cx="10" cy="16" r="1.6" /></svg>
        </button>
        <template v-if="menuOpen">
          <button type="button" class="fixed inset-0 z-20 cursor-default" tabindex="-1" aria-label="Close menu" @click="menuOpen = false" />
          <div class="absolute right-1 top-12 z-30 w-56 max-w-[calc(100vw-1rem)] overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg" role="menu" data-testid="mobile-application-menu" @keydown.esc="closeMenu">
            <!-- DEC-016: Configure (the desktop's word) above Reload page. -->
            <button
              type="button"
              role="menuitem"
              class="flex h-12 w-full items-center gap-3 px-4 text-left text-[0.9375rem] text-slate-800 active:bg-slate-100 focus:outline-none focus-visible:bg-slate-100"
              data-testid="mobile-application-configure-item"
              @click="menuOpen = false; $emit('configure')"
            >
              <Icon icon="heroicons:cog-6-tooth-20-solid" class="h-5 w-5 text-slate-500" aria-hidden="true" />
              Configure
            </button>
            <button
              type="button"
              role="menuitem"
              class="flex h-12 w-full items-center gap-3 px-4 text-left text-[0.9375rem] text-slate-800 active:bg-slate-100 focus:outline-none focus-visible:bg-slate-100"
              data-testid="mobile-application-reload"
              @click="reload"
            >
              <Icon icon="heroicons:arrow-path-20-solid" class="h-5 w-5 text-slate-500" aria-hidden="true" />
              Reload page
            </button>
          </div>
        </template>
      </div>
    </header>

    <div v-if="!connected" class="flex flex-shrink-0 items-center gap-3 border-b border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900" role="alert" data-testid="mobile-application-offline-banner">
      <Icon icon="heroicons:exclamation-triangle-20-solid" class="h-5 w-5 flex-shrink-0 text-amber-500" aria-hidden="true" />
      <p class="min-w-0 flex-1">Can’t reach {{ nodeName }}.</p>
      <button type="button" class="h-11 flex-shrink-0 rounded-lg px-3 text-sm font-semibold text-amber-900 underline active:bg-amber-100" @click="$emit('open-connection')">Check</button>
    </div>

    <div class="relative min-h-0 flex-1 bg-slate-50" data-testid="mobile-application-stage">
      <iframe
        v-if="app && state?.kind === 'open'"
        :key="state.generation"
        :srcdoc="pageHtml"
        :title="app.name"
        sandbox="allow-scripts allow-forms"
        class="absolute inset-0 h-full w-full border-0 bg-white"
        data-testid="mobile-application-page"
      />

      <div v-else-if="app && state" class="flex h-full flex-col items-center px-8 pt-[22vh] text-center" :role="busy ? 'status' : 'alert'" data-testid="mobile-application-state">
        <MobileApplicationIcon :application="app" size="page" :class="busy ? 'opacity-90' : 'opacity-60'" />
        <template v-if="busy">
          <p class="mt-4 flex items-center gap-2 text-[0.9375rem] font-medium text-slate-600" data-testid="mobile-application-busy">
            <Icon icon="heroicons:arrow-path-20-solid" class="h-4 w-4 animate-spin text-slate-400 motion-reduce:animate-none" aria-hidden="true" />
            {{ state.kind === 'starting' ? `Starting ${app.name}…` : `Opening ${app.name}…` }}
          </p>
        </template>
        <template v-else>
          <p class="mt-4 text-base font-semibold text-slate-900" data-testid="mobile-application-state-title">{{ stateTitle }}</p>
          <p class="mt-1 max-w-xs text-sm leading-5 text-slate-500" data-testid="mobile-application-state-text">{{ stateText }}</p>
          <!-- UC-011: when everything missing can be set on the phone, Configure takes Try again's place. -->
          <button v-if="state.kind === 'not_set_up' && state.onPhone" type="button" class="mt-5 h-12 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white active:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2" data-testid="mobile-application-configure-start" @click="$emit('configure')">Configure</button>
          <!-- DEC-018: after a failed start, Configure beside Try again (the desktop offers Configure then too). -->
          <div v-else-if="state.kind === 'failed' && state.during === 'start'" class="mt-5 flex gap-3">
            <button type="button" class="h-12 rounded-xl border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-700 active:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="mobile-application-failed-configure" @click="$emit('configure')">Configure</button>
            <button type="button" class="h-12 rounded-xl border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-700 active:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="mobile-application-try-again" @click="tryAgain">Try again</button>
          </div>
          <button v-else type="button" class="mt-5 h-12 rounded-xl border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-700 active:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="mobile-application-try-again" @click="tryAgain">Try again</button>
        </template>
      </div>
    </div>

    <MobileApplicationConfigure
      v-if="app && configureOpen"
      :application-id="applicationId"
      :app-name="app.name"
      :node-name="nodeName"
      @back="$emit('close-configure')"
      @saved="onConfigured"
    />
    <MobileApplicationLinkConfirm v-if="linkUrl" :url="linkUrl" @cancel="linkUrl = null" @open="openLink" />
  </section>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue';
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import MobileApplicationIcon from '~/components/mobile/applications/MobileApplicationIcon.vue';
import MobileApplicationConfigure from '~/components/mobile/applications/MobileApplicationConfigure.vue';
import MobileApplicationLinkConfirm from '~/components/mobile/applications/MobileApplicationLinkConfirm.vue';
import {
  closePhoneApplication, openPhoneApplication, reloadPhoneApplication, phoneApplicationById, phoneApplicationPageHtml, recheckPhoneApplication, usePhoneApplications,
} from '~/prototype/phone-applications/phoneApplicationsWorld';
import { useMobileNodeSessionStore } from '~/stores/mobileNodeSessionStore';

const props = withDefaults(defineProps<{ applicationId: string; nodeName: string; connected: boolean; shown?: boolean; configureOpen?: boolean }>(), { shown: true, configureOpen: false });
const emit = defineEmits<{ (event: 'back'): void; (event: 'open-connection'): void; (event: 'configure'): void; (event: 'close-configure'): void }>();

const world = usePhoneApplications();
const sessionStore = useMobileNodeSessionStore();
const app = computed(() => phoneApplicationById(props.applicationId));
const state = computed(() => world.open[props.applicationId] ?? null);
const busy = computed(() => state.value?.kind === 'opening' || state.value?.kind === 'starting');
const pageHtml = computed(() => (app.value ? phoneApplicationPageHtml(app.value) : ''));

/** The owner removed this phone: the node refuses its credential, and the phone ends the session as it always does (E-27). */
const onRemoved = (): void => sessionStore.rejectLocalSessionForAuthFailure();
const open = (): void => { if (app.value) openPhoneApplication(props.applicationId, onRemoved, props.nodeName); };
onMounted(open);
watch(() => props.applicationId, (next, previous) => { if (previous) closePhoneApplication(previous); open(); });
// Shown again (DEC-012): a kept page stays as it was; a page that is not there (failed, stopped) opens again.
watch(() => props.shown, (shown) => {
  if (!shown) { linkUrl.value = null; menuOpen.value = false; return; }
  const kind = state.value?.kind;
  if (kind !== 'open' && kind !== 'opening' && kind !== 'starting') open();
});
onBeforeUnmount(() => closePhoneApplication(props.applicationId));

const stateTitle = computed(() => {
  const value = state.value;
  if (!value) return '';
  const name = app.value?.name ?? '';
  if (value.kind === 'not_running') return `${name} isn’t running`;
  if (value.kind === 'not_set_up') return `${name} isn’t set up yet`;
  if (value.kind === 'failed') return value.during === 'start' ? `Couldn’t start ${name}` : `Couldn’t open ${name}`;
  if (value.kind === 'restarted') return `${props.nodeName} restarted`;
  if (value.kind === 'stopped') return `${name} was stopped`;
  return '';
});
const stateText = computed(() => {
  const value = state.value;
  if (!value) return '';
  if (value.kind === 'not_running') return 'Start it from AutoByteus on your computer.';
  if (value.kind === 'not_set_up') return value.onPhone ? setUpHint.value : 'Finish setting it up in AutoByteus on your computer.';
  if (value.kind === 'failed') return value.reason;
  if (value.kind === 'restarted') return `${app.value?.name ?? 'The application'} stopped.`;
  if (value.kind === 'stopped') return 'Stopped from your computer.';
  return '';
});
/** What the phone can finish, in the desktop's readiness words (e.g. "Choose a model for Week Planner first."). */
const setUpHint = computed(() => {
  const config = world.configurations[props.applicationId];
  const slot = config?.slots.find((entry) => !entry.llmModelIdentifier);
  if (slot) return `Choose a model for ${slot.name} first.`;
  const setting = config?.settings.find((entry) => entry.required && entry.kind !== 'secret' && (entry.kind === 'text' ? !entry.value.trim() : entry.value === null));
  return setting ? `Fill in ${setting.label} first.` : '';
});
/** Saved in Configure: back to the application; one that was not set up opens now (and starts, DEC-003 a). */
const onConfigured = (): void => {
  const wasWaiting = state.value?.kind === 'not_set_up' || (state.value?.kind === 'failed' && state.value.during === 'start');
  emit('close-configure');
  if (wasWaiting) open();
};
const tryAgain = (): void => {
  if (state.value?.kind === 'not_running' || state.value?.kind === 'not_set_up') recheckPhoneApplication(props.applicationId, onRemoved);
  else open();
};

// DEC-013: Reload page.
const menuOpen = ref(false);
const menuButton = ref<HTMLButtonElement | null>(null);
const closeMenu = (): void => { menuOpen.value = false; menuButton.value?.focus(); };
const reload = (): void => { menuOpen.value = false; reloadPhoneApplication(props.applicationId); };

// The application asks AutoByteus to open an outside link (the host event `autobyteus.application.link.open`, 749).
const linkUrl = ref<string | null>(null);
const onMessage = (event: MessageEvent): void => {
  const data = event.data as { channel?: string; eventName?: string; payload?: { applicationId?: string; url?: string } } | null;
  if (data?.channel !== 'autobyteus.application.host' || data.eventName !== 'autobyteus.application.link.open') return;
  if (data.payload?.applicationId !== props.applicationId || !data.payload.url) return;
  linkUrl.value = data.payload.url;
};
onMounted(() => window.addEventListener('message', onMessage));
onBeforeUnmount(() => window.removeEventListener('message', onMessage));
/** The product hands the address to the system browser; the reference opens a new tab. */
const openLink = (): void => {
  const url = linkUrl.value;
  linkUrl.value = null;
  if (url) window.open(url, '_blank', 'noopener');
};
</script>
