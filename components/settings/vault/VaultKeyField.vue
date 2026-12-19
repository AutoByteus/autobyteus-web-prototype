<template>
  <!-- The value column of a key row: the key (Qwen: its base URL too; Vertex AI Search: its path) and Save beside it. -->
  <div class="min-w-0" data-testid="vault-field" @keydown.esc="onEsc" @keydown.enter="onEnter">
    <div class="flex items-start gap-2">
      <div class="min-w-0 flex-1 space-y-2">
        <VaultSecretInput
          ref="keyField" v-model="value" :disabled="testing" :placeholder="current && !asking ? DOTS : t(`settings.vault.${current ? 'enterNew' : 'enter'}${isToken ? 'Token' : 'Key'}`)"
          :label="nameOf(isToken ? 'token' : 'apiKey')" :description="current ? t('settings.vault.savedHidden') : undefined" :dots="Boolean(current) && !asking" testid="vault-key-input"
          @focus="asking = true" @blur="asking = false" @update:model-value="error = ''; asking = true"
        />
        <input v-if="extra" v-model="extraValue" type="text" :disabled="testing" spellcheck="false" :class="field" :aria-label="nameOf(extra)" :placeholder="`${t(`settings.vault.${extra}`)}: ${extra === 'baseUrl' ? 'https://…' : 'projects/…/servingConfigs/…'}`" data-testid="vault-extra-input" @input="error = ''" />
      </div>
      <button v-if="!current || changed" type="button" :class="primaryButton" :disabled="busy" :aria-label="current ? `${t('settings.vault.save')}: ${current.label}` : undefined" data-testid="vault-save" @click="save">
        <span v-if="testing" class="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-b-white" aria-hidden="true"></span>{{ testing ? t('settings.vault.testing') : t('settings.vault.save') }}
      </button>
    </div>
    <p v-if="error" class="mt-1.5 text-sm text-red-600" role="alert" data-testid="vault-form-error">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useVault } from '~/composables/settings/useVault'
import type { VaultKey } from '~/prototype/vault/vaultWorld'
import VaultSecretInput from './VaultSecretInput.vue'
import { field, primaryButton } from './vaultStyles'

/**
 * A saved key (`current`) shows dots, always the same number: they stand for "there is one" and say nothing about it. Typing
 * brings Save; only Save or Enter saves. A new key (no `current`) has its Save from the start, which says what is missing.
 */
const DOTS = '•'.repeat(16)
const props = defineProps<{ keyring: string; current?: VaultKey; /** The name typed for a new key. */ label?: string }>()
const emit = defineEmits<{ (event: 'saved'): void }>()
const { t, busy, addKey, editKey, labelTaken, keyringName, testQwen } = useVault()

/** Alibaba gives address and key together; a serving config path names the key's Google Cloud project. */
const extra = computed(() => props.keyring === 'QWEN' ? 'baseUrl' as const : props.keyring === 'VERTEX_AI_SEARCH' ? 'servingConfig' as const : null)
const savedExtra = computed(() => (props.current && extra.value && props.current[extra.value]) || '')
const isToken = computed(() => props.keyring === 'TEST_GITHUB')
const nameOf = (what: 'apiKey' | 'token' | 'baseUrl' | 'servingConfig') => props.current ? t('settings.vault.fieldOf', { field: t(`settings.vault.${what}`), label: props.current.label }) : t(`settings.vault.${what}`)

const value = ref('')
const extraValue = ref(savedExtra.value)
watch(savedExtra, (saved) => { extraValue.value = saved })
const error = ref('')
const testing = ref(false)
/** The field has the focus and waits for a new key. */
const asking = ref(false)
const keyField = ref<InstanceType<typeof VaultSecretInput> | null>(null)
const extraChanged = computed(() => extraValue.value.trim() !== savedExtra.value)
const changed = computed(() => Boolean(value.value.trim()) || extraChanged.value)
watch(() => props.label, () => { error.value = '' })
watch(changed, (now) => { if (!now) error.value = '' })

/** Back to what is saved. The focus stays, the dots show it. */
const onEsc = (event: KeyboardEvent) => { if (!props.current || testing.value) return; event.stopPropagation(); value.value = ''; extraValue.value = savedExtra.value; error.value = ''; asking.value = false }
const onEnter = (event: KeyboardEvent) => { if ((event.target as HTMLElement).tagName !== 'INPUT') return; event.preventDefault(); void save() }
const problem = () => {
  const label = props.label?.trim() ?? ''
  if (!props.current) {
    if (!label) return t('settings.vault.missing.label')
    if (!value.value.trim()) return t(`settings.vault.missing.${isToken.value ? 'token' : 'value'}`)
    if (labelTaken(props.keyring, label)) return t('settings.vault.labelTaken', { label, provider: keyringName(props.keyring) })
  }
  if (extra.value && !extraValue.value.trim()) return t(`settings.vault.missing.${extra.value}`)
  return extra.value === 'baseUrl' && !/^https?:\/\/\S+\.\S+/.test(extraValue.value.trim()) ? t('settings.vault.baseUrlInvalid') : ''
}
const save = async () => {
  if (busy.value || (props.current && !changed.value)) return
  error.value = problem(); if (error.value) return
  const form = { label: props.current?.label ?? props.label, value: value.value, ...(extra.value ? { [extra.value]: extraValue.value } : {}) }
  if (props.keyring === 'QWEN') {
    testing.value = true; const refused = await testQwen(form); testing.value = false
    if (refused) { error.value = t(`settings.vault.qwenTest.${refused}`, { address: new URL(extraValue.value.trim()).host }); return }
  }
  if (!await (props.current ? editKey(props.keyring, props.current.id, form) : addKey(props.keyring, form))) return
  value.value = ''; emit('saved')
  // Save is gone now: the field has the focus, and its dots say that the key is in.
  if (props.current) { await nextTick(); keyField.value?.focus(); asking.value = false }
}
defineExpose({ save })
</script>
