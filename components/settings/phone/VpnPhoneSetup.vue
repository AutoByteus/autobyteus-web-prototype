<template>
  <!-- autobyteus-vpn-945 (design, autobyteus-945 UC-005, REQ-013): a phone on our own VPN, with ONE scan: the WireGuard app scans the
       code, its switch goes on, and AutoByteus connects with one tap when it is opened. If the phone app can't do that yet, "AutoByteus
       asks for a code?" shows Phone Setup's own code instead (never two codes at once). -->
  <div id="phone-panel-vpn" role="tabpanel" aria-labelledby="phone-tab-vpn" class="mt-4 rounded-xl border border-slate-200 p-5" data-testid="phone-panel-vpn">
    <p v-if="!status" class="text-sm text-slate-500" role="status">{{ t('settings.components.settings.phone.panel.loading') }}</p>
    <div v-else-if="!status.online || !store.readiness.vpn.ready" class="flex flex-col items-start gap-3" data-testid="phone-vpn-not-ready">
      <p class="text-sm text-slate-700">{{ status.state === 'new' ? t('phoneVpn.notReady') : statusLine }}</p>
      <NuxtLink :to="`/settings?section=extensions&extension=${AB_VPN_ID}`" :class="SECONDARY" data-testid="phone-vpn-open">{{ t('phoneVpn.open', { name }) }}</NuxtLink>
    </div>

    <!-- A phone that only needed a new code: AutoByteus on it knows this node already. -->
    <div v-else-if="renewed" class="flex flex-col items-start gap-3" data-testid="phone-vpn-renewed">
      <p class="flex items-center gap-2 text-sm font-medium text-emerald-700" role="status"><Icon icon="heroicons:check-circle-20-solid" class="h-5 w-5 flex-shrink-0" aria-hidden="true" />{{ t('phoneVpn.renewed', { phone: renewing }) }}</p>
      <NuxtLink :to="`/settings?section=extensions&extension=${AB_VPN_ID}`" :class="SECONDARY" data-testid="phone-vpn-open">{{ t('phoneVpn.open', { name }) }}</NuxtLink>
    </div>

    <div v-else-if="pairedPhone" class="flex flex-col items-start gap-3" data-testid="phone-vpn-done">
      <p class="flex items-center gap-2 text-sm font-medium text-emerald-700" role="status"><Icon icon="heroicons:check-circle-20-solid" class="h-5 w-5 flex-shrink-0" aria-hidden="true" />{{ t('phoneVpn.paired', { phone: pairedPhone, node: store.nodeName }) }}</p>
      <button type="button" :class="SECONDARY" data-testid="phone-vpn-another" @click="again">{{ t('phoneVpn.another') }}</button>
    </div>

    <!-- The fallback, and a phone that is on the VPN already: the code of Phone Setup, as in the other tabs. -->
    <PhoneCodeBlock v-else-if="codeOnScreen" />

    <!-- This computer only joined: its phones are added where the VPN runs. -->
    <template v-else-if="status.state === 'joined'">
      <p class="text-sm leading-6 text-slate-700" data-testid="phone-vpn-elsewhere">{{ t('phoneVpn.elsewhere', { server: status.server ?? '' }) }}</p>
      <p class="mt-3 text-sm leading-6 text-slate-700">{{ t('phoneVpn.already', { node: store.nodeName }) }}</p>
      <button type="button" class="mt-3" :class="PRIMARY" data-testid="phone-show-qr" @click="showAppCode"><Icon icon="heroicons:qr-code-20-solid" class="h-5 w-5" aria-hidden="true" />{{ showLabel }}</button>
    </template>

    <template v-else>
      <div class="flex flex-col gap-6 sm:flex-row sm:items-start">
        <div v-if="qr" class="relative aspect-square w-[208px] max-w-full flex-shrink-0 rounded-xl border border-slate-200 bg-white p-2.5">
          <img :src="qr" :alt="t('phoneVpn.qrAlt')" class="h-full w-full transition-opacity" :class="onVpn ? 'opacity-10' : ''" data-testid="phone-vpn-qr">
          <Icon v-if="onVpn" icon="heroicons:check-circle-20-solid" class="absolute inset-0 m-auto h-14 w-14 text-emerald-500" aria-hidden="true" />
        </div>
        <div class="min-w-0 flex-1">
          <ol class="space-y-2.5" data-testid="phone-vpn-steps">
            <li v-for="n in (renewing ? 2 : 3)" :key="n" class="flex items-start gap-3 text-sm leading-6" :class="onVpn && n < 3 ? 'text-slate-500' : 'text-slate-900'">
              <span class="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-xs font-semibold" :class="onVpn && n < 3 ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'" aria-hidden="true"><Icon v-if="onVpn && n < 3" icon="heroicons:check-20-solid" class="h-4 w-4" /><template v-else>{{ n }}</template></span>
              <span class="min-w-0" :class="onVpn && n === 3 ? 'font-semibold' : ''">{{ renewing ? t(`phoneVpn.renew${n}`, { phone: renewing }) : t(`phoneVpn.step${n}`) }}</span>
            </li>
          </ol>
          <template v-if="qr">
            <p class="mt-4 flex items-center gap-2 text-sm text-slate-700" role="status" data-testid="phone-vpn-waiting"><span class="h-3.5 w-3.5 flex-shrink-0 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600 motion-reduce:animate-none" aria-hidden="true" />{{ onVpn ? t('phoneVpn.waitingApp') : t('phoneVpn.waiting') }}</p>
            <button v-if="onVpn" type="button" class="mt-3" :class="LINK" data-testid="phone-vpn-app-code" @click="showAppCode">{{ t('phoneVpn.asksForCode') }}</button>
            <template v-else>
              <button type="button" class="mt-3 flex items-center gap-1 rounded text-left text-sm font-medium text-slate-700 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" :aria-expanded="trouble" data-testid="phone-vpn-trouble" @click="trouble = !trouble">
                <Icon icon="heroicons:chevron-right-20-solid" class="h-4 w-4 flex-shrink-0 text-slate-400 transition-transform" :class="trouble ? 'rotate-90' : ''" aria-hidden="true" />{{ t('phoneVpn.trouble') }}
              </button>
              <div v-if="trouble" class="pl-5" data-testid="phone-vpn-trouble-list">
                <ul class="mt-1 list-disc space-y-1 pl-4 text-sm leading-6 text-slate-700">
                  <li>{{ t('phoneVpn.trouble1') }}</li>
                  <li>{{ t('phoneVpn.trouble2') }}</li>
                  <li>{{ t('phoneVpn.trouble3', { port: status.port }) }}</li>
                </ul>
                <button type="button" class="mt-2" :class="LINK" data-testid="phone-vpn-new-code" @click="showVpnCode">{{ t('phoneVpn.newCode') }}</button>
              </div>
            </template>
          </template>
          <div v-else class="mt-4 flex flex-col items-start gap-3">
            <button type="button" :class="PRIMARY" data-testid="phone-vpn-show" @click="showVpnCode"><Icon icon="heroicons:qr-code-20-solid" class="h-5 w-5" aria-hidden="true" />{{ showLabel }}</button>
            <button v-if="hasPhone" type="button" :class="LINK" data-testid="phone-vpn-app-code" @click="showAppCode">{{ t('phoneVpn.onItAlready') }}</button>
          </div>
        </div>
      </div>
    </template>
    <p v-if="error || store.codeError" class="mt-3 text-sm text-red-700" role="alert">{{ error || store.codeError }}</p>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue';
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import PhoneCodeBlock from '~/components/settings/phone/PhoneCodeBlock.vue';
import { useLocalization } from '~/composables/useLocalization';
import { callExtensionAction } from '~/services/extensions/extensionActionClient';
import { toQrCodeDataUrl } from '~/services/qr/qrCodeDataUrlService';
import { useExtensionsStore } from '~/stores/extensionsStore';
import { AB_VPN_ID } from '~/stores/ownVpnStore';
import { usePhoneAccessStore } from '~/stores/phoneAccessStore';
import { useWindowNodeContextStore } from '~/stores/windowNodeContextStore';
import { extensionStatusOf } from '~/types/extensions';

