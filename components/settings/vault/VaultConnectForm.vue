<template>
  <form class="flex flex-col gap-4" novalidate data-testid="vault-connect-form" @submit.prevent="submit">
    <p v-if="!connected" class="text-sm text-gray-600">{{ t('settings.vault.connect.lead') }}</p>
    <label class="block"><span class="mb-1 block text-xs font-medium text-gray-600">{{ t('settings.vault.connect.address') }}</span><input ref="first" v-model="address" type="text" inputmode="url" spellcheck="false" :class="field" placeholder="http://host.docker.internal:29695" :disabled="checking" data-testid="vault-address" @input="error = null" /></label>
    <label class="block"><span class="mb-1 block text-xs font-medium text-gray-600">{{ t('settings.vault.connect.accessKey') }}</span><VaultSecretInput v-model="token" :placeholder="keepsKey ? t('settings.vault.connect.keepKey') : 'vak_…'" testid="vault-token" @update:model-value="error = null" /></label>
    <p v-if="incomplete" class="text-sm text-red-600" role="alert" data-testid="vault-connect-missing">{{ incomplete }}</p>
    <div v-if="error" class="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-800" role="alert" data-testid="vault-connect-error"><p>{{ errorText }}</p><p v-if="connected" class="mt-1 text-red-700">{{ t('settings.vault.connect.unchangedConnected', { node: vaultName }) }}</p></div>
    <div class="flex flex-wrap items-center gap-2">
      <button type="submit" :class="primaryButton" :disabled="checking" data-testid="vault-connect">{{ checking ? t('settings.vault.checking') : t('settings.vault.connect.connect') }}</button>
      <button type="button" :class="secondaryButton" :disabled="checking" data-testid="vault-connect-cancel" @click="emit('close')">{{ t('settings.vault.cancel') }}</button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useVault, type ConnectProblem } from '~/composables/settings/useVault'
import VaultSecretInput from './VaultSecretInput.vue'
import { field, primaryButton, secondaryButton } from './vaultStyles'

/** Address and access key of the node to connect to; when connected, the way to change them. */
const emit = defineEmits<{ (event: 'close'): void }>()
const { t, connection, connected, vaultName, checking, connect, notify } = useVault()
const address = ref(connection.value?.address ?? '')
const token = ref('')
const error = ref<ConnectProblem | null>(null)
const incomplete = ref('')
const first = ref<HTMLInputElement | null>(null)
onMounted(() => first.value?.focus())
watch([address, token], () => { incomplete.value = '' })
const clean = (value: string) => value.trim().replace(/\/+$/, '')
/** The saved access key goes only to the address it belongs to. */
const keepsKey = computed(() => connected.value && clean(address.value) === connection.value!.address)
const errorText = computed(() => {
  if (!error.value) return ''
  let host = clean(address.value); try { host = new URL(host).host } catch { /* as typed */ }
  return t(`settings.vault.connect.error.${error.value}`, { address: host })
})
const submit = async () => {
  if (checking.value) return
  const noAddress = !clean(address.value); const noKey = !token.value.trim() && !keepsKey.value
  if (noAddress || noKey) { incomplete.value = t(`settings.vault.connect.${noAddress ? noKey ? 'missingBoth' : 'missingAddress' : connected.value ? 'newAddressKey' : 'missingKey'}`); return }
  error.value = null; error.value = await connect(address.value, token.value)
  if (!error.value) { notify(t('settings.vault.connect.done', { node: vaultName.value })); emit('close') }
}
</script>
