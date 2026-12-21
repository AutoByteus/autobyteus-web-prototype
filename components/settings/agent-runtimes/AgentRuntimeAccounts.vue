<template>
  <!-- runtime-accounts-redesign-498 (design): the accounts of a runtime, always shown, each by the email its program reports. The
       checked one is in use; clicking another one uses it. A runtime nobody signed in to has one thing to do: Sign in. -->
  <section class="runtime-accounts" :aria-label="t('settings.agentRuntimes.accounts.listLabel', { name })" :data-testid="`runtime-${kind}-accounts`">
    <p v-if="waiting" class="flex min-h-10 items-center gap-2 text-sm text-gray-500" role="status">
      <span class="h-3 w-3 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" aria-hidden="true"></span>{{ t('settings.agentRuntimes.checking') }}
    </p>
    <div v-else-if="!accounts.length && !signIn" class="flex min-h-10 flex-wrap items-center gap-x-4 gap-y-2 text-sm" data-testid="account-none">
      <p class="font-medium text-amber-700">{{ t('settings.agentRuntimes.signIn.notSignedIn') }}</p>
      <button v-if="signInHere" type="button" :class="primaryButton" :aria-label="`${t('settings.agentRuntimes.signIn.action')}: ${name}`" data-testid="account-sign-in" @click="start(null)">{{ t('settings.agentRuntimes.signIn.action') }}</button>
    </div>

    <ul v-if="accounts.length" class="-mx-2">
      <li v-for="account in accounts" :key="account.id" class="account" :class="{ 'account--choosable': choosable(account), 'account--fresh': freshAccount(kind) === account.id }" :data-testid="`account-${account.email ?? 'unknown'}`" :data-active="account.active ? 'true' : 'false'">
        <div v-if="removing === account.id" class="account-wide py-1 text-sm" data-testid="account-remove-confirm" @keydown.esc.prevent="cancelRemoving">
          <p class="font-medium text-gray-900">{{ t('settings.agentRuntimes.accounts.removeQuestion', { who: nameOf(account, 'this') }) }}</p>
          <p class="mt-0.5 text-gray-600">{{ t('settings.agentRuntimes.accounts.removeNote', { name }) }}</p>
          <p v-if="account.own" class="text-gray-600">{{ t('settings.agentRuntimes.accounts.removeOwnNote', { name }) }}</p>
          <p v-if="removeRefused" class="mt-1 text-red-700" role="alert" data-testid="account-refusal">{{ t('settings.agentRuntimes.accounts.removeWorking') }}</p>
          <div class="mt-2.5 flex gap-2">
            <button type="button" :class="dangerButton" :disabled="busy" data-testid="account-remove-yes" @click="remove(account)">{{ t('settings.agentRuntimes.accounts.remove') }}</button>
            <button type="button" :class="secondaryButton" :disabled="busy" @click="cancelRemoving">{{ t('settings.agentRuntimes.signIn.cancel') }}</button>
          </div>
        </div>
        <template v-else>
          <!-- The whole line chooses the account -->
          <button v-if="choosable(account)" type="button" class="absolute inset-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" :disabled="busy" :aria-label="t('settings.agentRuntimes.accounts.useAria', { who: nameOf(account, 'this'), name })" data-testid="account-use" @click="use(account)"></button>

          <span class="account-mark" aria-hidden="true">
            <Icon v-if="account.active && !account.signedIn" icon="heroicons:exclamation-circle-20-solid" class="h-5 w-5 text-amber-500" />
            <Icon v-else-if="account.active" icon="heroicons:check-circle-20-solid" class="h-5 w-5 text-green-600" />
            <span v-else class="account-circle" :class="{ 'opacity-50': !account.signedIn }"></span>
          </span>
          <p class="account-who" :class="account.active ? 'font-semibold text-gray-900' : 'text-gray-700'">{{ account.email ?? t('settings.agentRuntimes.accounts.emailUnknown') }}</p>
          <p class="account-plan">{{ [account.plan, sharesEmail(account) ? account.organization : null].filter(Boolean).join(' · ') }}</p>
          <p class="account-use">
            <span v-if="account.active" class="inline-flex whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium" :class="account.signedIn ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'" data-testid="account-in-use">{{ t('settings.agentRuntimes.accounts.inUse') }}</span>
            <span v-else-if="choosable(account)" class="account-hint" aria-hidden="true">{{ t('settings.agentRuntimes.accounts.use') }}</span>
          </p>
          <div class="account-usage" data-testid="account-usage">
            <template v-if="!account.signedIn">
              <span class="font-medium text-amber-700">{{ t('settings.agentRuntimes.accounts.signedOut') }}</span>
              <button v-if="signInHere && !signIn" type="button" :class="[account.active ? primaryButton : secondaryButton, 'relative']" :aria-label="`${t('settings.agentRuntimes.signIn.action')}: ${nameOf(account, 'this')}`" data-testid="account-sign-in" @click="start(account.id)">{{ t('settings.agentRuntimes.signIn.action') }}</button>
            </template>
            <span v-else-if="account.usage.state === 'unknown'" class="text-gray-500">{{ t('settings.agentRuntimes.accounts.usageUnknown') }}</span>
            <!-- A limit keeps its words together; the reset time is said when little is left, and on hover otherwise -->
            <span v-for="limit in account.signedIn ? account.usage.limits : []" :key="limit.name" class="account-limit" :title="resetOf(limit)">
              {{ limit.name }} <span :class="remainingClass(limit.remainingPercent)">{{ limit.remainingPercent === null ? t('settings.modelRouting.runtimesNow.limits.remainingNotReported') : t('settings.modelRouting.runtimesNow.limits.remaining', { percent: limit.remainingPercent }) }}</span><template v-if="isLow(limit) && limit.resetsAt">, {{ resetOf(limit) }}</template>
            </span>
          </div>
          <div class="account-menu">
            <RowMenu v-if="!account.active" :label="t('settings.agentRuntimes.accounts.more', { who: nameOf(account, 'this') })" testid="account" :items="[{ id: 'remove', label: t('settings.agentRuntimes.accounts.removeAction'), danger: true, run: () => startRemoving(account) }]" />
          </div>
        </template>
      </li>
    </ul>

    <AgentRuntimeSignIn v-if="signIn" class="my-2" :kind="kind" :name="name" :sign-in="signIn" :row="row" :on-node="nodeAccess !== 'own'" />

    <div v-if="note" class="flex items-start gap-3 py-1.5 text-sm text-gray-700" role="status" data-testid="account-note">
      <Icon icon="heroicons:information-circle-20-solid" class="mt-0.5 h-5 w-5 flex-shrink-0 text-gray-400" aria-hidden="true" />
      <div class="min-w-0"><p v-for="line in noteLines" :key="line">{{ line }}</p></div>
    </div>

    <button v-if="accounts.length && signInHere && !signIn" type="button" class="account-add" :aria-label="`${t('settings.agentRuntimes.accounts.addAccount')}: ${name}`" data-testid="account-add" @click="start(null)">
      <Icon icon="heroicons:plus-20-solid" class="h-5 w-5" aria-hidden="true" />{{ t('settings.agentRuntimes.accounts.addAccount') }}
    </button>
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { agentRuntimeName } from '@autobyteus/agent-presentation-contracts'
import RowMenu from '~/components/settings/sharedFolders/RowMenu.vue'
import { dangerButton, primaryButton, secondaryButton } from '~/components/settings/styles/settingsStyles'
import { localTime } from '~/components/settings/model-routing/availableAgentRuntimesPresentation'
import AgentRuntimeSignIn from './AgentRuntimeSignIn.vue'
import { canSignInHere, type AgentRuntimeNodeAccess } from './agentRuntimesPresentation'
import {
  clearNote, freshAccount, noteOf, removeAccount, signInOf, startSignIn, useAccount, waitsForReading,
  type Identity, type RowState, type RuntimeAccount, type UsageLimit,
} from '~/prototype/runtime-accounts/accountsWorld'
import { openVendorPage } from '~/prototype/runtime-accounts/signInScript'

