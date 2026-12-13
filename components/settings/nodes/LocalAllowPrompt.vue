<template>
  <!-- private-network-661 (design, F-5; pairing-contract §4b): pairing over the local network needs this node to accept
       local-network connections: the other owner's Accept, and later the peer's requests, come back as new connections. -->
  <!-- windows-sr014-792 (DS-B12): WSL in NAT: nothing on the Wi-Fi can reach Your AutoByteus yet, so no Allow; the link
       opens Phone Setup's setup card. -->
  <div v-if="network.wslNat" class="max-w-2xl rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm leading-6 text-slate-700" role="status" data-testid="local-allow-not-yet">
    <p class="flex items-start gap-2">
      <Icon icon="heroicons:exclamation-triangle-20-solid" class="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-500" aria-hidden="true" />
      <span>{{ t('windowsNetwork.nodes.notYet') }}<NuxtLink to="/nodes?nodeTab=phoneSetup" class="ml-1 rounded font-medium text-blue-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="local-allow-not-yet-set-up">{{ t('windowsNetwork.nodes.setUp') }}</NuxtLink></span>
    </p>
    <div class="mt-2 pl-7"><button type="button" class="h-8 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" @click="emit('cancel')">{{ t('nodes.privateNetwork.cancel') }}</button></div>
  </div>
  <div v-else class="max-w-2xl rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-sm text-amber-900" role="alertdialog" :aria-label="t('nodes.localNetwork.allowTitle')" data-testid="local-allow-prompt">
    <p class="font-medium">{{ t('nodes.localNetwork.allowTitle') }}</p>
    <p class="mt-0.5 leading-5">{{ t('nodes.localNetwork.allowPairBody') }}</p>
    <div class="mt-2 flex flex-wrap items-center gap-2">
      <button type="button" class="inline-flex h-8 items-center gap-2 rounded-md bg-blue-600 px-3 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1 disabled:opacity-60" :disabled="busy" data-testid="local-allow-pair" @click="allow">
        <span v-if="busy" class="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white motion-reduce:animate-none" aria-hidden="true" />{{ t('nodes.localNetwork.allowPair') }}
      </button>
      <button type="button" class="h-8 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" :disabled="busy" @click="emit('cancel')">{{ t('nodes.privateNetwork.cancel') }}</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { ref } from 'vue'
import { useLocalization } from '~/composables/useLocalization'
import { usePrivateNetworkNodesStore } from '~/stores/privateNetworkNodesStore'

/** "Allow and pair": the node accepts this local network (the existing per-network setting), then the Pair goes ahead. */
const emit = defineEmits<{ allowed: []; cancel: [] }>()
const { t } = useLocalization()
const network = usePrivateNetworkNodesStore()
const busy = ref(false)
const allow = async (): Promise<void> => {
  busy.value = true
  try { await network.allowLocal(); emit('allowed') } finally { busy.value = false }
}
</script>
