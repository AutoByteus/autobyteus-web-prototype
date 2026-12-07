<template>
  <!-- application-header-and-links-749: in Full screen the application has the whole window and nothing of AutoByteus is
       over it (founder: "our platform control might hide the menu"). AutoByteus's controls are a thin strip that slides
       down from the window's top edge only on demand, as browsers and video players do in full screen:
       - the pointer resting at the top edge (the 4 px edge line) shows it; leaving it hides it again;
       - keyboard: the strip comes before the application's page in the tab order, so Shift+Tab from the page (or Tab
         from the window's start) reaches it, and focus inside it keeps it shown; Esc hides it and returns to the page;
       - it shows by itself for 2 s when Full screen starts, so the user sees where AutoByteus went.
       It replaces autobyteus-732's floating button in the top-right corner. -->
  <div data-testid="application-full-screen-edge" class="contents">
    <div
      data-testid="application-full-screen-edge-line"
      class="absolute inset-x-0 top-0 z-30 h-1"
      aria-hidden="true"
      @pointerenter="armReveal"
      @pointerleave="cancelReveal"
      @pointerdown="reveal"
    ></div>

    <div
      ref="stripRef"
      role="toolbar"
      :aria-label="t('applications.fullMode.edgeStripLabel', { name: application.name })"
      data-testid="application-full-screen-strip"
      :data-shown="shown ? 'true' : 'false'"
      class="absolute inset-x-0 top-0 z-40 flex h-10 items-center gap-1 border-b border-gray-200 bg-white/95 px-2 backdrop-blur transition-transform duration-150 ease-out motion-reduce:transition-none"
      :class="shown ? 'translate-y-0 shadow-md shadow-slate-900/5' : '-translate-y-full shadow-none'"
      @pointerenter="onStripPointer(true)"
      @pointerleave="onStripPointer(false)"
      @focusin="reveal"
      @focusout="onFocusOut"
      @keydown.esc="hideToPage"
    >
      <button
        type="button"
        data-testid="application-full-screen-back"
        :class="textButtonClasses"
        @click="run(application.id, 'back')"
      >
        <Icon icon="heroicons:arrow-left" class="h-4 w-4 text-gray-500" aria-hidden="true" />
        <span>{{ t('applications.fullMode.backToAutoByteus') }}</span>
      </button>

      <div class="ml-auto flex items-center gap-1">
        <button
          v-if="workingCount"
          type="button"
          data-testid="application-full-screen-working"
          class="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          :title="t('applications.agentActivity.title')"
          :aria-label="`${workingLabel} · ${t('applications.agentActivity.title')}`"
          @click="run(application.id, 'activity')"
        >
          <span class="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse motion-reduce:animate-none" aria-hidden="true"></span>
          <span class="hidden sm:inline">{{ workingLabel }}</span>
          <span class="sm:hidden">{{ workingCount }}</span>
        </button>
        <button
          type="button"
          data-testid="application-full-screen-exit"
          :class="textButtonClasses"
          :title="t('applications.fullMode.exitFullScreen')"
          :aria-label="t('applications.fullMode.exitFullScreen')"
          @click="run(application.id, 'exitFullScreen')"
        >
          <Icon icon="heroicons:arrows-pointing-in" class="h-4 w-4 text-gray-500" aria-hidden="true" />
          <span class="hidden sm:inline">{{ t('applications.fullMode.exitFullScreen') }}</span>
        </button>
        <ApplicationControlsMenu
          :application="application"
          variant="fullScreen"
          @open-change="onMenuOpen"
          @pointer-inside="onMenuPointer"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import ApplicationControlsMenu from '~/components/applications/fullMode/ApplicationControlsMenu.vue'
import { useApplicationControls } from '~/composables/useApplicationControls'
import { useLocalization } from '~/composables/useLocalization'
import { useApplicationRunsStore } from '~/stores/applicationRunsStore'
import type { ApplicationCatalogEntry } from '~/stores/applicationStore'

const props = defineProps<{ application: ApplicationCatalogEntry }>()

const { t } = useLocalization()
const runs = useApplicationRunsStore()
const { run } = useApplicationControls()
const workingCount = computed(() => runs.workingCountOf(props.application.id))
const workingLabel = computed(() => (workingCount.value === 1
  ? t('applications.agentActivity.workingOne')
  : t('applications.agentActivity.workingMany', { count: workingCount.value })))
const textButtonClasses = 'inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md px-2.5 text-sm text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500'

/** Timings: the pointer rests 150 ms at the edge before the strip shows; it hides 500 ms after the pointer leaves. */
const REVEAL_DELAY_MS = 150
const HIDE_DELAY_MS = 500
const INTRO_MS = 2000

const stripRef = ref<HTMLElement | null>(null)
const shown = ref(false)
const pointerInStrip = ref(false)
const pointerInMenu = ref(false)
const menuOpen = ref(false)
let revealTimer: number | undefined
let hideTimer: number | undefined

const clearTimers = (): void => { window.clearTimeout(revealTimer); window.clearTimeout(hideTimer) }
const reveal = (): void => { clearTimers(); shown.value = true }
const armReveal = (): void => { window.clearTimeout(revealTimer); revealTimer = window.setTimeout(reveal, REVEAL_DELAY_MS) }
const cancelReveal = (): void => { window.clearTimeout(revealTimer) }
const keepShown = (): boolean => pointerInStrip.value || pointerInMenu.value || menuOpen.value
  || Boolean(stripRef.value?.contains(document.activeElement))
const scheduleHide = (delay = HIDE_DELAY_MS): void => {
  window.clearTimeout(hideTimer)
  hideTimer = window.setTimeout(() => { if (!keepShown()) shown.value = false }, delay)
}
const onMenuOpen = (open: boolean): void => { menuOpen.value = open; if (!open) scheduleHide() }
const onMenuPointer = (inside: boolean): void => { pointerInMenu.value = inside; if (!inside) scheduleHide() }
const onStripPointer = (inside: boolean): void => { pointerInStrip.value = inside; if (inside) reveal(); else scheduleHide() }
const onFocusOut = (event: FocusEvent): void => {
  const next = event.relatedTarget as Node | null
  if (next && stripRef.value?.contains(next)) return
  scheduleHide(0)
}
const hideToPage = (): void => {
  shown.value = false
  document.querySelector<HTMLIFrameElement>(`[data-kept-application-id="${props.application.id}"] iframe`)?.focus()
}

onMounted(() => { shown.value = true; scheduleHide(INTRO_MS) })
onBeforeUnmount(clearTimers)
</script>
