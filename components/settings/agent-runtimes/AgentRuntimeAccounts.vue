<template>
  <!-- runtime-accounts-redesign-498 (design): all accounts of a runtime, in its Accounts cell, each by the email its program
       reports. Everything about an account starts at the cell's left edge: dot, email, plan, then what can be done.
       The account in use has the table's green (amber once its sign-in ended); every other one is grey. -->
  <section class="text-sm" :aria-label="t('settings.agentRuntimes.accounts.listLabel', { name })" :data-testid="`runtime-${kind}-accounts`">
    <p v-if="waiting" class="ra-line flex items-center gap-2 text-gray-500" role="status">
      <span class="h-3 w-3 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" aria-hidden="true"></span>{{ t('settings.agentRuntimes.checking') }}
    </p>
    <!-- Never signed in: one thing to do. A window that can't sign in says so instead. -->
    <p v-else-if="!accounts.length" class="ra-line flex items-center" data-testid="account-none">
      <span v-if="signingIn" class="text-gray-500" role="status">{{ t('settings.agentRuntimes.signIn.signingIn') }}</span>
      <button v-else-if="signInHere" type="button" :class="smallButton" :aria-label="`${name}: ${t('settings.agentRuntimes.signIn.notSignedIn')}. ${t('settings.agentRuntimes.signIn.action')}`" data-testid="account-sign-in" @click="start(null)">{{ t('settings.agentRuntimes.signIn.action') }}</button>
      <span v-else class="flex items-center gap-1.5 text-amber-700"><span class="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber-500" aria-hidden="true"></span>{{ t('settings.agentRuntimes.signIn.notSignedIn') }}</span>
    </p>

    <ul v-if="accounts.length" class="space-y-2">
      <li v-for="account in accounts" :key="account.id" :data-testid="`account-${account.email ?? 'unknown'}`" :data-active="account.active ? 'true' : 'false'">
        <!-- Remove asks first -->
        <div v-if="removing === account.id" class="py-1.5" data-testid="account-remove-confirm" @keydown.esc.prevent="cancelRemoving(account)">
          <p class="break-words text-gray-900">{{ t('settings.agentRuntimes.accounts.removeQuestion', { who: nameOf(account, 'this') }) }}</p>
          <p class="mt-0.5 text-gray-600">{{ t('settings.agentRuntimes.accounts.removeNote', { name }) }}</p>
          <p class="text-gray-600">{{ t('settings.agentRuntimes.accounts.removeKeeps') }}</p>
          <p v-if="removeRefused" class="mt-1 text-red-700" role="alert" data-testid="account-refusal">{{ t('settings.agentRuntimes.accounts.removeWorking') }}</p>
          <div class="mt-2 flex gap-2">
            <button type="button" :class="dangerButton" :disabled="busy" data-testid="account-remove-yes" @click="remove(account)">{{ t('settings.agentRuntimes.accounts.remove') }}</button>
            <button type="button" :class="secondaryButton" :disabled="busy" @click="cancelRemoving(account)">{{ t('settings.agentRuntimes.signIn.cancel') }}</button>
          </div>
        </div>

        <template v-else>
          <!-- Colour shows the account in use; a screen reader hears it -->
          <div class="ra-line flex flex-wrap items-center gap-x-2 gap-y-1 pl-3">
            <span class="relative flex min-w-0 max-w-full items-center" :class="!account.active ? 'text-gray-500' : account.signedIn ? 'font-medium text-green-700' : 'font-medium text-amber-700'">
              <span class="absolute -left-3 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full" :class="!account.active ? 'bg-gray-400' : account.signedIn ? 'bg-green-600' : 'bg-amber-500'" aria-hidden="true"></span>
              <span v-if="account.active" class="sr-only">{{ t('settings.agentRuntimes.accounts.inUse') }}: </span>
              <span class="min-w-0 truncate" :title="account.email ?? undefined" data-testid="account-email">{{ account.email ?? t('settings.agentRuntimes.accounts.emailUnknown') }}</span>
            </span>
            <span v-if="planOf(account)" class="text-gray-500" data-testid="account-plan">{{ planOf(account) }}</span>
            <!-- What can be done stays together, also when it moves to the next line under the email -->
            <span v-if="!account.active || !account.signedIn" class="inline-flex items-center gap-x-2">
              <template v-if="!account.signedIn">
                <span v-if="signingIn && signIn?.accountId === account.id" class="text-gray-500" role="status">{{ t('settings.agentRuntimes.signIn.signingIn') }}</span>
                <button v-else-if="signInHere" type="button" :class="smallButton" :disabled="signingIn" :aria-label="`${nameOf(account, 'this')}: ${t('settings.agentRuntimes.signIn.notSignedIn')}. ${t('settings.agentRuntimes.signIn.action')}`" data-testid="account-sign-in" @click="start(account.id)">{{ t('settings.agentRuntimes.signIn.action') }}</button>
                <span v-else :class="account.active ? 'text-amber-700' : 'text-gray-500'">{{ t('settings.agentRuntimes.signIn.notSignedIn') }}</span>
              </template>
              <button v-else-if="!account.active" type="button" :class="smallButton" :disabled="busy" :aria-label="t('settings.agentRuntimes.accounts.useAria', { who: nameOf(account, 'this'), name })" data-testid="account-use" @click="use(account)">{{ t('settings.agentRuntimes.accounts.use') }}</button>
              <!-- Not on the account in use, nor on the user's own sign-in of the vendor's program -->
              <button v-if="!account.active && !account.own" type="button" class="relative rounded px-1 text-sm text-gray-500 after:absolute after:-inset-y-2 after:inset-x-0 hover:text-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50" :disabled="busy" :aria-label="`${t('settings.agentRuntimes.accounts.remove')}: ${nameOf(account, 'this')}`" data-testid="account-remove" :data-account="account.id" @click="startRemoving(account)">{{ t('settings.agentRuntimes.accounts.remove') }}</button>
            </span>
          </div>
          <div v-if="account.signedIn" class="-mt-1 pl-3 text-xs leading-5 text-gray-500" data-testid="account-usage">
            <p v-if="account.usage.state === 'unknown'">{{ t('settings.agentRuntimes.accounts.usageUnknown') }}</p>
            <p v-for="limit in account.usage.limits" v-else :key="limit.name">
              <span class="whitespace-nowrap">{{ limit.name }} <span :class="remainingClass(limit.remainingPercent)">{{ limit.remainingPercent === null
                ? t('settings.modelRouting.runtimesNow.limits.remainingNotReported')
                : t('settings.modelRouting.runtimesNow.limits.remaining', { percent: limit.remainingPercent }) }}</span></span>{{ ' ' }}
              <span v-if="limit.resetsAt" class="whitespace-nowrap">· {{ t('settings.modelRouting.runtimesNow.limits.resets', { time: localTime(limit.resetsAt, locale) }) }}</span>
            </p>
          </div>
        </template>
      </li>
    </ul>

    <!-- What the user's last action did -->
    <div v-if="note" class="mt-1.5 flex items-start gap-1.5 text-xs leading-5 text-gray-600" role="status" data-testid="account-note">
      <Icon icon="heroicons:information-circle-20-solid" class="mt-0.5 h-4 w-4 flex-shrink-0 text-gray-400" aria-hidden="true" />
      <div class="min-w-0 break-words"><p v-for="line in noteLines" :key="line">{{ line }}</p></div>
    </div>

    <button v-if="accounts.length && signInHere && !signingIn" type="button" :class="addButton" :aria-label="`${t('settings.agentRuntimes.accounts.addAccount')}: ${name}`" data-testid="account-add" @click="start(null)">
      <Icon icon="heroicons:plus-20-solid" class="h-4 w-4" aria-hidden="true" />{{ t('settings.agentRuntimes.accounts.addAccount') }}
    </button>
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { agentRuntimeName } from '@autobyteus/agent-presentation-contracts'
import { dangerButton, secondaryButton } from '~/components/settings/styles/settingsStyles'
import { localTime } from '~/components/settings/model-routing/availableAgentRuntimesPresentation'
import { canSignInHere, type AgentRuntimeNodeAccess } from './agentRuntimesPresentation'
import {
  clearNote, freshAccount, noteOf, removeAccount, signInOf, startSignIn, useAccount, waitsForReading,
  type Identity, type RowState, type RuntimeAccount,
} from '~/prototype/runtime-accounts/accountsWorld'

