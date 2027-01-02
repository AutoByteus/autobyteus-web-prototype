<template>
  <!-- spend-budgets-937: the monthly budget of each organization, one line each, in the order of Spending. No month on this page: what stands here
       counts from now on for every month that has no budget of its own. One month is Spending's. -->
  <section class="vault-budgets w-full max-w-3xl" data-testid="vault-budgets">
    <VaultConnectionLine v-if="problem" class="mb-5" @open-sharing="emit('open-sharing')" />
    <p v-if="spendFailed" class="text-sm text-gray-600" role="alert">{{ t('spend.budgetsUnavailable') }} <button type="button" class="ml-1" :class="linkButton" @click="readSpend">{{ t('settings.vault.retry') }}</button></p>
    <p v-else-if="!spending" class="text-sm text-gray-500" role="status">{{ t('spend.loadingBudgets') }}</p>
    <p v-else-if="!groups.length" class="text-sm text-gray-500" data-testid="vault-budgets-none">{{ t('spend.noOrganizations') }}</p>
    <table v-else class="w-full table-fixed text-sm">
      <thead>
        <tr :class="tableHead">
          <th scope="col" class="vault-spending-provider vault-spending-wide p-0 pb-2 pr-3 font-medium">{{ t('spend.column.provider') }}</th>
          <th scope="col" class="p-0 pb-2 pr-3 font-medium">{{ t('spend.column.organization') }}</th>
          <th scope="col" class="vault-budgets-amount p-0 pb-2 text-right font-medium">{{ t('spend.column.monthlyBudget') }}</th>
          <th scope="col" class="vault-budgets-amount p-0 pb-2 text-right font-medium">{{ t('spend.form.stop') }}</th>
        </tr>
      </thead>
      <tbody v-for="(group, index) in groups" :key="group.name" class="vault-spending-group" :class="{ 'border-t border-gray-200': index }">
        <!-- Each line says provider and organization to a screen reader, so the names that stand once are for the eyes only -->
        <tr class="vault-spending-narrow" aria-hidden="true"><td colspan="3" class="p-0 pb-0.5 pt-3 font-medium text-gray-900">{{ group.name }}</td></tr>
        <VaultSpendingRow v-for="(row, place) in group.rows" :key="row.spending.id" :keyring="row.keyring" :provider="group.name" :first="!place" :name="row.name" :spending="row.spending" :linked="row.spending.id === linked" />
      </tbody>
    </table>
  </section>
</template>

<script setup lang="ts">
import { useVault } from '~/stores/keyVaultStore'
import { tableHead } from '../styles/settingsStyles'
import VaultConnectionLine from './VaultConnectionLine.vue'
import VaultSpendingRow from './VaultSpendingRow.vue'
import { useOrganizationRows } from './vaultOrganizationRows'
import { linkButton } from './vaultStyles'

const emit = defineEmits<{ (event: 'open-sharing'): void }>()
const { t, problem, spending, spendFailed, readSpend } = useVault()
const { groups, linked } = useOrganizationRows()
</script>

<style scoped>
/* As in VaultSpendingTab: the columns follow the table's own width. */
.vault-budgets { container-type: inline-size; }
.vault-budgets-amount { width: 6.25rem; }
.vault-budgets :deep(.vault-spending-wide) { display: none; }
.vault-spending-group :deep(tr:last-child > td) { padding-bottom: 0.75rem; }
@container (min-width: 42rem) {
  .vault-spending-provider { width: 9rem; }
  .vault-budgets-amount { width: 9rem; }
  .vault-budgets :deep(.vault-spending-wide) { display: table-cell; }
  .vault-budgets .vault-spending-narrow { display: none; }
  .vault-spending-group :deep(tr.vault-spending-first > td) { padding-top: 0.75rem; }
}
</style>