const props = defineProps<{ name: string; showAtOnce: boolean; renew: string }>();
type VpnStatus = { state: 'new' | 'starting' | 'server' | 'joined'; online?: boolean; server?: string; port: number; devices?: { kind: string; state: string }[] };

const PRIMARY = 'inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2';
const SECONDARY = 'inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500';
const LINK = 'block rounded text-left text-sm font-medium text-blue-700 hover:text-blue-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500';

const { t, resolvedLocale } = useLocalization();
const store = usePhoneAccessStore();
const extensions = useExtensionsStore();
const windowNode = useWindowNodeContextStore();
const act = async <T>(action: string, input: Record<string, unknown> = {}): Promise<T> => await callExtensionAction(windowNode.nodeBaseUrl, AB_VPN_ID, action, { json: input }) as T;

const status = ref<VpnStatus | null>(null);
const statusLine = computed(() => { const item = extensions.itemOf(AB_VPN_ID); return item ? extensionStatusOf(item, String(resolvedLocale.value ?? 'en')).message : ''; });
const hasPhone = computed(() => status.value?.devices?.some((device) => device.kind === 'phone' && device.state !== 'new') ?? false);
const showLabel = computed(() => (store.codePhase === 'creating' ? t('settings.components.settings.phone.button.creating')
  : store.phoneAccessEnabled ? t('settings.components.settings.phone.button.showQr') : t('settings.components.settings.phone.button.turnOnAndShowQr')));
