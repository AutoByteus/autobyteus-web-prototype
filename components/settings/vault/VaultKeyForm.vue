<template>
  <form ref="root" class="flex flex-col gap-3" novalidate :data-testid="current ? 'vault-form-edit' : 'vault-form-add'" @submit.prevent="submit">
    <div class="grid gap-3 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]">
      <label class="block min-w-0">
        <span class="mb-1 block text-xs font-medium text-gray-600">{{ t('settings.vault.label') }}</span>
        <input v-model="label" type="text" :disabled="testing" maxlength="60" :class="field" :placeholder="t('settings.vault.labelPlaceholder')" :aria-invalid="Boolean(error)" data-testid="vault-label-input" @input="error = ''" />
      </label>
      <label class="block min-w-0">
        <span class="mb-1 block text-xs font-medium text-gray-600">{{ valueName }}</span>
        <VaultSecretInput v-model="value" :disabled="testing" :placeholder="t(`settings.vault.${current ? 'enterNew' : 'enter'}${keyring === 'TEST_GITHUB' ? 'Token' : 'Key'}`)" testid="vault-key-input" @update:model-value="error = ''" />
      </label>
    </div>
    <label v-if="extra" class="block min-w-0">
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

/** Adds a key, or edits `current`: then an empty key field keeps the saved key, which is never shown. */
const props = defineProps<{ keyring: string; initialLabel?: string; cancellable: boolean; current?: VaultKey }>()
const emit = defineEmits<{ (event: 'cancel' | 'saved'): void }>()
const { t, busy, addKey, editKey, labelTaken, keyringName, testQwen } = useVault()

const label = ref(props.current?.label ?? props.initialLabel ?? '')
const value = ref('')
const error = ref('')
const testing = ref(false)
const root = ref<HTMLFormElement | null>(null)
/** Alibaba gives address and key together; a serving config path names the key's Google Cloud project. */
const extra = computed(() => props.keyring === 'QWEN' ? 'baseUrl' as const : props.keyring === 'VERTEX_AI_SEARCH' ? 'servingConfig' as const : null)
const savedExtra = computed(() => props.current && extra.value ? props.current[extra.value] ?? '' : '')
const extraValue = ref(savedExtra.value)
const valueName = computed(() => props.keyring === 'TEST_GITHUB' ? t('settings.vault.token') : t('settings.vault.apiKey'))
/** Save always acts: with something missing it says what. */
const missing = computed(() => {
  if (!label.value.trim()) return 'label'
  if (!value.value.trim() && !props.current) return props.keyring === 'TEST_GITHUB' ? 'token' : 'value'
  return extra.value && !extraValue.value.trim() ? extra.value : null
})

onMounted(async () => { if (!props.cancellable) return; await nextTick(); root.value?.querySelectorAll('input')[props.current ? 1 : 0]?.focus() })
const submit = async () => {
  if (busy.value) return
  if (missing.value) { error.value = t(`settings.vault.missing.${missing.value}`); return }
  if (labelTaken(props.keyring, label.value, props.current?.id)) { error.value = t('settings.vault.labelTaken', { label: label.value.trim(), provider: keyringName(props.keyring) }); return }
  if (extra.value === 'baseUrl' && !/^https?:\/\/\S+\.\S+/.test(extraValue.value.trim())) { error.value = t('settings.vault.baseUrlInvalid'); return }
  const otherExtra = extraValue.value.trim() !== savedExtra.value
  if (props.current && !value.value.trim() && !otherExtra && label.value.trim() === props.current.label) { emit('cancel'); return }
  const form = { label: label.value, value: value.value, ...(extra.value ? { [extra.value]: extraValue.value } : {}) }
  if (props.keyring === 'QWEN' && (value.value.trim() || otherExtra)) {
    testing.value = true; const refused = await testQwen(form); testing.value = false
    if (refused) { error.value = t(`settings.vault.qwenTest.${refused}`, { address: new URL(extraValue.value.trim()).host }); return }
  }
  if (await (props.current ? editKey(props.keyring, props.current.id, form) : addKey(props.keyring, form))) { label.value = ''; value.value = ''; extraValue.value = ''; emit('saved') }
}
</script>
