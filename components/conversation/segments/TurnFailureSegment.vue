<template>
  <!-- autobyteus-83: one failed turn, one card, at the turn. It is the error row (same red family and left border) with
       what to do. Continue is on the latest failed turn's card only; an older card keeps its text. -->
  <section
    class="turn-failure-card error-segment my-4 rounded-r-lg border-l-4 border-red-500 bg-red-50 p-4 text-red-800 dark:border-red-600 dark:bg-gray-800 dark:text-red-300"
    role="group"
    :aria-labelledby="titleId"
    data-testid="turn-failure-card"
    :data-turn-id="segment.turnId"
    :data-open="open ? 'true' : 'false'"
  >
    <div class="flex items-start">
      <div class="flex-shrink-0">
        <svg class="h-6 w-6 text-red-500 dark:text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
        </svg>
      </div>
      <div class="ml-3 min-w-0 flex-1">
        <p :id="titleId" class="font-bold text-red-900 dark:text-red-200" data-testid="turn-failure-title">{{ title }}</p>
        <!-- runtime-accounts-redesign-498 (design): with several accounts, the email of the one the turn failed on, looked up now; none when that account is no longer in the list. No other account is offered -->
        <p v-if="resetText || accountText" class="mt-0.5 text-sm" data-testid="turn-failure-reset"><span v-if="accountText" data-testid="turn-failure-account">{{ accountText }}</span><template v-if="accountText && resetText"> · </template>{{ resetText }}</p>
        <p v-if="keyFacts" class="mt-0.5 break-words text-sm" data-testid="turn-failure-key">{{ keyFacts }}</p>
        <p v-else-if="!isUsageLimit && !segment.signedOut" class="mt-1 break-words text-sm" data-testid="turn-failure-message">{{ segment.message }}</p>
        <p v-if="guidance" class="mt-2 text-sm text-red-900 dark:text-red-200" data-testid="turn-failure-guidance">{{ guidance }}</p>
        <TurnFailureRouterLine v-if="open && isUsageLimit" :state="proposal" />

        <div v-if="open" class="tf-actions mt-3 flex flex-wrap items-center gap-2" data-testid="turn-failure-actions">
          <TurnFailureButton
            variant="primary"
            :disabled="busy"
            :aria-label="t('turnFailure.continueAria')"
            :aria-busy="segment.pending === 'continue' ? 'true' : undefined"
            data-testid="turn-failure-continue"
            @click="onContinue"
          >
            <Icon v-if="segment.pending === 'continue'" icon="heroicons:arrow-path" class="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
            {{ segment.pending === 'continue' ? t('turnFailure.continuing') : t('turnFailure.continue') }}
          </TurnFailureButton>
          <TurnFailureButton
            variant="secondary"
            :disabled="busy"
            :aria-label="t('turnFailure.switchModelAria')"
            aria-haspopup="true"
            :aria-expanded="pickerOpen ? 'true' : 'false'"
            data-testid="turn-failure-switch"
            @click="pickerOpen = !pickerOpen"
          >
            {{ t('turnFailure.switchModel') }}
          </TurnFailureButton>
          <TurnFailureButton v-if="keyProblem && !onPhone" variant="secondary" data-testid="turn-failure-open-vault" @click="openVault">{{ t('turnFailure.key.openVault') }}</TurnFailureButton>
          <TurnFailureButton v-if="segment.signedOut && !onPhone" variant="secondary" data-testid="turn-failure-open-runtimes" @click="openRuntimes">{{ t('turnFailure.signedOut.open') }}</TurnFailureButton>
          <!-- phone-account-switch-902: the phone's own place for accounts, until agents use another one. Never on the usage-limit card. -->
          <TurnFailureButton v-if="segment.signedOut && !account.now && onPhone && !isIosDemo()" variant="secondary" data-testid="turn-failure-open-accounts" @click="navigation.openAccounts(segment.runtimeKind)">{{ t('turnFailure.signedOut.openAccounts') }}</TurnFailureButton>
        </div>

        <p v-if="refusalText" class="mt-2 flex items-start gap-1.5 text-sm font-medium text-red-900 dark:text-red-200" role="status" data-testid="turn-failure-refusal">
          <Icon icon="heroicons:information-circle-20-solid" class="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
          <span>{{ refusalText }}</span>
        </p>

        <TurnFailureSwitchPicker
          v-if="open && pickerOpen"
          :agent-definition-id="agentDefinitionId"
          :failed="{ runtimeKind: segment.runtimeKind, llmModelIdentifier: segment.llmModelIdentifier }"
          :proposal="proposal?.proposal ?? null"
          :submitting="segment.pending === 'switch'"
          @submit="onSwitch"
          @cancel="pickerOpen = false"
        />

        <details v-if="(isUsageLimit || keyProblem?.problem === 'KEY_REJECTED_BY_PROVIDER') && segment.message" class="mt-2 text-xs">
          <summary class="cursor-pointer font-medium text-red-700 dark:text-red-400">{{ t('turnFailure.showMessage') }}</summary>
          <pre class="mt-1 overflow-auto whitespace-pre-wrap rounded bg-red-100 p-2 font-mono dark:bg-gray-700"><code>{{ segment.message }}</code></pre>
        </details>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { Icon } from '@iconify/vue';
