<template>
  <!-- windows-own-desktop-792 (design, DEC-017): the Windows app's folder picker. The system picker is a design-only stand-in;
       the refusal is AutoByteus's own dialog, shown when the folder is not shared. -->
  <SystemFolderPicker v-if="store.step === 'picking'" @result="store.picked" />
  <Teleport to="body">
    <div
      v-if="store.step === 'refused'"
      class="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4"
      data-testid="folder-not-shared-overlay"
      @click.self="store.cancel()"
      @keydown.esc="store.cancel()"
    >
      <div
        class="w-full max-w-md rounded-lg bg-white p-6 shadow-xl"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="folder-not-shared-title"
        aria-describedby="folder-not-shared-text"
        data-testid="folder-not-shared-dialog"
      >
        <h3 id="folder-not-shared-title" class="text-lg font-semibold text-gray-900">{{ t('windowsFolderPick.title') }}</h3>
        <p class="mt-1 truncate text-xs text-slate-500" :title="shownPath" data-testid="folder-not-shared-path">{{ shownPath }}</p>
        <p id="folder-not-shared-text" class="mt-3 text-sm leading-6 text-gray-600">{{ t('windowsFolderPick.body') }}</p>
        <NuxtLink
          to="/settings?section=extensions&extension=computer-engine"
          class="mt-2 inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          data-testid="folder-not-shared-link"
          @click="store.cancel()"
        >
          {{ t('windowsFolderPick.openList') }}
          <svg class="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m7.5 4.5 5.5 5.5-5.5 5.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </NuxtLink>
        <div class="mt-6 flex justify-end gap-2">
          <button ref="cancelButton" type="button" class="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="folder-not-shared-cancel" @click="store.cancel()">{{ t('sharedFolders.cancel') }}</button>
          <button type="button" class="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2" data-testid="folder-not-shared-again" @click="store.again()">{{ t('windowsFolderPick.again') }}</button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useLocalization } from '~/composables/useLocalization'
import SystemFolderPicker from '~/components/settings/sharedFolders/osStandIns/SystemFolderPicker.vue'
import { displayPath } from '~/prototype/shared-folders/sharedFoldersWorld'
import { useWindowsFolderPickStore } from '~/stores/windowsFolderPickStore'

const { t } = useLocalization()
const store = useWindowsFolderPickStore()
const cancelButton = ref<HTMLButtonElement | null>(null)
const shownPath = computed(() => (store.refusedPath ? displayPath(store.refusedPath) : ''))
watch(() => store.step, async (step) => { if (step === 'refused') { await nextTick(); cancelButton.value?.focus() } })
</script>
