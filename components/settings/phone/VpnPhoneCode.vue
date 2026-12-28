<template>
  <!-- phone-vpn-path-951 (design): step 2 of one path. The same order as step 1 on the VPN's own page: step, title, code on the left, lines,
       status and help on the right, Close last. -->
  <section v-if="code" class="flex flex-col items-start gap-3" data-testid="phone-code">
    <div>
      <p v-if="step" class="text-xs leading-5 text-slate-600" data-testid="phone-vpn-step">{{ t('phoneVpn.step2of2') }}</p>
      <h4 class="text-base font-semibold leading-6 text-slate-900">{{ t('phoneVpn.title') }}</h4>
    </div>

    <template v-if="expired">
      <p class="text-sm text-red-700" role="status" data-testid="phone-qr-expired">{{ t('phoneVpn.codeOver') }}</p>
      <div class="flex flex-wrap gap-2">
        <button type="button" :class="PRIMARY" data-testid="phone-new-code" @click="store.newCode()">{{ t('phoneVpn.newCode') }}</button>
        <button type="button" :class="SECONDARY" data-testid="phone-code-close" @click="store.discardCode()">{{ t('settings.components.settings.phone.code.close') }}</button>
      </div>
    </template>

    <template v-else>
      <div class="flex w-full flex-col gap-5 sm:flex-row sm:items-start">
        <figure class="w-[208px] max-w-full flex-shrink-0 rounded-xl border border-slate-200 bg-white p-3 pb-2.5">
          <div class="aspect-square w-full"><img v-if="qrDataUrl" :src="qrDataUrl" :alt="t('settings.components.settings.phone.code.qrAlt')" class="h-full w-full" data-testid="phone-qr-image" /></div>
          <figcaption class="mt-2 flex items-center justify-center gap-1.5 text-center text-sm font-semibold text-slate-900" data-testid="phone-code-caption"><img src="/autobyteus-icon.svg" alt="" class="h-4 w-4" aria-hidden="true">{{ t('phoneVpn.scanWith') }}</figcaption>
        </figure>
        <div class="flex min-w-0 flex-1 flex-col items-start gap-3">
          <ul class="list-disc space-y-2 pl-4 text-sm leading-6 text-slate-900 marker:text-slate-400" data-testid="phone-vpn-steps">
            <li>{{ t('phoneVpn.open1') }}<small class="block text-[0.8125rem] leading-[1.125rem] text-slate-600">{{ t('phoneVpn.noApp') }}</small></li>
            <li>{{ t('phoneVpn.open2', { node: store.nodeName }) }}</li>
          </ul>
          <p class="inline-flex items-center gap-1.5 text-sm tabular-nums" :class="secondsLeft <= 60 ? 'font-semibold text-amber-700' : 'text-slate-600'" role="timer" data-testid="phone-code-timer">
            <Icon icon="heroicons:clock-20-solid" class="h-4 w-4" aria-hidden="true" />{{ t('settings.components.settings.phone.code.validFor', { time: timeLeft }) }}
          </p>
          <div v-for="fold in folds" :key="fold.id">
            <button type="button" class="-ml-1 flex items-center gap-1 rounded text-left text-sm font-medium text-slate-700 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" :aria-expanded="open === fold.id" :data-testid="fold.id" @click="open = open === fold.id ? '' : fold.id">
              <Icon icon="heroicons:chevron-right-20-solid" class="h-4 w-4 flex-shrink-0 text-slate-400 transition-transform" :class="open === fold.id ? 'rotate-90' : ''" aria-hidden="true" />{{ fold.title }}
            </button>
            <ul v-if="open === fold.id && fold.lines.length > 1" class="mt-1.5 list-disc space-y-1 pl-8 text-sm leading-6 text-slate-700 marker:text-slate-400" :data-testid="`${fold.id}-list`"><li v-for="line in fold.lines" :key="line">{{ line }}</li></ul>
            <p v-else-if="open === fold.id" class="mt-1.5 max-w-md pl-4 text-sm leading-6 text-slate-700" :data-testid="`${fold.id}-list`">{{ fold.lines[0] }}</p>
          </div>
        </div>
      </div>
      <button type="button" :class="SECONDARY" data-testid="phone-code-close" @click="store.discardCode()">{{ t('settings.components.settings.phone.code.close') }}</button>
    </template>
  </section>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue';
import { computed, ref } from 'vue';
import { useLocalization } from '~/composables/useLocalization';
import { usePhoneCode } from '~/composables/usePhoneCode';
import { usePhoneAccessStore } from '~/stores/phoneAccessStore';

/** `step`: a phone waits for this code, so this is the second step of adding it. */
defineProps<{ step: boolean }>();
const PRIMARY = 'inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2';
const SECONDARY = 'inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500';
const { t } = useLocalization();
const store = usePhoneAccessStore();
const { code, expired, qrDataUrl, secondsLeft, timeLeft } = usePhoneCode();
const open = ref('');
const folds = computed(() => [
  { id: 'phone-vpn-trouble', title: t('phoneVpn.cantReach', { node: store.nodeName }), lines: [t('phoneVpn.cantReach1'), t('phoneVpn.cantReach2')] },
  { id: 'phone-about-code', title: t('settings.components.settings.phone.code.aboutToggle'), lines: [t('settings.components.settings.phone.code.about')] },
]);
</script>