const props = defineProps<{ kind: string; accounts: RuntimeAccount[]; nodeAccess: AgentRuntimeNodeAccess; row: RowState }>()
const emit = defineEmits<{ (event: 'announce', text: string): void }>()
const { t, resolvedLocale } = useLocalization()
const locale = computed(() => String(resolvedLocale.value || 'en'))
const name = computed(() => agentRuntimeName(props.kind))
const signInHere = computed(() => canSignInHere(props.nodeAccess))
const waiting = computed(() => waitsForReading(props.kind, props.row))
const signIn = computed(() => signInOf(props.kind))
const note = computed(() => noteOf(props.kind))
const busy = ref(false)

/** Two accounts with one email are told apart by their organization. */
const sharesEmail = (who: Identity) => props.accounts.filter((one) => one.email !== null && one.email === who.email).length > 1
const nameOf = (who: Identity, unknown: 'this' | 'previous') => who.email === null
  ? t(`settings.agentRuntimes.accounts.${unknown}Account`)
  : sharesEmail(who) && who.organization ? `${who.email} (${who.organization})` : who.email
const choosable = (account: RuntimeAccount) => !account.active && account.signedIn && removing.value !== account.id

const remainingClass = (percent: number | null) =>
  percent === null ? 'text-gray-500' : percent <= 0 ? 'font-medium text-red-700' : percent < 20 ? 'font-medium text-amber-700' : ''
