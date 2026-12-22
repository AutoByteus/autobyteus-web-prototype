<template>
  <!-- phone-account-switch-902: one runtime's accounts, the lines of the desktop's Agent Runtimes page (autobyteus-498): the
       email, green when in use, Switch right after the longest one. On the phone an email wraps and is never cut, what a line
       says of its sign-in stands under it, and a line that can be switched to is one button. -->
  <section class="py-3" :aria-labelledby="titleId" :data-testid="`mobile-accounts-${runtime.kind}`">
    <h2 :id="titleId" class="px-4 text-base font-semibold leading-6 text-slate-900">{{ name }}</h2>

    <p v-if="bare" class="mt-1 flex min-h-[2.75rem] items-center gap-2.5 px-4 text-base" :class="bare.text" :role="runtime.shows === 'checking' ? 'status' : undefined" :data-testid="`mobile-account-${runtime.shows}`">
      <span v-if="bare.dot" class="h-2 w-2 flex-shrink-0 rounded-full" :class="bare.dot" aria-hidden="true" />
      <template v-if="runtime.shows === 'not_needed'"><span aria-hidden="true">–</span><span class="sr-only">{{ bare.says }}</span></template>
      <template v-else>{{ bare.says }}</template>
    </p>
    <p v-else-if="!runtime.accounts.length" class="mt-1 flex min-h-[2.75rem] items-center gap-2.5 px-4 text-base text-slate-500" data-testid="mobile-account-none">
      <span class="h-2 w-2 flex-shrink-0 rounded-full bg-slate-400" aria-hidden="true" />{{ t('settings.agentRuntimes.signIn.notSignedIn') }}
    </p>
    <ul v-else class="mobile-accounts-lines mt-1" :aria-label="t('settings.agentRuntimes.accounts.listLabel', { name })">
      <li v-for="account in runtime.accounts" :key="account.id" class="mobile-accounts-line" :data-active="look(account) === 'used' ? 'true' : 'false'" :data-testid="`mobile-account-${account.email ?? 'unknown'}`">
        <component
          :is="canSwitch(account) ? 'button' : 'div'"
          class="mobile-accounts-line min-h-[2.75rem] px-4 py-2.5 text-left text-base leading-6"
          :class="canSwitch(account) ? 'active:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500' : ''"
          v-bind="canSwitch(account) ? { type: 'button', 'aria-label': t('settings.agentRuntimes.accounts.switchAria', { who: nameOf(account), name }), 'data-testid': 'mobile-account-switch' } : {}"
          @click="canSwitch(account) && $emit('switch', account)"
        >
          <span class="mt-2 h-2 w-2 self-start rounded-full" :class="LOOKS[look(account)].dot" aria-hidden="true" />
          <span class="min-w-0">
            <span v-if="account.active && !unknown" class="sr-only">{{ t('settings.agentRuntimes.accounts.inUse') }}: </span>
            <span class="block [overflow-wrap:anywhere]" :class="[LOOKS[look(account)].text, account.active && !unknown ? 'font-medium' : '']">{{ emailOf(account) }}<span v-if="organizationOf(account)" class="font-normal"> · {{ organizationOf(account) }}</span></span>
            <span v-if="signInText(account)" class="block text-sm leading-5" :class="account.active && account.reading === 'signed_out' ? 'text-amber-700' : 'text-slate-500'">{{ signInText(account) }}</span>
          </span>
          <span v-if="pending?.phase === 'switching' && pending.id === account.id" class="flex items-center gap-1.5 whitespace-nowrap pl-4 text-slate-500" role="status">
            <Icon icon="heroicons:arrow-path-20-solid" class="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />{{ t('mobile.accounts.switching') }}
          </span>
          <!-- The first check since the node started: Switch comes here when the sign-in is known -->
          <span v-else-if="runtime.unchecked && !account.active && account.email" class="whitespace-nowrap pl-4 text-slate-500" role="status">{{ t('settings.agentRuntimes.checking') }}</span>
          <span v-else-if="canSwitch(account)" class="whitespace-nowrap pl-4 font-medium text-blue-700" aria-hidden="true">{{ t('settings.agentRuntimes.accounts.switch') }}</span>
        </component>
      </li>
    </ul>

    <!-- What the last switch did, in the place of the desktop's note -->
    <div v-if="lines.length" class="break-words pb-1 pl-[2.125rem] pr-4 pt-1 text-sm leading-5 text-slate-600" role="status" :data-testid="`mobile-accounts-note-${runtime.kind}`">
      <p v-for="line in lines" :key="line" class="[&+p]:mt-1">{{ line }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, useId } from 'vue';
import { Icon } from '@iconify/vue';
import { agentRuntimeName } from '@autobyteus/agent-presentation-contracts';
import { useLocalization } from '~/composables/useLocalization';
import type { Identity, RuntimeAccount } from '~/prototype/runtime-accounts/accountsWorld';
import type { PendingSwitch, PhoneNote, PhoneRuntime } from '~/prototype/phone-accounts/phoneAccountsWorld';
import { accountNameOf, sharedEmailOrganization } from './accountNames';

const props = defineProps<{ runtime: PhoneRuntime; pending: PendingSwitch | null; note: PhoneNote | null }>();
defineEmits<{ (event: 'switch', account: RuntimeAccount): void }>();
const { t } = useLocalization();
const titleId = `mobile-accounts-title-${useId()}`;
const name = computed(() => agentRuntimeName(props.runtime.kind));
/** A switch whose answer was lost: until the node is read again, no line says that it is in use. */
const unknown = computed(() => props.pending?.phase === 'unknown');

