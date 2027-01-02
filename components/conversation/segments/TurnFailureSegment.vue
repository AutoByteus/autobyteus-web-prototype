<template>
  <!-- autobyteus-83: one failed turn, one card, at the turn. It is the error row (same red family and left border) with
       what to do. Continue is on the latest failed turn's card only; an older card keeps its text. Once another account
       is in use, only the card with Continue says so (autobyteus-902). -->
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
        <!-- spend-budgets-937: a stop at the owner's budget, or at the provider's limit, is said in one line; the buttons say what to do. -->
        <p v-if="limitBy" class="mt-0.5 break-words text-sm tabular-nums" data-testid="turn-failure-limit"><FactLine v-if="limitFacts.length" :facts="limitFacts" /><template v-else>&nbsp;</template></p>
        <p v-else-if="accountText || resetText" class="mt-0.5 break-words text-sm" data-testid="turn-failure-reset"><span v-if="accountText" data-testid="turn-failure-account">{{ accountText }}</span><template v-if="accountText && resetText"> · </template>{{ resetText }}</p>
        <p v-if="keyFacts && !limitBy" class="mt-0.5 break-words text-sm" data-testid="turn-failure-key">{{ keyFacts }}</p>
        <p v-else-if="!isUsageLimit && !signedOut" class="mt-1 break-words text-sm" data-testid="turn-failure-message">{{ segment.message }}</p>
        <p v-if="guidance && !limitBy" class="mt-2 text-sm text-red-900 dark:text-red-200" data-testid="turn-failure-guidance">{{ guidance }}</p>

        <TurnFailureRouterLine v-if="open && isUsageLimit" :reading="segment.switchProposal" />

        <div v-if="open" class="tf-actions mt-3 flex flex-wrap items-center gap-2" data-testid="turn-failure-actions">
          <TurnFailureButton v-if="stopped && !onPhone" :class="{ invisible: stopped === 'reading' }" variant="primary" data-testid="turn-failure-change-budget" @click="openVault">{{ t('spend.change') }}</TurnFailureButton>
          <TurnFailureButton
            v-if="!stopped"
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
            :variant="stopped && onPhone ? 'primary' : 'secondary'"
            :disabled="busy"
            :aria-label="t('turnFailure.switchModelAria')"
            aria-haspopup="true"
            :aria-expanded="pickerOpen ? 'true' : 'false'"
            data-testid="turn-failure-switch"
            @click="pickerOpen = !pickerOpen"
          >
            {{ t('turnFailure.switchModel') }}
          </TurnFailureButton>
          <TurnFailureButton v-if="signedOut && !onPhone" variant="secondary" data-testid="turn-failure-open-runtimes" @click="openRuntimes">{{ t('turnFailure.signedOut.open') }}</TurnFailureButton>
          <TurnFailureButton v-if="keyProblem && limitBy !== 'budget' && !onPhone" variant="secondary" data-testid="turn-failure-open-vault" @click="openVault">{{ t('turnFailure.key.openVault') }}</TurnFailureButton>
          <!-- The phone's own place for accounts, until agents use another one. Never on the usage-limit card. -->
          <TurnFailureButton v-if="phoneNavigation && signedOut && !now" variant="secondary" data-testid="turn-failure-open-accounts" @click="phoneNavigation.openAccounts()">{{ t('turnFailure.signedOut.openAccounts') }}</TurnFailureButton>
        </div>

        <p v-if="refusalText" class="mt-2 flex items-start gap-1.5 text-sm font-medium text-red-900 dark:text-red-200" role="status" data-testid="turn-failure-refusal">
          <Icon icon="heroicons:information-circle-20-solid" class="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
          <span>{{ refusalText }}</span>
        </p>

        <TurnFailureSwitchPicker
          v-if="open && pickerOpen && pickerRoot"
          :reading="segment.switchProposal ?? null"
          :failed="{ runtimeKind: segment.runtimeKind, llmModelIdentifier: segment.llmModelIdentifier }"
          :submitting="segment.pending === 'switch'"
          :empty-text="limitBy ? t('spend.card.noOtherModel') : undefined"
          @submit="onSwitch"
          @cancel="pickerOpen = false"
        />

        <details v-if="!limitBy && (isUsageLimit || keyProblem?.problem === 'KEY_REJECTED_BY_PROVIDER') && segment.message" class="mt-2 text-xs">
          <summary class="cursor-pointer font-medium text-red-700 dark:text-red-400">{{ t('turnFailure.showMessage') }}</summary>
          <pre class="mt-1 overflow-auto whitespace-pre-wrap rounded bg-red-100 p-2 font-mono dark:bg-gray-700"><code>{{ segment.message }}</code></pre>
        </details>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { readAccountIdentities, nameOfIdentity, type AccountIdentity } from '~/services/runContinuation/nodeAccountIdentities';
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { Icon } from '@iconify/vue';
import { vaultOption } from '~/types/keyVault';
import { agentRuntimeName } from '@autobyteus/agent-presentation-contracts';
import TurnFailureRouterLine from '~/components/conversation/TurnFailureRouterLine.vue';
import { readSwitchProposal } from '~/services/runContinuation/switchProposalReading';
import { applySwitchProposal, scheduleSettlingRead } from '~/services/runContinuation/switchProposalState';
import TurnFailureButton from '~/components/conversation/TurnFailureButton.vue';
import TurnFailureSwitchPicker from '~/components/conversation/TurnFailureSwitchPicker.vue';
import type { TurnFailureRefusalOutcome, TurnFailureSegment } from '~/types/segments';
import { useLocalization } from '~/composables/useLocalization';
import { useActiveContextStore } from '~/stores/activeContextStore';
import { localTime } from '~/components/settings/model-routing/availableAgentRuntimesPresentation';
import FactLine from '~/components/usage/FactLine.vue';
import { useSpendFormat } from '~/components/usage/spendFormatting';
import { budgetBlocksUntil, nodeRuntimeReadingVersion, readNodeRuntimes, resetOf } from '~/services/runContinuation/nodeRuntimeReading';
import { useMobileNavigation } from '~/composables/mobile/useMobileNavigation';
import { isMobileRemoteAccessRuntime } from '~/utils/remoteAccess/mobileRuntime';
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
/** The provider's date was read, or there is none. */
const limitRead = ref(false);
const signedOut = computed(() => props.segment.code === 'RUNTIME_NOT_SIGNED_IN');
const identities = ref<AccountIdentity[]>([]);
const accountText = computed(() => {
  const list = identities.value;
  return list.length > 1 && props.segment.accountIdentityId
    ? nameOfIdentity(list, list.find(a => a.identityId === props.segment.accountIdentityId)) : '';
});
const now = computed(() => {
  const id = props.segment.accountIdentityId;
  return id && identities.value.length > 1
    ? identities.value.find(a => a.active && a.identityId !== id && !a.signedOut) : null;
});
// Read when the card is shown, and again when the node's readings were forgotten (another account came into use).
watch(() => [isUsageLimit.value, signedOut.value, props.segment.accountIdentityId, props.segment.runtimeKind, nodeRuntimeReadingVersion.value] as const,
  async ([limited, out, id, kind], before, cleanup) => {
    let current = true;
    cleanup(() => { current = false; });
    // Read again for the same failure, the card keeps what it says until the new reading is there.
    const again = before !== undefined && before[0] === limited && before[1] === out && before[2] === id && before[3] === kind;
    if (!again) {
      identities.value = [];
      resetAt.value = null;
    }
    if (!limited && !out) return;
    const model = props.segment.llmModelIdentifier;
    let report = limited ? await readNodeRuntimes() : null;
    if (id && resetOf(report, kind, model, id) === undefined) report = await readNodeRuntimes({ retryMismatch: true });
    if (!current) return;
    // A usage read can replace an old identity. Look up names only afterwards.
    const list = kind === 'autobyteus' || kind === 'deepseek_harness' ? [] : await readAccountIdentities(kind);
    // It keeps it, too, when the node cannot be read again.
    if (!current || (again && (!list || (limited && !report)))) return;
    identities.value = list ?? [];
    limitRead.value = true;
    if (!limited || (!list && !id)) return;
    resetAt.value = resetOf(report, kind, model, id, list?.length) ?? null;
  }, { immediate: true });
