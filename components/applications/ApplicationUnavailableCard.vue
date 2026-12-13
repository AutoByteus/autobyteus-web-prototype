<template>
  <!-- refused-app-look-816 (design): the working card's layout greyed (slate-100, no shadow, slate-200 tile, slate-600
       name). Why it cannot open sits in an info icon right after the name (SR-008e); the footer holds the working card's
       own white Update button only when clicking it acts now for this viewer, else nothing (SR-008g).
       autobyteus-816 (UC-001..UC-006, UC-013): an installed application the node refused. It stays in Installed with
       its name, its version when known, a neutral tile (a refused package's icon is not trusted). An owner window also
       gets the ⋯ Remove… (when the install can be removed) and the node's message in the info popover. No Open, no
       running state. -->
  <div
    data-testid="application-unavailable-card"
    :data-application-id="application.id"
    :data-refusal="application.refusal"
    class="relative flex h-full w-full flex-col rounded-xl border border-slate-200 bg-slate-100 p-5 text-left shadow-none"
  >
    <div class="flex flex-1 flex-col">
      <div class="flex items-start gap-4">
        <ApplicationIconTile :application="{ name: application.name, iconAssetPath: null }" size="card" class="!bg-slate-200 !text-slate-500" />

        <div class="min-w-0 flex-1" :class="canRemove ? 'pr-7' : ''">
          <div class="flex min-w-0 items-center gap-1">
            <h3 class="min-w-0 truncate text-lg font-semibold text-slate-600">{{ application.name }}</h3>
            <!-- SR-008e: the reason, in an info icon right after the name (hover or keyboard focus shows it, a click pins it) -->
            <button
              ref="whyTrigger"
              type="button"
              data-testid="application-unavailable-why"
              class="relative z-10 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              :class="whyOpen ? 'bg-slate-200 text-slate-700' : ''"
              :aria-label="$t('applicationsPage.unavailable.why')"
              :aria-expanded="whyOpen"
              :aria-controls="whyOpen ? whyId : undefined"
              :aria-describedby="whyOpen ? whyId : undefined"
              @click.stop="togglePinned"
              @mouseenter="hoverOn"
              @mouseleave="hoverOff"
              @focus="onFocus"
              @blur="focused = false"
              @keydown.esc.stop.prevent="closeWhy"
            >
              <Icon icon="heroicons:information-circle" class="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <!-- SR-007f: the working card's subtitle rule (ApplicationCard.sourceLabel) -->
          <p v-if="sourceLabel" class="mt-0.5 truncate text-xs tabular-nums text-slate-600" :title="application.sourceKind === 'FILE' ? application.fileName ?? '' : ''" data-testid="application-unavailable-version">
            {{ sourceLabel }}
          </p>
        </div>

        <ApplicationCardMenu
          v-if="canRemove"
          class="!absolute right-3 top-3"
          :name="application.name"
          :can-info="false"
          :can-reload="false"
          :can-remove="true"
          :together="together"
          :disabled="Boolean(busyLabel)"
          @remove="$emit('remove', application)"
        />
      </div>

      <!-- What the node said after an update or remove failed (owner window) -->
      <div
        v-if="owner && failure"
        class="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm leading-5 text-red-800"
        role="alert"
        data-testid="application-unavailable-failed"
      >
        <Icon icon="heroicons:exclamation-circle" class="mt-0.5 h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
        <span lang="en">{{ failure }}</span>
      </div>

    </div>

    <div class="mt-5 flex min-h-[3.1875rem] flex-wrap items-center gap-2 border-t border-slate-200 pt-4 text-sm">
      <p v-if="busyLabel" class="flex items-center gap-2 text-sm text-slate-600" role="status" aria-live="polite" data-testid="application-unavailable-busy">
        <span class="h-3.5 w-3.5 animate-spin rounded-full border-2 border-slate-300 border-t-blue-600 motion-reduce:animate-none" aria-hidden="true" />
        {{ busyLabel }}
      </p>
      <!-- SR-008g: the working card's own Update button (outlined white, the only thing on the card that is not grey),
           shown only when clicking it acts now for this viewer. Otherwise the footer is empty; the info icon says why. -->
      <button
        v-else-if="action"
        type="button"
        :data-testid="`application-unavailable-${action}`"
        :aria-label="action === 'update' ? $t('applicationsPage.card.updateTitle', { version: listingItem?.version ?? '' }) : undefined"
        class="relative z-10 inline-flex items-center rounded-md border border-blue-200 bg-white px-3 py-1.5 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        @click="onClick"
      >
        {{ buttonText }}
        <span v-if="buttonVersion" class="ml-1 tabular-nums">{{ buttonVersion }}</span>
      </button>
    </div>

    <!-- SR-008e: the info popover (the ⋯ menu's surface: white, slate-200 border, shadow-lg) -->
    <Teleport to="body">
      <div
        v-if="whyOpen"
        :id="whyId"
        ref="whyPopover"
        role="tooltip"
        data-testid="application-unavailable-why-popover"
        class="fixed z-[70] w-64 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-left shadow-lg"
        :style="whyStyle"
        @mouseenter="hoverOn"
        @mouseleave="hoverOff"
      >
        <p v-for="sentence in whySentences" :key="sentence" class="text-sm leading-5 text-slate-700">{{ sentence }}</p>
        <!-- owner windows only: the node's message (the former Details) -->
        <p v-if="owner && application.detail" lang="en" class="mt-2 break-words border-t border-slate-100 pt-2 font-mono text-xs leading-5 text-slate-500" data-testid="application-unavailable-why-detail">{{ application.detail }}</p>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import { Icon } from '@iconify/vue'
import ApplicationCardMenu from '~/components/applications/ApplicationCardMenu.vue'
import ApplicationIconTile from '~/components/applications/ApplicationIconTile.vue'
import { useLocalization } from '~/composables/useLocalization'
// refused-app-look-816 (design): the source component (autobyteus-816) with the design's types; the template is the
// source's, restyled by this ticket.
import type { RefusedListingItem as ApplicationListingItem, UnavailableApplication } from '~/prototype/applications/refusedApplications'
type PackageAction = 'update' | 'reinstall' | 'remove' | 'reload'

const props = withDefaults(defineProps<{
  application: UnavailableApplication
  /** This window may update and remove on its node. */
  owner?: boolean
  /** The list's entry for this install (owner window): `installedPackageId` is this application's package. */
  listingItem?: ApplicationListingItem | null
  /** AutoByteus's list for this window: read and verified, read but unverified or unreachable, or not read yet. */
  listState?: 'verified' | 'unavailable' | 'loading'
  /** The names of every application of this install, runnable or refused. */
  together?: string[]
  listingPending?: string | null
  packagePending?: PackageAction | null
  failure?: string | null
}>(), {
  owner: false, listingItem: null, listState: 'loading', together: () => [], listingPending: null, packagePending: null, failure: null,
})

const emit = defineEmits<{
  (e: 'update', listingId: string): void
  (e: 'reinstall', application: UnavailableApplication): void
  (e: 'update-autobyteus'): void
  (e: 'remove', application: UnavailableApplication): void
}>()

const { t: $t } = useLocalization()

const canRemove = computed(() => props.owner && props.application.removable)
/** SR-007f: as the working card: a folder or file install says where it came from, a listing app shows its version, a
 *  window without the owner's rights shows nothing. */
const sourceLabel = computed(() => {
  if (!props.owner) return ''
  if (props.application.sourceKind === 'LOCAL_PATH') return $t('applicationsPage.card.fromFolder')
  if (props.application.sourceKind === 'FILE') return $t('applicationsPage.card.fromFile')
  return props.application.installedVersion ?? ''
})

/** Why the footer has no button (SR-008g), as the info popover's second sentence. */
type Blocked = 'ownerOnly' | 'notOutYet' | 'noLongerListed' | 'cannotReachList'

/**
 * SR-008g: the button only when its click acts now. 'update': a newer version this node runs is listed. 'reinstall': the
 * same version is listed (listing reinstall), or a file / folder install (its own reinstall). 'updateAutoByteus': where
 * AutoByteus updates itself. Otherwise null: no button, and `blocked` says why.
 */
const decision = computed((): { action: 'update' | 'reinstall' | 'updateAutoByteus' | null; blocked: Blocked | null } => {
  const application = props.application
  if (!props.owner) return { action: null, blocked: 'ownerOnly' }
  if (application.sourceKind === 'BUILT_IN' || application.refusal === 'NEEDS_NEWER_AUTOBYTEUS') return { action: 'updateAutoByteus', blocked: null }
  if (application.sourceKind === 'FILE' || application.sourceKind === 'LOCAL_PATH') return { action: 'reinstall', blocked: null }
  if (props.listState === 'unavailable') return { action: null, blocked: 'cannotReachList' }
  if (props.listState === 'verified' && props.listingItem?.updateAvailable) return { action: 'update', blocked: null }
  if (application.refusal === 'MADE_FOR_OLDER_AUTOBYTEUS') return { action: null, blocked: 'notOutYet' }
  if (props.listState === 'verified' && props.listingItem?.version === application.installedVersion) return { action: 'reinstall', blocked: null }
  return { action: null, blocked: 'noLongerListed' }
})
const action = computed(() => decision.value.action)
const buttonText = computed(() => {
  switch (action.value) {
    case 'update': return $t('applicationsPage.card.update')
    case 'updateAutoByteus': return $t('applicationsPage.unavailable.updateAutoByteus')
    default: return $t('applicationsPage.unavailable.reinstall')
  }
})
/** The version beside the words: the listed version for Update, the listing's minimum (SR-008c) for Update AutoByteus. */
const buttonVersion = computed(() => {
  if (action.value === 'update') return props.listingItem?.version ?? ''
  if (action.value === 'updateAutoByteus' && props.listingItem?.minimumAutoByteus) return `${props.listingItem.minimumAutoByteus}+`
  return ''
})
const onClick = () => {
  switch (action.value) {
    case 'update': emit('update', props.listingItem!.listingId); break
    case 'updateAutoByteus': emit('update-autobyteus'); break
    default: emit('reinstall', props.application)
  }
}

/** SR-008e: the popover's plain sentence, plus why there is no button (SR-008g). */
const whySentences = computed(() => {
  const application = props.application
  const minimum = props.listingItem?.minimumAutoByteus
  const sentences = [
    application.refusal === 'INVALID' ? $t('applicationsPage.unavailable.reason.broken')
      : application.refusal === 'NEEDS_NEWER_AUTOBYTEUS'
        ? (minimum ? $t('applicationsPage.unavailable.reason.newerMinimum', { minimum }) : $t('applicationsPage.unavailable.reason.newer'))
        : $t('applicationsPage.unavailable.reason.older'),
  ]
  const blocked = decision.value.blocked
  if (blocked) sentences.push($t(`applicationsPage.unavailable.reason.${blocked}`))
  return sentences
})

/** The info popover: open while hovered or keyboard-focused, or pinned by a click; Esc, an outside click or a scroll closes. */
const whyId = `application-unavailable-why-${props.application.id}`
const whyTrigger = ref<HTMLButtonElement | null>(null)
const whyPopover = ref<HTMLDivElement | null>(null)
const whyStyle = ref<Record<string, string>>({})
const pinned = ref(false)
const hovered = ref(false)
const focused = ref(false)
const whyOpen = computed(() => pinned.value || hovered.value || focused.value)
let hoverTimer: number | undefined

const place = (): void => {
  const box = whyTrigger.value?.getBoundingClientRect()
  if (!box) return
  const left = Math.min(Math.max(8, box.left - 12), window.innerWidth - 256 - 8)
  whyStyle.value = { top: `${Math.round(box.bottom + 6)}px`, left: `${Math.round(left)}px` }
}
const listen = (on: boolean): void => {
  const method = on ? 'addEventListener' : 'removeEventListener'
  document[method]('mousedown', onOutside)
  window[method]('scroll', closeWhy, true)
}
const hoverOn = (): void => { window.clearTimeout(hoverTimer); place(); hovered.value = true }
const hoverOff = (): void => { hoverTimer = window.setTimeout(() => { hovered.value = false }, 120) }
const onFocus = (event: FocusEvent): void => {
  if ((event.target as HTMLElement).matches(':focus-visible')) { place(); focused.value = true }
}
const togglePinned = async (): Promise<void> => {
  pinned.value = !pinned.value
  if (pinned.value) { place(); await nextTick(); listen(true) } else listen(false)
}
const onOutside = (event: MouseEvent): void => {
  const target = event.target as Node
  if (!whyPopover.value?.contains(target) && !whyTrigger.value?.contains(target)) closeWhy()
}
function closeWhy (): void {
  pinned.value = false
  hovered.value = false
  focused.value = false
  listen(false)
}
onBeforeUnmount(() => { window.clearTimeout(hoverTimer); listen(false) })

const busyLabel = computed(() => {
  if (!props.owner) return ''
  const pending = props.packagePending ?? props.listingPending
  if (!pending && props.listingItem?.busy) {
    // A verified update button becomes the same status on a poll as on a click (Words, UC-001).
    return action.value === 'update' ? $t('applicationsPage.state.updating') : $t('applicationsPage.state.busy')
  }
  switch (pending) {
    case null: return ''
    case 'update': return $t('applicationsPage.state.updating')
    case 'reinstall': return $t('applicationsPage.unavailable.reinstalling')
    case 'remove': return $t('applicationsPage.state.removing')
    default: return $t('applicationsPage.state.busy')
  }
})
</script>
