<template>
  <section class="vault-keys" :data-testid="`vault-keys-${keyring}`" :aria-label="t('settings.vault.keysOf', { provider: name })">
    <!-- The vault's keys are not known now, or this access key does not cover them -->
    <p v-if="ring.unknown" class="text-sm text-gray-600" data-testid="vault-keys-unknown">{{ t('settings.vault.unknown') }}</p>
    <div v-else-if="ring.notIncluded" data-testid="vault-keys-not-included">
      <p class="text-sm text-gray-900">{{ t('settings.vault.notIncluded', { provider: name }) }}</p>
      <p class="mt-1 text-sm text-gray-500">{{ t('settings.vault.notIncludedHelp', { node: vaultName }) }}</p>
    </div>
    <p v-else-if="!ring.keys.length && !canManage" class="text-sm text-gray-600" data-testid="vault-keys-none">{{ problem ? t('settings.vault.noKeyOffline', { node: vaultName, provider: name }) : t('settings.vault.noKeyUseOnly', { node: vaultName, provider: name }) }}</p>
    <template v-else-if="!ring.keys.length">
      <div class="vault-rows rounded-lg border border-gray-200"><div class="vault-row"><VaultKeyNewRow :key="`first-${keyring}`" :keyring="keyring" :initial-label="t('settings.vault.defaultLabel')" :cancellable="false" @saved="added" /></div></div>
      <p v-if="connected" class="mt-3 text-xs text-gray-500">{{ t('settings.vault.manageNote', { node: vaultName }) }}</p>
    </template>

    <template v-else>
      <div v-if="ring.choiceRemoved" class="mb-3 flex flex-wrap items-center justify-between gap-2" :class="amberBox" role="status" data-testid="vault-choice-removed">
        <span>{{ ring.choiceRemoved.label ? t('settings.vault.choiceRemoved', { label: ring.choiceRemoved.label, node: vaultName }) : t('settings.vault.choiceRemovedUnknown', { node: vaultName }) }}</span>
        <button type="button" :class="linkButton" :disabled="busy" data-testid="vault-follow" @click="follow">{{ t('settings.vault.follow', { node: vaultName }) }}</button>
      </div>
      <p v-else-if="!ring.inUse" class="mb-3" :class="amberBox" role="status" data-testid="vault-no-key-in-use">{{ t('settings.vault.noneInUse') }}</p>

      <!-- Beside the provider's name, at the right end of the header (VaultKeysTab.vue) -->
      <Teleport v-if="canManage && !adding" defer to="#vault-header-actions"><button type="button" :class="secondaryButton" data-testid="vault-add" @click="startAdding"><Icon icon="heroicons:plus-20-solid" class="-ml-1 mr-1 h-4 w-4" aria-hidden="true" />{{ t('settings.vault.add') }}</button></Teleport>

      <ul class="vault-rows divide-y divide-gray-100 rounded-lg border border-gray-200">
        <li v-for="key in ring.keys" :key="key.id" class="vault-row" :data-testid="`vault-key-${key.label}`">
          <div v-if="removing === key.id" class="col-span-full" data-testid="vault-remove-confirm">
            <p class="text-sm text-gray-900">{{ t('settings.vault.removeQuestion', { label: key.label }) }}</p>
            <p v-if="removeNote(key)" class="mt-1 text-sm text-gray-600">{{ removeNote(key) }}</p>
            <div class="mt-3 flex gap-2">
              <button type="button" :class="dangerButton" :disabled="busy" data-testid="vault-remove-yes" @click="remove(key)">{{ t('settings.vault.remove') }}</button>
              <button type="button" :class="secondaryButton" @click="removing = null">{{ t('settings.vault.cancel') }}</button>
            </div>
          </div>
          <div v-else class="vault-line">
            <div class="min-w-0" :class="canManage ? 'vault-name' : 'vault-name-wide pt-1.5'">
              <VaultKeyLabel v-if="canManage" :keyring="keyring" :current="key" />
              <p v-else class="break-words text-sm font-medium leading-6 text-gray-900">{{ key.label }}</p>
              <p v-if="!canManage && (key.baseUrl || key.servingConfig)" class="mt-0.5 break-all text-xs text-gray-600">{{ key.baseUrl || key.servingConfig }}</p>
              <p v-if="key.addedAt" class="mt-0.5 text-xs text-gray-500" data-testid="vault-added">{{ t('settings.vault.added', { date: dateText(key.addedAt) }) }}</p>
              <p v-if="ring.ownChoice && key.id === ring.vaultInUse" class="mt-0.5 text-xs text-gray-500" data-testid="vault-others-use">{{ t('settings.vault.inUseThere', { node: vaultName }) }}</p>
            </div>
            <component :is="canManage ? VaultKeyField : 'div'" v-bind="canManage ? { keyring, current: key, onSaved: saved } : { class: 'vault-state' }">
              <!-- One place says whether this key is in use, or makes it so -->
              <span v-if="key.id === ring.inUse && usedWith" class="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600" data-testid="vault-used-with">{{ t('settings.vault.usedWith', { option: usedWith }) }}</span>
              <VaultMenu v-else-if="connected && canManage && (key.id !== ring.inUse || (ring.ownChoice && key.id !== ring.vaultInUse))" class="w-full" :items="useItems(key)" :button-class="`${secondaryButton} w-full`" :label="t('settings.vault.useAria', { label: key.label })" :disabled="busy" testid="vault-use-menu" @select="use(key, $event as 'node' | 'vault')">
                <span v-if="key.id === ring.inUse" class="inline-flex items-center gap-1.5 text-green-700" data-testid="vault-in-use"><span class="h-1.5 w-1.5 rounded-full bg-green-500" aria-hidden="true"></span>{{ t('settings.vault.inUseHere') }}</span><template v-else>{{ t('settings.vault.use') }}</template><Icon icon="heroicons:chevron-down-20-solid" class="-mr-1 ml-1 h-4 w-4" aria-hidden="true" />
              </VaultMenu>
              <span v-else-if="key.id === ring.inUse" class="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700" data-testid="vault-in-use"><span class="h-1.5 w-1.5 rounded-full bg-green-500" aria-hidden="true"></span>{{ ring.ownChoice ? t('settings.vault.inUseHere') : t('settings.vault.inUse') }}</span>
              <button v-else-if="!connected" type="button" class="w-full" :class="secondaryButton" :disabled="busy" :aria-label="t('settings.vault.useAria', { label: key.label })" data-testid="vault-use" @click="use(key, 'vault')">{{ t('settings.vault.use') }}</button>
              <button v-else type="button" class="w-full" :class="secondaryButton" :disabled="busy" :aria-label="`${t('settings.vault.useHere')}: ${key.label}`" data-testid="vault-use-here" @click="use(key, 'node')">{{ t('settings.vault.useHere') }}</button>
            </component>
            <div v-if="canManage" class="flex h-9 items-center justify-end"><button type="button" :class="[linkButton, 'text-red-700 hover:text-red-800']" :disabled="busy" :aria-label="`${t('settings.vault.remove')}: ${key.label}`" data-testid="vault-remove" @click="startRemoving(key)">{{ t('settings.vault.remove') }}</button></div>
          </div>
        </li>
        <li v-if="adding" class="vault-row"><VaultKeyNewRow :keyring="keyring" cancellable @cancel="adding = false" @saved="added" /></li>
      </ul>

      <div class="mt-3 flex flex-col gap-2">
        <button v-if="ring.ownChoice && !ring.choiceRemoved" type="button" class="w-fit text-left" :class="linkButton" :disabled="busy" data-testid="vault-follow" @click="follow">{{ t('settings.vault.follow', { node: vaultName }) }}</button>
        <p v-if="ring.keys.length > 1" class="text-xs text-gray-500" data-testid="vault-use-note">{{ useNote }}</p>
        <p v-if="connected && !canManage && !problem" class="text-xs text-gray-500" data-testid="vault-use-only-note">{{ t('settings.vault.useOnlyNote', { node: vaultName }) }}</p>
        <p v-else-if="connected && canManage" class="text-xs text-gray-500" data-testid="vault-manage-note">{{ t('settings.vault.manageNote', { node: vaultName }) }}</p>
      </div>
    </template>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { useVault } from '~/composables/settings/useVault'