const resetText = computed(() => isUsageLimit.value && resetAt.value
  ? t('turnFailure.resets', { time: localTime(resetAt.value, String(resolvedLocale.value || 'en')) })
  : '');
/**
 * A turn that failed because of a key says which provider, organization and vault, and what to do; "Open
 * Key Vault" opens that provider's keys, or Sharing when the connection is the problem. The phone has no Key Vault page.
 */
const keyProblem = computed(() => props.segment.keyProblem ?? null);
/**
 * token-area-687, spend-budgets-937: a turn stopped at a limit of its organization: by the owner's budget of a month, or by the provider, whose date
 * is read live and is missing when the provider gave none.
 */
const limitBy = computed(() => keyProblem.value?.problem === 'BUDGET_REACHED' ? 'budget' as const
  : keyProblem.value?.problem === 'PROVIDER_LIMIT_REACHED' || props.segment.limitProvider ? 'provider' as const : null);
const limitProvider = computed(() => props.segment.limitProvider ?? keyNames.value.provider);
/**
 * While the budget still stops the organization in use, Continue would fail again: its place has Change budget (the phone has no Key Vault). The
 * date is the first of the next month, when it is free again by itself. If it can't be read, Continue is there: it answers it.
 */
const freeAgain = ref<string | null>(null);
const stopRead = ref(false);
const stopped = computed(() => limitBy.value !== 'budget' || !open.value ? null : !stopRead.value ? 'reading' as const : freeAgain.value ? 'yes' as const : null);
const readStop = async (force = false) => {
  if (limitBy.value !== 'budget' || !open.value) return;
  const { runtimeKind, llmModelIdentifier } = props.segment;
  freeAgain.value = budgetBlocksUntil(await readNodeRuntimes({ force }), runtimeKind, llmModelIdentifier);
  stopRead.value = true;
};
watch(() => [limitBy.value, open.value, props.segment.turnId, nodeRuntimeReadingVersion.value], () => { void readStop(); }, { immediate: true });
// The budget can be changed in another window, and a new month begins by itself.
const onFocus = () => { void readStop(true); };
onMounted(() => window.addEventListener('focus', onFocus));
onBeforeUnmount(() => window.removeEventListener('focus', onFocus));
const { amount, money, month, day, leftText } = useSpendFormat();
/** The organization; then the month's budget as it was when the turn stopped, or when the provider's limit ends. */
const limitFacts = computed(() => {
  const { spend, label } = keyProblem.value ?? {};
  const organization = label ? [label] : [];
  if (spend?.budget) return [...organization, t('spend.card.spent', { spent: money(spend.spentUsd), budget: amount(spend.budget.budgetUsd), month: month(spend.month, false) }), leftText(spend.budget.leftUsd),
    ...(stopped.value === 'yes' ? [t('spend.card.freeAgain', { date: day(freeAgain.value!) })] : [])];
  return [...organization, ...(resetText.value ? [resetText.value] : limitRead.value ? [t(label ? 'spend.card.check' : 'spend.card.checkOnly', { provider: limitProvider.value })] : [])];
});
const openRuntimes = () => { void navigateTo('/settings?section=agent-runtimes'); };
const onPhone = isMobileRemoteAccessRuntime();
// Taken in setup: it reads the route through inject.
const phoneNavigation = onPhone ? useMobileNavigation() : null;
const keyNames = computed(() => ({
  provider: keyProblem.value ? t(`settings.vault.keyring.${vaultOption(keyProblem.value.keyring)}`) : '', label: keyProblem.value?.label ?? '', node: keyProblem.value?.vault?.name ?? '',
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
  const key = inTitle ? null : problem.label ? t('spend.card.payer', keyNames.value) : t('turnFailure.key.provider', keyNames.value);
  const from = problem.vault ? t('turnFailure.key.vault', problem.vault) : t('turnFailure.key.ownVault');
  return [key, from].filter(Boolean).join(' · ');
});
const openVault = () => {
  const { problem, keyring } = keyProblem.value!;
  if (limitBy.value === 'budget') { void navigateTo({ path: '/settings', query: { section: 'vault', tab: 'spending', provider: vaultOption(keyring), organization: keyProblem.value!.label } }); return; }
  const sharing = ['VAULT_NOT_REACHABLE', 'ACCESS_KEY_REFUSED', 'SHARING_OFF'].includes(problem);
  void navigateTo(sharing ? '/settings?section=vault&tab=sharing' : `/settings?section=vault&provider=${vaultOption(keyring) ?? ''}`);
};
const title = computed(() => limitBy.value ? t(limitBy.value === 'budget' ? 'spend.card.stopped' : 'spend.card.usageLimit', { provider: limitProvider.value }) : keyProblem.value ? keyTitle.value : signedOut.value
  ? t('turnFailure.signedOut.title', { runtime: agentRuntimeName(props.segment.runtimeKind) }) : isUsageLimit.value
  ? t('turnFailure.title.usageLimit', { runtime: agentRuntimeName(props.segment.runtimeKind) })
  : t('turnFailure.title.other'));
/** With another account in use, Continue uses it: the card with Continue says so, a card without it says nothing. */
const nowUses = computed(() => !open.value ? '' : now.value?.email
  ? t('turnFailure.guidance.nowUses', { active: nameOfIdentity(identities.value, now.value) })
  : t('turnFailure.guidance.nowUsesUnknown'));
const guidance = computed(() => keyProblem.value ? t(`turnFailure.key.guidance.${keyProblem.value.problem}`, keyNames.value)
  : now.value ? nowUses.value
  : signedOut.value ? t(onPhone ? 'turnFailure.signedOut.guidancePhone' : 'turnFailure.signedOut.guidance')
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
/** The conversation's root: the card's switch proposal is read for it (autobyteus-771). */
const pickerRoot = computed(() => active.activeRunRoot);
// A usage-limit card needs its suggestion immediately. Other failures need history only in the picker.
const needsSuggestion = computed(() => open.value && (isUsageLimit.value || pickerOpen.value));
// A Team refresh can rebuild the root object without changing the conversation.
const target = [
  needsSuggestion, () => pickerRoot.value?.kind, () => pickerRoot.value?.runId,
  () => props.runId, () => props.segment.turnId, () => props.segment,
] as const;
watch(target, async ([needed, kind, rootId, runId, turnId, card], _, onCleanup) => {
  if (!needed || !kind || !rootId || card.switchProposal) return;
  let stale = false;
  onCleanup(() => { stale = true; });
  const result = await readSwitchProposal({ kind, runId: rootId }, runId, turnId);
  if (!stale && result) applySwitchProposal(card, result);
}, { immediate: true });
watch([...target, () => props.segment.switchProposal] as const, ([needed, kind, rootId, runId, turnId, card], _, onCleanup) => {
  if (!needed || !kind || !rootId) return;
  const cancel = scheduleSettlingRead(card, () => readSwitchProposal({ kind, runId: rootId }, runId, turnId));
  if (cancel) onCleanup(cancel);
}, { immediate: true });
const onSwitch = (launch: ContinueTurnSwitchTo) => { void active.continueFailedTurnOf(props.segment, launch); };
watch(open, (value) => { if (!value) pickerOpen.value = false; });
</script>
