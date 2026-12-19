<template>
  <section data-testid="vault-own-keys">
    <h3 class="text-sm font-semibold text-gray-900">{{ t('settings.vault.own.title') }}</h3>
    <p v-if="!rows.length" class="mt-1 text-sm text-gray-600">{{ t('settings.vault.own.none') }}</p>
    <template v-else>
      <p class="mt-0.5 text-sm text-gray-500">{{ canManage ? t('settings.vault.own.noteManage', { node: vaultName }) : t('settings.vault.own.note') }}</p>
      <ul class="mt-2 divide-y divide-gray-100 rounded-lg border border-gray-200">
        <li v-for="row in rows" :key="row.key.id" class="px-4 py-3" :data-testid="`vault-own-${row.id}`">
          <div v-if="removing === row.key.id"><p class="text-sm text-gray-900">{{ t('settings.vault.removeQuestion', { label: `${keyringName(row.id)} · ${row.key.label}` }) }}</p><p class="mt-1 text-sm text-gray-600">{{ t('settings.vault.own.removeNote') }}</p><div class="mt-3 flex gap-2"><button type="button" :class="dangerButton" :disabled="busy" data-testid="vault-own-remove-yes" @click="remove(row)">{{ t('settings.vault.remove') }}</button><button type="button" :class="secondaryButton" @click="removing = null">{{ t('settings.vault.cancel') }}</button></div></div>
          <div v-else class="flex items-center gap-3">
            <input v-if="canManage && included(row.id)" :id="`own-${row.key.id}`" v-model="chosen" type="checkbox" :value="row.key.id" class="h-4 w-4 flex-shrink-0 rounded border-gray-300 text-blue-600 focus:ring-blue-500" :data-testid="`vault-own-pick-${row.id}`" />
            <div class="min-w-0 flex-1">
              <label :for="`own-${row.key.id}`" class="block break-words text-sm font-medium text-gray-900">{{ keyringName(row.id) }}<span class="font-normal text-gray-500"> · {{ row.key.label }}</span></label>
              <p v-if="canManage && !included(row.id)" class="mt-0.5 text-xs text-gray-500">{{ t('settings.vault.own.notIncluded') }}</p>
              <label v-else-if="conflicts.has(row.key.id)" class="mt-2 block max-w-sm"><span class="mb-1 block text-sm text-red-600" role="alert">{{ t('settings.vault.own.labelTaken', { label: row.key.label, node: vaultName }) }}</span><input v-model="newLabels[row.key.id]" type="text" maxlength="60" :class="field" :placeholder="t('settings.vault.own.otherLabel')" :data-testid="`vault-own-label-${row.id}`" /></label>
              <p v-else-if="row.key.addedAt" class="mt-0.5 text-xs text-gray-500">{{ t('settings.vault.added', { date: dateText(row.key.addedAt) }) }}</p>
            </div>
            <button type="button" :class="[linkButton, 'text-red-700 hover:text-red-800']" :aria-label="`${t('settings.vault.remove')}: ${keyringName(row.id)} · ${row.key.label}`" @click="removing = row.key.id">{{ t('settings.vault.remove') }}</button>
          </div>
        </li>
      </ul>
      <p v-if="missingLabel" class="mt-3 text-sm text-red-600" role="alert">{{ t('settings.vault.own.missingLabel', { node: vaultName }) }}</p>
      <button v-if="canManage && chosen.length" type="button" class="mt-3" :class="primaryButton" :disabled="busy" data-testid="vault-copy-keys" @click="copy">{{ chosen.length === 1 ? t('settings.vault.own.copyOne', { node: vaultName }) : t('settings.vault.own.copy', { count: chosen.length, node: vaultName }) }}</button>
    </template>
  </section>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useVault } from '~/composables/settings/useVault'
import type { VaultKey } from '~/prototype/vault/vaultWorld'
import { dangerButton, field, linkButton, primaryButton, secondaryButton } from './vaultStyles'

/** The keys of this node's own vault while it uses another node's: copy them there, or remove them. */
type Row = { id: string; key: VaultKey }
const { t, node, vaultNode, vaultName, canManage, included, busy, keyringIds, keyringName, labelTaken, copyToVault, removeOwnKey, notify, dateText } = useVault()
const rows = computed<Row[]>(() => keyringIds.value.flatMap((id) => (node.value.keyrings[id]?.keys ?? []).map((key) => ({ id, key }))))
const chosen = ref<string[]>([])
const removing = ref<string | null>(null)
const newLabels = reactive<Record<string, string>>({})
const taken = (id: string, label: string) => labelTaken(id, label, undefined, vaultNode.value?.keyrings ?? {})
const picked = computed(() => rows.value.filter((row) => chosen.value.includes(row.key.id)))
const conflicts = computed(() => new Set(picked.value.filter((row) => taken(row.id, row.key.label)).map((row) => row.key.id)))
const labelOf = (row: Row) => conflicts.value.has(row.key.id) ? newLabels[row.key.id]?.trim() ?? '' : row.key.label
const labelsReady = computed(() => picked.value.every((row) => labelOf(row) && !taken(row.id, labelOf(row))))
const missingLabel = ref(false)
watch([chosen, newLabels], () => { missingLabel.value = false }, { deep: true })
const copy = async () => {
  if (!labelsReady.value) { missingLabel.value = true; return }
  const entries = picked.value.map((row) => ({ id: row.id, keyId: row.key.id, label: labelOf(row) }))
  if (await copyToVault(entries)) { chosen.value = []; notify(entries.length === 1 ? t('settings.vault.own.copiedOne', { node: vaultName.value }) : t('settings.vault.own.copied', { count: entries.length, node: vaultName.value })) }
}
const remove = async (row: Row) => { if (await removeOwnKey(row.id, row.key.id)) { removing.value = null; notify(t('settings.vault.removed', { label: `${keyringName(row.id)} · ${row.key.label}` })) } }
</script>