const codeOnScreen = computed(() => store.codePhase === 'shown' || store.codePhase === 'expired');
const qr = ref<string | null>(null);
/** The phone that scanned is on the VPN; AutoByteus was not opened on it yet. */
const onVpn = ref(false);
const trouble = ref(false);
const error = ref('');
const pairedPhone = ref('');
/** The phone of this name gets a new code (the VPN's address or port changed); it keeps its place and AutoByteus on it stays connected to this node. */
const renewing = ref('');
const renewed = ref(false);
let deviceId = '';
const renewId = ref(props.renew);
/** The phones connected before this one, to notice the new one. */
let known: Set<string> | null = null;
const remember = (): void => { known = new Set(store.activeDevices.map((device) => device.deviceId)); };

async function showVpnCode(): Promise<void> {
  error.value = '';
  trouble.value = false;
  onVpn.value = false;
  try {
    // Without Phone access no phone can connect; the button says that it turns it on.
    if (!store.phoneAccessEnabled) await store.setPhoneAccessEnabled(true);
    const made = await act<{ id: string; name?: string; qrText: string }>(renewId.value ? 'renewDevice' : 'addPhone', renewId.value ? { id: renewId.value } : {});
    deviceId = made.id;
    renewing.value = made.name ?? '';
    remember();
    qr.value = await toQrCodeDataUrl(made.qrText);
  } catch (cause) {
    error.value = cause instanceof Error ? cause.message : String(cause);
  }
}
/** The second code: AutoByteus on the phone asked for one, or the phone was on the VPN before. */
async function showAppCode(): Promise<void> {
  qr.value = null;
  onVpn.value = false;
  remember();
  await store.showCode();
}
function again(): void {
  pairedPhone.value = '';
  qr.value = null;
  onVpn.value = false;
  if (status.value?.state === 'server') void showVpnCode();
}

async function follow(): Promise<void> {
  status.value = await act<VpnStatus>('status').catch(() => status.value);
  if (qr.value && deviceId && !onVpn.value) onVpn.value = await act<{ state: string; old: boolean }>('deviceState', { id: deviceId }).then((d) => d.state === 'connected' && !d.old).catch(() => false);
  if (renewing.value) { if (onVpn.value) { renewed.value = true; qr.value = null; } return; }
  if (!known || !(qr.value || store.codePhase === 'shown')) return;
  await store.refreshDevices().catch(() => undefined);
  const added = store.activeDevices.find((device) => !known!.has(device.deviceId));
  if (!added) return;
  pairedPhone.value = added.displayName;
  known = null;
  qr.value = null;
  void store.discardCode();
}
let timer: ReturnType<typeof setInterval> | null = null;
onMounted(async () => {
  await follow();
  // "Add a phone" on the VPN's page was the press: the code is there at once (unless Phone access must be turned on first).
  if (props.showAtOnce && store.phoneAccessEnabled && status.value?.state === 'server' && status.value.online) await showVpnCode();
  timer = setInterval(() => { void follow(); }, 1000);
});
onBeforeUnmount(() => { if (timer) clearInterval(timer); });
</script>
