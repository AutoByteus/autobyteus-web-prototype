<template>
  <section data-testid="vault-access-keys">
    <h3 class="text-sm font-semibold text-gray-900">{{ t('settings.vault.access.title') }}</h3>
    <p v-if="!node.sharing && node.accessKeys.length" class="mt-1 text-sm text-gray-600">{{ t('settings.vault.access.whileOff') }}</p>

    <!-- Shown once -->
    <div v-if="created" class="mt-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3" data-testid="vault-access-created">
      <p class="text-sm font-medium text-gray-900">{{ t('settings.vault.access.createdTitle', { name: created.name }) }}</p>
      <div class="mt-2 flex items-center gap-3"><p ref="createdKey" class="min-w-0 flex-1 break-all rounded-md border border-blue-100 bg-white px-3 py-2 font-mono text-sm text-gray-900" tabindex="-1" data-testid="vault-access-value">{{ created.token }}</p><VaultCopy :value="created.token" :label="t('settings.vault.access.copyKey')" /></div>
      <p class="mt-2 text-sm text-gray-700">{{ t('settings.vault.access.createdNote') }}</p>
      <button type="button" class="mt-3" :class="secondaryButton" data-testid="vault-access-done" @click="created = null">{{ t('settings.vault.done') }}</button>
    </div>

    <ul v-if="node.accessKeys.length" class="mt-3 divide-y divide-gray-100 rounded-lg border border-gray-200">
      <li v-for="key in node.accessKeys" :key="key.id" class="px-4 py-3" :data-testid="`vault-access-${key.name}`">
        <div v-if="revoking === key.id" data-testid="vault-revoke-confirm">
          <p class="text-sm text-gray-900">{{ t('settings.vault.access.revokeQuestion', { name: key.name }) }}</p>
          <p class="mt-1 text-sm text-gray-600">{{ t('settings.vault.access.revokeNote') }}</p>
          <div class="mt-3 flex gap-2"><button type="button" :class="dangerButton" :disabled="busy" data-testid="vault-revoke-yes" @click="revoke(key.id)">{{ t('settings.vault.access.revoke') }}</button><button type="button" :class="secondaryButton" @click="revoking = null">{{ t('settings.vault.cancel') }}</button></div>
        </div>
        <div v-else class="flex items-center justify-between gap-3">
          <div class="min-w-0">
            <p class="break-words text-sm font-medium text-gray-900">{{ key.name }}</p>
            <p class="mt-0.5 text-sm text-gray-600">{{ t(`settings.vault.access.right.${key.right}`) }} · {{ rangeText(key.keyrings) }}</p>
            <p class="mt-0.5 text-xs text-gray-500">{{ t('settings.vault.access.createdOn', { date: dateText(key.createdAt) }) }}</p>
          </div>
          <button type="button" :class="secondaryButton" :aria-label="`${t('settings.vault.access.revoke')}: ${key.name}`" data-testid="vault-revoke" @click="revoking = key.id">{{ t('settings.vault.access.revoke') }}</button>
        </div>
      </li>
    </ul>
    <p v-else-if="!creating && !created" class="mt-1 text-sm text-gray-600">{{ t('settings.vault.access.none') }}</p>

    <template v-if="node.sharing && !created">
      <form v-if="creating" class="mt-3 flex flex-col gap-4 rounded-lg border border-gray-200 bg-gray-50/60 px-4 py-4" novalidate data-testid="vault-access-form" @submit.prevent="create">
        <label class="block"><span class="mb-1 block text-xs font-medium text-gray-600">{{ t('settings.vault.access.name') }}</span><input ref="nameField" v-model="name" type="text" maxlength="60" :class="field" :placeholder="t('settings.vault.access.namePlaceholder')" data-testid="vault-access-name" /></label>
        <fieldset><legend class="mb-1.5 text-xs font-medium text-gray-600">{{ t('settings.vault.access.rightLabel') }}</legend>
          <div class="flex flex-col gap-2">
            <label v-for="value in (['use', 'manage'] as const)" :key="value" class="flex items-start gap-2 text-sm text-gray-900"><input v-model="right" type="radio" name="vault-right" :value="value" class="mt-0.5 h-4 w-4 text-blue-600 focus:ring-blue-500" :data-testid="`vault-access-right-${value}`" /><span>{{ t(`settings.vault.access.right.${value}`) }}<span v-if="value === 'manage'" class="block text-xs text-gray-500">{{ t('settings.vault.access.manageNote') }}</span></span></label>
          </div>
        </fieldset>
        <fieldset><legend class="mb-1.5 text-xs font-medium text-gray-600">{{ t('settings.vault.access.rangeLabel') }}</legend>
          <div class="flex flex-col gap-2">
            <label class="flex items-center gap-2 text-sm text-gray-900"><input v-model="all" type="radio" name="vault-range" :value="true" class="h-4 w-4 text-blue-600 focus:ring-blue-500" data-testid="vault-access-all" />{{ t('settings.vault.access.rangeAll') }}</label>
            <label class="flex items-center gap-2 text-sm text-gray-900"><input v-model="all" type="radio" name="vault-range" :value="false" class="h-4 w-4 text-blue-600 focus:ring-blue-500" data-testid="vault-access-some" />{{ t('settings.vault.access.rangeSome') }}</label>
          </div>
          <div v-if="!all" class="ml-6 mt-2 grid gap-x-4 gap-y-2 sm:grid-cols-2" data-testid="vault-access-providers">
            <label v-for="id in keyringIds" :key="id" class="flex items-center gap-2 text-sm text-gray-700"><input v-model="chosen" type="checkbox" :value="id" class="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" :data-testid="`vault-access-provider-${id}`" />{{ keyringName(id) }}</label>
          </div>
        </fieldset>
        <p v-if="error" class="text-sm text-red-600" role="alert" data-testid="vault-access-error">{{ error }}</p>
        <div class="flex gap-2"><button type="submit" :class="primaryButton" :disabled="busy" data-testid="vault-access-create">{{ t('settings.vault.access.create') }}</button><button type="button" :class="secondaryButton" @click="creating = false">{{ t('settings.vault.cancel') }}</button></div>
      </form>
      <button v-else type="button" class="mt-3" :class="node.accessKeys.length ? secondaryButton : primaryButton" data-testid="vault-access-new" @click="open">{{ t('settings.vault.access.create') }}</button>
    </template>
  </section>