const props = defineProps<{ kind: string; accounts: RuntimeAccount[]; nodeAccess: AgentRuntimeNodeAccess; row: RowState }>()
const emit = defineEmits<{ (event: 'announce', text: string): void }>()
const { t, resolvedLocale } = useLocalization()
const locale = computed(() => String(resolvedLocale.value || 'en'))
const name = computed(() => agentRuntimeName(props.kind))
const signInHere = computed(() => canSignInHere(props.nodeAccess))
const waiting = computed(() => waitsForReading(props.kind, props.row))
const signIn = computed(() => signInOf(props.kind))
/** A sign-in that ended without one can be started again from the cell too. */
const signingIn = computed(() => signIn.value !== null && signIn.value.state !== 'failed')
const note = computed(() => noteOf(props.kind))
const busy = ref(false)
/** Sign in and Use: the table's white button, low enough for the line of an email. A finger gets more room than it shows. */
const smallButton = 'relative inline-flex h-7 flex-shrink-0 items-center whitespace-nowrap rounded-md border border-gray-300 bg-white px-2.5 text-sm font-medium text-gray-700 transition-colors after:absolute after:-inset-2 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50'
const addButton = 'mt-0.5 inline-flex items-center gap-1 rounded-md -ml-1.5 px-1.5 py-1 max-lg:min-h-11 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'

