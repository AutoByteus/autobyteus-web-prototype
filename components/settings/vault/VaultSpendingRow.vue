<template>
  <tr class="align-top" :class="{ 'vault-spending-first': first }" :data-testid="`vault-${month ? 'spending' : 'budgets'}-${keyring}-${spending.label}`">
    <td class="vault-spending-wide break-words p-0 py-2 pr-3 font-medium text-gray-900" aria-hidden="true">{{ first ? provider : '' }}</td>
    <td class="break-words p-0 py-2 pr-3 text-gray-900"><span class="sr-only">{{ `${provider}, ` }}</span>{{ name }}</td>
    <td class="p-0 py-2 text-right tabular-nums text-gray-900">
      <template v-if="earlier">{{ budgetText }}</template>
      <button v-else ref="value" type="button" class="tabular-nums max-lg:-my-3" :class="linkButton" :aria-label="t(month ? 'spend.edit' : 'spend.editMonthly', { budget: budgetText, label: `${provider} ${name}` })" :aria-expanded="editing ? 'true' : 'false'" data-testid="vault-budget-edit" @click="edit('budget')">{{ budgetText }}</button>
    </td>
    <template v-if="month">
      <td class="p-0 py-2 text-right tabular-nums text-gray-900">{{ money(spend.spentUsd) }}</td>
      <!-- An earlier month is over: nothing left to spend -->
      <td class="p-0 py-2 text-right tabular-nums text-gray-900" data-testid="vault-budget-left">
        <template v-if="spend.budget && !earlier">{{ money(spend.budget.leftUsd) }}<span v-if="spend.budget.state === 'reached'" class="block text-xs font-medium text-amber-700" data-testid="vault-budget-stopped">{{ t('spend.stopped') }}</span><span v-else-if="spend.budget.stopWhenLeftUsd" class="block text-xs text-gray-500" data-testid="vault-budget-stops">{{ t('spend.stopsAt', { amount: amount(spend.budget.stopWhenLeftUsd) }) }}</span></template>
      </td>
    </template>
    <!-- Both amounts can be changed, so both open the form, each with the cursor in its own field. -->
    <td v-else class="p-0 py-2 text-right tabular-nums" data-testid="vault-budget-stops"><button v-if="budget" ref="stopValue" type="button" class="tabular-nums max-lg:-my-3" :class="linkButton" :aria-label="t('spend.editStop', { stop: stopText, label: `${provider} ${name}` })" :aria-expanded="editing ? 'true' : 'false'" data-testid="vault-budget-stop-edit" @click="edit('stop')">{{ stopText }}</button></td>
  </tr>
  <tr v-if="editing && !earlier">
    <td class="vault-spending-wide p-0" aria-hidden="true"></td>
    <td :colspan="month ? 4 : 3" class="p-0 pb-4 pt-2"><VaultBudgetForm ref="form" :keyring="keyring" :spending="spending" :month="month" :linked="linked" :start="opened" @close="close" /></td>
  </tr>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useSpendFormat } from '~/components/usage/spendFormatting'
import type { OrganizationSpending } from '~/types/usageFigures'
import VaultBudgetForm from './VaultBudgetForm.vue'
import { linkButton } from './vaultStyles'

/** An organization's line: in Budgets its monthly budget, in Spending (`month`) one month. */
const props = defineProps<{ keyring: string; provider: string; /** The provider's first one: its line has the provider's name. */ first: boolean; name: string; spending: OrganizationSpending; /** The month on the page; an earlier one is only read. */ month?: string; /** A link leads to this organization: its budget is open. */ linked: boolean }>()
const { t, money, amount } = useSpendFormat()
const spend = computed(() => props.spending.months.find((entry) => entry.month === props.month) ?? props.spending.months[0]!)
const earlier = computed(() => Boolean(props.month) && props.month !== props.spending.months[0]!.month)
const budget = computed(() => props.month ? spend.value.budget : props.spending.monthlyBudget)
const budgetText = computed(() => budget.value ? amount(budget.value.budgetUsd) : t('spend.none'))

const stopText = computed(() => budget.value ? t('spend.left', { amount: amount(budget.value.stopWhenLeftUsd) }) : '')

const editing = ref(false)
/** The amount that was clicked: its field gets the cursor, and it gets the focus back. */
const opened = ref<'budget' | 'stop'>('budget')
const form = ref<InstanceType<typeof VaultBudgetForm> | null>(null)
const value = ref<HTMLButtonElement | null>(null)
const stopValue = ref<HTMLButtonElement | null>(null)
const edit = (which: 'budget' | 'stop') => { opened.value = which; if (editing.value) form.value?.focus(which); else editing.value = true }
const close = async () => { editing.value = false; await nextTick(); ((opened.value === 'stop' && stopValue.value) || value.value)?.focus() }
watch(() => props.linked, (linked) => { if (linked) { opened.value = 'budget'; editing.value = true } }, { immediate: true })
</script>
