<template>
  <form ref="root" class="flex flex-col gap-3" novalidate :data-testid="`vault-form-${mode}`" @submit.prevent="submit">
    <div class="grid gap-3" :class="showLabel && showValue ? 'sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]' : ''">
      <label v-if="showLabel" class="block min-w-0" :class="showValue ? '' : 'max-w-sm'">
        <span class="mb-1 block text-xs font-medium text-gray-600">{{ t('settings.vault.label') }}</span>
        <input v-model="label" type="text" :disabled="testing" maxlength="60" :class="field" :placeholder="t('settings.vault.labelPlaceholder')" :aria-invalid="Boolean(error)" data-testid="vault-label-input" @input="error = ''" />
      </label>
      <label v-if="showValue" class="block min-w-0">
        <span class="mb-1 block text-xs font-medium text-gray-600">{{ valueName }}</span>
        <VaultSecretInput v-model="value" :disabled="testing" :placeholder="keepsKey ? t('settings.vault.keepSavedKey') : keyring === 'TEST_GITHUB' ? t('settings.vault.enterToken') : t('settings.vault.enterKey')" testid="vault-key-input" @update:model-value="error = ''" />
      </label>
    </div>
    <label v-if="showValue && extra" class="block min-w-0">
      <span class="mb-1 block text-xs font-medium text-gray-600">{{ extra === 'baseUrl' ? t('settings.vault.baseUrl') : t('settings.vault.servingConfig') }}</span>
      <input v-model="extraValue" type="text" :disabled="testing" spellcheck="false" :class="field" :placeholder="extra === 'baseUrl' ? 'https://…/compatible-mode/v1' : 'projects/…/servingConfigs/…'" data-testid="vault-extra-input" @input="error = ''" />
    </label>
    <p v-if="error" class="text-sm text-red-600" role="alert" data-testid="vault-form-error">{{ error }}</p>
    <div class="flex flex-wrap items-center gap-2">
      <button type="submit" :class="primaryButton" :disabled="busy" data-testid="vault-save"><span v-if="testing" class="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-b-white" aria-hidden="true"></span>{{ testing ? t('settings.vault.testing') : busy ? t('settings.vault.saving') : t('settings.vault.save') }}</button>
      <button v-if="cancellable" type="button" :class="secondaryButton" :disabled="busy" @click="emit('cancel')">{{ t('settings.vault.cancel') }}</button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import { useVault } from '~/composables/settings/useVault'
import type { VaultKey } from '~/prototype/vault/vaultWorld'
import VaultSecretInput from './VaultSecretInput.vue'
import { field, primaryButton, secondaryButton } from './vaultStyles'

const props = defineProps<{ keyring: string; mode: 'add' | 'rename' | 'replace'; current?: VaultKey; initialLabel?: string; cancellable: boolean }>()
const emit = defineEmits<{ (event: 'cancel' | 'saved'): void }>()
const { t, busy, addKey, editKey, labelTaken, keyringName, testQwen } = useVault()

const label = ref(props.mode === 'rename' ? props.current!.label : props.initialLabel ?? '')
const value = ref('')
const error = ref('')
const testing = ref(false)
const root = ref<HTMLFormElement | null>(null)
/** Alibaba gives address and key together; a serving config path names the key's Google Cloud project. */
const extra = computed(() => props.keyring === 'QWEN' ? 'baseUrl' as const : props.keyring === 'VERTEX_AI_SEARCH' ? 'servingConfig' as const : null)
const extraValue = ref(extra.value ? props.current?.[extra.value] ?? '' : '')
const showLabel = computed(() => props.mode !== 'replace')
const showValue = computed(() => props.mode !== 'rename')
const keepsKey = computed(() => props.mode === 'replace' && extra.value === 'servingConfig')
const valueName = computed(() => props.keyring === 'TEST_GITHUB' ? t('settings.vault.token') : props.mode === 'replace' ? t('settings.vault.newKey', { label: props.current!.label }) : t('settings.vault.apiKey'))
/** Save always acts: with something missing it says what. */
const missing = computed(() => {
  if (showLabel.value && !label.value.trim()) return 'label'
  if (!showValue.value) return null
  if (!value.value.trim() && !keepsKey.value) return props.keyring === 'TEST_GITHUB' ? 'token' : 'value'
  if (extra.value && !extraValue.value.trim()) return extra.value
  return !value.value.trim() && extraValue.value.trim() === props.current?.servingConfig ? 'change' : null
})

onMounted(async () => { if (!props.cancellable) return; await nextTick(); const first = root.value?.querySelector('input'); first?.focus(); if (props.mode === 'rename') first?.select() })
const submit = async () => {
  if (busy.value) return
  if (missing.value) { error.value = t(`settings.vault.missing.${missing.value}`); return }
  if (showLabel.value && labelTaken(props.keyring, label.value, props.current?.id)) { error.value = t('settings.vault.labelTaken', { label: label.value.trim(), provider: keyringName(props.keyring) }); return }
  if (showValue.value && extra.value === 'baseUrl' && !/^https?:\/\/\S+\.\S+/.test(extraValue.value.trim())) { error.value = t('settings.vault.baseUrlInvalid'); return }
  const form = { ...(showLabel.value ? { label: label.value } : {}), ...(showValue.value ? { value: value.value, ...(extra.value ? { [extra.value]: extraValue.value } : {}) } : {}) }
  if (showValue.value && props.keyring === 'QWEN') {
    testing.value = true; const refused = await testQwen(form); testing.value = false
    if (refused) { error.value = t(`settings.vault.qwenTest.${refused}`, { address: new URL(extraValue.value.trim()).host }); return }
  }
  const saved = props.mode === 'add' ? await addKey(props.keyring, form) : await editKey(props.keyring, props.current!.id, form)
  if (saved) { if (props.mode === 'add') { label.value = ''; value.value = ''; extraValue.value = '' } emit('saved') }
}
</script>
