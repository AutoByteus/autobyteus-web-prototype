<template>
  <!-- application-header-and-links-749: the controls menu of AutoByteus for the application on screen (it was the
       bar's menu in autobyteus-732). One menu, two places:
       - `row`: the controls button in the application's navigation row; the row itself shows the working count;
       - `strip`: the application's tile on the collapsed strip; the menu then also names the application and holds the
         working count, because the tile has room for nothing else.
       Round 4 (founder): Full screen is a menu item, first, so the row keeps one control. Esc leaves Full screen.
       The menu is placed in the document body beside its trigger, so the navigation's scrolling never clips it. -->
  <div class="relative shrink-0">
    <slot name="trigger" :open="menuOpen" :toggle="toggle" :set-ref="setTrigger" :aria="triggerAria">
      <button
        :ref="setTrigger"
        type="button"
        :data-testid="`application-controls-menu-button-${variant}`"
        data-full-screen-return
        class="inline-flex items-center justify-center rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        :class="['h-6 w-6', menuOpen ? 'bg-gray-200 text-gray-800' : 'text-gray-500 hover:bg-gray-200 hover:text-gray-800']"
        v-bind="triggerAria"
        @click.stop="toggle"
      >
        <!-- Round 4 (founder): the controls icon of autobyteus-732's host-controls button, so the one control reads as
             "this application's controls" (the ⋯ was faint and generic). -->
        <svg aria-hidden="true" viewBox="0 0 24 24" class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">
          <path d="M4 7h4" /><path d="M14 7h6" /><circle cx="11" cy="7" r="2" />
          <path d="M4 12h9" /><path d="M19 12h1" /><circle cx="16" cy="12" r="2" />
          <path d="M4 17h2" /><path d="M12 17h8" /><circle cx="9" cy="17" r="2" />
        </svg>
      </button>
    </slot>

    <Teleport to="body">
      <div
        v-if="menuOpen"
        ref="menuRef"
        role="menu"
        :aria-label="t('applications.fullMode.controlsTitle', { name: application.name })"
        :data-testid="`application-controls-menu-${variant}`"
        class="fixed z-[70] rounded-lg border border-gray-200 bg-white p-1 shadow-lg"
        :class="variant === 'strip' ? 'w-60' : 'w-52'"
        :style="menuStyle"
        @keydown.esc.stop.prevent="close(true)"
        @keydown.down.prevent="moveFocus(1)"
        @keydown.up.prevent="moveFocus(-1)"
        @keydown.tab="close(false)"
      >
        <template v-if="variant === 'strip'">
          <div class="flex items-center gap-2 px-3 pb-2 pt-2">
            <ApplicationIconTile :application="application" size="bar" />
            <span class="min-w-0 truncate text-sm font-semibold text-gray-900">{{ application.name }}</span>
          </div>
          <button v-if="workingCount" type="button" role="menuitem" :class="itemClasses" @click="choose('activity')">
            <span class="flex h-4 w-4 items-center justify-center" aria-hidden="true"><span class="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse motion-reduce:animate-none"></span></span>
            <span class="text-emerald-700">{{ workingLabel }}</span>
          </button>
          <div class="my-1 h-px bg-gray-100" role="separator"></div>
        </template>

        <button type="button" role="menuitem" data-testid="application-controls-full-screen" :class="itemClasses" @click="choose('fullScreen')">
          <Icon icon="heroicons:arrows-pointing-out" class="h-4 w-4 text-gray-400" aria-hidden="true" />
          {{ t('applications.fullMode.fullScreen') }}
        </button>
        <div class="my-1 h-px bg-gray-100" role="separator"></div>

        <button
          v-if="variant !== 'strip' || !workingCount"
          type="button"
          role="menuitem"
          data-testid="application-controls-activity"
          :class="itemClasses"
          @click="choose('activity')"
        >
          <Icon icon="heroicons:queue-list" class="h-4 w-4 text-gray-400" aria-hidden="true" />
          {{ t('applications.agentActivity.title') }}
        </button>
        <button type="button" role="menuitem" data-testid="application-controls-configure" :class="itemClasses" @click="choose('configure')">
          <Icon icon="heroicons:cog-6-tooth" class="h-4 w-4 text-gray-400" aria-hidden="true" />
          {{ t('applications.fullMode.configure') }}
        </button>
        <button type="button" role="menuitem" data-testid="application-controls-reload" :class="itemClasses" @click="choose('reload')">
          <Icon icon="heroicons:arrow-path" class="h-4 w-4 text-gray-400" aria-hidden="true" />
          {{ t('applications.fullMode.reloadPage') }}
        </button>
        <div class="my-1 h-px bg-gray-100" role="separator"></div>
        <button
          type="button"
          role="menuitem"
          data-testid="application-controls-stop"
          class="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-red-600 transition-colors hover:bg-red-50 focus:bg-red-50 focus:outline-none"
          @click="choose('stop')"
        >
          <Icon icon="heroicons:stop-circle" class="h-4 w-4" aria-hidden="true" />
          {{ t('applications.fullMode.stopApplication') }}
        </button>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch, type ComponentPublicInstance } from 'vue'
