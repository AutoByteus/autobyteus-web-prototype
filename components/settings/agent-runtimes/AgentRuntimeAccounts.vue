<template>
  <!-- runtime-accounts-redesign-498 (design): all accounts of a runtime, in its Accounts cell, each by the email its program
       reports. One line each, in a grid whose columns are as wide as
       their content: dot | email | Switch or Sign in | trash. So all actions start shortly after the longest email.
       The email of the account in use has the table's green (amber once its sign-in ended); every other one is grey. -->
  <section class="ra-accounts text-sm" :aria-label="t('settings.agentRuntimes.accounts.listLabel', { name })" :data-testid="`runtime-${kind}-accounts`">
    <p v-if="waiting" class="ra-line flex items-center gap-2 text-gray-500" role="status">
      <span class="h-3 w-3 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" aria-hidden="true"></span>{{ t('settings.agentRuntimes.checking') }}
    </p>
    <!-- Never signed in: one thing to do. A window that can't sign in says so instead. -->
    <p v-else-if="!accounts.length" class="ra-line flex items-center" data-testid="account-none">
      <span v-if="signingIn" class="text-gray-500" role="status">{{ t('settings.agentRuntimes.signIn.signingIn') }}</span>
      <button v-else-if="signInHere" type="button" :class="signInButton" :aria-label="`${name}: ${t('settings.agentRuntimes.signIn.notSignedIn')}. ${t('settings.agentRuntimes.signIn.action')}`" data-testid="account-sign-in" @click="start(null)">{{ t('settings.agentRuntimes.signIn.action') }}</button>
      <span v-else class="flex items-center gap-1.5 text-amber-700"><span class="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber-500" aria-hidden="true"></span>{{ t('settings.agentRuntimes.signIn.notSignedIn') }}</span>
    </p>

    <ul v-if="accounts.length" class="ra-list -mx-2">
      <li v-for="account in accounts" :key="account.id" :data-testid="`account-${account.email ?? 'unknown'}`" :data-active="account.active ? 'true' : 'false'"
        :class="removing === account.id ? 'col-span-full px-2' : 'ra-line ra-account rounded-md px-2'">
        <!-- Remove asks first -->
        <div v-if="removing === account.id" class="py-1.5 pl-3" data-testid="account-remove-confirm" @keydown.esc.prevent="cancelRemoving(account)">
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
          <span class="h-1.5 w-1.5 rounded-full" :class="!account.active ? 'bg-gray-400' : account.signedIn ? 'bg-green-600' : 'bg-amber-500'" aria-hidden="true"></span>
          <!-- Colour shows the account in use; a screen reader hears it -->
          <p class="ra-who flex min-w-0 leading-5" :class="!account.active ? 'text-gray-500' : account.signedIn ? 'text-green-700' : 'text-amber-700'">
            <span v-if="account.active" class="sr-only">{{ t('settings.agentRuntimes.accounts.inUse') }}: </span>
            <span class="min-w-0 truncate" :class="{ 'font-medium': account.active }" :title="account.email ?? undefined" data-testid="account-email">{{ account.email ?? t('settings.agentRuntimes.accounts.emailUnknown') }}</span>
            <!-- Only where two accounts have the same email -->
            <span v-if="tellsApart(account)" class="relative flex-shrink-0" data-testid="account-organization"><span class="absolute left-1" aria-hidden="true">·</span>{{ tellsApart(account) }}</span>
          </p>
          <div class="col-start-3 flex items-center whitespace-nowrap pl-4 empty:hidden">
            <template v-if="!account.signedIn">
              <span v-if="signingIn && signIn?.accountId === account.id" class="text-gray-500" role="status">{{ t('settings.agentRuntimes.signIn.signingIn') }}</span>
              <button v-else-if="signInHere" type="button" :class="linkButton" :disabled="signingIn" :aria-label="`${nameOf(account, 'this')}: ${t('settings.agentRuntimes.signIn.notSignedIn')}. ${t('settings.agentRuntimes.signIn.action')}`" data-testid="account-sign-in" @click="start(account.id)">{{ t('settings.agentRuntimes.signIn.action') }}</button>
              <span v-else :class="account.active ? 'text-amber-700' : 'text-gray-500'">{{ t('settings.agentRuntimes.signIn.notSignedIn') }}</span>
            </template>
            <button v-else-if="!account.active" type="button" :class="linkButton" :disabled="busy" :aria-label="t('settings.agentRuntimes.accounts.switchAria', { who: nameOf(account, 'this'), name })" data-testid="account-switch" @click="switchTo(account)">{{ t('settings.agentRuntimes.accounts.switch') }}</button>
          </div>
          <!-- Not on the account in use, nor on the user's own sign-in of the vendor's program -->
          <button v-if="!account.active && !account.own" type="button" :class="trashButton" :disabled="busy" :aria-label="t('settings.agentRuntimes.accounts.removeAria', { who: nameOf(account, 'this') })" :title="t('settings.agentRuntimes.accounts.removeAria', { who: nameOf(account, 'this') })" data-testid="account-remove" :data-account="account.id" @click="startRemoving(account)"><Icon icon="heroicons:trash" class="h-4 w-4" aria-hidden="true" /></button>
        </template>
      </li>
    </ul>

    <!-- What the user's last action did -->
    <div v-if="note" class="break-words py-1 pl-3 text-xs leading-5 text-gray-600" role="status" data-testid="account-note">
      <p v-for="line in noteLines" :key="line">{{ line }}</p>
    </div>

    <!-- Its plus stands under the dots, its text under the emails -->
    <button v-if="accounts.length && signInHere && !signingIn" type="button" :class="addButton" :aria-label="`${t('settings.agentRuntimes.accounts.addAccount')}: ${name}`" data-testid="account-add" @click="start(null)">
      <Icon icon="heroicons:plus-20-solid" class="absolute left-1 h-3.5 w-3.5" aria-hidden="true" />{{ t('settings.agentRuntimes.accounts.addAccount') }}
    </button>
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { agentRuntimeName } from '@autobyteus/agent-presentation-contracts'
import { dangerButton, linkButton, secondaryButton } from '~/components/settings/styles/settingsStyles'
import { canSignInHere, type AgentRuntimeNodeAccess } from './agentRuntimesPresentation'
import {
  clearNote, freshAccount, noteOf, removeAccount, signInOf, startSignIn, switchAccount, waitsForReading,
  type Identity, type RowState, type RuntimeAccount,
} from '~/prototype/runtime-accounts/accountsWorld'

