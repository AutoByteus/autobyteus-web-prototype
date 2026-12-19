<template>
  <section :data-testid="`vault-keys-${keyring}`" :aria-label="t('settings.vault.keysOf', { provider: name })">
    <!-- The vault's keys are not known now, or this access key does not cover them -->
    <p v-if="ring.unknown" class="text-sm text-gray-600" data-testid="vault-keys-unknown">{{ t(`settings.vault.unknown.${problem ?? 'UNREACHABLE'}`, { node: vaultName }) }}</p>
    <div v-else-if="ring.notIncluded" data-testid="vault-keys-not-included">
      <p class="text-sm text-gray-900">{{ t('settings.vault.notIncluded', { provider: name }) }}</p>
      <p class="mt-1 text-sm text-gray-500">{{ t('settings.vault.notIncludedHelp', { node: vaultName }) }}</p>
    </div>
    <p v-else-if="!ring.keys.length && !canManage" class="text-sm text-gray-600" data-testid="vault-keys-none">{{ problem ? t('settings.vault.noKeyOffline', { node: vaultName, provider: name }) : t('settings.vault.noKeyUseOnly', { node: vaultName, provider: name }) }}</p>
    <template v-else-if="!ring.keys.length">
      <VaultKeyForm :key="`first-${keyring}`" :keyring="keyring" mode="add" :initial-label="t('settings.vault.defaultLabel')" :cancellable="false" @saved="added" />
      <p v-if="connected" class="mt-3 text-xs text-gray-500">{{ t('settings.vault.manageNote', { node: vaultName }) }}</p>
    </template>

    <template v-else>
      <div v-if="ring.choiceRemoved" class="mb-3 flex flex-wrap items-center justify-between gap-2" :class="amberBox" role="status" data-testid="vault-choice-removed">
        <span>{{ ring.choiceRemoved.label ? t('settings.vault.choiceRemoved', { label: ring.choiceRemoved.label, node: vaultName }) : t('settings.vault.choiceRemovedUnknown', { node: vaultName }) }}</span>
        <button type="button" :class="linkButton" :disabled="busy" data-testid="vault-follow" @click="follow">{{ t('settings.vault.follow', { node: vaultName }) }}</button>
      </div>
      <p v-else-if="!ring.inUse" class="mb-3" :class="amberBox" role="status" data-testid="vault-no-key-in-use">{{ connected && !canManage ? t('settings.vault.noneInUseThere', { node: vaultName }) : t('settings.vault.noneInUse') }}</p>

      <ul class="divide-y divide-gray-100 rounded-lg border border-gray-200">
        <li v-for="key in ring.keys" :key="key.id" class="px-4 py-3" :data-testid="`vault-key-${key.label}`">
          <VaultKeyForm v-if="editing?.id === key.id" :keyring="keyring" :mode="editing.mode" :current="key" cancellable @cancel="editing = null" @saved="edited(key)" />
          <div v-else-if="removing === key.id" data-testid="vault-remove-confirm">
            <p class="text-sm text-gray-900">{{ t('settings.vault.removeQuestion', { label: key.label }) }}</p>
            <p class="mt-1 text-sm text-gray-600">{{ removeNote(key) }}</p>
            <div class="mt-3 flex gap-2">
              <button type="button" :class="dangerButton" :disabled="busy" data-testid="vault-remove-yes" @click="remove(key)">{{ t('settings.vault.remove') }}</button>
              <button type="button" :class="secondaryButton" @click="removing = null">{{ t('settings.vault.cancel') }}</button>
            </div>
          </div>
          <div v-else class="flex items-center gap-3">
            <div class="min-w-0 flex-1">
              <p class="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span class="min-w-0 break-words text-sm font-medium text-gray-900">{{ key.label }}</span>
                <span v-if="key.id === ring.inUse && usedWith" class="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600" data-testid="vault-used-with">{{ t('settings.vault.usedWith', { option: usedWith }) }}</span>
                <span v-else-if="key.id === ring.inUse" class="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700" data-testid="vault-in-use"><span class="h-1.5 w-1.5 rounded-full bg-green-500" aria-hidden="true"></span>{{ ring.ownChoice ? t('settings.vault.inUseHere') : t('settings.vault.inUse') }}</span>
                <span v-if="ring.ownChoice && key.id === ring.vaultInUse" class="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600" data-testid="vault-others-use">{{ t('settings.vault.inUseThere', { node: vaultName }) }}</span>
              </p>
              <p v-if="key.baseUrl || key.servingConfig" class="mt-0.5 break-all text-xs text-gray-600">{{ key.baseUrl || key.servingConfig }}</p>
              <p class="mt-0.5 text-xs text-gray-500">{{ t('settings.vault.changed', { date: dateText(key.changedAt) }) }}</p>
            </div>
            <template v-if="key.id !== ring.inUse || (ring.ownChoice && canManage && key.id !== ring.vaultInUse)">
              <button v-if="!connected" type="button" :class="secondaryButton" :disabled="busy" :aria-label="t('settings.vault.useAria', { label: key.label })" data-testid="vault-use" @click="use(key, 'vault')">{{ t('settings.vault.use') }}</button>
              <button v-else-if="!canManage" type="button" :class="secondaryButton" :disabled="busy" :aria-label="`${t('settings.vault.useHere')}: ${key.label}`" data-testid="vault-use-here" @click="use(key, 'node')">{{ t('settings.vault.useHere') }}</button>
              <VaultMenu v-else :items="useItems(key)" :button-class="secondaryButton" :label="t('settings.vault.useAria', { label: key.label })" :disabled="busy" testid="vault-use-menu" @select="use(key, $event as 'node' | 'vault')">{{ t('settings.vault.use') }}<Icon icon="heroicons:chevron-down-20-solid" class="-mr-1 ml-1 h-4 w-4" aria-hidden="true" /></VaultMenu>
            </template>
            <VaultMenu v-if="canManage" :items="actions" :button-class="iconButton" :label="t('settings.vault.actionsOf', { label: key.label })" :disabled="busy" testid="vault-key-menu" @select="act(key, $event)"><Icon icon="heroicons:ellipsis-horizontal-20-solid" class="h-5 w-5" aria-hidden="true" /></VaultMenu>
          </div>
        </li>
        <li v-if="adding" class="bg-gray-50/60 px-4 py-3"><VaultKeyForm :keyring="keyring" mode="add" cancellable @cancel="adding = false" @saved="added" /></li>
      </ul>

      <div class="mt-3 flex flex-col gap-2">
        <p v-if="ring.ownChoice && !ring.choiceRemoved" class="flex flex-wrap items-center gap-x-2 text-sm text-gray-700" data-testid="vault-own-choice">
          <span>{{ t('settings.vault.ownChoice', { node: vaultName }) }}</span>
          <button type="button" :class="linkButton" :disabled="busy" data-testid="vault-follow" @click="follow">{{ t('settings.vault.follow', { node: vaultName }) }}</button>
        </p>
        <button v-if="canManage && !adding" type="button" class="inline-flex w-fit items-center gap-1" :class="linkButton" data-testid="vault-add" @click="startAdding"><Icon icon="heroicons:plus-20-solid" class="h-4 w-4" aria-hidden="true" />{{ t('settings.vault.add') }}</button>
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
import VaultKeyForm from './VaultKeyForm.vue'
import VaultMenu from './VaultMenu.vue'
import { amberBox, dangerButton, linkButton, secondaryButton } from './vaultStyles'