</template>

<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { useVault } from '~/composables/settings/useVault'
import VaultCopy from './VaultCopy.vue'
import { dangerButton, field, primaryButton, secondaryButton } from './vaultStyles'

const { t, node, busy, keyringIds, keyringName, names, createAccessKey, revokeAccessKey, notify, dateText } = useVault()
const creating = ref(false)
const created = ref<{ name: string; token: string } | null>(null)
const revoking = ref<string | null>(null)
const name = ref('')
const right = ref<'use' | 'manage'>('use')
const all = ref(true)
const chosen = ref<string[]>([])
const error = ref('')
const nameField = ref<HTMLInputElement | null>(null)
const createdKey = ref<HTMLElement | null>(null)
watch([name, all, chosen], () => { error.value = '' })
/** Leaving the page or turning sharing off ends the one time the access key is shown. */
watch(() => node.value.sharing, () => { creating.value = false; created.value = null })

const rangeText = (range: 'all' | string[]) => range === 'all' ? t('settings.vault.access.rangeAll') : names(range)
const open = async () => { name.value = ''; right.value = 'use'; all.value = true; chosen.value = []; error.value = ''; creating.value = true; await nextTick(); nameField.value?.focus() }
const create = async () => {
  if (!name.value.trim()) { error.value = t('settings.vault.access.nameMissing'); return }
  if (node.value.accessKeys.some((key) => key.name.toLowerCase() === name.value.trim().toLowerCase())) { error.value = t('settings.vault.access.nameTaken', { name: name.value.trim() }); return }
  if (!all.value && !chosen.value.length) { error.value = t('settings.vault.access.rangeMissing'); return }
  const token = await createAccessKey({ name: name.value.trim(), right: right.value, keyrings: all.value ? 'all' : keyringIds.value.filter((id) => chosen.value.includes(id)) })
  if (!token) return
  creating.value = false; created.value = { name: name.value.trim(), token }; await nextTick(); createdKey.value?.focus()
}
const revoke = async (id: string) => { const gone = node.value.accessKeys.find((key) => key.id === id)!.name; if (await revokeAccessKey(id)) { revoking.value = null; notify(t('settings.vault.access.revoked', { name: gone })) } }
</script>
