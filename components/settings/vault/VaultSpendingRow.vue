<template>
  <tr class="align-top" :class="{ 'vault-spending-first': first }" :data-testid="`vault-spending-${keyring}-${vaultKey.label}`">
    <td class="vault-spending-wide break-words p-0 py-2 pr-3 font-medium text-gray-900" aria-hidden="true">{{ first ? provider : '' }}</td>
    <td class="break-words p-0 py-2 pr-3 text-gray-900"><span class="sr-only">{{ `${provider}, ` }}</span>{{ name }}</td>
    <template v-if="earlier">
      <td class="p-0 py-2 text-right tabular-nums text-gray-900">{{ earlier.budgetUsd === null ? t('spend.none') : amount(earlier.budgetUsd) }}</td>
      <td class="p-0 py-2 text-right tabular-nums text-gray-900">{{ money(earlier.spentUsd) }}</td>
      <td></td>
    </template>
    <template v-else>
      <td class="p-0 py-2 text-right">
        <button ref="value" type="button" class="tabular-nums max-lg:-my-3" :class="linkButton" :aria-label="t('spend.edit', { budget: shown, label: `${provider} ${name}` })" :aria-expanded="editing ? 'true' : 'false'" data-testid="vault-budget-edit" @click="edit">{{ shown }}</button>
        <span v-if="carried" class="block text-xs text-gray-500" data-testid="vault-budget-carried">{{ t('spend.sameAs', { month: monthName(carried, false) }) }}</span>
      </td>
      <td class="p-0 py-2 text-right tabular-nums text-gray-900">{{ money(spend.spentUsd) }}</td>
      <td class="p-0 py-2 text-right tabular-nums text-gray-900" data-testid="vault-budget-left">
        <template v-if="spend.budget">{{ money(spend.leftUsd!) }}<span v-if="spend.state === 'reached'" class="block text-xs font-medium text-amber-700" data-testid="vault-budget-stopped">{{ t('spend.stopped') }}</span><span v-else-if="spend.budget.stopWhenLeftUsd" class="block text-xs text-gray-500" data-testid="vault-budget-stops">{{ t('spend.stopsAt', { amount: amount(spend.budget.stopWhenLeftUsd) }) }}</span></template>
      </td>
    </template>
  </tr>
  <tr v-if="editing && !earlier">
    <td class="vault-spending-wide p-0" aria-hidden="true"></td>
    <td colspan="4" class="p-0 pb-4 pt-2">
      <form class="flex flex-wrap items-end gap-3" novalidate data-testid="vault-budget-form" @submit.prevent="save" @keydown.esc.stop="close">
        <label class="block text-xs text-gray-500">{{ t('spend.form.budget', { month: monthName(month, false) }) }}
          <span class="relative mt-1 block w-32">
            <span class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-gray-500 max-lg:text-base" aria-hidden="true">$</span>
            <input ref="input" v-model="typed" type="text" inputmode="decimal" autocomplete="off" class="h-9 !py-0 !pl-7 tabular-nums" :class="field" :placeholder="t('spend.none')" :aria-describedby="wrong ? noteId : undefined" :aria-invalid="wrong === 'amount'" data-testid="vault-budget-amount" @input="wrong = null" />
          </span>
        </label>
        <label class="block text-xs text-gray-500">{{ t('spend.form.stop') }}
          <span class="relative mt-1 block w-32">
            <span class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-gray-500 max-lg:text-base" aria-hidden="true">$</span>
            <input ref="stopInput" v-model="typedStop" type="text" inputmode="decimal" autocomplete="off" class="h-9 !py-0 !pl-7 !pr-12 tabular-nums" :class="field" placeholder="0" :aria-describedby="wrong ? noteId : undefined" :aria-invalid="wrong === 'stop'" data-testid="vault-budget-stop" @input="wrong = null" />
            <span class="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-gray-500 max-lg:text-base">{{ t('spend.form.left') }}</span>
          </span>
        </label>
        <div class="flex gap-2">
          <button type="submit" :class="primaryButton" :disabled="busy" data-testid="vault-budget-save">{{ t('settings.vault.save') }}</button>
          <button type="button" :class="secondaryButton" data-testid="vault-budget-cancel" @click="close">{{ t('settings.vault.cancel') }}</button>
        </div>
        <p v-if="wrong" :id="noteId" class="w-full text-xs text-red-600" role="alert" data-testid="vault-budget-error">{{ t(wrong === 'amount' ? 'spend.amountInvalid' : 'spend.stopInvalid') }}</p>
      </form>
    </td>
  </tr>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, useId, watch } from 'vue'
