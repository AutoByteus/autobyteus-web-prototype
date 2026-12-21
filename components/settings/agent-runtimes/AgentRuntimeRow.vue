<template>
  <!-- runtime-accounts-redesign-498 (design): one block per runtime. Its first line says what is installed; its accounts, always
       shown, are what the block is about. -->
  <li class="py-5" :data-testid="`runtime-${id}`" :data-state="rowState">
    <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <div class="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-0.5">
        <h4 class="text-base font-semibold leading-7 text-gray-900" :data-testid="`runtime-${id}-name`">{{ name }}</h4>
        <div class="flex min-w-0 flex-wrap items-baseline gap-x-1.5 text-sm text-gray-500">
          <span v-if="runtime.installed" :data-testid="`runtime-${id}-installed`"><span class="sr-only">{{ `${t('settings.agentRuntimes.version')} ` }}</span>{{ runtime.installedVersion }}</span>
          <span v-else :data-testid="`runtime-${id}-not-installed`">{{ t('settings.agentRuntimes.notInstalled') }}</span>
          <span class="text-gray-300" aria-hidden="true">·</span>
          <template v-if="!runtime.installed">
            <span v-if="installMode === 'NODE'" :data-testid="`runtime-${id}-install-hint`">{{ installing ? t('settings.agentRuntimes.install.installing') : t('settings.agentRuntimes.install.nodeHint') }}</span>
            <a
              v-else
              :href="runtime.installInstructionsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 self-center text-blue-700 underline decoration-blue-200 underline-offset-2 hover:decoration-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1"
              :data-testid="`runtime-${id}-install-link`"
            >{{ t('settings.agentRuntimes.installInstructions') }}<Icon icon="heroicons:arrow-top-right-on-square-20-solid" class="h-4 w-4 flex-shrink-0" aria-hidden="true" /><span class="sr-only">{{ ` ${t('settings.agentRuntimes.opensInBrowser')}` }}</span></a>
          </template>
          <span v-else :class="{ 'text-amber-700': runtime.updates.state === 'UPDATE_AVAILABLE' && !newestIsSkipped(runtime), 'text-red-700': runtime.updates.state === 'CHECK_FAILED' }" role="status" :data-testid="`runtime-${id}-status`">{{ updateText }}</span>
        </div>
      </div>
      <div v-if="updatesHere && runtime.installed" class="agent-runtime-actions" :data-testid="`runtime-${id}-actions`">
        <template v-if="updatesHere">
          <button
            v-if="updating || goingBack"
            type="button"
            :class="[primaryButton, 'cursor-wait opacity-70']"
            disabled
            :data-testid="`runtime-${id}-updating`"
          >
            <span class="mr-2 h-3 w-3 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true"></span>{{ goingBack ? t('settings.agentRuntimes.usePrevious.going') : t('settings.agentRuntimes.update.updating') }}
          </button>
          <button
            v-else-if="offersUpdate(runtime)"
            type="button"
            :class="[primaryButton, blocked ? 'cursor-not-allowed opacity-50 hover:bg-blue-600' : '']"
            :aria-disabled="blocked ? 'true' : undefined"
            :aria-describedby="blocked ? `runtime-${id}-blocked` : undefined"
            :aria-label="`${updateLabel} ${name}`"
            :data-testid="`runtime-${id}-update`"
            @click="onUpdate"
          >{{ updateLabel }}</button>
          <button
            v-if="switching"
            type="button"
            :class="[secondaryButton, 'cursor-wait']"
            disabled
            :data-testid="`runtime-${id}-switching`"
          ><span class="mr-2 h-3 w-3 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" aria-hidden="true"></span>{{ t('settings.agentRuntimes.switch.running') }}</button>
          <button
            v-else-if="offersSwitch(runtime)"
            type="button"
            :class="[secondaryButton, blocked ? 'cursor-not-allowed opacity-50 hover:bg-white' : '']"
            :disabled="signingIn"
            :aria-disabled="blocked || signingIn ? 'true' : undefined"
            :aria-describedby="blocked ? `runtime-${id}-switch-blocked` : undefined"
            :aria-label="`${switchLabel} ${name}`"
            :data-testid="`runtime-${id}-switch`"
            @click="onSwitch"
          >{{ switchLabel }}</button>
          <button
            v-if="offersUsePrevious(runtime)"
            type="button"
            :class="[secondaryButton, blocked ? 'cursor-not-allowed opacity-50 hover:bg-white' : '']"
            :aria-disabled="blocked ? 'true' : undefined"
            :aria-describedby="blocked ? `runtime-${id}-blocked` : undefined"
            :aria-label="`${t('settings.agentRuntimes.usePrevious.action', { version: runtime.previousVersion ?? '' })} ${name}`"
            :data-testid="`runtime-${id}-use-previous`"
            @click="onUsePrevious"
          >{{ t('settings.agentRuntimes.usePrevious.action', { version: runtime.previousVersion ?? '' }) }}</button>
        </template>
      </div>
    </div>
    <div class="text-sm">
      <p v-if="!runtime.installed && installMode !== 'NODE'" class="mt-0.5 text-gray-500" :data-testid="`runtime-${id}-restart-hint`">{{ t('settings.agentRuntimes.restartHint') }}</p>
      <p v-if="runtime.installed && runtime.updates.state === 'CHECK_FAILED'" class="mt-0.5 text-gray-500" :data-testid="`runtime-${id}-check-failed-note`">{{ t('settings.agentRuntimes.status.checkFailedNote', { name }) }}</p>
      <div v-if="newerChannel" class="mt-1 space-y-1 break-words text-gray-500" :data-testid="`runtime-${id}-newer-channel`">
        <p>{{ t(updatesHere ? 'settings.agentRuntimes.newerChannel.hint' : 'settings.agentRuntimes.newerChannel.hintOnNode',
          { version: newerChannel.version, channel: newerChannel.channel }) }}</p>
        <code v-if="!updatesHere" class="block select-text whitespace-pre-wrap font-mono text-xs text-gray-700">{{ newerChannel.switchCommand }}</code>
      </div>
      <p v-if="updatesHere && blocked && offersSwitch(runtime)" :id="`runtime-${id}-switch-blocked`" class="mt-1 text-gray-500" :data-testid="`runtime-${id}-switch-blocked`">
        {{ runtime.runningAgentCount === 1
          ? t('settings.agentRuntimes.switch.blocked.one')
          : t('settings.agentRuntimes.switch.blocked.other', { count: runtime.runningAgentCount }) }}
      </p>
      <p v-if="updatesHere && blocked && (offersUpdate(runtime) || offersUsePrevious(runtime))" :id="`runtime-${id}-blocked`" :class="['mt-1', 'text-gray-500']" :data-testid="`runtime-${id}-blocked`">
        {{ runtime.runningAgentCount === 1
          ? t(offersUpdate(runtime) ? 'settings.agentRuntimes.update.blocked.one' : 'settings.agentRuntimes.usePrevious.blocked.one')
          : t(offersUpdate(runtime) ? 'settings.agentRuntimes.update.blocked.other' : 'settings.agentRuntimes.usePrevious.blocked.other', { count: runtime.runningAgentCount }) }}
      </p>
    </div>

    <!-- progress and outcome of an update, switch, install or return to the previous version -->
    <div v-if="versionOperation" class="mt-2" :data-testid="`runtime-${id}-outcome`">
      <template v-if="versionOperation.state === 'RUNNING'">
        <div class="h-1.5 max-w-md overflow-hidden rounded-full bg-gray-100" role="progressbar" :aria-label="`${name}: ${runningText}`">
          <div class="h-full w-1/3 animate-pulse rounded-full bg-blue-500"></div>
        </div>
        <p class="mt-1.5 break-words text-xs text-gray-500" :data-testid="`runtime-${id}-progress`"><span class="font-mono text-gray-700">{{ versionOperation.command }}</span><template v-if="versionOperation.step"> · {{ versionOperation.step }}</template></p>
      </template>
      <p v-else-if="versionOperation.state === 'SUCCEEDED'" class="text-sm text-green-700" :data-testid="`runtime-${id}-updated`">
        {{ t(OUTCOME_TEXTS[versionOperation.kind].succeeded, { from: versionOperation.fromVersion ?? '', to: versionOperation.toVersion ?? '', version: versionOperation.toVersion ?? '' }) }}
      </p>
      <div v-else-if="versionOperation.state === 'FAILED'" role="alert" :data-testid="`runtime-${id}-update-failed`">
        <p class="text-sm text-red-700">{{ t(OUTCOME_TEXTS[versionOperation.kind].failed, { version: versionOperation.fromVersion ?? '' }) }}</p>
        <p class="mt-1.5 whitespace-pre-wrap break-words rounded-lg bg-gray-50 px-3 py-2 font-mono text-xs text-gray-600" :data-testid="`runtime-${id}-update-error`">{{ versionOperation.error }}</p>
      </div>
    </div>

    <!-- its accounts, or what stands for them -->
    <div v-if="runtime.installed" class="mt-1.5 text-sm" :data-testid="`runtime-${id}-account`">
      <div v-if="keyUse" :data-testid="`runtime-${id}-signin`">
              <p v-if="keyUse.label" class="agent-runtime-key gap-1.5 text-gray-700"><span class="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-600" aria-hidden="true"></span><span class="min-w-0 break-words">{{ t('settings.agentRuntimes.account.keyInUse', { provider: keyUse.provider, label: keyUse.label }) }}</span></p>
              <template v-else>
                <p class="flex items-start gap-1.5 account-problem text-amber-700"><span class="mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber-500" aria-hidden="true"></span><span class="min-w-0 break-words">{{ keyUse.reason }}</span></p>
                <NuxtLink to="/settings?section=vault&provider=DEEPSEEK" :class="[secondaryButton, 'mt-2']" :data-testid="`runtime-${id}-open-vault`">{{ t('settings.agentRuntimes.account.openVault') }}</NuxtLink>
              </template>
            </div>
      <AgentRuntimeAccounts v-else-if="accounts" :kind="id" :accounts="accounts" :node-access="nodeAccess" :row="runtime.account.state" @announce="(text) => emit('announce', text)" />
      <!-- A relayed node: its relay signs in -->
      <p v-else-if="runtime.account.state !== 'NOT_APPLICABLE'" class="agent-runtime-key gap-1.5 text-sm" :class="runtime.account.state === 'SIGNED_OUT' ? 'text-amber-700' : 'text-gray-600'" :data-testid="`runtime-${id}-signin`">
        <span class="h-1.5 w-1.5 flex-shrink-0 rounded-full" :class="runtime.account.state === 'SIGNED_IN' ? 'bg-green-600' : runtime.account.state === 'SIGNED_OUT' ? 'bg-amber-500' : 'bg-gray-400'" aria-hidden="true"></span>{{ relayedText }}
      </p>
    </div>
  </li>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import { agentRuntimeName } from '@autobyteus/agent-presentation-contracts'
