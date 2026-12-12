<template>
  <!-- windows-first-run-792 (design): Settings → This PC, in the Windows app only. -->
  <div class="mx-auto flex w-full max-w-4xl flex-col gap-6 px-6 py-8" data-testid="settings-this-pc">
    <header class="space-y-2">
      <p class="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">{{ t('windowsPc.eyebrow') }}</p>
      <h2 class="text-3xl font-semibold text-gray-900">{{ t('windowsPc.title') }}</h2>
      <p class="max-w-2xl text-sm leading-6 text-gray-600">{{ t('windowsPc.lead') }}</p>
    </header>

    <!-- Folders -->
    <section class="rounded-xl border border-gray-200 bg-white shadow-sm" aria-labelledby="this-pc-folders-title" data-testid="this-pc-folders">
      <div class="flex items-start justify-between gap-4 p-5">
        <div class="min-w-0">
          <h3 id="this-pc-folders-title" class="text-lg font-semibold leading-7 text-gray-900">{{ t('windowsPc.folders.title') }}</h3>
          <p class="mt-1.5 max-w-2xl text-sm leading-6 text-gray-600">{{ t('windowsPc.folders.help') }}</p>
        </div>
        <button type="button" class="flex-shrink-0 rounded-md border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="this-pc-add-folder" @click="store.pickFolder()">{{ t('windowsPc.folders.add') }}</button>
      </div>
      <ul v-if="store.folders.length" class="border-t border-gray-100" data-testid="this-pc-folder-list">
        <li v-for="folder in store.folders" :key="folder.path" class="flex items-center gap-3 border-b border-gray-100 px-5 py-3 last:border-b-0" :data-testid="`this-pc-folder-${folder.name}`">
          <svg class="h-5 w-5 flex-shrink-0 text-amber-500" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M2.5 5.5A1.5 1.5 0 0 1 4 4h3.6l1.6 1.8H16a1.5 1.5 0 0 1 1.5 1.5v7.2A1.5 1.5 0 0 1 16 16H4a1.5 1.5 0 0 1-1.5-1.5v-9Z" /></svg>
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-medium text-gray-900">{{ folder.name }}</p>
            <p class="truncate text-sm text-gray-500" :title="folder.path">{{ folder.path }}</p>
          </div>
          <button type="button" class="flex-shrink-0 rounded-md px-2.5 py-1.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" :data-testid="`this-pc-remove-${folder.name}`" @click="removing = folder">{{ t('windowsPc.folders.remove') }}</button>
        </li>
      </ul>
      <p v-else class="border-t border-gray-100 px-5 py-4 text-sm text-gray-500" data-testid="this-pc-folders-empty">{{ t('windowsPc.folders.empty') }}</p>
    </section>

    <!-- AutoByteus on this PC -->
    <section class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm" aria-labelledby="this-pc-status-title" data-testid="this-pc-status">
      <div class="flex items-start justify-between gap-4">
        <h3 id="this-pc-status-title" class="text-lg font-semibold leading-7 text-gray-900">{{ t('windowsPc.status.title') }}</h3>
        <button type="button" class="flex-shrink-0 rounded-md border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="this-pc-restart" @click="store.restartAutoByteus()">{{ t('windowsPc.status.restart') }}</button>
      </div>
      <dl class="mt-3 grid max-w-md grid-cols-[8rem_1fr] gap-y-2 text-sm">
        <dt class="text-gray-500">{{ t('windowsPc.status.state') }}</dt>
        <dd class="flex items-center gap-1.5 text-gray-900"><span class="h-1.5 w-1.5 rounded-full bg-green-500" aria-hidden="true" />{{ t('windowsPc.status.running') }}</dd>
        <dt class="text-gray-500">{{ t('windowsPc.status.version') }}</dt>
        <dd class="tabular-nums text-gray-900">{{ store.version }}</dd>
        <dt class="text-gray-500">{{ t('windowsPc.status.disk') }}</dt>
        <dd class="tabular-nums text-gray-900">{{ DISK_USED_GB }} GB</dd>
      </dl>
      <p class="mt-4 flex items-start gap-2 text-sm leading-6 text-gray-500">
        <svg class="mt-1 h-4 w-4 flex-shrink-0 text-gray-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10" cy="10" r="7.5" /><path d="M10 9v4.5M10 6.5v.01" stroke-linecap="round" /></svg>
        {{ t('windowsPc.status.removeTip') }}
      </p>
    </section>

    <Teleport to="body">
      <div v-if="removing" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" data-testid="this-pc-remove-overlay" @click.self="removing = null" @keydown.esc="removing = null">
        <div class="w-full max-w-md rounded-lg bg-white p-6 shadow-xl" role="alertdialog" aria-modal="true" aria-labelledby="this-pc-remove-title" aria-describedby="this-pc-remove-text" data-testid="this-pc-remove-dialog">
          <h3 id="this-pc-remove-title" class="text-lg font-semibold text-gray-900">{{ t('windowsPc.folders.removeTitle', { name: removing.name }) }}</h3>
          <p id="this-pc-remove-text" class="mt-2 text-sm leading-6 text-gray-600">{{ t('windowsPc.folders.removeBody') }}</p>
          <div class="mt-6 flex justify-end gap-2">
            <button ref="cancelButton" type="button" class="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" @click="removing = null">{{ t('windowsPc.folders.cancel') }}</button>
            <button type="button" class="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2" data-testid="this-pc-remove-confirm" @click="confirmRemove">{{ t('windowsPc.folders.removeConfirm') }}</button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { useLocalization } from '~/composables/useLocalization'
import { DISK_USED_GB, useWindowsSetupStore } from '~/stores/windowsSetupStore'
import type { PcFolder } from '~/prototype/windows-pc/windowsPcWorld'

const { t } = useLocalization()
const store = useWindowsSetupStore()
const removing = ref<PcFolder | null>(null)
const cancelButton = ref<HTMLButtonElement | null>(null)

watch(removing, async (value) => {
  if (!value) return
  await nextTick()
  cancelButton.value?.focus()
})

function confirmRemove() {
  if (removing.value) store.removeFolder(removing.value.path)
  removing.value = null
}
</script>
