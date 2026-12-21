<template>
  <!-- runtime-account-choice-888 (design): the question before a runtime moves between its own sign-in and the API key in use of its
       provider. Nothing is saved before the confirming button. With no key to use it says why and opens the Key Vault instead. -->
  <ConfirmationModal :show="show" :title="title" :pending="saving" :confirm-button-text="confirmText" @confirm="confirm" @cancel="emit('close')">
    <div ref="body" class="space-y-2 text-sm leading-6 text-gray-600" data-testid="account-change">
      <template v-if="blocked">
        <p>{{ t(shown.keyMissing ? 'settings.agentRuntimes.account.change.addKey' : 'settings.agentRuntimes.account.change.keyProblem', { name }) }}</p>
      </template>
      <template v-else>
        <p v-if="shown.to === 'api-key'">{{ t('settings.agentRuntimes.account.change.keyBody', { provider: shown.provider, label: shown.keyLabel ?? '' }) }}</p>
        <p v-else>{{ t('settings.agentRuntimes.account.change.signInBody', { provider: shown.provider }) }}</p>
        <!-- DC-03: only the way to the paid key has a warning -->
        <p v-if="shown.to === 'api-key'" class="flex items-start gap-1.5 text-amber-700" data-testid="account-change-billed"><Icon icon="heroicons:exclamation-triangle-20-solid" class="mt-1 h-4 w-4 flex-shrink-0 text-amber-500" aria-hidden="true" />{{ t('settings.agentRuntimes.account.change.billed') }}</p>
        <p>{{ t('settings.agentRuntimes.account.change.existing') }}</p>
        <p v-if="failed" role="alert" class="text-red-700" data-testid="account-change-failed">{{ t('settings.vault.saveFailed') }}</p>
      </template>
    </div>
  </ConfirmationModal>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import ConfirmationModal from '~/components/common/ConfirmationModal.vue'
import { useServerSettingsStore } from '~/stores/serverSettings'

const props = defineProps<{
  show: boolean; name: string; to: 'sign-in' | 'api-key'; provider: string; setting: string; keyring: string
  keyLabel: string | null; keyReason: string; keyMissing: boolean
}>()
const emit = defineEmits<{ (event: 'saved'): void; (event: 'close'): void }>()
const { t } = useLocalization()

/** What the row said when the question opened: the text must not change under the user (the page re-reads by itself). */
const shown = ref({ ...props })
const saving = ref(false)
const failed = ref(false)
const body = ref<HTMLElement | null>(null)

const blocked = computed(() => shown.value.to === 'api-key' && !shown.value.keyLabel)
const title = computed(() => blocked.value ? shown.value.keyReason
  : t(shown.value.to === 'api-key' ? 'settings.agentRuntimes.account.change.keyTitle' : 'settings.agentRuntimes.account.change.signInTitle', { name: props.name }))
const confirmText = computed(() => blocked.value ? t('settings.agentRuntimes.account.openVault')
  : saving.value ? t('settings.agentRuntimes.account.change.saving')
    : t(shown.value.to === 'api-key' ? 'settings.agentRuntimes.account.useKey' : 'settings.agentRuntimes.account.useSignIn'))

const confirm = async () => {
  if (blocked.value) {
    emit('close')
    await navigateTo(`/settings?section=vault&provider=${shown.value.keyring}`)
    return
  }
  saving.value = true
  failed.value = false
  try {
    await useServerSettingsStore().updateServerSetting(shown.value.setting, shown.value.to)
    emit('saved')
    // The question closes when the row shows the new choice, so the row never says the old one after a save.
    for (let i = 0; i < 40 && props.to === shown.value.to; i++) await new Promise((resolve) => setTimeout(resolve, 50))
    emit('close')
  } catch { failed.value = true } finally { saving.value = false }
  // The buttons were off while saving; after a failure the confirming one has the focus again.
  if (failed.value) { await nextTick(); buttons().at(-1)?.focus() }
}

/** The shared dialog has no keyboard handling: Cancel has the focus first, Tab stays inside, Esc cancels. */
const buttons = () => Array.from(body.value?.closest('[role="dialog"]')?.querySelectorAll<HTMLButtonElement>('button') ?? [])
const onKeydown = (event: KeyboardEvent) => {
  const [first, last] = [buttons()[0], buttons().at(-1)]
  if (event.key === 'Escape') { event.preventDefault(); if (!saving.value) emit('close') }
  else if (event.key === 'Tab' && !event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
  else if (event.key === 'Tab' && event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
}
watch(() => props.show, async (open) => {
  if (!open) { window.removeEventListener('keydown', onKeydown); return }
  shown.value = { ...props }
  failed.value = false
  window.addEventListener('keydown', onKeydown)
  await nextTick()
  buttons()[0]?.focus()
})
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>
