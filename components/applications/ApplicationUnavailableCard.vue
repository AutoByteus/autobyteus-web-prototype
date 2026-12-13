<template>
  <!-- refused-app-look-816 (design): the working card's layout greyed (slate-100, no shadow, slate-200 tile, slate-600
       name); the working card's own white Update / Reinstall button, or the one grey line when there is no button (SR-008b).
       autobyteus-816 (UC-001..UC-006, UC-013): an installed application the node refused. It stays in Installed with
       its name, its version when known, a neutral tile (a refused package's icon is not trusted), why it does not open
       and what to do: Update to x when AutoByteus's list has a version this node runs (the page's own update), else
       the plain words of the design's Words table. An owner window also gets the ⋯ Remove… (when the install can be
       removed) and the node's message under Details. No Open, no running state. -->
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
          <h3 class="max-w-full truncate text-lg font-semibold text-slate-600">{{ application.name }}</h3>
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
      <button
        v-else-if="remedy === 'update'"
        type="button"
        data-testid="application-unavailable-update"
        :aria-label="$t('applicationsPage.card.updateTitle', { version: listingItem?.version ?? '' })"
        class="relative z-10 inline-flex items-center rounded-md border border-blue-200 bg-white px-3 py-1.5 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-60"
        @click="$emit('update', listingItem!.listingId)"
      >
        {{ $t('applicationsPage.card.update') }}
        <span class="ml-1 tabular-nums">{{ listingItem?.version }}</span>
      </button>
      <!-- SR-008b: the working card's own Update button (outlined white), and Reinstall exactly the same; the only thing on
           the card that is not grey. SR-008a: Reinstall runs the source's own action (listing reinstall, the file dialog, the folder reload) -->
      <button
        v-else-if="remedy === 'reinstall'"
        type="button"
        data-testid="application-unavailable-reinstall"
        class="relative z-10 inline-flex items-center rounded-md border border-blue-200 bg-white px-3 py-1.5 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-60"
        @click="$emit('reinstall', application)"
      >
        {{ $t('applicationsPage.unavailable.reinstall') }}
      </button>
      <!-- SR-008b: no button: the one line, in the card's grey text (no amber, no icon), like the working card's footer line -->
      <p v-else class="text-sm leading-5 text-slate-600" data-testid="application-unavailable-reason">{{ needText }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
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

defineEmits<{
  (e: 'update', listingId: string): void
  (e: 'reinstall', application: UnavailableApplication): void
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

/** SR-008 (DEC-013, DEC-014): what the app needs, and the one button that does it (null: the line only). */
const need = computed((): 'needsUpdate' | 'needsReinstall' | 'needsNewer' => {
  const application = props.application
  if (application.sourceKind === 'BUILT_IN' || application.refusal === 'NEEDS_NEWER_AUTOBYTEUS') return 'needsNewer'
  if (application.sourceKind === 'FILE' || application.sourceKind === 'LOCAL_PATH') return 'needsReinstall'
  if (application.refusal === 'MADE_FOR_OLDER_AUTOBYTEUS') return 'needsUpdate'
  return props.listState === 'verified' && props.listingItem?.updateAvailable ? 'needsUpdate' : 'needsReinstall'
})
const needText = computed(() => {
  if (need.value !== 'needsNewer') return $t(`applicationsPage.unavailable.${need.value}`)
  // SR-008c (DEC-016): "Needs AutoByteus {minimum}+" where the listing names the release, else "Needs a newer AutoByteus"
  return props.listingItem?.minimumAutoByteus ? $t('applicationsPage.card.needsMinimum', { minimum: props.listingItem.minimumAutoByteus }) : $t('applicationsPage.card.needsNewer')
})
const remedy = computed((): 'update' | 'reinstall' | null => {
  const application = props.application
  if (!props.owner || need.value === 'needsNewer') return null
  if (application.sourceKind === 'FILE' || application.sourceKind === 'LOCAL_PATH') return 'reinstall'
  if (props.listState !== 'verified') return null
  if (props.listingItem?.updateAvailable) return 'update'
  return application.refusal === 'INVALID' && props.listingItem?.version === application.installedVersion ? 'reinstall' : null
})

const busyLabel = computed(() => {
  if (!props.owner) return ''
  const pending = props.packagePending ?? props.listingPending
  if (!pending && props.listingItem?.busy) {
    // A verified update button becomes the same status on a poll as on a click (Words, UC-001).
    return remedy.value === 'update' ? $t('applicationsPage.state.updating') : $t('applicationsPage.state.busy')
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