import { Icon } from '@iconify/vue'
import ApplicationIconTile from '~/components/applications/ApplicationIconTile.vue'
import { useApplicationControls, type ApplicationControlAction } from '~/composables/useApplicationControls'
import { useLocalization } from '~/composables/useLocalization'
import { useApplicationRunsStore } from '~/stores/applicationRunsStore'
import type { ApplicationCatalogEntry } from '~/stores/applicationStore'

const props = defineProps<{ application: ApplicationCatalogEntry; variant: 'row' | 'strip' }>()
const emit = defineEmits<{ (e: 'open-change', open: boolean): void }>()

const { t } = useLocalization()
const runs = useApplicationRunsStore()
const { run } = useApplicationControls()
const workingCount = computed(() => runs.workingCountOf(props.application.id))
const workingLabel = computed(() => (workingCount.value === 1
  ? t('applications.agentActivity.workingOne')
  : t('applications.agentActivity.workingMany', { count: workingCount.value })))

const menuOpen = ref(false)
const menuRef = ref<HTMLElement | null>(null)
const triggerEl = ref<HTMLElement | null>(null)
const setTrigger = (el: Element | ComponentPublicInstance | null): void => { triggerEl.value = el as HTMLElement | null }
const menuStyle = ref<Record<string, string>>({})
const itemClasses = 'flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-gray-700 transition-colors hover:bg-gray-100 focus:bg-gray-100 focus:outline-none'

const triggerAria = computed(() => ({
  title: t('applications.fullMode.controlsTitle', { name: props.application.name }),
  'aria-label': t('applications.fullMode.controlsTitle', { name: props.application.name }),
  'aria-haspopup': 'menu',
  'aria-expanded': menuOpen.value ? 'true' : 'false',
}))

/** Below the trigger, right edges aligned (row); to the right of the tile (strip). */
const place = (): void => {
  const rect = triggerEl.value?.getBoundingClientRect()
  if (!rect) return
  if (props.variant === 'strip') {
    menuStyle.value = { left: `${rect.right + 8}px`, top: `${Math.max(8, rect.top - 4)}px` }
  } else {
    menuStyle.value = { right: `${Math.max(8, window.innerWidth - rect.right)}px`, top: `${rect.bottom + 4}px` }
  }
}

const items = (): HTMLElement[] => Array.from(menuRef.value?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])
const moveFocus = (step: number): void => {
  const list = items()
  const index = list.indexOf(document.activeElement as HTMLElement)
  list[(index + step + list.length) % list.length]?.focus()
}
const close = (restoreFocus = false): void => {
  menuOpen.value = false
  if (restoreFocus) triggerEl.value?.focus()
}
const toggle = (): void => {
  if (!menuOpen.value) place()
  menuOpen.value = !menuOpen.value
}
const choose = (action: ApplicationControlAction): void => {
  close()
  run(props.application.id, action)
}

const onDocumentPointer = (event: PointerEvent): void => {
  const target = event.target as Node
  if (!menuRef.value?.contains(target) && !triggerEl.value?.contains(target)) close()
}
const onWindowBlur = (): void => close()
watch(menuOpen, (open) => {
  emit('open-change', open)
  if (open) {
    document.addEventListener('pointerdown', onDocumentPointer)
    window.addEventListener('resize', close as () => void)
    window.addEventListener('blur', onWindowBlur)
    void nextTick(() => items()[0]?.focus())
  } else {
    document.removeEventListener('pointerdown', onDocumentPointer)
    window.removeEventListener('resize', close as () => void)
    window.removeEventListener('blur', onWindowBlur)
  }
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onDocumentPointer)
  window.removeEventListener('resize', close as () => void)
  window.removeEventListener('blur', onWindowBlur)
})
defineExpose({ close })
</script>
