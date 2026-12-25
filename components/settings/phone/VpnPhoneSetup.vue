<template>
  <!-- phone-vpn-path-951 (design, autobyteus-951 DEC-004): the second half of one path. The WireGuard code lives on the VPN's own page
       (Settings › Extensions › Add a phone); this tab shows only AutoByteus's code, and leads back there while no phone is on the VPN. -->
  <div id="phone-panel-vpn" role="tabpanel" aria-labelledby="phone-tab-vpn" class="mt-4 rounded-xl border border-slate-200 p-5" data-testid="phone-panel-vpn">
    <p v-if="!status" class="text-sm text-slate-500" role="status">{{ t('settings.components.settings.phone.panel.loading') }}</p>
    <div v-else-if="!status.online || !store.readiness.vpn.ready" class="flex flex-col items-start gap-3" data-testid="phone-vpn-not-ready">
      <p class="text-sm text-slate-700">{{ status.state === 'new' ? t('phoneVpn.notReady') : statusLine }}</p>
      <NuxtLink :to="VPN_PAGE" :class="SECONDARY" data-testid="phone-vpn-open">{{ t('phoneVpn.open', { name }) }}</NuxtLink>
    </div>

    <div v-else-if="pairedPhone" class="flex flex-col items-start gap-3" data-testid="phone-vpn-done">
      <p class="flex items-center gap-2 text-sm font-medium text-emerald-700" role="status"><Icon icon="heroicons:check-circle-20-solid" class="h-5 w-5 flex-shrink-0" aria-hidden="true" />{{ t('phoneVpn.paired', { phone: pairedPhone, node: store.nodeName }) }}</p>
      <NuxtLink v-if="status.state === 'server'" :to="ADD_PHONE" :class="SECONDARY" data-testid="phone-vpn-another">{{ t('phoneVpn.another') }}</NuxtLink>
      <button v-else type="button" :class="SECONDARY" data-testid="phone-vpn-another" @click="pairedPhone = ''">{{ t('phoneVpn.another') }}</button>
    </div>

    <PhoneCodeBlock v-else-if="codeOnScreen">
      <template #caption><img src="/autobyteus-icon.svg" alt="" class="h-4 w-4" aria-hidden="true">{{ t('phoneVpn.scanWith') }}</template>
      <template #text>
        <p v-if="waiting" class="text-xs leading-5 text-slate-600" data-testid="phone-vpn-step">{{ t('phoneVpn.step2of2') }}</p>
        <h4 class="text-base font-semibold leading-6 text-slate-900">{{ t('phoneVpn.title') }}</h4>
        <ul v-if="store.codePhase === 'shown'" class="mt-2 list-disc space-y-1.5 pl-4 text-sm leading-6 text-slate-900 marker:text-slate-400" data-testid="phone-vpn-steps">
          <li>{{ t('phoneVpn.open1') }}</li>
          <li>{{ t('phoneVpn.open2', { node: store.nodeName }) }}</li>
        </ul>
      </template>
      <template #footnote>{{ t('phoneVpn.worksOnce') }}</template>
      <template #help>
        <button type="button" class="mt-4 flex items-center gap-1 rounded text-left text-sm font-medium text-slate-700 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" :aria-expanded="trouble" data-testid="phone-vpn-trouble" @click="trouble = !trouble">
          <Icon icon="heroicons:chevron-right-20-solid" class="h-4 w-4 flex-shrink-0 text-slate-400 transition-transform" :class="trouble ? 'rotate-90' : ''" aria-hidden="true" />{{ t('phoneVpn.cantReach', { node: store.nodeName }) }}
        </button>
        <ul v-if="trouble" class="mt-1 list-disc space-y-1 pl-9 text-sm leading-6 text-slate-700 marker:text-slate-400" data-testid="phone-vpn-trouble-list">
          <li>{{ t('phoneVpn.cantReach1') }}</li>
          <li>{{ t('phoneVpn.cantReach2') }}</li>
        </ul>
      </template>
    </PhoneCodeBlock>

    <!-- This computer only joined: its phones are added where the VPN runs. -->
    <div v-else-if="status.state === 'joined'" class="flex flex-col items-start gap-3">
      <p class="text-sm leading-6 text-slate-700" data-testid="phone-vpn-elsewhere">{{ t('phoneVpn.elsewhere', { server: status.server ?? '' }) }}</p>
      <button type="button" :class="PRIMARY" data-testid="phone-show-qr" @click="showCode"><Icon icon="heroicons:qr-code-20-solid" class="h-5 w-5" aria-hidden="true" />{{ showLabel }}</button>
    </div>

    <!-- What the phones of this VPN need now. -->
    <div v-else class="flex flex-col items-start gap-3" data-testid="phone-vpn-ready">
      <p class="flex items-start gap-2 text-sm leading-6 text-slate-900" role="status" data-testid="phone-vpn-line">
        <span v-if="phones.length" class="mt-[7px] h-2.5 w-2.5 flex-shrink-0 rounded-full" :class="onVpn.length ? 'bg-emerald-500' : 'bg-slate-300'" aria-hidden="true" />
        <span class="min-w-0">{{ line }}</span>
      </p>
      <div class="flex flex-wrap gap-2">
        <template v-if="onVpn.length">
          <button type="button" :class="PRIMARY" data-testid="phone-show-qr" @click="showCode"><Icon icon="heroicons:qr-code-20-solid" class="h-5 w-5" aria-hidden="true" />{{ showLabel }}</button>
          <NuxtLink v-if="!waiting" :to="ADD_PHONE" :class="SECONDARY" data-testid="phone-vpn-another">{{ t('phoneVpn.another') }}</NuxtLink>
        </template>
        <NuxtLink v-else-if="needsCode" :to="VPN_PAGE" :class="PRIMARY" data-testid="phone-vpn-open">{{ t('phoneVpn.open', { name }) }}</NuxtLink>
        <NuxtLink v-else :to="ADD_PHONE" :class="phones.length ? SECONDARY : PRIMARY" data-testid="phone-vpn-add">{{ t(phones.length ? 'phoneVpn.another' : 'phoneVpn.add') }}</NuxtLink>
      </div>
    </div>
    <p v-if="store.codeError" class="mt-3 text-sm text-red-700" role="alert">{{ store.codeError }}</p>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue';
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import PhoneCodeBlock from '~/components/settings/phone/PhoneCodeBlock.vue';
import { useLocalization } from '~/composables/useLocalization';
import { callExtensionAction } from '~/services/extensions/extensionActionClient';
import { useExtensionsStore } from '~/stores/extensionsStore';
import { AB_VPN_ID } from '~/stores/ownVpnStore';
import { usePhoneAccessStore } from '~/stores/phoneAccessStore';
import { useWindowNodeContextStore } from '~/stores/windowNodeContextStore';
import { extensionStatusOf } from '~/types/extensions';