const props = defineProps<{ kind: string; accounts: RuntimeAccount[]; nodeAccess: AgentRuntimeNodeAccess; row: RowState }>()
const emit = defineEmits<{ (event: 'announce', text: string): void }>()
const { t } = useLocalization()
const name = computed(() => agentRuntimeName(props.kind))
const signInHere = computed(() => canSignInHere(props.nodeAccess))
const waiting = computed(() => waitsForReading(props.kind, props.row))
const signIn = computed(() => signInOf(props.kind))
/** A sign-in that ended without one can be started again from the cell too. */
const signingIn = computed(() => signIn.value !== null && signIn.value.state !== 'failed')
const note = computed(() => noteOf(props.kind))
const busy = ref(false)
/** Never signed in: the only thing in the cell, so a button. A finger gets more room than it shows. */
const signInButton = 'relative inline-flex h-7 flex-shrink-0 items-center whitespace-nowrap rounded-md border border-gray-300 bg-white px-2.5 text-sm font-medium text-gray-700 transition-colors after:absolute after:-inset-2 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50'
/** Dark enough to read as a control beside the grey email; red only when pointed at, so Switch stays the line's main action. */
const trashButton = 'col-start-4 ml-1 inline-flex h-7 w-7 items-center justify-center rounded-md text-gray-700 transition-colors max-lg:h-11 max-lg:w-11 hover:bg-red-50 hover:text-red-700 focus:outline-none focus-visible:bg-red-50 focus-visible:text-red-700 focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50'
const addButton = 'ra-line relative -ml-2 inline-flex items-center rounded-md pl-5 pr-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'

/** Two accounts with the same email are told apart by their organization, or by the plan where the program reports none. */
const tellsApart = (who: Identity) => who.email !== null && props.accounts.filter((one) => one.email === who.email).length > 1 ? who.organization ?? who.plan : null
const nameOf = (who: Identity, unknown: 'this' | 'previous') => who.email === null
  ? t(`settings.agentRuntimes.accounts.${unknown}Account`)
  : tellsApart(who) ? `${who.email} (${tellsApart(who)})` : who.email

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

const switchTo = async (account: RuntimeAccount) => {
  busy.value = true
  await switchAccount(props.kind, account.id, props.row)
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
/* The last column takes what is left, so a question or a band can be as wide as the cell. */
.ra-list { display: grid; grid-template-columns: auto minmax(0, max-content) auto auto minmax(0, 1fr); }
.ra-account { display: grid; grid-column: 1 / -1; grid-template-columns: subgrid; align-items: center; }
/* Each part has room for a separator before it. It is cut off at the line's start, so also where the organization wraps. */
.ra-who { margin-left: -0.375rem; clip-path: inset(0 0 0 0.75rem); }
.ra-who > :not(.sr-only) { padding-left: 0.75rem; }
.ra-account:has(:focus-visible) { background-color: theme('colors.gray.50'); }
@media (hover: hover) { .ra-account:hover { background-color: theme('colors.gray.50'); } }

/* Every line has one height: a finger's, or in the table a short one that starts level with the other columns' first line.
   Where the cell is narrow, an organization without room beside its email goes under it, in the same height. */
.ra-line { min-height: 2.75rem; }
.ra-who { flex-wrap: wrap; }
@container agent-runtimes (min-width: 58rem) {
  .ra-who { flex-wrap: nowrap; }
  @media (min-width: 1024px) {
    .ra-accounts { padding-top: 0.25rem; }
    .ra-line { min-height: 1.75rem; }
  }
}
</style>
