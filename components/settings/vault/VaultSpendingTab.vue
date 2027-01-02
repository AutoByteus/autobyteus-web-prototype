<template>
  <!-- spend-budgets-937: one month at a time, one line per key, the keys of a provider together. This month: its budget, which is changed in
       its line, what was spent and what is left. An earlier month: what it cost and its budget then, to read. The provider's name stands once:
       in its own column, or where that does not fit, above its keys. -->
  <section class="vault-spending w-full max-w-3xl" data-testid="vault-spending">
    <VaultConnectionLine v-if="problem" class="mb-5" @open-sharing="emit('open-sharing')" />
    <p v-if="spendFailed" class="text-sm text-gray-600" role="alert">{{ t('spend.unavailable') }} <button type="button" class="ml-1" :class="linkButton" @click="readSpend">{{ t('settings.vault.retry') }}</button></p>
    <p v-else-if="!spending" class="text-sm text-gray-500" role="status">{{ t('spend.loading') }}</p>
    <p v-else-if="!groups.length" class="text-sm text-gray-500" data-testid="vault-spending-none">{{ t('spend.noKeys') }}</p>
    <template v-else>
      <div class="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1">
        <div v-if="spending.months.length > 1" class="relative">
          <select v-model="shown" class="!w-auto appearance-none !pr-9 font-medium" :class="field" :aria-label="t('spend.month')" data-testid="vault-spending-month">
            <option v-for="entry in spending.months" :key="entry.month" :value="entry.month">{{ month(entry.month) }}</option>
          </select>
          <Icon icon="heroicons:chevron-down-20-solid" class="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" aria-hidden="true" />
        </div>
        <p v-else class="text-sm font-medium text-gray-900" data-testid="vault-spending-month">{{ month(shown) }}</p>
        <p v-if="page.countsFrom" class="text-sm text-gray-500" data-testid="vault-spending-since">{{ t('spend.countedFrom', { date: day(page.countsFrom) }) }}</p>
      </div>
      <table class="w-full table-fixed text-sm">
        <thead>
          <tr :class="tableHead">
            <th scope="col" class="vault-spending-provider vault-spending-wide p-0 pb-2 pr-3 font-medium">{{ t('spend.column.provider') }}</th>
            <th scope="col" class="p-0 pb-2 pr-3 font-medium">{{ t('spend.column.key') }}</th>
            <th scope="col" class="vault-spending-budget p-0 pb-2 text-right font-medium">{{ t('spend.column.budget') }}</th>
            <th scope="col" class="vault-spending-amount p-0 pb-2 text-right font-medium">{{ t('spend.column.spent') }}</th>
            <!-- An earlier month has nothing left to spend; its columns keep their places. -->
            <component :is="earlier ? 'td' : 'th'" :scope="earlier ? undefined : 'col'" class="vault-spending-amount p-0 pb-2 text-right font-medium">{{ earlier ? '' : t('spend.column.left') }}</component>
          </tr>
        </thead>
        <tbody v-for="(group, index) in groups" :key="group.name" class="vault-spending-group" :class="{ 'border-t border-gray-200': index }" :data-testid="`vault-spending-group-${group.name}`">
          <!-- Each line says provider and key to a screen reader, so the names that stand once are for the eyes only -->
          <tr class="vault-spending-narrow" aria-hidden="true"><td colspan="4" class="p-0 pb-0.5 pt-3 font-medium text-gray-900">{{ group.name }}</td></tr>
          <VaultSpendingRow v-for="(row, place) in group.rows" :key="row.key.id" :keyring="row.keyring" :provider="group.name" :first="!place" :name="row.name" :vault-key="row.key" :spend="row.spend.current" :month="thisMonth" :earlier="earlier ? row.spend.previousMonths.find((entry) => entry.month === shown) ?? null : null" :linked="row.key.id === linked" />
        </tbody>
      </table>
      <p class="mt-4 text-xs text-gray-500" data-testid="vault-spending-note">{{ note }}</p>
    </template>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import { useSpendFormat } from '~/components/usage/spendFormatting'
