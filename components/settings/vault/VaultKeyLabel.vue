<template>
  <div v-if="renaming" class="w-full max-w-xs">
    <input
      ref="input" v-model="draft" type="text" maxlength="60" :aria-label="t('settings.vault.labelOf', { label: current.label })" :aria-invalid="Boolean(error)"
      class="-my-0.5 h-7 w-full rounded-md border border-blue-400 bg-white px-2 text-sm font-medium text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-100"
      data-testid="vault-rename-input" @input="error = ''" @keydown.enter.prevent="save(true)" @keydown.esc.prevent="close(true)" @blur="save(false)"
    />
    <p v-if="error" class="mt-1 text-sm text-red-600" role="alert" data-testid="vault-rename-error">{{ error }}</p>
  </div>
  <button
    v-else ref="name" type="button" :title="t('settings.vault.clickToRename')" :aria-label="`${t('settings.vault.clickToRename')}: ${current.label}`" data-testid="vault-rename"
    class="group -mx-1.5 inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-md px-1.5 text-left text-sm font-medium leading-6 text-gray-900 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
    @click="start"
  >
    <span class="min-w-0 break-words">{{ current.label }}</span>
    <svg class="h-3.5 w-3.5 flex-shrink-0 max-sm:hidden text-slate-400 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m13.5 4.5 2 2M4 16l.7-3.1L13.8 3.8a1.4 1.4 0 0 1 2 0l.4.4a1.4 1.4 0 0 1 0 2l-9.1 9.1L4 16Z" stroke-linecap="round" stroke-linejoin="round" /></svg>
  </button>
</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { useVault } from '~/composables/settings/useVault'
import type { VaultKey } from '~/prototype/vault/vaultWorld'

/** A key's label, renamed as a node on the Nodes page (NodeRow.vue): click it, type, Enter or click away; Esc cancels. */
const props = defineProps<{ keyring: string; current: VaultKey }>()
const { t, labelTaken, keyringName, renameKey } = useVault()
const renaming = ref(false)
const draft = ref('')
const error = ref('')
const input = ref<HTMLInputElement | null>(null)
const name = ref<HTMLButtonElement | null>(null)
let saving = false
const start = async () => { draft.value = props.current.label; error.value = ''; renaming.value = true; await nextTick(); input.value?.focus(); input.value?.select() }
/** After Enter or Esc the label has the focus again; after a click elsewhere the focus stays there. */
const close = async (focus: boolean) => { saving = true; renaming.value = false; error.value = ''; await nextTick(); saving = false; if (focus) name.value?.focus() }
const save = async (focus: boolean) => {
  if (saving || !renaming.value) return
  const label = draft.value.trim()
  if (label === props.current.label) return close(focus)
  if (!label) { error.value = t('settings.vault.missing.label'); return }
  if (labelTaken(props.keyring, label, props.current.id)) { error.value = t('settings.vault.labelTaken', { label, provider: keyringName(props.keyring) }); return }
  saving = true; const saved = await renameKey(props.keyring, props.current.id, label); saving = false
  if (saved) await close(focus)
}
</script>
