<template>
  <!-- applications-page-774 (design): one page for the node's applications. Settings → Applications and the Applications
       on/off switch are gone; everything they held is here.
       - Installed: the node's applications, shown at once (Open, or Running with Stop and Enter). An owner window also sees
         Update to x, a ⋯ with Reload (folders) and Remove…, and every state of an install.
       - Available to install: the signed list's applications this node has not installed (owner window; the list is
         fetched when the page opens), with Install. Its banners (cannot be reached / not verified, Try again), loading,
         empty and "every application is installed" lines live in this section.
       - Toolbar: "Install from file or folder" (owner window) opens the dialog, like Skills → Sources; Refresh.
       - A window without the owner credential: installed applications only, and the note that names the node. -->
  <div class="h-full flex-1 overflow-auto bg-slate-50">
    <div class="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8">
      <!-- The buttons go below the title as one row where they do not fit beside it. -->
      <header class="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <!-- application-full-mode-exit-732 (REQ-010): the developer sentence under the title is gone. -->
          <h1 class="text-3xl font-semibold text-slate-900">{{ $t('applications.pages.applications.index.title') }}</h1>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <!-- autobyteus-1083 (design): the way to an app of his own, as Create Agent on the Agents page. -->
          <NuxtLink to="/app-builder" data-testid="applications-build" class="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2">{{ $t('appBuilder.buildAnApp') }}</NuxtLink>
          <button
            v-if="owner"
            type="button"
            data-testid="applications-install-your-own"
            class="inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
            @click="installDialogOpen = true"
          >
            {{ $t('applicationsPage.installYourOwn') }}
          </button>
          <button
            type="button"
            data-testid="applications-refresh"
            class="inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
            :disabled="refreshing"
            @click="refresh"
          >
            {{ refreshing
              ? $t('applications.pages.applications.index.refreshingCatalog')
              : $t('applications.pages.applications.index.refreshCatalog') }}
          </button>
        </div>
      </header>

      <!-- No owner credential for this window's node: installing code on it is an owner action -->
      <div v-if="!owner" class="mb-6 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-700" data-testid="applications-owner-note">
        <Icon icon="heroicons:lock-closed" class="mt-1 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
        <p>
          {{ $t('applicationsPage.ownerOnly', { node: nodeName }) }}
          <NuxtLink to="/nodes?nodeTab=manage" class="font-medium text-blue-700 hover:text-blue-800">{{ $t('applicationsPage.ownerOnlyLink') }}</NuxtLink>
        </p>
      </div>

      <div v-if="loading && applications.length === 0" class="rounded-xl border border-slate-200 bg-white py-20 text-center shadow-sm">
        <div class="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-b-2 border-blue-600"></div>
        <p class="text-slate-600">{{ $t('applications.pages.applications.index.loadingApplications') }}</p>
      </div>

      <div v-else-if="error" class="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        <p class="font-semibold">{{ $t('applications.pages.applications.index.unableToLoadApplications') }}</p>
        <p class="mt-1">{{ error.message }}</p>
      </div>

      <div v-else class="flex flex-col gap-10">
        <!-- Installed: shown whenever something is installed, or (nothing installed) when there is nothing to install below -->
        <section v-if="installed.length > 0 || !showAvailable" aria-labelledby="applications-installed-title" data-testid="applications-installed">
          <h2 v-if="showAvailable" id="applications-installed-title" class="mb-3 text-base font-semibold text-slate-900">{{ $t('applicationsPage.installed') }}</h2>
          <h2 v-else id="applications-installed-title" class="sr-only">{{ $t('applicationsPage.installed') }}</h2>
          <div v-if="installed.length === 0" class="rounded-xl border border-slate-200 bg-white py-16 text-center shadow-sm" data-testid="applications-nothing-installed">
            <h3 class="text-lg font-semibold text-slate-900">{{ $t('applicationsPage.nothingInstalled') }}</h3>
          </div>
          <div v-else class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            <template v-for="entry in installedEntries" :key="entry.key">
            <ApplicationCard
              v-if="entry.kind === 'runnable'"
              :application="entry.application"
              :owner="owner"
              :pkg="packageOf(entry.application)"
              :listing-item="listingItemOf(entry.application)"
              :together="togetherOf(entry.application)"
              :listing-pending="listingPendingOf(entry.application)"
              :package-pending="page.pending[entry.application.packageId] ?? null"
              :failure="failureOf(entry.application)"
              :failed-update="failedUpdateOf(entry.application)"
              :mark="page.marks[entry.application.packageId] ?? null"
              :list-verified="listing.listing?.status === 'VERIFIED'"
              @open="openApplication"
              @settings="openSettings"
              @update="update"
              @reload="page.reload"
              @remove="(app: ApplicationCatalogEntry) => page.askRemove(app, packageOf(app), listingItemOf(app))"
            />
            <!-- refused-app-look-816 (design): an installed application the node refused (autobyteus-816) -->
            <ApplicationUnavailableCard
              v-else
              :application="entry.state.application"
              :owner="owner && entry.state.owner"
              :listing-item="entry.state.listingItem"
              :list-state="entry.state.listState"
              :together="[entry.state.application.name]"
              :listing-pending="entry.state.application.id in refusedPending ? refusedPending[entry.state.application.id] : entry.state.listingPending"
              :failure="entry.state.application.id in refusedFailure ? refusedFailure[entry.state.application.id] : entry.state.failure"