/** Two accounts with one email are told apart by their organization. */
const sharesEmail = (who: Identity) => props.accounts.filter((one) => one.email !== null && one.email === who.email).length > 1
const nameOf = (who: Identity, unknown: 'this' | 'previous') => who.email === null
  ? t(`settings.agentRuntimes.accounts.${unknown}Account`)
  : sharesEmail(who) && who.organization ? `${who.email} (${who.organization})` : who.email
const planOf = (account: RuntimeAccount) => [account.plan, sharesEmail(account) ? account.organization : null].filter(Boolean).join(' · ')
const remainingClass = (percent: number | null) =>
  percent !== null && percent <= 0 ? 'font-medium text-red-700' : percent !== null && percent < 20 ? 'text-amber-700' : ''

const noteLines = computed(() => {
  const now = note.value
  if (!now) return []
  if (now.kind !== 'switched') return [t(`settings.agentRuntimes.accounts.note.${now.kind}`, { who: nameOf(now.who, 'this') })]
  const from = nameOf(now.from, 'previous')
  return [
    t('settings.agentRuntimes.accounts.note.switched', { who: nameOf(now.to, 'this') }),
    now.working ? t('settings.agentRuntimes.accounts.note.working', { who: from }) : '',
    props.kind === 'claude_agent_sdk' ? t('settings.agentRuntimes.accounts.note.mcp', { who: from }) : '',
  ].filter(Boolean)
})

const use = async (account: RuntimeAccount) => {
  busy.value = true
  await useAccount(props.kind, account.id, props.row)
  busy.value = false
  emit('announce', '')
}
const start = (accountId: string | null) => {
  removing.value = null
  startSignIn(props.kind, accountId)
}
watch(signIn, (now, before) => {
  const fresh = props.accounts.find((one) => one.id === freshAccount(props.kind))
  if (before && !now && fresh) emit('announce', t('settings.agentRuntimes.accounts.announceSignedIn', { who: nameOf(fresh, 'this') }))
})

const removing = ref<string | null>(null)
const removeRefused = ref(false)
/** Focus moves into the confirmation, and back to the account's Remove when it is cancelled. */
const focusOn = async (selector: string) => { await nextTick(); document.querySelector<HTMLElement>(`[data-testid="runtime-${props.kind}-accounts"] ${selector}`)?.focus() }
const startRemoving = (account: RuntimeAccount) => { clearNote(props.kind); removeRefused.value = false; removing.value = account.id; void focusOn('[data-testid="account-remove-yes"]') }
const cancelRemoving = (account: RuntimeAccount) => { removing.value = null; void focusOn(`[data-testid="account-remove"][data-account="${account.id}"]`) }
const remove = async (account: RuntimeAccount) => {
  const who = nameOf(account, 'this')
  busy.value = true
  const removed = await removeAccount(props.kind, account.id, props.row)
  busy.value = false
  removeRefused.value = !removed
  if (!removed) return
  removing.value = null
  emit('announce', t('settings.agentRuntimes.accounts.removed', { who }))
}
</script>

<style scoped>
/* As high as the other columns' first line. */
.ra-line { min-height: 2.25rem; padding-top: 0.25rem; padding-bottom: 0.25rem; }
</style>