import { agentRuntimeName } from '@autobyteus/agent-presentation-contracts';
import TurnFailureButton from '~/components/conversation/TurnFailureButton.vue';
import TurnFailureSwitchPicker from '~/components/conversation/TurnFailureSwitchPicker.vue';
import TurnFailureRouterLine from '~/components/conversation/TurnFailureRouterLine.vue';
import { followSwitchProposals, readSwitchProposalOf, type SwitchProposalState } from '~/services/runContinuation/switchProposalReading';
import type { TurnFailureRefusalOutcome, TurnFailureSegment } from '~/types/segments';
import { useLocalization } from '~/composables/useLocalization';
import { useActiveContextStore } from '~/stores/activeContextStore';
import { localTime } from '~/components/settings/model-routing/availableAgentRuntimesPresentation';
import { useMobileNavigation } from '~/composables/mobile/useMobileNavigation';
import { isIosDemo } from '~/prototype/ios-demo/iosDemo';
import { accountForCard } from '~/prototype/runtime-accounts/accountsWorld';
import { usePhoneAccounts } from '~/prototype/phone-accounts/phoneAccountsWorld';
import { readNodeRuntimes, resetOf } from '~/services/runContinuation/nodeRuntimeReading';
import type { ContinueTurnSwitchTo } from '~/services/runContinuation/continueTurnTypes';

const props = defineProps<{
  segment: TurnFailureSegment;
  /** The run the card is shown for. */
  runId: string;
  /** The card's message in the conversation: Continue is on the conversation's last message only. */
  messageIndex: number;
}>();

const { t, resolvedLocale } = useLocalization();
const active = useActiveContextStore();
const titleId = `turn-failure-title-${props.segment.turnId}`;

/**
 * The latest failed turn's card offers Continue: its message is the conversation's last, this continue was not taken yet
 * (here or on another screen), and the shown run takes a Continue (not a peer's, an application's or a read-only view).
 */
const open = computed(() => {
  const conversation = active.activeAgentContext?.state.conversation;
  return !props.segment.continued
    && conversation !== undefined && conversation.messages.length - 1 === props.messageIndex
    && active.canContinueFailedTurn(props.runId);
});
const busy = computed(() => props.segment.pending !== null);
const isUsageLimit = computed(() => props.segment.errorKind === 'usage_limit');

/** The reset time is not stored with the failure (DEC-010): it is read from the node's runtimes when the card is shown. */
const resetAt = ref<string | null>(null);
onMounted(async () => {
  if (!isUsageLimit.value) return;
  resetAt.value = resetOf(await readNodeRuntimes(), props.segment.runtimeKind, props.segment.llmModelIdentifier);
});
const onPhone = useRoute().path.startsWith('/mobile');
/** The account the turn failed on, as the node knows it now. The node reads the reset time only for the account in use. */
const account = computed(() => {
  const read = accountForCard(props.segment.runtimeKind, props.segment.accountId);
  // phone-account-switch-902: while a switch from this phone has no answer, the card keeps what was known before it.
  return onPhone && usePhoneAccounts().state.pending[props.segment.runtimeKind] ? { ...read, inUse: true, now: null } : read;
});
const accountText = computed(() => isUsageLimit.value || props.segment.signedOut ? account.value.name : '');
const resetText = computed(() => isUsageLimit.value && resetAt.value && account.value.inUse
  ? t('turnFailure.resets', { time: localTime(resetAt.value, String(resolvedLocale.value || 'en')) })
  : '');
/**
 * vault-settings-779 (design): a turn that failed because of a key says which provider, key and vault, and what to do; "Open
 * Key Vault" opens that provider's keys, or Sharing when the connection is the problem. The phone has no Key Vault page.
 */
