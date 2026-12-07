<template>
  <!-- application-link-confirmation-749 (REQ-006): AutoByteus's own box before an application's link opens in the user's
       browser. It is drawn by AutoByteus outside the application's page, so the page can neither draw nor press it. The
       user's own click caused it, so it may cover the application while open (like the Stop question); the founder's
       rule "nothing of AutoByteus over the app's page" is about permanent elements. Style: the product's confirmation
       dialog (ConfirmationModal: max-w-md, p-6, rounded-lg, black/50 scrim, Cancel + primary). -->
  <Teleport to="body">
    <Transition name="link-fade">
      <div
        v-if="link && application"
        class="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
        data-testid="application-link-confirm"
      >
        <div
          ref="box"
          class="relative w-full max-w-md rounded-lg bg-white p-6 shadow-xl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="application-link-title"
          aria-describedby="application-link-body application-link-address"
          @keydown="onKeydown"
        >
          <h3 id="application-link-title" class="text-lg font-semibold text-gray-900">{{ t('applications.links.title') }}</h3>
          <p id="application-link-body" class="mt-2 text-sm text-gray-600">{{ t('applications.links.body', { name: application.name }) }}</p>

          <!-- The full address; the site (host) stands out so a misleading link text can't hide where it goes. -->
          <p
            id="application-link-address"
            data-testid="application-link-address"
            class="mt-3 max-h-[7.75rem] overflow-y-auto break-all rounded-md border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm leading-5 text-gray-500"
          ><span>{{ parts.before }}</span><span class="font-semibold text-gray-900">{{ parts.host }}</span><span>{{ parts.after }}</span></p>

          <label class="mt-4 flex cursor-pointer items-start gap-2.5 text-sm text-gray-700">
            <input
              v-model="dontAskAgain"
              type="checkbox"
              data-testid="application-link-dont-ask"
              class="mt-0.5 h-4 w-4 flex-shrink-0 cursor-pointer rounded border-gray-300 text-indigo-600 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-0"
            >
            <span>{{ t('applications.links.dontAskAgain', { name: application.name }) }}</span>
          </label>

          <div class="mt-6 flex justify-end gap-3">
            <button
              ref="cancelButton"
              type="button"
              data-testid="application-link-cancel"
              class="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              @click="cancel"
            >
              {{ t('applications.links.cancel') }}
            </button>
            <button
              ref="openButton"
              type="button"
              data-testid="application-link-open"
              class="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              @click="open"
            >
              {{ t('applications.links.open') }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useLocalization } from '~/composables/useLocalization'
import { useApplicationLinksStore } from '~/stores/applicationLinksStore'
import { useApplicationRunsStore } from '~/stores/applicationRunsStore'
import { useAppLayoutStore } from '~/stores/appLayoutStore'

const { t } = useLocalization()
const links = useApplicationLinksStore()
const runs = useApplicationRunsStore()
const appLayout = useAppLayoutStore()

const box = ref<HTMLElement | null>(null)
const openButton = ref<HTMLButtonElement | null>(null)
const cancelButton = ref<HTMLButtonElement | null>(null)
const dontAskAgain = ref(false)

const link = computed(() => links.pending)
const application = computed(() => (link.value ? runs.applicationOf(link.value.applicationId) : null))

/** "https://" · host · the rest (path, query, fragment). */
const parts = computed(() => {
  if (!link.value) return { before: '', host: '', after: '' }
  const url = new URL(link.value.url)
  const before = `${url.protocol}//`
  const host = url.host
  return { before, host, after: link.value.url.slice(before.length + host.length) }
})

const returnFocusToApplication = (id: string): void => {
  void nextTick(() => document.querySelector<HTMLIFrameElement>(`[data-kept-application-id="${id}"] iframe`)?.focus())
}
const open = (): void => {
  const id = link.value?.applicationId
  links.confirm(dontAskAgain.value)
  if (id) returnFocusToApplication(id)
}
const cancel = (): void => {
  const id = link.value?.applicationId
  links.cancel()
  if (id) returnFocusToApplication(id)
}

/** Enter opens (except on Cancel, which Enter presses); Esc cancels; Tab stays inside the box. */
const onKeydown = (event: KeyboardEvent): void => {
  if (event.key === 'Escape') {
    event.preventDefault()
    cancel()
  } else if (event.key === 'Enter') {
    if (event.target === cancelButton.value) return
    event.preventDefault()
    open()
  } else if (event.key === 'Tab' && box.value) {
    const focusable = Array.from(box.value.querySelectorAll<HTMLElement>('input, button'))
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
  }
}

watch(link, (value) => {
  if (!value) return
  dontAskAgain.value = false
  void nextTick(() => openButton.value?.focus())
})

// A link request from the application's page (the SDK passes the click). The page is sandboxed: its messages come
// from the opaque origin "null". Only the application on screen is heard, with nothing of AutoByteus open over it.
const onMessage = (event: MessageEvent): void => {
  if (event.origin !== 'null') return
  const data = event.data as { channel?: string; eventName?: string; payload?: { applicationId?: string; url?: string } } | null
  if (!data || data.channel !== 'autobyteus.application.host' || data.eventName !== 'autobyteus.application.link.open') return
  const { applicationId, url } = data.payload ?? {}
  if (!applicationId || !url) return
  // AutoByteus's own menus and the narrow drawer count as open over the application (REQ-004).
  const somethingOpen = Boolean(document.querySelector('[role="menu"][data-testid^="application-controls-menu-"]')) || appLayout.isMobileMenuOpen
  links.request(applicationId, url, somethingOpen)
}
onMounted(() => window.addEventListener('message', onMessage))
onBeforeUnmount(() => window.removeEventListener('message', onMessage))

// In Full screen, Esc is the screen's (the browser's, and Chromium's in the desktop app, A-02): it leaves Full screen,
// and the same press cancels the box (one press, both gone).
// Focus then returns as after Cancel (the application's page, now beside the navigation), after the host's own Full screen
// focus return (to ⋯), which runs on the same event.
const onFullscreenChange = (): void => {
  if (document.fullscreenElement || !link.value) return
  const id = link.value.applicationId
  links.cancel()
  window.setTimeout(() => document.querySelector<HTMLIFrameElement>(`[data-kept-application-id="${id}"] iframe`)?.focus(), 0)
}
onMounted(() => document.addEventListener('fullscreenchange', onFullscreenChange))
onBeforeUnmount(() => document.removeEventListener('fullscreenchange', onFullscreenChange))
</script>

<style scoped>
.link-fade-enter-active,
.link-fade-leave-active {
  transition: opacity 0.15s ease;
}
.link-fade-enter-from,
.link-fade-leave-to {
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .link-fade-enter-active,
  .link-fade-leave-active {
    transition: none;
  }
}
</style>