import { useSpendFormat } from '~/components/usage/spendFormatting'
import { useVault } from '~/stores/keyVaultStore'
import type { VaultKey } from '~/types/keyVault'
import type { KeySpend, VaultSpending } from '~/types/usageFigures'
import { field, linkButton, primaryButton, secondaryButton } from './vaultStyles'

const props = defineProps<{ keyring: string; provider: string; /** The provider's first key: its line has the provider's name. */ first: boolean; name: string; vaultKey: VaultKey; /** This month. */ spend: KeySpend; /** This month's name, `2027-01`. */ month: string; /** The earlier month on the page, which is only read; null: this month. */ earlier: VaultSpending['keys'][number]['previousMonths'][number] | null; /** A link leads to this key: its budget is open. */ linked: boolean }>()
const { t, busy, setBudget } = useVault()
const { money, amount, month: monthName, readAmount } = useSpendFormat()
const shown = computed(() => props.spend.budget ? amount(props.spend.budget.amountUsd) : t('spend.none'))
/** Nothing was set this month, so the budget is the one of the month before. */
const carried = computed(() => {
  const { budget } = props.spend
  if (!budget || budget.setInMonth >= props.month) return null
  const [year, number] = props.month.split('-').map(Number)
  return new Date(Date.UTC(year!, number! - 2)).toISOString().slice(0, 7)
})

const editing = ref(false)
const noteId = useId()
const typed = ref('')
const typedStop = ref('')
const wrong = ref<'amount' | 'stop' | null>(null)
const input = ref<HTMLInputElement | null>(null)
const stopInput = ref<HTMLInputElement | null>(null)
const value = ref<HTMLButtonElement | null>(null)
const edit = async () => {
  if (editing.value) { input.value?.focus(); return }
  const { linked, spend: { budget } } = props
  typed.value = budget ? String(budget.amountUsd) : ''
  typedStop.value = budget?.stopWhenLeftUsd ? String(budget.stopWhenLeftUsd) : ''
  wrong.value = null
  editing.value = true
  await nextTick()
  input.value?.focus({ preventScroll: linked })
  input.value?.select()
}
const close = async () => { editing.value = false; await nextTick(); value.value?.focus() }
const refuse = (which: 'amount' | 'stop') => { wrong.value = which; (which === 'amount' ? input : stopInput).value?.focus() }
/** No budget is no limit; no amount for the stop is $0. */
const save = async () => {
  const budget = typed.value.trim() ? readAmount(typed.value) : null
  if (typed.value.trim() && !budget) return refuse('amount')
  const stop = typedStop.value.trim() ? readAmount(typedStop.value) : 0
  if (stop === null || (budget !== null && stop >= budget)) return refuse('stop')
  const result = await setBudget(props.keyring, props.vaultKey.id, budget, budget === null ? 0 : stop)
  if (result.refused) refuse(result.refused)
  else if (result.saved) await close()
}
watch(() => props.linked, async (linked) => { if (!linked) return; await edit()
  // Only the list scrolls: scrollIntoView would move the page's own bars too on a small screen.
  const panel = input.value?.closest<HTMLElement>('#vault-panel')
  if (panel) panel.scrollTop += input.value!.getBoundingClientRect().top - panel.getBoundingClientRect().top - panel.clientHeight / 2
}, { immediate: true })
</script>