const props = defineProps<{ name: string; showAtOnce: boolean }>();
type VpnDevice = { id: string; kind: string; name: string; state: string; old: boolean; paired: boolean };
type VpnStatus = { state: 'new' | 'starting' | 'server' | 'joined'; online?: boolean; server?: string; devices?: VpnDevice[] };

const VPN_PAGE = `/settings?section=extensions&extension=${AB_VPN_ID}`;
/** The VPN's page opens "Add a phone" at once: pressing it here was the wish. */
const ADD_PHONE = `${VPN_PAGE}&add=phone`;
const PRIMARY = 'inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2';
const SECONDARY = 'inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500';

const { t, resolvedLocale } = useLocalization();
const store = usePhoneAccessStore();
const extensions = useExtensionsStore();
const windowNode = useWindowNodeContextStore();

const status = ref<VpnStatus | null>(null);
const statusLine = computed(() => { const item = extensions.itemOf(AB_VPN_ID); return item ? extensionStatusOf(item, String(resolvedLocale.value ?? 'en')).message : ''; });
const phones = computed(() => (status.value?.devices ?? []).filter((device) => device.kind === 'phone'));
const onVpn = computed(() => phones.value.filter((device) => device.state === 'connected'));
/** A phone on the VPN that AutoByteus was never connected on: this tab is its second step. */
const waiting = computed(() => onVpn.value.some((device) => !device.paired));
/** The VPN's address or port changed: the phones need a new WireGuard code first. */
const needsCode = computed(() => phones.value.some((device) => device.old));
const names = (list: VpnDevice[]) => (String(resolvedLocale.value).startsWith('zh') ? list.map((device) => device.name).join('、') : new Intl.ListFormat('en').format(list.map((device) => device.name)));
const line = computed(() => {
  if (waiting.value) return t('phoneVpn.waitsForApp');
  if (onVpn.value.length) return t(onVpn.value.length > 1 ? 'phoneVpn.onMany' : 'phoneVpn.onOne', { phone: names(onVpn.value) });
  if (needsCode.value) return t(phones.value.length > 1 ? 'phoneVpn.needMany' : 'phoneVpn.needOne', { phone: names(phones.value) });
  if (phones.value.length) return t(phones.value.length > 1 ? 'phoneVpn.offMany' : 'phoneVpn.offOne', { phone: names(phones.value) });
  return t('phoneVpn.none');
});
const showLabel = computed(() => (store.codePhase === 'creating' ? t('settings.components.settings.phone.button.creating')
  : store.phoneAccessEnabled ? t('settings.components.settings.phone.button.showQr') : t('settings.components.settings.phone.button.turnOnAndShowQr')));
const codeOnScreen = computed(() => store.codePhase === 'shown' || store.codePhase === 'expired');
const trouble = ref(false);
const pairedPhone = ref('');
/** The phones connected before this one, to notice the new one. */
let known = new Set<string>();
const remember = (): void => { known = new Set(store.activeDevices.map((device) => device.deviceId)); };

async function showCode(): Promise<void> {
  trouble.value = false;
  await store.showCode();
}
async function follow(): Promise<void> {
  status.value = await callExtensionAction(windowNode.nodeBaseUrl, AB_VPN_ID, 'status', { json: {} }).then((answer) => answer as VpnStatus).catch(() => status.value);
  await store.refreshDevices().catch(() => undefined);
  const added = store.activeDevices.find((device) => !known.has(device.deviceId));
  remember();
  // A phone is also connected without the code: its AutoByteus found this computer and its owner tapped Connect.
  if (!added || added.connectionWay !== 'vpn') return;
  pairedPhone.value = added.displayName;
  void store.discardCode();
}
let timer: ReturnType<typeof setInterval> | null = null;
onMounted(async () => {
  remember();
  await follow();
  // "Next: connect AutoByteus" on the VPN's page was the press: the code is there at once (unless Phone access must be turned on first).
  if (props.showAtOnce && !pairedPhone.value && store.phoneAccessEnabled && status.value?.state === 'server' && status.value.online && onVpn.value.length) await showCode();
  timer = setInterval(() => { void follow(); }, 1000);
});
onBeforeUnmount(() => { if (timer) clearInterval(timer); });
</script>