import type { VaultKey } from '~/prototype/vault/vaultWorld'
import VaultKeyField from './VaultKeyField.vue'
import VaultKeyLabel from './VaultKeyLabel.vue'
import VaultKeyNewRow from './VaultKeyNewRow.vue'
import VaultMenu from './VaultMenu.vue'
import { amberBox, dangerButton, linkButton, secondaryButton } from './vaultStyles'

/** The labelled keys of one provider or service: which one is in use, its value (dots, typed over to update it), Use, add, rename (click the label), remove. */
const props = defineProps<{ keyring: string; name: string; /** Gemini's modes and the web-search services: this one's name while another is active. */ usedWith?: string }>()
const { t, node, view, connected, canManage, problem, vaultName, busy, useKey, followVault, removeKey, notify, dateText } = useVault()

const ring = computed(() => view(props.keyring))
const adding = ref(false)
const removing = ref<string | null>(null)
const reset = () => { adding.value = false; removing.value = null }
watch(() => props.keyring, reset)
watch(canManage, (can) => { if (!can) reset() })

const useItems = (key: VaultKey) => [
  ...(key.id !== ring.value.vaultInUse || ring.value.ownChoice ? [{ id: 'vault', name: t('settings.vault.useEveryNode'), note: t('settings.vault.useEveryNodeNote') }] : []),
  ...(key.id !== ring.value.inUse ? [{ id: 'node', name: t('settings.vault.useHere') }] : []),
]
const useNote = computed(() => !connected.value && node.value.sharing && node.value.accessKeys.length ? `${t('settings.vault.useNote')} ${t('settings.vault.useNoteShared')}` : t('settings.vault.useNote'))
/** Says only what else happens: nothing for a key no node uses. */
const removeNote = (key: VaultKey) => {
  if (key.id !== (connected.value ? ring.value.vaultInUse : ring.value.inUse)) return connected.value || (node.value.sharing && node.value.accessKeys.length) ? t('settings.vault.removeNoteShared') : ''
  return connected.value || (node.value.sharing && node.value.accessKeys.length) ? t('settings.vault.removeInUseShared', { provider: props.name }) : t('settings.vault.removeInUse', { provider: props.name })
}

