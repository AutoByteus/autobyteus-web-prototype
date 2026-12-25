import { computed, onBeforeUnmount, ref, watch } from 'vue';
import { showOnScreen } from '~/prototype/phone-walk/phoneWalkWorld.mjs';
import { toQrCodeDataUrl } from '~/services/qr/qrCodeDataUrlService';
import { usePhoneAccessStore } from '~/stores/phoneAccessStore';

/**
 * Phone Setup's shown code: its drawing and its time left. The VPN tab lays it out as step 2 of one path (phone-vpn-path-951), the other
 * tabs as before (PhoneCodeBlock).
 */
export function usePhoneCode() {
  const store = usePhoneAccessStore();
  const code = computed(() => store.code);
  const expired = computed(() => store.codePhase === 'expired');
  const qrDataUrl = ref<string | null>(null);

  // The timer ticks once a second from the code's own expiry; at 0:00 the store marks it expired (no request).
  const secondsLeft = ref(0);
  let ticker: ReturnType<typeof setInterval> | null = null;
  const stopTicker = (): void => {
    if (ticker) clearInterval(ticker);
    ticker = null;
  };
  const tick = (): void => {
    const expiresAt = code.value ? Date.parse(code.value.expiresAt) : 0;
    secondsLeft.value = Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000));
    if (secondsLeft.value === 0) {
      stopTicker();
      store.markCodeExpired();
    } else if (code.value) {
      // phone-vpn-path-951 (design): what the camera of the phone stand-in (/review-951) sees now.
      showOnScreen({ kind: 'autobyteus', way: code.value.way, node: store.nodeName });
    }
  };
  const timeLeft = computed(() => `${Math.floor(secondsLeft.value / 60)}:${String(secondsLeft.value % 60).padStart(2, '0')}`);

  watch(() => code.value?.sessionId, async () => {
    stopTicker();
    const shown = code.value;
    qrDataUrl.value = shown ? await toQrCodeDataUrl(shown.qrText) : null;
    if (shown && store.codePhase === 'shown') {
      tick();
      ticker = setInterval(tick, 1000);
    }
  }, { immediate: true });

  onBeforeUnmount(stopTicker);
  return { code, expired, qrDataUrl, secondsLeft, timeLeft };
}