@update="updateRefused(entry.state)"
              @reinstall="reinstallRefused(entry.state)"
              @update-autobyteus="navigateTo('/settings?section=updates')"
            />
            </template>
          </div>
        </section>

        <!-- Available to install (owner window) -->
        <section v-if="showAvailable" aria-labelledby="applications-available-title" data-testid="applications-available">
          <h2 id="applications-available-title" class="mb-3 text-base font-semibold text-slate-900">{{ $t('applicationsPage.available') }}</h2>

          <div v-if="listing.listing?.status === 'UNVERIFIED'" class="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-800" role="alert" data-testid="applications-listing-unverified">
            <Icon icon="heroicons:exclamation-circle" class="mt-1 h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
            <p>
              {{ $t('applicationsPage.listing.unverified') }}
              <button type="button" class="ml-1 font-medium underline underline-offset-2 hover:text-red-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500" data-testid="applications-listing-retry" @click="listing.read(true)">{{ $t('applicationsPage.listing.retry') }}</button>
            </p>
          </div>
          <div v-else-if="listing.listing?.status === 'UNREACHABLE'" class="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-700" role="status" data-testid="applications-listing-offline">
            <Icon icon="heroicons:signal-slash" class="mt-1 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            <p>
              {{ $t('applicationsPage.listing.unreachable') }}
              <button type="button" class="ml-1 font-medium text-blue-700 underline underline-offset-2 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="applications-listing-retry" @click="listing.read(true)">{{ $t('applicationsPage.listing.retry') }}</button>
            </p>
          </div>
          <div v-else-if="listing.error" class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert" data-testid="applications-listing-error">{{ listing.error }}</div>
          <p v-else-if="!listing.listing" class="flex items-center gap-2 text-sm text-slate-500" data-testid="applications-listing-loading">
            <span class="h-3.5 w-3.5 animate-spin rounded-full border-2 border-slate-200 border-t-slate-500 motion-reduce:animate-none" aria-hidden="true" />
            {{ $t('applicationsPage.loading') }}
          </p>
          <p v-else-if="listing.items.length === 0" class="text-sm text-slate-500" data-testid="applications-listing-empty">{{ $t('applicationsPage.listing.empty') }}</p>
          <p v-else-if="available.length === 0" class="text-sm text-slate-500" data-testid="applications-all-installed">{{ $t('applicationsPage.allInstalled') }}</p>
          <div v-else class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            <ApplicationAvailableCard
              v-for="item in available"
              :key="item.listingId"
              :item="item"
              :can-install="listing.canInstall"
              :pending="listing.pending[item.listingId] ?? null"
              :failure="listing.failures[item.listingId] ?? null"
              @install="page.install"
            />
          </div>
        </section>
      </div>
    </div>

    <ApplicationInstallDialog v-if="installDialogOpen" @close="installDialogOpen = false" />
    <ApplicationRemoveDialog :target="page.removing" @cancel="page.removing = null" @confirm="page.confirmRemove" />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { Icon } from '@iconify/vue'
import ApplicationAvailableCard from '~/components/applications/ApplicationAvailableCard.vue'
import ApplicationCard from '~/components/applications/ApplicationCard.vue'
import ApplicationUnavailableCard from '~/components/applications/ApplicationUnavailableCard.vue'
import { REFUSED_CARDS, refusedAppsSeeded, type RefusedCardState } from '~/prototype/applications/refusedApplications'
import ApplicationInstallDialog from '~/components/applications/ApplicationInstallDialog.vue'
import ApplicationRemoveDialog from '~/components/applications/ApplicationRemoveDialog.vue'
import { useLocalization } from '~/composables/useLocalization'
import { useApplicationListingStore } from '~/stores/applicationListingStore'
import { useApplicationPackagesStore } from '~/stores/applicationPackagesStore'
import { useApplicationStore, type ApplicationCatalogEntry } from '~/stores/applicationStore'
import { useApplicationsPageStore } from '~/stores/applicationsPageStore'
import { useNodeStore } from '~/stores/nodeStore'
import { useWindowNodeContextStore } from '~/stores/windowNodeContextStore'

const { t: $t } = useLocalization()
const applicationStore = useApplicationStore()
const { applications: catalog, loading, error } = storeToRefs(applicationStore)
const listing = useApplicationListingStore()
const packages = useApplicationPackagesStore()
const page = useApplicationsPageStore()
const nodeStore = useNodeStore()
const windowNode = useWindowNodeContextStore()