const startAdding = () => { reset(); adding.value = true }
const startRemoving = (key: VaultKey) => { reset(); removing.value = key.id }
const use = async (key: VaultKey, where: 'node' | 'vault') => {
  if (await useKey(props.keyring, key.id, where)) notify(t(connected.value && where === 'node' ? 'settings.vault.nowUsesHere' : 'settings.vault.nowUses', { provider: props.name, label: key.label }))
}
const follow = async () => { if (await followVault(props.keyring)) notify(t('settings.vault.followsNow', { provider: props.name, node: vaultName.value })) }
const remove = async (key: VaultKey) => { if (await removeKey(props.keyring, key.id)) { removing.value = null; notify(t('settings.vault.removed', { label: key.label })) } }
const saved = () => notify(t('settings.vault.saved', { provider: props.name }))
const added = () => { adding.value = false; saved() }
</script>

<!-- The rows of all keys share their columns: name, value, in use / Use / Save, Remove. So every value starts and ends at the same
     place, also while a row has Save. By the width of the list, not of the window: beside the provider list it is often narrow.
     Also for VaultKeyNewRow's row. -->
<style>
.vault-keys { container-type: inline-size; }
.vault-row { padding: 0.75rem 1rem; }
.vault-line { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0.625rem 0.75rem; align-items: start; }
.vault-name, .vault-value { grid-column: 1 / -1; }
.vault-state { display: grid; min-height: 2.25rem; min-width: 5.5rem; align-items: center; justify-items: center; justify-self: start; }
.vault-state > * { grid-area: 1 / 1; }
.vault-mark { display: flex; width: 100%; }
@container (min-width: 34rem) {
  .vault-rows { display: grid; grid-template-columns: minmax(0, 12rem) minmax(0, 1fr) auto auto; }
  .vault-row, .vault-line { display: grid; grid-column: 1 / -1; grid-template-columns: subgrid; column-gap: 0.75rem; }
  .vault-name, .vault-value { grid-column: auto; }
  div.vault-name { padding-top: 0.375rem; }
  .vault-name-wide { grid-column: 1 / 3; }
  .vault-state { justify-self: stretch; }
  .vault-mark { justify-content: center; }
  .vault-state:last-child { grid-column-end: -1; }
}
</style>
