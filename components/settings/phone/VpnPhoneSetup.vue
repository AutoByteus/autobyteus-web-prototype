<template>
  <!-- phone-vpn-path-951 (design, autobyteus-951 DEC-004): the second half of one path. The WireGuard code lives on the VPN's own page
       (Settings › Extensions › Add a phone); this tab shows only AutoByteus's code, and leads back there while no phone is on the VPN. -->
  <div id="phone-panel-vpn" role="tabpanel" aria-labelledby="phone-tab-vpn" class="mt-4 rounded-xl border border-slate-200 p-5" data-testid="phone-panel-vpn">
    <p v-if="!status" class="text-sm text-slate-500" role="status">{{ t('settings.components.settings.phone.panel.loading') }}</p>
    <div v-else-if="!status.online || !store.readiness.vpn.ready" class="flex flex-col items-start gap-3" data-testid="phone-vpn-not-ready">
      <p class="text-sm text-slate-700">{{ status.state === 'new' ? t('phoneVpn.notReady') : statusLine }}</p>
      <NuxtLink :to="VPN_PAGE" :class="SECONDARY" data-testid="phone-vpn-open">{{ t('phoneVpn.open', { name }) }}</NuxtLink>
    </div>

    <VpnPhoneCode v-else-if="codeOnScreen" :step="waiting" />

    <!-- This computer only joined: its phones are added where the VPN runs. -->
    <div v-else-if="status.state === 'joined' && !pairedPhone" class="flex flex-col items-start gap-3">
      <p class="text-sm leading-6 text-slate-700" data-testid="phone-vpn-elsewhere">{{ t('phoneVpn.elsewhere', { server: status.server ?? '' }) }}</p>
      <button type="button" :class="PRIMARY" data-testid="phone-show-qr" @click="showCode"><Icon icon="heroicons:qr-code-20-solid" class="h-5 w-5" aria-hidden="true" />{{ showLabel }}</button>
    </div>

    <!-- What the phones of this VPN need now: one sentence, and the button that helps with it. -->
    <div v-else class="flex flex-col items-start gap-3" :data-testid="`phone-vpn-${need}`">
      <p class="flex items-start gap-2 text-sm leading-6" :class="need === 'connected' ? 'font-medium text-emerald-700' : 'text-slate-900'" role="status" data-testid="phone-vpn-line">
        <Icon v-if="need === 'connected'" icon="heroicons:check-circle-20-solid" class="mt-0.5 h-5 w-5 flex-shrink-0" aria-hidden="true" />
        <span v-else-if="need !== 'none'" class="mt-[7px] h-2.5 w-2.5 flex-shrink-0 rounded-full" :class="need === 'app' ? 'bg-emerald-500' : 'bg-slate-300'" aria-hidden="true" />
        <span class="min-w-0">{{ line }}</span>
      </p>
      <div class="flex flex-wrap gap-2">
        <button v-if="need === 'app'" type="button" :class="PRIMARY" data-testid="phone-show-qr" @click="showCode"><Icon icon="heroicons:qr-code-20-solid" class="h-5 w-5" aria-hidden="true" />{{ showLabel }}</button>
        <NuxtLink v-else-if="need === 'code'" :to="`${VPN_PAGE}&renew=${encodeURIComponent(needsCode!.id)}`" :class="PRIMARY" data-testid="phone-vpn-new-code">{{ t('phoneVpn.newCode') }}</NuxtLink>
        <NuxtLink v-else-if="need === 'none'" :to="ADD_PHONE" :class="PRIMARY" data-testid="phone-vpn-add">{{ t('phoneVpn.add') }}</NuxtLink>
        <template v-else>
          <!-- A second phone is not on the VPN yet, so its first step is Add another phone, not the code. -->
          <NuxtLink v-if="status.state === 'server'" :to="ADD_PHONE" :class="need === 'connected' ? PRIMARY : SECONDARY" data-testid="phone-vpn-another">{{ t('phoneVpn.another') }}</NuxtLink>
          <button v-if="need === 'connected'" type="button" :class="SECONDARY" data-testid="phone-show-qr" @click="showCode">{{ showLabel }}</button>
        </template>
      </div>
    </div>
    <p v-if="store.codeError" class="mt-3 text-sm text-red-700" role="alert">{{ store.codeError }}</p>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue';
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import VpnPhoneCode from '~/components/settings/phone/VpnPhoneCode.vue';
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
/** A phone on the VPN that AutoByteus was never connected on: this tab is its second step. */
const waiting = computed(() => phones.value.some((device) => device.state === 'connected' && !device.paired && !device.old));
/** The VPN's address or port changed: this phone needs a new WireGuard code first (one phone at a time: one next step). */
const needsCode = computed(() => phones.value.find((device) => device.old));
const switchedOff = computed(() => phones.value.filter((device) => device.state !== 'connected'));
/** With phones in different states, the first of these that is true for any of them (UI/UX spec, UIS-003). */
const need = computed<'none' | 'app' | 'code' | 'off' | 'connected'>(() => (pairedPhone.value ? 'connected'
  : waiting.value ? 'app'
    : needsCode.value ? 'code'
      : switchedOff.value.length ? 'off'
        : phones.value.length ? 'connected' : 'none'));
const names = (list: string[]) => (String(resolvedLocale.value).startsWith('zh') ? list.join('、') : new Intl.ListFormat('en').format(list));
const line = computed(() => {
  if (need.value === 'app') return t('phoneVpn.waitsForApp');
  if (need.value === 'code') return t('phoneVpn.needOne', { phone: needsCode.value!.name });
  if (need.value === 'off') return t(switchedOff.value.length > 1 ? 'phoneVpn.offMany' : 'phoneVpn.offOne', { phone: names(switchedOff.value.map((device) => device.name)) });
  if (need.value === 'none') return t('phoneVpn.none');
  const connected = pairedPhone.value ? [pairedPhone.value] : phones.value.map((device) => device.name);
  return t(connected.length > 1 ? 'phoneVpn.pairedMany' : 'phoneVpn.paired', { phone: names(connected), node: store.nodeName });
});
const showLabel = computed(() => (store.codePhase === 'creating' ? t('settings.components.settings.phone.button.creating')
  : store.phoneAccessEnabled ? t('settings.components.settings.phone.button.showQr') : t('settings.components.settings.phone.button.turnOnAndShowQr')));
const codeOnScreen = computed(() => store.codePhase === 'shown' || store.codePhase === 'expired');
const pairedPhone = ref('');
/** The phones connected before this one, to notice the new one. */
let known = new Set<string>();
const remember = (): void => { known = new Set(store.activeDevices.map((device) => device.deviceId)); };

async function showCode(): Promise<void> {
  pairedPhone.value = '';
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
  if (props.showAtOnce && !pairedPhone.value && store.phoneAccessEnabled && status.value?.state === 'server' && status.value.online && waiting.value) await showCode();
  timer = setInterval(() => { void follow(); }, 1000);
});
onBeforeUnmount(() => { if (timer) clearInterval(timer); });
</script>
