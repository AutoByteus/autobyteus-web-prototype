<template>
  <!-- team-member-stop-729 (REQ-011, UC-009): before a Team-level change is saved, only when something would be lost: the
       members whose own setting it replaces, and the members working now that it stops. Escape and Cancel change nothing. -->
  <Teleport to="body">
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4" data-test="team-change-confirm-overlay">
      <div
        ref="dialogRef"
        class="relative max-h-full w-full max-w-md overflow-y-auto rounded-lg bg-white p-6 shadow-xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="team-change-confirm-title"
        aria-describedby="team-change-confirm-body"
        data-test="team-change-confirm"
        @keydown.esc.prevent="$emit('cancel')"
        @keydown.tab="trapFocus"
      >
        <h3 id="team-change-confirm-title" class="text-lg font-semibold text-gray-900">{{ t('runSettings.liveTeam.confirm.title') }}</h3>

        <div id="team-change-confirm-body">
          <p class="mt-2 text-sm text-gray-600" data-test="team-change-confirm-lead">{{ lead }}</p>

          <!-- The node found a member working that the list did not name: nothing was saved; the lists are new. -->
          <p
            v-if="refusedNames.length"
            class="mt-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900"
            role="alert"
            data-test="team-change-confirm-refused"
          >
            <Icon icon="heroicons:exclamation-triangle-20-solid" class="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-500" aria-hidden="true" />
            <span>{{ t('runSettings.liveTeam.confirm.refused', { names: refusedNames.join(', ') }) }}</span>
          </p>

          <section v-if="overridden.length" class="mt-5" data-test="team-change-confirm-overridden">
            <h4 class="text-xs font-medium text-gray-500">{{ t('runSettings.liveTeam.confirm.overridden') }}</h4>
            <ul class="mt-2 space-y-2">
              <li v-for="entry in overridden" :key="entry.name" class="flex min-w-0 items-center gap-2.5">
                <span class="inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[0.625rem] font-semibold text-emerald-800 ring-1 ring-inset ring-emerald-100" aria-hidden="true">{{ initialsFor(entry.name) }}</span>
                <span class="min-w-0 flex-1">
                  <span class="block truncate text-sm font-medium text-gray-900">{{ entry.name }}</span>
                  <span class="block truncate text-xs text-gray-500">{{ entry.setting }}</span>
                </span>
              </li>
            </ul>
          </section>

          <section v-if="working.length" class="mt-5" data-test="team-change-confirm-working">
            <h4 class="text-xs font-medium text-gray-500">{{ t('runSettings.liveTeam.confirm.working') }}</h4>
            <ul class="mt-2 space-y-2">
              <li v-for="name in working" :key="name" class="flex min-w-0 items-center gap-2.5">
                <span class="relative inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[0.625rem] font-semibold text-emerald-800 ring-1 ring-inset ring-emerald-100" aria-hidden="true">
                  {{ initialsFor(name) }}
                  <span class="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-blue-500 ring-2 ring-white" />
                </span>
                <span class="min-w-0 flex-1 truncate text-sm font-medium text-gray-900">{{ name }}</span>
              </li>
            </ul>
          </section>
        </div>

        <div class="mt-6 flex justify-end gap-3">
          <button
            ref="cancelRef"
            type="button"
            class="inline-flex min-h-9 items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:opacity-50"
            :disabled="busy"
            data-test="team-change-confirm-cancel"
            @click="$emit('cancel')"
          >{{ t('runSettings.liveTeam.confirm.cancel') }}</button>
          <button
            type="button"
            class="inline-flex min-h-9 items-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:opacity-60"
            :disabled="busy"
            data-test="team-change-confirm-confirm"
            @click="$emit('confirm')"
          >
            <Icon v-if="busy" icon="heroicons:arrow-path" class="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
            {{ t('runSettings.liveTeam.confirm.confirm') }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { useLocalization } from '~/composables/useLocalization'
import { initialsFor } from '~/components/chat/chatComposerMenus'

defineProps<{
  /** "Every member will use …" (with the members changed in the same edit named as exceptions). */
  lead: string
  /** Members whose own different setting the change replaces, with that setting in one line. */
  overridden: readonly Readonly<{ name: string; setting: string }>[]
  /** Members working now that the change stops. */
  working: readonly string[]
  /** Members the node found working that the earlier lists did not name (nothing was saved). */
  refusedNames: readonly string[]
  busy: boolean
}>()
defineEmits<{ (e: 'cancel'): void; (e: 'confirm'): void }>()

const { t } = useLocalization()
const dialogRef = ref<HTMLElement | null>(null)
const cancelRef = ref<HTMLButtonElement | null>(null)
let opener: HTMLElement | null = null

// Focus starts on Cancel (the safe action) and returns to Save on close; Tab stays inside.
onMounted(async () => {
  opener = document.activeElement as HTMLElement | null
  await nextTick()
  cancelRef.value?.focus()
})
onBeforeUnmount(() => opener?.focus?.())

const trapFocus = (event: KeyboardEvent): void => {
  const focusable = Array.from(dialogRef.value?.querySelectorAll<HTMLElement>('button:not([disabled])') ?? [])
  if (!focusable.length) return
  const first = focusable[0]!, last = focusable[focusable.length - 1]!
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
}
</script>
