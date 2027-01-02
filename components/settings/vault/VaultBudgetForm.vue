<template>
  <!-- A budget opened in its line: the monthly one (Budgets), or with `month` that month's own (Spending), which says so. Each form leads to the other. -->
  <form class="flex flex-wrap items-end gap-3" novalidate data-testid="vault-budget-form" @submit.prevent="save" @keydown.esc.stop="emit('close')">
    <p v-if="month" class="w-full font-medium text-gray-900" data-testid="vault-budget-title">{{ t('spend.form.title', { month: monthName(month) }) }}</p>
    <label class="block text-xs text-gray-500">{{ t(month ? 'spend.column.budget' : 'spend.column.monthlyBudget') }}
      <span class="relative mt-1 block w-32">
        <span class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-gray-500 max-lg:text-base" aria-hidden="true">$</span>
        <input ref="input" v-model="typed" type="text" inputmode="decimal" autocomplete="off" class="h-9 !py-0 !pl-7 tabular-nums" :class="field" :placeholder="usual ? String(usual.budgetUsd) : t('spend.none')" :aria-describedby="wrong ? noteId : undefined" :aria-invalid="wrong === 'amount'" data-testid="vault-budget-amount" @input="onBudget" />
      </span>
    </label>
    <label class="block text-xs text-gray-500">{{ t('spend.form.stop') }}
      <span class="relative mt-1 block w-32">
        <span class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-gray-500 max-lg:text-base" aria-hidden="true">$</span>
        <input ref="stopInput" v-model="typedStop" type="text" inputmode="decimal" autocomplete="off" class="h-9 !py-0 !pl-7 !pr-12 tabular-nums" :class="field" :placeholder="String(usual?.stopWhenLeftUsd ?? 0)" :aria-describedby="wrong ? noteId : undefined" :aria-invalid="wrong === 'stop'" data-testid="vault-budget-stop" @input="wrong = null" />
        <span class="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-gray-500 max-lg:text-base">{{ t('spend.form.left') }}</span>
      </span>
    </label>
    <div class="flex gap-2">
      <button type="submit" :class="primaryButton" :disabled="busy" data-testid="vault-budget-save">{{ t('settings.vault.save') }}</button>
      <button type="button" :class="secondaryButton" data-testid="vault-budget-cancel" @click="emit('close')">{{ t('settings.vault.cancel') }}</button>
    </div>
    <!-- Like a change of the tab, it adds no step to Back. -->
    <NuxtLink replace :to="{ path: '/settings', query: { section: 'vault', tab: month ? 'budgets' : 'spending', provider: keyring, organization: spending.label } }" class="inline-flex min-h-9 items-center" :class="linkButton" data-testid="vault-budget-other">{{ other }}</NuxtLink>
    <p v-if="wrong" :id="noteId" class="w-full text-xs text-red-600" role="alert" data-testid="vault-budget-error">{{ wrong === 'ended' ? t('spend.monthEnded', { month: monthName(ended) }) : t(wrong === 'amount' ? 'spend.amountInvalid' : 'spend.stopInvalid') }}</p>
  </form>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref, useId } from 'vue'
import { useSpendFormat } from '~/components/usage/spendFormatting'
import { useVault } from '~/stores/keyVaultStore'
import type { OrganizationSpending } from '~/types/usageFigures'
import { field, linkButton, primaryButton, secondaryButton } from './vaultStyles'

const props = defineProps<{ keyring: string; spending: OrganizationSpending; /** This month's own budget is edited; without it the monthly one. */ month?: string; /** A link led here: the line comes into view. */ linked: boolean }>()
const emit = defineEmits<{ (event: 'close'): void }>()
const { t, busy, setBudget, notify } = useVault()
const { amount, month: monthName, readAmount } = useSpendFormat()

/** What counts while the month's own is empty: gray in the fields. */
const usual = computed(() => props.month ? props.spending.monthlyBudget : null)
const other = computed(() => {
  const { month, spending: { monthlyBudget, singleMonthBudget } } = props
  if (month) return t('spend.form.monthly', { budget: monthlyBudget ? amount(monthlyBudget.budgetUsd) : t('spend.none') })
  return singleMonthBudget ? t('spend.form.thisMonthHas', { budget: amount(singleMonthBudget.budgetUsd) }) : t('spend.form.thisMonth')
})
const noteId = useId()
const typed = ref('')
const typedStop = ref('')
const wrong = ref<'amount' | 'stop' | 'ended' | null>(null)
const ended = ref('')
const input = ref<HTMLInputElement | null>(null)
const stopInput = ref<HTMLInputElement | null>(null)
/** Without a budget there is nothing to stop at: its amount goes too, and comes back when another budget is typed. */
let putAside = ''
const start = () => {
  const saved = props.month ? props.spending.singleMonthBudget : props.spending.monthlyBudget
  typed.value = saved ? String(saved.budgetUsd) : ''
  typedStop.value = saved && (saved.stopWhenLeftUsd || usual.value?.stopWhenLeftUsd) ? String(saved.stopWhenLeftUsd) : ''
  putAside = ''
  wrong.value = null
}
start()
const onBudget = () => {
  wrong.value = null
  if (!typed.value.trim()) { if (typedStop.value) { putAside = typedStop.value; typedStop.value = '' } }
  else if (putAside) { typedStop.value ||= putAside; putAside = '' }
}
const refuse = (which: 'amount' | 'stop') => { wrong.value = which; (which === 'amount' ? input : stopInput).value?.focus() }
/** No monthly budget is no limit; no budget of its own gives the month the monthly one. */
const save = async () => {
  const written = typed.value.trim() ? readAmount(typed.value) : null
  if (typed.value.trim() && !written) return refuse('amount')
  const stop = typedStop.value.trim() ? readAmount(typedStop.value) : null
  if (typedStop.value.trim() && stop === null) return refuse('stop')
  const budgetUsd = written ?? (stop === null ? null : usual.value?.budgetUsd ?? null)
  const stopWhenLeftUsd = stop ?? usual.value?.stopWhenLeftUsd ?? 0
  if (budgetUsd === null ? stop : stopWhenLeftUsd >= budgetUsd) return refuse('stop')
  const { month } = props
  const result = await setBudget(props.keyring, props.spending.id, budgetUsd === null ? null : { budgetUsd, stopWhenLeftUsd }, month)
  if (result.refused === 'ended') {
    // The page shows the new month now, and the form its amounts.
    start()
    ended.value = month!
    wrong.value = 'ended'
    await nextTick()
    input.value?.focus()
  } else if (result.refused) refuse(result.refused)
  else if (result.saved) {
    emit('close')
    // The new amount does not count now: this month has its own.
    const own = props.spending.singleMonthBudget
    if (!month && own) notify(t('spend.savedMonthly', { month: monthName(props.spending.months[0]!.month), budget: amount(own.budgetUsd) }))
  }
}
const focus = () => input.value?.focus()
onMounted(() => {
  input.value?.focus({ preventScroll: props.linked })
  input.value?.select()
  // Only the list scrolls: scrollIntoView would move the page's own bars too on a small screen.
  const panel = props.linked ? input.value?.closest<HTMLElement>('#vault-panel') : null
  if (panel) panel.scrollTop += input.value!.getBoundingClientRect().top - panel.getBoundingClientRect().top - panel.clientHeight / 2
})
defineExpose({ focus })
</script>
