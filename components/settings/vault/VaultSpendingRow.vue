<template>
  <tr class="align-top" :class="{ 'vault-spending-first': first }" :data-testid="`vault-spending-${keyring}-${spending.label}`">
    <td class="vault-spending-wide break-words p-0 py-2 pr-3 font-medium text-gray-900" aria-hidden="true">{{ first ? provider : '' }}</td>
    <td class="break-words p-0 py-2 pr-3 text-gray-900"><span class="sr-only">{{ `${provider}, ` }}</span>{{ name }}</td>
    <td class="p-0 py-2 text-right tabular-nums text-gray-900">
      <template v-if="earlier">{{ budgetText }}</template>
      <button v-else ref="value" type="button" class="tabular-nums max-lg:-my-3" :class="linkButton" :aria-label="t('spend.edit', { budget: budgetText, label: `${provider} ${name}` })" :aria-expanded="editing ? 'true' : 'false'" data-testid="vault-budget-edit" @click="edit">{{ budgetText }}</button>
    </td>
    <td class="p-0 py-2 text-right tabular-nums text-gray-900">{{ money(spend.spentUsd) }}</td>
    <!-- An earlier month is over: nothing left to spend -->
    <td class="p-0 py-2 text-right tabular-nums text-gray-900" data-testid="vault-budget-left">
      <template v-if="spend.budget && !earlier">{{ money(spend.budget.leftUsd) }}<span v-if="spend.budget.state === 'reached'" class="block text-xs font-medium text-amber-700" data-testid="vault-budget-stopped">{{ t('spend.stopped') }}</span><span v-else-if="spend.budget.stopWhenLeftUsd" class="block text-xs text-gray-500" data-testid="vault-budget-stops">{{ t('spend.stopsAt', { amount: amount(spend.budget.stopWhenLeftUsd) }) }}</span></template>
    </td>
  </tr>
  <tr v-if="editing && !earlier">
    <td class="vault-spending-wide p-0" aria-hidden="true"></td>
    <td colspan="4" class="p-0 pb-4 pt-2">
      <form class="flex flex-wrap items-end gap-3" novalidate data-testid="vault-budget-form" @submit.prevent="save" @keydown.esc.stop="close">
        <!-- The monthly budget, or this month's own. Each choice has its own amounts; a gray amount counts as long as the field is empty. -->
        <fieldset class="w-full">
          <legend class="sr-only">{{ t('spend.form.for') }}</legend>
          <div class="inline-flex rounded-lg bg-gray-100 p-0.5 text-sm font-medium">
            <label v-for="choice in [false, true]" :key="String(choice)" class="flex cursor-pointer items-center whitespace-nowrap rounded-md px-3 py-1 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue-500 max-lg:min-h-10" :class="only === choice ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'" :data-testid="choice ? 'vault-budget-only' : 'vault-budget-every'">
              <input type="radio" class="sr-only" :name="`${noteId}-for`" :checked="only === choice" @change="choose(choice)" />{{ choice ? t('spend.form.onlyMonth', { month: monthName(month, false) }) : t('spend.form.everyMonth') }}
            </label>
          </div>
        </fieldset>
        <label class="block text-xs text-gray-500">{{ t('spend.column.budget') }}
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
          <button type="button" :class="secondaryButton" data-testid="vault-budget-cancel" @click="close">{{ t('settings.vault.cancel') }}</button>
        </div>
        <p v-if="wrong" :id="noteId" class="w-full text-xs text-red-600" role="alert" data-testid="vault-budget-error">{{ wrong === 'ended' ? t('spend.monthEnded', { month: monthName(ended, false) }) : t(wrong === 'amount' ? 'spend.amountInvalid' : 'spend.stopInvalid') }}</p>
      </form>
    </td>
  </tr>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, useId, watch } from 'vue'
import { useSpendFormat } from '~/components/usage/spendFormatting'
import { useVault } from '~/stores/keyVaultStore'
import type { OrganizationSpending } from '~/types/usageFigures'
import { field, linkButton, primaryButton, secondaryButton } from './vaultStyles'