/** The desktop page's colours: green in use, amber in use but signed out, dark in use but not read, grey every other one. */
const LOOKS = {
  used: { dot: 'bg-green-600', text: 'text-green-700' },
  ended: { dot: 'bg-amber-500', text: 'text-amber-700' },
  unread: { dot: 'bg-slate-400', text: 'text-slate-700' },
  other: { dot: 'bg-slate-400', text: 'text-slate-500' },
} as const;
/** A runtime without an account line: the desktop's words and colours. */
const bare = computed(() => ({
  accounts: null,
  checking: { dot: 'bg-slate-400', text: 'text-slate-500', says: t('settings.agentRuntimes.checking') },
  unreadable: { dot: 'bg-slate-400', text: 'text-slate-500', says: t('settings.agentRuntimes.accounts.notChecked') },
  signed_in: { dot: 'bg-green-600', text: 'text-slate-700', says: t('settings.agentRuntimes.signIn.signedIn') },
  signed_out: { dot: 'bg-amber-500', text: 'text-amber-700', says: t('settings.agentRuntimes.signIn.notSignedIn') },
  sign_in_unknown: { dot: 'bg-slate-400', text: 'text-slate-500', says: t('settings.agentRuntimes.signIn.unknown') },
  not_needed: { dot: '', text: 'text-slate-400', says: t('settings.agentRuntimes.signIn.notApplicable') },
})[props.runtime.shows]);
const look = (account: RuntimeAccount): keyof typeof LOOKS => unknown.value ? 'unread'
  : props.runtime.unchecked ? (account.active ? 'unread' : 'other')
  : !account.active || neverSignedIn(account) || (account.reading === 'unread' && !account.email) ? 'other'
  : ({ signed_in: 'used', signed_out: 'ended', unread: 'unread' } as const)[account.reading];
const canSwitch = (account: RuntimeAccount): boolean => !props.pending && !props.runtime.unchecked && !account.active && account.reading === 'signed_in' && props.runtime.signingInOn !== account.id;

const organizationOf = (who: Identity) => sharedEmailOrganization(props.runtime.accounts, who);
const nameOf = (who: Identity, unknownName: 'this' | 'previous' = 'this') => accountNameOf(props.runtime.accounts, who, t(`settings.agentRuntimes.accounts.${unknownName}Account`));
/** Never signed in: the node lists the user's own sign-in without an email. */
const neverSignedIn = (account: RuntimeAccount) => !account.email && account.reading === 'signed_out';
const emailOf = (account: RuntimeAccount) => account.email ?? t(props.runtime.unchecked ? 'settings.agentRuntimes.checking' : neverSignedIn(account) ? 'settings.agentRuntimes.signIn.notSignedIn' : account.reading === 'unread' ? 'settings.agentRuntimes.accounts.notChecked' : 'settings.agentRuntimes.accounts.emailUnknown');
/** Signing in is on the computer, so a line only says that it is needed. */
const signInText = (account: RuntimeAccount): string => props.runtime.unchecked ? '' : props.runtime.signingInOn === account.id ? t('settings.agentRuntimes.signIn.signingIn')
  : account.reading === 'signed_out' && account.email ? t('settings.agentRuntimes.signIn.notSignedIn')
  : account.reading === 'unread' && account.email ? t('settings.agentRuntimes.accounts.notChecked') : '';

const lines = computed<string[]>(() => {
  if (unknown.value) return [t('mobile.accounts.note.checking')];
  const note = props.note;
  if (!note) return [];
  const mcp = (from: Identity) => props.runtime.kind === 'claude_agent_sdk' ? t('settings.agentRuntimes.accounts.note.mcp', { who: nameOf(from, 'previous') }) : '';
  switch (note.kind) {
    case 'switched': {
      const from = nameOf(note.from, 'previous');
      return [
        t('settings.agentRuntimes.accounts.note.switched', { who: nameOf(note.who) }),
        note.notStopped === 1 ? t('settings.agentRuntimes.accounts.note.notStopped.one', { who: from })
          : note.notStopped > 1 ? t('settings.agentRuntimes.accounts.note.notStopped.other', { who: from, count: note.notStopped })
          : note.workingStopped > 0 ? t('settings.agentRuntimes.accounts.note.working', { who: from }) : '',
        mcp(note.from),
      ].filter(Boolean);
    }
    case 'switchedAnswerLost': return [t('settings.agentRuntimes.accounts.note.switched', { who: nameOf(note.who) }), t('mobile.accounts.note.ifWorking'), mcp(note.from)].filter(Boolean);
    case 'answerLost': return [t('mobile.accounts.note.answerLost', { active: nameOf(note.active, 'previous') })];
    case 'ended': return [t('mobile.accounts.note.ended', { who: nameOf(note.who) })];
    case 'unread': return [t('settings.agentRuntimes.accounts.note.unread', { who: nameOf(note.who), active: nameOf(note.active, 'previous') })];
    case 'busy': return [t('mobile.accounts.note.busy', { name: name.value })];
    default: return [t('settings.agentRuntimes.accounts.note.failed')];
  }
});
</script>

<style scoped>
/* One grid for all lines, its columns as wide as their content, so Switch stands right after the longest email. The last
   column holds a line's right padding. */
.mobile-accounts-lines { display: grid; grid-template-columns: auto minmax(0, max-content) auto minmax(1rem, 1fr); }
.mobile-accounts-line { grid-column: 1 / -1; display: grid; grid-template-columns: subgrid; align-items: center; }
.mobile-accounts-line > span:first-child { margin-right: 0.625rem; }
</style>