const installDialogOpen = ref(false)
const refreshing = ref(false)

const owner = computed(() => page.isOwner)
const nodeName = computed(() => nodeStore.getEntryById(windowNode.entryId)?.name ?? $t('applicationsPage.thisNode'))
const applications = computed(() => catalog.value)
const installed = computed(() => [...catalog.value].sort((a, b) => a.name.localeCompare(b.name)))
/** refused-app-look-816 (design): the Installed grid's entries, runnable and refused, by name (as the source sorts them). */
const installedEntries = computed(() => [
  ...installed.value.map((application) => ({ kind: 'runnable' as const, key: application.id, name: application.name, application })),
  ...(refusedAppsSeeded() ? REFUSED_CARDS : []).map((state) => ({ kind: 'refused' as const, key: `refused:${state.application.id}`, name: state.application.name, state })),
].sort((a, b) => a.name.localeCompare(b.name)))
/** SR-008a: Reinstall runs the source's own action: a file install opens the Install-from-file dialog; a folder or a
 *  listing app shows Reinstalling… (the folder reload / the listing reinstall), then the scripted outcome. */
const reinstallRefused = (state: RefusedCardState) => {
  if (state.application.sourceKind === 'FILE') { installDialogOpen.value = true; return }
  updateRefused(state, 'reinstall')
}
/** Update on a refused card: Updating… for a moment, then the node's (scripted) failure, so both states can be seen. */
const refusedPending = ref<Record<string, string | null>>({})
const refusedFailure = ref<Record<string, string | null>>({})
const updateRefused = (state: RefusedCardState, action: 'update' | 'reinstall' = 'update') => {
  const id = state.application.id
  refusedFailure.value = { ...refusedFailure.value, [id]: null }
  refusedPending.value = { ...refusedPending.value, [id]: action }
  window.setTimeout(() => {
    refusedPending.value = { ...refusedPending.value, [id]: null }
    refusedFailure.value = { ...refusedFailure.value, [id]: action === 'reinstall' && state.application.sourceKind === 'LOCAL_PATH' ? `${state.application.name}: application.json could not be read (line 14).` : `The download of ${state.application.name} ${state.listingItem?.version ?? ''} was interrupted. Try again.` }
  }, 2500)
}
const available = computed(() => listing.items.filter((item) => item.installedPackageId === null && item.version !== null))
/** The Available section shows for an owner, with the list or with what the list could not do. */
const showAvailable = computed(() => owner.value)

const packageOf = (application: ApplicationCatalogEntry) => packages.applicationPackages.find((row) => row.packageId === application.packageId) ?? null
const listingItemOf = (application: ApplicationCatalogEntry) => listing.items.find((item) => item.installedPackageId === application.packageId) ?? null
const togetherOf = (application: ApplicationCatalogEntry) => catalog.value
  .filter((candidate) => candidate.packageId === application.packageId).map((candidate) => candidate.name).sort((a, b) => a.localeCompare(b))
const listingPendingOf = (application: ApplicationCatalogEntry) => {
  const item = listingItemOf(application)
  return item ? listing.pending[item.listingId] ?? null : null
}
const updateFailed = ref<Record<string, boolean>>({})
const failureOf = (application: ApplicationCatalogEntry) => {
  const item = listingItemOf(application)
  return (item ? listing.failures[item.listingId] : null) ?? page.failures[application.packageId] ?? null
}
const failedUpdateOf = (application: ApplicationCatalogEntry) => {
  const item = listingItemOf(application)
  return Boolean(item && updateFailed.value[item.listingId] && listing.failures[item.listingId])
}

const update = async (listingId: string): Promise<void> => {
  updateFailed.value[listingId] = true
  await page.update(listingId)
}

const refresh = async (): Promise<void> => {
  refreshing.value = true
  try { await page.refresh() } finally { refreshing.value = false }
}

// autobyteus-1083, part two (design): Open goes straight into an application that has nothing missing; its page with
// the settings is one click away on every card.
const { openApplication } = useApplicationOpening()
const openSettings = async (applicationId: string): Promise<void> => {
  await navigateTo(`/applications/${encodeURIComponent(applicationId)}`)
}

// An install the list reports (another window's, or one that finished while the page polled) that the installed
// applications do not hold yet: read them again, so the card moves from Available to Installed.
watch(() => listing.items.map((item) => item.installedPackageId).filter(Boolean).join('|'), () => {
  const missing = listing.items.some((item) => item.installedPackageId && !catalog.value.some((app) => app.packageId === item.installedPackageId))
  if (missing) void applicationStore.fetchApplications(true)
})

onMounted(() => { void page.open(); void nodeStore.initializeRegistry().catch(() => undefined) })
// Another node binding this window opens the page again for that node.
watch(() => windowNode.bindingRevision, () => { void page.open() })
onBeforeUnmount(() => page.close())
</script>