import type { AgentRuntime, AgentRuntimeInstallMode, AgentRuntimeOperation } from '~/types/agentRuntimes'
import {
  canUpdateHere, isBlockedByAgents, isGoingBack, isInstalling, isSigningIn, isSwitching, isUpdating,
  newerChannelOf, newestIsSkipped, offersSwitch, offersUpdate, offersUsePrevious, updateFailed, type AgentRuntimeNodeAccess,
} from './agentRuntimesPresentation'
import { primaryButton, secondaryButton } from '~/components/settings/styles/settingsStyles'
import AgentRuntimeAccounts from './AgentRuntimeAccounts.vue'
import { accountsOf } from '~/prototype/runtime-accounts/accountsWorld'

const props = defineProps<{ runtime: AgentRuntime; nodeAccess: AgentRuntimeNodeAccess; installMode: AgentRuntimeInstallMode | null }>()
const emit = defineEmits<{
  (event: 'announce', text: string): void
  (event: 'update'): void; (event: 'switch-channel'): void; (event: 'use-previous'): void
}>()

/** The texts of a finished operation that changed the installed version. */
const OUTCOME_TEXTS = {
  UPDATE: { running: 'settings.agentRuntimes.update.updating', succeeded: 'settings.agentRuntimes.update.succeeded', failed: 'settings.agentRuntimes.update.failed' },
  SWITCH_CHANNEL: { running: 'settings.agentRuntimes.switch.running', succeeded: 'settings.agentRuntimes.switch.succeeded', failed: 'settings.agentRuntimes.switch.failed' },
  USE_PREVIOUS: { running: 'settings.agentRuntimes.usePrevious.going', succeeded: 'settings.agentRuntimes.usePrevious.succeeded', failed: 'settings.agentRuntimes.usePrevious.failed' },
  INSTALL: { running: 'settings.agentRuntimes.install.installing', succeeded: 'settings.agentRuntimes.install.succeeded', failed: 'settings.agentRuntimes.install.failed' },
} as const
const { t } = useLocalization()