const isLow = (limit: UsageLimit) => limit.remainingPercent !== null && limit.remainingPercent < 20
const resetOf = (limit: UsageLimit) => limit.resetsAt ? t('settings.modelRouting.runtimesNow.limits.resets', { time: localTime(limit.resetsAt, locale.value) }) : ''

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
  // The vendor's program opens its page itself; on another node it opens in that node's browser.
  if (props.nodeAccess === 'own') openVendorPage(props.kind)
}
watch(signIn, (now, before) => {
  const fresh = props.accounts.find((one) => one.id === freshAccount(props.kind))
  if (before && !now && fresh) emit('announce', t('settings.agentRuntimes.accounts.announceSignedIn', { who: nameOf(fresh, 'this') }))
})

const removing = ref<string | null>(null)
const removeRefused = ref(false)
const focusOn = async (testid: string) => { await nextTick(); document.querySelector<HTMLElement>(`[data-testid="runtime-${props.kind}-accounts"] [data-testid="${testid}"]`)?.focus() }
const startRemoving = (account: RuntimeAccount) => { clearNote(props.kind); removeRefused.value = false; removing.value = account.id; void focusOn('account-remove-yes') }
const cancelRemoving = () => { removing.value = null; void focusOn('account-more') }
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
/* One line per account in shared columns: mark, email, plan, In use, usage, menu. By the list's own width; stacked below. */
.runtime-accounts { container: runtime-accounts / inline-size; }
.account { position: relative; display: grid; grid-template-columns: 1.25rem minmax(0, 1fr) auto 2rem; column-gap: 0.75rem; align-items: center; min-height: 2.5rem; padding: 0.25rem 0.5rem; border-radius: 0.5rem; font-size: 0.875rem; line-height: 1.5rem; transition: background-color 0.4s; }
.account--choosable:hover { background: rgb(249 250 251); transition-duration: 0s; }
.account--fresh { background: rgb(240 253 244); }
.account-wide { grid-column: 1 / -1; }
.account-mark { display: flex; justify-content: center; }
/* Its line box is as wide as the icons'. */
.account-circle { width: 1rem; height: 1rem; border: 1.5px solid rgb(156 163 175); border-radius: 9999px; }
.account--choosable:hover .account-circle { border-color: rgb(37 99 235); }
.account-who { grid-column: 2; min-width: 0; overflow-wrap: anywhere; }
.account-use { grid-column: 3; grid-row: 1; }
.account-hint { font-size: 0.875rem; font-weight: 500; color: rgb(29 78 216); opacity: 0; }
.account--choosable:hover .account-hint, .account--choosable:focus-within .account-hint { opacity: 1; }
.account-menu { grid-column: 4; grid-row: 1; position: relative; min-height: 2rem; }
.account-plan { grid-column: 2; color: rgb(107 114 128); }
.account-usage { grid-column: 2 / -1; display: flex; flex-wrap: wrap; align-items: center; column-gap: 1rem; row-gap: 0.125rem; color: rgb(75 85 99); }
.account-plan:empty, .account-usage:empty { display: none; }
.account-limit { white-space: nowrap; }
.account-add { display: inline-flex; align-items: center; gap: 0.75rem; min-height: 2.25rem; padding-right: 0.5rem; border-radius: 0.375rem; font-size: 0.875rem; font-weight: 500; color: rgb(75 85 99); }
.account-add:hover { color: rgb(17 24 39); }
.account-add:focus-visible { outline: none; box-shadow: 0 0 0 2px rgb(59 130 246); }
@media (max-width: 1023.98px) { .account, .account-add { min-height: 2.75rem; } }
/* A finger has no hover: the word is always there. */
@media (hover: none) { .account-hint { opacity: 1; } }

@container runtime-accounts (min-width: 48rem) {
  .account { grid-template-columns: 1.25rem minmax(10rem, 17rem) 9.5rem 4rem minmax(0, 1fr) 2rem; }
  .account-plan { grid-column: 3; grid-row: 1; }
  .account-use { grid-column: 4; }
  .account-usage { grid-column: 5; grid-row: 1; column-gap: 1.25rem; }
  .account-limit { min-width: 7.5rem; }
  .account-menu { grid-column: 6; }
  .account-plan:empty, .account-usage:empty { display: flex; }
}
</style>