const keyProblem = computed(() => props.segment.keyProblem ?? null);
const navigation = useMobileNavigation();
const keyNames = computed(() => ({
  provider: keyProblem.value ? t(`settings.vault.keyring.${keyProblem.value.keyring}`) : '', label: keyProblem.value?.label ?? '', node: keyProblem.value?.vault?.name ?? '',
}));
const keyTitle = computed(() => {
  const problem = keyProblem.value!;
  const unnamed = (problem.problem === 'KEY_REMOVED' || problem.problem === 'KEY_REJECTED_BY_PROVIDER') && !problem.label;
  return t(`turnFailure.key.title.${problem.problem}${unnamed ? '_UNNAMED' : ''}`, keyNames.value);
});
const keyFacts = computed(() => {
  const problem = keyProblem.value;
  if (!problem) return '';
  const inTitle = ['NO_KEY_IN_USE', 'KEY_REMOVED', 'KEY_REJECTED_BY_PROVIDER'].includes(problem.problem);
  const key = inTitle ? null : problem.label ? t('turnFailure.key.key', keyNames.value) : t('turnFailure.key.provider', keyNames.value);
  const from = problem.vault ? t('turnFailure.key.vault', problem.vault) : t('turnFailure.key.ownVault');
  return [key, from].filter(Boolean).join(' · ');
});
const openVault = () => {
  const { problem, keyring } = keyProblem.value!;
  const sharing = ['VAULT_NOT_REACHABLE', 'ACCESS_KEY_REFUSED', 'SHARING_OFF'].includes(problem);
  void navigateTo(sharing ? '/settings?section=vault&tab=sharing' : `/settings?section=vault&provider=${keyring}`);
};
const openRuntimes = () => { void navigateTo('/settings?section=agent-runtimes'); };
const title = computed(() => keyProblem.value ? keyTitle.value : props.segment.signedOut
  ? t('turnFailure.signedOut.title', { runtime: agentRuntimeName(props.segment.runtimeKind) }) : isUsageLimit.value
  ? t('turnFailure.title.usageLimit', { runtime: agentRuntimeName(props.segment.runtimeKind) })
  : t('turnFailure.title.other'));
/**
 * phone-account-switch-902: once agents use another account than the one the turn failed on (and that one isn't signed out), both
 * cards say so, because Continue now uses it. The sentence belongs to Continue: a card without it says nothing here.
 */
const guidance = computed(() => keyProblem.value ? t(`turnFailure.key.guidance.${keyProblem.value.problem}`, keyNames.value)
  : (isUsageLimit.value || props.segment.signedOut) && account.value.now ? !open.value ? ''
    : account.value.now.email ? t('turnFailure.signedOut.guidanceOther', { active: account.value.now.email }) : t('turnFailure.signedOut.guidanceOtherUnknown')
  : props.segment.signedOut ? t(onPhone ? 'turnFailure.signedOut.guidancePhone' : 'turnFailure.signedOut.guidance')
  : !isUsageLimit.value
  ? t('turnFailure.guidance.other')
  : resetText.value ? t('turnFailure.guidance.usageLimit') : t('turnFailure.guidance.usageLimitLater'));

const REFUSAL_KEYS: Record<TurnFailureRefusalOutcome, 'turnFailure.refusal.alreadyContinued' | 'turnFailure.refusal.notContinuable'
  | 'turnFailure.refusal.alreadySwitched' | 'turnFailure.refusal.switchRefused' | 'turnFailure.refusal.continueFailed'
  | 'turnFailure.refusal.switchedNotContinued'> = {
  already_continued: 'turnFailure.refusal.alreadyContinued',
  not_continuable: 'turnFailure.refusal.notContinuable',
  already_switched: 'turnFailure.refusal.alreadySwitched',
  switch_refused: 'turnFailure.refusal.switchRefused',
  not_accepted: 'turnFailure.refusal.continueFailed',
  switched_not_continued: 'turnFailure.refusal.switchedNotContinued',
};
const refusalText = computed(() => props.segment.refusal
  ? t(REFUSAL_KEYS[props.segment.refusal.outcome], { reason: props.segment.refusal.reason ?? '' })
  : '');

const onContinue = () => { void active.continueFailedTurnOf(props.segment, null); };

/**
 * "Switch model": the picker below the buttons; its pick is sent as one Switch and continue. The form closes with the buttons,
 * when the node accepts (the card is continued) or Cancel is clicked; a refused switch keeps it open, so the user can pick
 * another model (TR-008, UXJ-005).
 */
const pickerOpen = ref(false);
const agentDefinitionId = computed(() => active.activeAgentContext?.config.agentDefinitionId ?? '');
const onSwitch = (launch: ContinueTurnSwitchTo) => { void active.continueFailedTurnOf(props.segment, launch); };
watch(open, (value) => { if (!value) pickerOpen.value = false; });

/**
 * model-routing-telemetry-314 (SR-009, Contract F): the router's progress on an open usage-limit card. The card reads the
 * state once when it appears (a reload or a second screen shows the current state at once), then follows the run's
 * `SWITCH_PROPOSAL_UPDATED` events; it keeps the highest revision, so a late revision-0 read never replaces an event's state.
 */
const proposal = ref<SwitchProposalState | null>(null);
const keep = (state: SwitchProposalState) => {
  if (!proposal.value || state.revision > proposal.value.revision) proposal.value = state;
};
let stopFollowing: (() => void) | null = null;
watch(open, (value) => {
  stopFollowing?.(); stopFollowing = null;
  if (!value || !isUsageLimit.value) return;
  stopFollowing = followSwitchProposals(props.runId, props.segment.turnId, keep);
  void readSwitchProposalOf(props.runId, props.segment.turnId).then(keep);
}, { immediate: true });
onBeforeUnmount(() => stopFollowing?.());
</script>
