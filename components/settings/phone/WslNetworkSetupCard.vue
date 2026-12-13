<template>
  <!-- windows-sr014-792 (design-spec DS-B12, DEC-019/DEC-020): Phone access on Windows while WSL runs in NAT (its default).
       Windows lets only this PC reach Your AutoByteus; the user does three steps once, for every AutoByteus on the PC.
       It takes the place of the "no network" line. The desktop never writes .wslconfig or a firewall rule: the user does. -->
  <div class="mt-4 max-w-2xl rounded-lg border border-slate-200 bg-slate-50 px-4 py-4" data-testid="wsl-setup-card">
    <p class="flex items-start gap-2 text-sm font-semibold leading-6 text-slate-900">
      <Icon icon="heroicons:exclamation-triangle-20-solid" class="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-500" aria-hidden="true" />
      {{ t('windowsNetwork.title', { name: nodeName }) }}
    </p>
    <p class="mt-0.5 pl-7 text-sm leading-6 text-slate-600">{{ dockerNode ? t('windowsNetwork.leadDocker', { name: nodeName }) : t('windowsNetwork.lead') }}</p>

    <ol class="mt-4 space-y-4 pl-7">
      <li class="flex gap-3" data-testid="wsl-setup-step-1">
        <span class="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-white text-xs font-semibold text-slate-600 ring-1 ring-slate-300" aria-hidden="true">1</span>
        <div class="min-w-0 flex-1">
          <p class="text-sm leading-6 text-slate-800">{{ t('windowsNetwork.step1') }}</p>
          <div class="mt-1.5 flex items-start gap-2">
            <pre class="min-w-0 flex-1 overflow-x-auto rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-xs leading-5 text-slate-800" data-testid="wsl-setup-wslconfig">{{ WSLCONFIG_LINES }}</pre>
            <button type="button" :class="COPY_BUTTON" data-testid="wsl-setup-copy-wslconfig" @click="copy('wslconfig', WSLCONFIG_LINES)">
              <Icon :icon="copied === 'wslconfig' ? 'heroicons:check-20-solid' : 'heroicons:clipboard-document-20-solid'" class="h-4 w-4" aria-hidden="true" />
              {{ copied === 'wslconfig' ? t('windowsNetwork.copied') : t('windowsNetwork.copy') }}
            </button>
          </div>
          <p class="mt-1.5 text-xs leading-5 text-slate-500" data-testid="wsl-setup-warning">{{ t('windowsNetwork.step1Warning') }}</p>
        </div>
      </li>

      <li class="flex gap-3" data-testid="wsl-setup-step-2">
        <span class="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-white text-xs font-semibold text-slate-600 ring-1 ring-slate-300" aria-hidden="true">2</span>
        <div class="min-w-0 flex-1">
          <p class="text-sm leading-6 text-slate-800">{{ t('windowsNetwork.step2') }}</p>
          <div class="mt-1.5 flex items-start gap-2">
            <code class="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono [overflow-wrap:anywhere] text-xs leading-5 text-slate-800" data-testid="wsl-setup-firewall">{{ firewallCommand }}</code>
            <button type="button" :class="COPY_BUTTON" data-testid="wsl-setup-copy-firewall" @click="copy('firewall', firewallCommand)">
              <Icon :icon="copied === 'firewall' ? 'heroicons:check-20-solid' : 'heroicons:clipboard-document-20-solid'" class="h-4 w-4" aria-hidden="true" />
              {{ copied === 'firewall' ? t('windowsNetwork.copied') : t('windowsNetwork.copy') }}
            </button>
          </div>
        </div>
      </li>

      <li class="flex gap-3" data-testid="wsl-setup-step-3">
        <span class="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-white text-xs font-semibold text-slate-600 ring-1 ring-slate-300" aria-hidden="true">3</span>
        <div class="min-w-0 flex-1">
          <p v-if="stateLine" class="text-sm leading-6" :class="notTurnedOn ? 'font-medium text-amber-800' : 'text-slate-800'" role="status" data-testid="wsl-setup-state">{{ stateLine }}</p>
          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-60"
            :class="stateLine ? 'mt-2' : ''"
            :disabled="restarting"
            data-testid="wsl-setup-restart"
            @click="asking = true"
          >
            <Icon icon="heroicons:arrow-path-20-solid" class="h-4 w-4" :class="restarting ? 'animate-spin motion-reduce:animate-none' : ''" aria-hidden="true" />
            {{ restarting ? t('windowsNetwork.restarting') : t('windowsNetwork.restart') }}
          </button>
        </div>
      </li>
    </ol>

    <!-- The confirmation (as Restart Your AutoByteus?) -->
    <div v-if="asking" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" data-testid="wsl-restart-overlay" @click.self="asking = false" @keydown.esc="asking = false">
      <div class="w-full max-w-md rounded-lg bg-white p-6 shadow-xl" role="alertdialog" aria-modal="true" aria-labelledby="wsl-restart-title" data-testid="wsl-restart-dialog">
        <h3 id="wsl-restart-title" class="text-lg font-semibold text-gray-900">{{ t('windowsNetwork.confirm.title') }}</h3>
        <p class="mt-2 text-sm leading-6 text-gray-600">{{ t('windowsNetwork.confirm.body') }}</p>
        <div class="mt-6 flex justify-end gap-2">
          <button type="button" class="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="wsl-restart-cancel" @click="asking = false">{{ t('windowsNetwork.confirm.cancel') }}</button>
          <button type="button" class="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2" data-testid="wsl-restart-confirm" @click="restart">{{ t('windowsNetwork.confirm.restart') }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { computed, onMounted, ref } from 'vue'
import { useLocalization } from '~/composables/useLocalization'
import { wslFirewallCommand } from '~/utils/phoneAccess/wslFirewallCommand'

const props = defineProps<{
  /** The node the card is for ("Your AutoByteus", or a Docker node on this PC). */
  nodeName: string
  /** Your AutoByteus's fixed port in every window (the firewall rule is for Your AutoByteus). */
  port: number
  /** A Docker node on this PC: Docker Desktop already publishes its port; only AutoByteus's view of the PC's networks is missing. */
  dockerNode?: boolean
}>()
const emit = defineEmits<{ restarted: [] }>()
const { t } = useLocalization()

const WSLCONFIG_LINES = '[wsl2]\nnetworkingMode=mirrored'
const firewallCommand = computed(() => wslFirewallCommand(props.port))
const COPY_BUTTON = 'inline-flex flex-shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'

// `your-autobyteus:get-info`: what .wslconfig asks for. The card shows only while WSL runs NAT, so "mirrored" here means
// saved but not running yet; after a restart the card asked for, it means Windows did not turn it on.
interface YourAutoByteusInfo { wslNetworkingRequested: 'mirrored' | 'nat'; wslRestartTried?: boolean }
type Api = { getYourAutoByteusInfo?: () => Promise<YourAutoByteusInfo>; restartWsl?: () => Promise<{ ok: boolean }> }
const api = (): Api | undefined => (window as unknown as { electronAPI?: Api }).electronAPI
const info = ref<YourAutoByteusInfo | null>(null)
const readInfo = async () => { info.value = (await api()?.getYourAutoByteusInfo?.().catch(() => null)) ?? null }
onMounted(readInfo)

const notTurnedOn = computed(() => info.value?.wslNetworkingRequested === 'mirrored' && !!info.value.wslRestartTried)
const stateLine = computed(() => {
  if (info.value?.wslNetworkingRequested !== 'mirrored') return ''
  return notTurnedOn.value ? t('windowsNetwork.notTurnedOn') : t('windowsNetwork.saved')
})

const copied = ref<'wslconfig' | 'firewall' | null>(null)
let copiedTimer: ReturnType<typeof setTimeout> | null = null
function copy(which: 'wslconfig' | 'firewall', text: string) {
  void navigator.clipboard?.writeText(text).catch(() => undefined)
  copied.value = which
  if (copiedTimer) clearTimeout(copiedTimer)
  copiedTimer = setTimeout(() => { copied.value = null }, 1800)
}

const asking = ref(false)
const restarting = ref(false)
/** `your-autobyteus:restart-wsl`: a clean stop, `wsl --shutdown`, then Your AutoByteus starts again. */
async function restart() {
  asking.value = false
  restarting.value = true
  try {
    await api()?.restartWsl?.()
  } finally {
    restarting.value = false
    await readInfo()
    emit('restarted')
  }
}
</script>
