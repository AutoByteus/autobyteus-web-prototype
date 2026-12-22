<template>
  <!-- phone-account-switch-902: the accounts of the paired node, a screen like Applications: the 48 px bar (←, Accounts with the
       node's name, Check again), then each runtime with its accounts. Signing in, adding and removing stay on the computer. -->
  <section class="fixed inset-0 z-20 flex h-[100dvh] flex-col bg-white text-slate-900" data-testid="mobile-accounts">
    <MobileScreenBar :back-label="t('mobile.accounts.back')" @back="$emit('back')">
      <template #title>
        <div class="min-w-0 flex-1 px-2">
          <h1 class="truncate text-base font-semibold leading-5 text-slate-900" data-testid="mobile-screen-title">{{ t('mobile.accounts.title') }}</h1>
          <p class="truncate text-xs leading-4 text-slate-500" data-testid="mobile-accounts-node">{{ nodeName }}</p>
        </div>
      </template>
      <template #actions>
        <button v-if="state.link === 'ready'" type="button" class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full text-slate-500 active:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" :aria-label="t(state.checking ? 'settings.agentRuntimes.checking' : 'settings.agentRuntimes.checkAgain')" data-testid="mobile-accounts-check" @click="checkAgain()">
          <Icon icon="heroicons:arrow-path-20-solid" class="h-6 w-6" :class="state.checking ? 'animate-spin motion-reduce:animate-none' : ''" aria-hidden="true" />
        </button>
      </template>
    </MobileScreenBar>

    <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain" data-testid="mobile-accounts-scroll">
      <div v-if="state.link === 'loading'" class="animate-pulse px-4 pt-4 motion-reduce:animate-none" role="status" :aria-label="t('mobile.accounts.loading')" data-testid="mobile-accounts-loading">
        <div v-for="n in 4" :key="n" class="mb-7 space-y-3"><span class="block h-4 w-2/5 rounded bg-slate-100" /><span class="block h-3.5 w-3/5 rounded bg-slate-100" /></div>
      </div>

      <!-- The node doesn't answer: no list from before is shown as if it were current -->
      <div v-else-if="state.link === 'unreachable'" class="flex flex-col items-center px-8 pb-8 pt-24 text-center" role="alert" data-testid="mobile-accounts-unreachable">
        <Icon icon="heroicons:exclamation-triangle-20-solid" class="h-8 w-8 text-slate-400" aria-hidden="true" />
        <p class="mt-3 text-base font-semibold">{{ t(accessOff ? 'mobile.accounts.accessOff' : 'mobile.accounts.cantReach', { node: nodeName }) }}</p>
        <p v-for="line in unknownSwitches" :key="line" class="mt-1 max-w-xs text-sm leading-5 text-slate-500 [overflow-wrap:anywhere]" data-testid="mobile-accounts-not-known">{{ line }}</p>
        <button type="button" class="mt-4 h-12 rounded-xl border border-slate-300 px-6 text-sm font-semibold text-slate-700 active:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-60" :disabled="state.checking" data-testid="mobile-accounts-retry" @click="checkAgain()">{{ t(state.checking ? 'settings.agentRuntimes.checking' : 'mobile.accounts.retry') }}</button>
      </div>

      <div v-else class="pb-8 pt-1" data-testid="mobile-accounts-list">
        <MobileRuntimeAccounts
          v-for="runtime in runtimes" :key="runtime.kind" :runtime="runtime"
          :pending="state.pending[runtime.kind] ?? null" :note="state.notes[runtime.kind] ?? null"
          @switch="asking = { kind: runtime.kind, id: $event.id }"
        />
        <!-- Not on a relayed node: there the relay signs in -->
        <p v-if="!relayed" class="mx-4 mt-2 border-t border-slate-200 pt-4 text-sm leading-5 text-slate-500" data-testid="mobile-accounts-on-computer">{{ t('mobile.accounts.onComputer') }}</p>
      </div>
    </div>

    <MobileSwitchConfirm
      v-if="question && state.link === 'ready'" :name="question.name" :who="question.who" :node-name="nodeName" :running="question.running"
      @cancel="asking = null" @confirm="confirmSwitch"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { Icon } from '@iconify/vue';
import { agentRuntimeName } from '@autobyteus/agent-presentation-contracts';
import MobileScreenBar from '~/components/mobile/MobileScreenBar.vue';
import MobileRuntimeAccounts from './MobileRuntimeAccounts.vue';
import MobileSwitchConfirm from './MobileSwitchConfirm.vue';
import { accountNameOf } from './accountNames';
import { useLocalization } from '~/composables/useLocalization';
import { checkAgain, startReading, switchOnPhone, usePhoneAccounts } from '~/prototype/phone-accounts/phoneAccountsWorld';

/** `runtimeKind`: the open chat's runtime when the screen was opened from a chat; its accounts are then in view. */
const props = defineProps<{ nodeName: string; runtimeKind: string | null }>();
defineEmits<{ (event: 'back'): void }>();
const { t } = useLocalization();
const { state, runtimes, accessOff } = usePhoneAccounts();
const stop = startReading();
onBeforeUnmount(stop);

const relayed = computed(() => runtimes.value.length > 0 && runtimes.value.every((one) => ['signed_in', 'signed_out', 'sign_in_unknown'].includes(one.shows)));
const asking = ref<{ kind: string; id: string } | null>(null);
const question = computed(() => {
  const runtime = runtimes.value.find((one) => one.kind === asking.value?.kind);
  const account = runtime?.accounts.find((one) => one.id === asking.value?.id);
  return runtime && account ? { name: agentRuntimeName(runtime.kind), who: accountNameOf(runtime.accounts, account, t('settings.agentRuntimes.accounts.thisAccount')), running: runtime.running } : null;
});
const confirmSwitch = (): void => {
  const chosen = asking.value;
  asking.value = null;
  if (chosen) void switchOnPhone(chosen.kind, chosen.id);
};
const unknownSwitches = computed(() => runtimes.value.flatMap((runtime) => {
  const pending = state.pending[runtime.kind];
  return pending?.phase === 'unknown' ? [t('mobile.accounts.notKnown', { name: agentRuntimeName(runtime.kind), who: accountNameOf(runtime.accounts, pending.who, t('settings.agentRuntimes.accounts.thisAccount')), node: props.nodeName })] : [];
}));

const reveal = (): void => { if (props.runtimeKind) void nextTick(() => document.querySelector(`[data-testid="mobile-accounts-${props.runtimeKind}"]`)?.scrollIntoView({ block: 'nearest' })); };
onMounted(reveal);
let revealed = false;
watch(() => state.link, (link) => {
  if (link === 'unreachable') asking.value = null;
  if (link === 'ready' && !revealed) { revealed = true; reveal(); }
});
</script>
