<template>
  <div class="flex flex-col gap-5" data-testid="vault-another-panel">
    <div v-if="node.sharing" class="flex flex-wrap items-center justify-between gap-3" :class="amberBox" data-testid="vault-sharing-first">
      <span class="min-w-0 flex-1 basis-64">{{ t('settings.vault.connect.sharingFirst') }}</span>
      <button type="button" :class="secondaryButton" @click="emit('show-own')">{{ t('settings.vault.connect.showSharing') }}</button>
    </div>

    <template v-else-if="connected && !editing">
      <VaultConnectionLine><button type="button" :class="secondaryButton" data-testid="vault-edit-connection" @click="edit">{{ t('settings.vault.connect.change') }}</button></VaultConnectionLine>
      <dl v-if="access && vaultNode" class="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-[8rem_minmax(0,1fr)]" data-testid="vault-access-facts">
        <dt class="text-gray-500">{{ t('settings.vault.connect.accessKey') }}</dt><dd class="text-gray-900">{{ t(`settings.vault.access.right.${access.right}`) }}</dd>
        <dt class="mt-1 text-gray-500 sm:mt-0">{{ t('settings.vault.access.rangeLabel') }}</dt><dd class="text-gray-900">{{ access.range === 'all' ? t('settings.vault.access.rangeAll') : names(access.range) }}</dd>
      </dl>
      <p v-if="missing.length" :class="amberBox" data-testid="vault-missing">{{ t('settings.vault.connect.missing', { node: vaultName, providers: names(missing) }) }}</p>
      <button v-if="canManage && hasOwnKeys" type="button" class="w-fit" :class="linkButton" data-testid="vault-to-copy" @click="emit('show-own')">{{ t('settings.vault.connect.copyKeys', { node: vaultName }) }}</button>
    </template>

    <form v-else class="flex flex-col gap-4" novalidate data-testid="vault-connect-form" @submit.prevent="submit">
      <p class="text-sm text-gray-600">{{ t('settings.vault.connect.lead') }}</p>
      <label class="block"><span class="mb-1 block text-xs font-medium text-gray-600">{{ t('settings.vault.connect.address') }}</span><input ref="first" v-model="address" type="text" inputmode="url" spellcheck="false" :class="field" placeholder="http://host.docker.internal:29695" :disabled="checking" data-testid="vault-address" @input="error = null" /></label>
      <label class="block"><span class="mb-1 block text-xs font-medium text-gray-600">{{ t('settings.vault.connect.accessKey') }}</span><VaultSecretInput v-model="token" :placeholder="keepsKey ? t('settings.vault.connect.keepKey') : 'vak_…'" testid="vault-token" @update:model-value="error = null" /></label>
      <p v-if="incomplete" class="text-sm text-red-600" role="alert" data-testid="vault-connect-missing">{{ incomplete }}</p>
      <div v-if="error" class="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-800" role="alert" data-testid="vault-connect-error"><p>{{ errorText }}</p><p class="mt-1 text-red-700">{{ connected ? t('settings.vault.connect.unchangedConnected', { node: vaultName }) : t('settings.vault.connect.unchanged') }}</p></div>
      <div class="flex flex-wrap items-center gap-2">
        <button type="submit" :class="primaryButton" :disabled="checking" data-testid="vault-connect">{{ checking ? t('settings.vault.checking') : t('settings.vault.connect.connect') }}</button>
        <button v-if="connected" type="button" :class="secondaryButton" :disabled="checking" @click="editing = false">{{ t('settings.vault.cancel') }}</button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useVault, type ConnectProblem } from '~/composables/settings/useVault'
import VaultConnectionLine from './VaultConnectionLine.vue'
import VaultSecretInput from './VaultSecretInput.vue'
import { amberBox, field, linkButton, primaryButton, secondaryButton } from './vaultStyles'

const emit = defineEmits<{ (event: 'show-own'): void }>()
const { t, node, connection, connected, problem, vaultNode, vaultName, access, canManage, checking, connect, notify, view, names } = useVault()
const editing = ref(false)
const address = ref('')
const token = ref('')
const error = ref<ConnectProblem | null>(null)
const first = ref<HTMLInputElement | null>(null)
const clean = (value: string) => value.trim().replace(/\/+$/, '')
const sameAddress = computed(() => connected.value && clean(address.value) === connection.value!.address)
/** The saved access key goes only to the address it belongs to. */
const keepsKey = computed(() => editing.value && sameAddress.value)
const incomplete = ref('')
watch([address, token], () => { incomplete.value = '' })
const errorText = computed(() => {
  if (!error.value) return ''
  let host = clean(address.value); try { host = new URL(host).host } catch { /* as typed */ }
  return t(`settings.vault.connect.error.${error.value}`, { address: host })
})
const hasOwnKeys = computed(() => Object.keys(node.value.keyrings).length > 0)
/** Keys this node has and loses by using the other vault. */
const missing = computed(() => problem.value || !vaultNode.value ? [] : Object.keys(node.value.keyrings).filter((id) => node.value.keyrings[id]!.inUse && !view(id).inUse && !view(id).choiceRemoved))
const edit = async () => { address.value = connection.value!.address; token.value = ''; error.value = null; editing.value = true; await nextTick(); first.value?.focus() }
const submit = async () => {
  if (checking.value) return
  const noAddress = !clean(address.value); const noKey = !token.value.trim() && !keepsKey.value
  if (noAddress || noKey) { incomplete.value = noAddress ? t(noKey ? 'settings.vault.connect.missingBoth' : 'settings.vault.connect.missingAddress') : connected.value ? t('settings.vault.connect.newAddressKey', { node: vaultName.value }) : t('settings.vault.connect.missingKey'); return }
  error.value = null; error.value = await connect(address.value, token.value)
  if (!error.value) { editing.value = false; token.value = ''; notify(t('settings.vault.connect.done', { node: vaultName.value })) }
}
</script>