const id = computed(() => props.runtime.runtimeKind)
const name = computed(() => agentRuntimeName(props.runtime.runtimeKind))
const newerChannel = computed(() => newerChannelOf(props.runtime))
const switchLabel = computed(() => t('settings.agentRuntimes.switch.action', { version: newerChannel.value?.version ?? '' }))
const switching = computed(() => isSwitching(props.runtime))
/** DeepSeek Harness always uses a key: the row says which one, or why there is none. The others use their own sign-in, and a relayed node its relay. */
const keyUse = computed(() => {
  const { key } = props.runtime
  if (!key) return null
  const provider = t('settings.vault.keyring.DEEPSEEK')
  const status = key.problem?.problem === 'VAULT_NOT_REACHABLE' ? 'UNREACHABLE'
    : key.problem?.problem === 'ACCESS_KEY_REFUSED' ? 'REFUSED' : key.problem?.problem === 'SHARING_OFF' ? 'SHARING_OFF' : null
  const reason = status ? t('settings.vault.state.' + status, { node: key.problem?.vaultName ?? '' }) : t('settings.agentRuntimes.account.noKey', { provider })
  return { provider, reason, label: key.label }
})
/** The runtime's accounts; null on a relayed node (the relay signs in) and for DeepSeek Harness (it uses a key). */
const accounts = computed(() => accountsOf(id.value, props.runtime.account.state))
const relayedText = computed(() => t(({ SIGNED_IN: 'settings.agentRuntimes.signIn.signedIn', SIGNED_OUT: 'settings.agentRuntimes.signIn.notSignedIn', CHECKING: 'settings.agentRuntimes.checking' } as Record<string, string>)[props.runtime.account.state] ?? 'settings.agentRuntimes.signIn.unknown'))
/** The update state in a few words, beside the version. */
const updateText = computed(() => {
  const { updates, skippedVersion } = props.runtime
  if (updates.state === 'CHECKING') return t('settings.agentRuntimes.status.checking')
  if (updates.state === 'CHECK_FAILED') return t('settings.agentRuntimes.status.checkFailed')
  if (newestIsSkipped(props.runtime)) return t(skippedVersion?.reason === 'WENT_BACK' ? 'settings.agentRuntimes.status.skippedWentBack' : 'settings.agentRuntimes.status.skippedFailedCheck', { version: skippedVersion?.version ?? '' })
  if (updates.state === 'UPDATE_AVAILABLE') return t('settings.agentRuntimes.status.updateAvailable', { version: updates.latestVersion ?? '' })
  return updates.channel ? t('settings.agentRuntimes.status.upToDateOnChannel', { channel: updates.channel }) : t('settings.agentRuntimes.status.upToDate')
})
const updating = computed(() => isUpdating(props.runtime))
const goingBack = computed(() => isGoingBack(props.runtime))
const installing = computed(() => isInstalling(props.runtime))
const updatesHere = computed(() => canUpdateHere(props.nodeAccess, props.installMode))
/** The row's update, switch, install or return, running or finished; a sign-in has its own block. */
const versionOperation = computed(() => {
  const operation = props.runtime.operation
  return operation && operation.kind !== 'SIGN_IN'
    ? operation as AgentRuntimeOperation & { kind: Exclude<AgentRuntimeOperation['kind'], 'SIGN_IN'> }
    : null
})
const runningText = computed(() => versionOperation.value ? t(OUTCOME_TEXTS[versionOperation.value.kind].running) : '')
const signingIn = computed(() => isSigningIn(props.runtime))
const blocked = computed(() => isBlockedByAgents(props.runtime))
const updateLabel = computed(() =>
  updateFailed(props.runtime) ? t('settings.agentRuntimes.update.retry') : t('settings.agentRuntimes.update.action'))
const rowState = computed(() => {
  if (!props.runtime.installed) return 'not_installed'
  const operation = props.runtime.operation
  if (operation) return `${operation.kind.toLowerCase()}_${operation.state.toLowerCase()}`
  return props.runtime.updates.state.toLowerCase()
})

// A blocked version action stays focusable and announces its reason, but does nothing.
const onUpdate = () => { if (!blocked.value) emit('update') }
const onSwitch = () => { if (!blocked.value && !signingIn.value) emit('switch-channel') }
const onUsePrevious = () => { if (!blocked.value) emit('use-previous') }
</script>

<style scoped>
.agent-runtime-actions { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.agent-runtime-key { display: flex; align-items: center; min-height: 2.25rem; }
</style>