import { useVault } from '~/stores/keyVaultStore'
import { hasSpend, vaultOption, type VaultKey } from '~/types/keyVault'
import type { VaultSpending } from '~/types/usageFigures'
import { tableHead } from '../styles/settingsStyles'
import VaultConnectionLine from './VaultConnectionLine.vue'
import VaultSpendingRow from './VaultSpendingRow.vue'
import { field, linkButton } from './vaultStyles'

const emit = defineEmits<{ (event: 'open-sharing'): void }>()
const { problem, rings, keyringName, spending, spendFailed, readSpend } = useVault()
const { t, short, day, month } = useSpendFormat()

const thisMonth = computed(() => spending.value?.months[0]?.month ?? '')
/** The month on the page; it opens with this one. */
const chosen = ref<string | null>(null)
const shown = computed({ get: () => chosen.value ?? thisMonth.value, set: (value) => { chosen.value = value } })
const page = computed(() => spending.value!.months.find((entry) => entry.month === shown.value) ?? spending.value!.months[0]!)
const earlier = computed(() => shown.value !== thisMonth.value)

type KeySpending = VaultSpending['keys'][number]
interface Row { keyring: string; key: VaultKey; name: string; spend: KeySpending }
/** Gemini's keys are of one provider, although the vault keeps them in two places; with keys in both, the key says in which. */
const GEMINI = /^Gemini \((.+)\)$/
/** Every key that can have a budget: the providers by name, a provider's keys as the API keys tab has them. So a key has the same place in every month. */
const groups = computed(() => {
  const found = new Map<string, Row[]>()
  for (const ring of rings.value) {
    const keyring = vaultOption(ring.id)
    if (!keyring || !hasSpend(keyring)) continue
    const name = keyringName(keyring)
    const provider = GEMINI.test(name) ? 'Gemini' : name
    for (const key of ring.keys) {
      const spend = spending.value?.keys.find((entry) => entry.keyId === key.id)
      if (spend) found.set(provider, [...(found.get(provider) ?? []), { keyring, key, name: key.label, spend }])
    }
  }
  return [...found].map(([name, rows]) => ({
    name,
    rows: (new Set(rows.map((row) => row.keyring)).size > 1 ? rows.map((row) => ({ ...row, name: `${row.name} (${GEMINI.exec(keyringName(row.keyring))?.[1]})` })) : rows),
  })).sort((left, right) => left.name.localeCompare(right.name))
})
const note = computed(() => t(page.value.unpricedTokens ? 'spend.notCountedWithTokens' : 'spend.notCounted', { tokens: short(page.value.unpricedTokens) }))

/** A link from a stopped run or a notice names its key: that line opens. */
const route = useRoute()
const linked = computed(() => groups.value.flatMap((group) => group.rows).find((row) => row.keyring === route.query.provider && row.key.label === route.query.key)?.key.id)
/** Once: then the address no longer names the key, so coming back to this tab does not open it again. The provider stays for the tab API keys. */
const router = useRouter()
watch(linked, (id) => { if (id) void router.replace({ path: route.path, query: { ...route.query, key: undefined } }) }, { flush: 'post', immediate: true })
</script>

<style scoped>
/* The columns follow the table's own width, not the window's: beside the settings menu it is narrow too. */
.vault-spending { container-type: inline-size; }
.vault-spending-budget { width: 4.5rem; }
.vault-spending-amount { width: 4.25rem; }
.vault-spending :deep(.vault-spending-wide) { display: none; }
.vault-spending-group :deep(tr:last-child > td) { padding-bottom: 0.75rem; }
@container (min-width: 21rem) {
  .vault-spending-budget { width: 7.5rem; }
  .vault-spending-amount { width: 4.5rem; }
}
@container (min-width: 24rem) {
  .vault-spending-budget { width: 7.5rem; }
  .vault-spending-amount { width: 6rem; }
}
@container (min-width: 42rem) {
  .vault-spending-provider { width: 9rem; }
  .vault-spending-budget { width: 9rem; }
  .vault-spending-amount { width: 8rem; }
  .vault-spending :deep(.vault-spending-wide) { display: table-cell; }
  .vault-spending .vault-spending-narrow { display: none; }
  .vault-spending-group :deep(tr.vault-spending-first > td) { padding-top: 0.75rem; }
}
</style>