const props = defineProps<{ keyring: string; provider: string; /** The provider's first one: its line has the provider's name. */ first: boolean; name: string; spending: OrganizationSpending; /** The month on the page; an earlier one is only read. */ month: string; /** A link leads to this organization: its budget is open. */ linked: boolean }>()
const { t, busy, setBudget, notify } = useVault()
const { money, amount, month: monthName, readAmount } = useSpendFormat()
const spend = computed(() => props.spending.months.find((entry) => entry.month === props.month) ?? props.spending.months[0]!)
const earlier = computed(() => props.month !== props.spending.months[0]!.month)
const budgetText = computed(() => spend.value.budget ? amount(spend.value.budget.budgetUsd) : t('spend.none'))

const editing = ref(false)
/** This month's own budget is edited, not the monthly one. */
const only = ref(false)
/** What counts while "Only January" is empty. */
const usual = computed(() => only.value ? props.spending.monthlyBudget : null)
const noteId = useId()
const typed = ref('')
const typedStop = ref('')
const wrong = ref<'amount' | 'stop' | 'ended' | null>(null)
const ended = ref('')
const input = ref<HTMLInputElement | null>(null)
const stopInput = ref<HTMLInputElement | null>(null)
const value = ref<HTMLButtonElement | null>(null)
/** The saved amounts of the choice, never what was typed for the other one: what is seen is what Save saves. */
const choose = (month: boolean) => {
  only.value = month
  const saved = month ? props.spending.singleMonthBudget : props.spending.monthlyBudget
  typed.value = saved ? String(saved.budgetUsd) : ''
  typedStop.value = saved && (saved.stopWhenLeftUsd || usual.value?.stopWhenLeftUsd) ? String(saved.stopWhenLeftUsd) : ''
  putAside = ''
  wrong.value = null
}
/** One month's raise must not become every month's by accident: with a monthly budget, this month is chosen first. */
const start = () => choose(Boolean(props.spending.monthlyBudget || props.spending.singleMonthBudget))
/** Without a budget there is nothing to stop at: its amount goes too, and comes back when another budget is typed. */
let putAside = ''
const onBudget = () => {
  wrong.value = null
  if (!typed.value.trim()) { if (typedStop.value) { putAside = typedStop.value; typedStop.value = '' } }
  else if (putAside) { typedStop.value ||= putAside; putAside = '' }
}
const edit = async () => {
  if (editing.value) { input.value?.focus(); return }
  const { linked } = props
  start()
  editing.value = true
  await nextTick()
  input.value?.focus({ preventScroll: linked })
  input.value?.select()
}
const close = async () => { editing.value = false; await nextTick(); value.value?.focus() }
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
  const { month, spending: { singleMonthBudget } } = props
  const everyMonth = !only.value
  const result = await setBudget(props.keyring, props.spending.id, budgetUsd === null ? null : { budgetUsd, stopWhenLeftUsd }, everyMonth ? undefined : month)
  if (result.refused === 'ended') {
    // The page shows the new month now, and the form its amounts.
    start()
    ended.value = month
    wrong.value = 'ended'
    await nextTick()
    input.value?.focus()
  } else if (result.refused) refuse(result.refused)
  else if (result.saved) {
    await close()
    // The line above does not change then, so this says that it is saved.
    if (everyMonth && singleMonthBudget && props.spending.singleMonthBudget) notify(t('spend.savedMonthly', { month: monthName(month, false), budget: amount(singleMonthBudget.budgetUsd) }))
  }
}
watch(() => props.linked, async (linked) => { if (!linked) return; await edit()
  // Only the list scrolls: scrollIntoView would move the page's own bars too on a small screen.
  const panel = input.value?.closest<HTMLElement>('#vault-panel')
  if (panel) panel.scrollTop += input.value!.getBoundingClientRect().top - panel.getBoundingClientRect().top - panel.clientHeight / 2
}, { immediate: true })
</script>
