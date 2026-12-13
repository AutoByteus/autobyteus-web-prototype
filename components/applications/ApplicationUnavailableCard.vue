<template>
  <!-- refused-app-look-816 (design): greyed card (slate-100, no shadow, slate-200 tile, slate-600 name), bright Update.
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
          <p class="mt-2 flex items-start gap-1.5 text-sm leading-5 text-amber-800" data-testid="application-unavailable-reason">
            <Icon icon="heroicons:exclamation-triangle-20-solid" class="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
            <span>
              <!-- SR-007b: the label only; the reason is in Details (owner) -->
              <span v-if="application.refusal === 'MADE_FOR_OLDER_AUTOBYTEUS'" class="font-semibold">{{ $t('applicationsPage.unavailable.needsUpdate') }}</span>
              <span v-else-if="application.refusal === 'NEEDS_NEWER_AUTOBYTEUS'" class="font-semibold">{{ $t('applicationsPage.unavailable.needsNewer') }}</span>
              <span v-else class="font-semibold">{{ $t('applicationsPage.unavailable.invalid') }}</span>
            </span>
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

      <!-- The node's message, for the owner only (it may name this computer's folders) -->
      <!-- SR-007e: Details only on a Broken card (owner), closed by default -->
      <details v-if="owner && application.detail && application.refusal === 'INVALID'" class="mt-3 text-sm text-slate-600" data-testid="application-unavailable-details">
        <summary class="cursor-pointer select-none text-xs font-medium text-slate-600 hover:text-slate-900">{{ $t('applicationsPage.unavailable.details') }}</summary>
        <p lang="en" class="mt-1.5 whitespace-pre-wrap break-words rounded-md bg-white px-2.5 py-2 font-mono text-xs leading-5 text-slate-700" data-testid="application-unavailable-detail">{{ application.detail }}</p>
      </details>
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
        class="inline-flex items-center rounded-md bg-blue-600 px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        @click="$emit('update', listingItem!.listingId)"
      >
        {{ $t('applicationsPage.card.update') }}
        <span class="ml-1 tabular-nums">{{ listingItem?.version }}</span>
      </button>
      <!-- SR-007 (DEC-011): Reinstall for a broken listing app at the listed version, styled like Update -->
      <button
        v-else-if="remedy === 'reinstall'"
        type="button"
        data-testid="application-unavailable-reinstall"
        class="inline-flex items-center rounded-md bg-blue-600 px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        @click="$emit('reinstall', listingItem!.listingId)"
      >
        {{ $t('applicationsPage.unavailable.reinstall') }}
      </button>
      <!-- SR-007: the embedded node's own window knows both AutoByteus versions -->
      <p v-else-if="remedy === 'updateAutoByteus' && autobyteusVersions?.available" class="text-sm leading-5 text-slate-600" data-testid="application-unavailable-remedy">
        {{ $t('applicationsPage.unavailable.updateAutoByteusTo', { available: autobyteusVersions.available }) }}
      </p>
      <p v-else-if="remedy" class="text-sm leading-5 text-slate-600" data-testid="application-unavailable-remedy">{{ $t(`applicationsPage.unavailable.${remedy}`) }}</p>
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
  /** SR-007: this desktop window's own AutoByteus versions (appUpdateStore), when it is the app's embedded node. */
  autobyteusVersions?: { current: string; available: string | null } | null
}>(), {
  owner: false, listingItem: null, listState: 'loading', together: () => [], listingPending: null, packagePending: null, failure: null, autobyteusVersions: null,
})

defineEmits<{
  (e: 'update', listingId: string): void
  (e: 'reinstall', listingId: string): void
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

/**
 * The Words table's desktop remedy: 'update' is the button; any other value names its text. Null while AutoByteus's
 * list is still being read (it decides between the button and the words), and for an INVALID install (Details says why).
 */
const remedy = computed((): 'update' | 'reinstall' | 'fileAgain' | 'fixFolder' | 'noLongerListed' | 'ownerCanUpdate' | 'updateAutoByteus' | 'newerFile' | 'newerFolder' | 'notOutYet' | 'cannotCheck' | null => {
  const application = props.application
  if (!props.owner) return 'ownerCanUpdate'
  if (application.sourceKind === 'BUILT_IN' || application.refusal === 'NEEDS_NEWER_AUTOBYTEUS') return 'updateAutoByteus'
  if (application.refusal === 'INVALID') {
    // SR-007: by source. Listing: Reinstall at the listed version, Update when a newer one is listed.
    if (application.sourceKind === 'FILE') return 'fileAgain'
    if (application.sourceKind === 'LOCAL_PATH') return 'fixFolder'
    if (props.listState === 'unavailable') return 'cannotCheck'
    if (props.listState !== 'verified') return null
    if (props.listingItem?.updateAvailable) return 'update'
    return props.listingItem?.version === application.installedVersion ? 'reinstall' : 'noLongerListed'
  }
  if (application.sourceKind === 'FILE') return 'newerFile'
  if (application.sourceKind === 'LOCAL_PATH') return 'newerFolder'
  if (props.listState === 'unavailable') return 'cannotCheck'
  if (props.listState !== 'verified') return null
  return props.listingItem?.updateAvailable ? 'update' : 'notOutYet'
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