/** The labelled keys of one provider or service: which one is in use, Use, add, rename, replace, remove. */
const props = defineProps<{ keyring: string; name: string; /** Gemini's modes and the web-search services: this one's name while another is active. */ usedWith?: string }>()
const { t, node, view, connected, canManage, problem, vaultName, busy, useKey, followVault, removeKey, notify, dateText } = useVault()
const iconButton = 'inline-flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'

const ring = computed(() => view(props.keyring))
const adding = ref(false)
const editing = ref<{ id: string; mode: 'rename' | 'replace' } | null>(null)
const removing = ref<string | null>(null)
const reset = () => { adding.value = false; editing.value = null; removing.value = null }
watch(() => props.keyring, reset)
watch(canManage, (can) => { if (!can) reset() })

const replaceName = computed(() => props.keyring === 'QWEN' ? t('settings.vault.replaceQwen') : props.keyring === 'VERTEX_AI_SEARCH' ? t('settings.vault.replaceVertex') : t('settings.vault.replace'))
const actions = computed(() => [{ id: 'rename', name: t('settings.vault.rename') }, { id: 'replace', name: replaceName.value }, { id: 'remove', name: t('settings.vault.remove'), danger: true }])
const useItems = (key: VaultKey) => [
  ...(key.id !== ring.value.vaultInUse || ring.value.ownChoice ? [{ id: 'vault', name: t('settings.vault.useEveryNode'), note: t('settings.vault.useEveryNodeNote') }] : []),
  ...(key.id !== ring.value.inUse ? [{ id: 'node', name: t('settings.vault.useHere') }] : []),
]
const useNote = computed(() => !connected.value && node.value.sharing && node.value.accessKeys.length ? `${t('settings.vault.useNote')} ${t('settings.vault.useNoteShared')}` : t('settings.vault.useNote'))
const removeNote = (key: VaultKey) => {
  if (key.id !== (connected.value ? ring.value.vaultInUse : ring.value.inUse)) return t(connected.value || (node.value.sharing && node.value.accessKeys.length) ? 'settings.vault.removeNoteShared' : 'settings.vault.removeNote')
  return connected.value || (node.value.sharing && node.value.accessKeys.length) ? t('settings.vault.removeInUseShared', { provider: props.name }) : t('settings.vault.removeInUse', { provider: props.name })
}

const startAdding = () => { reset(); adding.value = true }
const act = (key: VaultKey, action: string) => { reset(); if (action === 'remove') removing.value = key.id; else editing.value = { id: key.id, mode: action as 'rename' | 'replace' } }
const use = async (key: VaultKey, where: 'node' | 'vault') => {
  if (await useKey(props.keyring, key.id, where)) notify(t(connected.value && where === 'node' ? 'settings.vault.nowUsesHere' : 'settings.vault.nowUses', { provider: props.name, label: key.label }))
}
const follow = async () => { if (await followVault(props.keyring)) notify(t('settings.vault.followsNow', { provider: props.name, node: vaultName.value })) }
const remove = async (key: VaultKey) => { if (await removeKey(props.keyring, key.id)) { removing.value = null; notify(t('settings.vault.removed', { label: key.label })) } }
const added = () => { adding.value = false; notify(t('settings.vault.saved', { provider: props.name })) }
const edited = (key: VaultKey) => { editing.value = null; notify(t('settings.vault.changedToast', { label: key.label })) }
</script>
