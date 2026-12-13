// refused-app-look-816 (design): installed applications the node refused (autobyteus-816), as the Installed grid and the
// phone's list show them. Every name, version and message here is invented. The source reads them from
// `listUnavailableApplications`; this design reads them from this module when the starting state asks for it:
//
//   localStorage `autobyteus.prototype.refusedApps` = `all`
//
// Each desktop entry carries the card's inputs for one state of the Words table (autobyteus-816 design-spec.md), so the
// grid shows every state beside the working cards at once. `owner: false` on one entry stands for a window without the
// owner's rights (in the product every card of such a window looks like it).

export type ApplicationRefusal = 'MADE_FOR_OLDER_AUTOBYTEUS' | 'NEEDS_NEWER_AUTOBYTEUS' | 'INVALID'

export interface UnavailableApplication {
  id: string
  packageId: string
  name: string
  installedVersion: string | null
  sourceKind: 'BUILT_IN' | 'LOCAL_PATH' | 'LISTING' | 'FILE'
  removable: boolean
  listingId: string | null
  fileName: string | null
  refusal: ApplicationRefusal
  detail: string | null
  /** SR-007: the listing's newer version that runs here (LISTING rows), else null. */
  availableVersion: string | null
  /** SR-008g (phone): the minimum AutoByteus, only when the row's source knows it (the phone reads no list). */
  minimumAutoByteus?: string | null
}

export interface RefusedListingItem { listingId: string; version: string | null; updateAvailable: boolean; busy: boolean; minimumAutoByteus?: string | null }

export interface RefusedCardState {
  application: UnavailableApplication
  owner: boolean
  listingItem: RefusedListingItem | null
  listState: 'verified' | 'unavailable' | 'loading'
  listingPending: string | null
  failure: string | null
}

export const REFUSED_APPS_KEY = 'autobyteus.prototype.refusedApps'

export const refusedAppsSeeded = (): boolean => {
  try { return globalThis.localStorage?.getItem(REFUSED_APPS_KEY) === 'all' } catch { return false }
}

const app = (id: string, name: string, version: string | null, extra: Partial<UnavailableApplication> = {}): UnavailableApplication => ({
  id, packageId: `pkg-${id}`, name, installedVersion: version, sourceKind: 'LISTING', removable: true,
  listingId: `listing-${id}`, fileName: null, refusal: 'MADE_FOR_OLDER_AUTOBYTEUS', detail: null, availableVersion: null, ...extra,
})

const card = (application: UnavailableApplication, extra: Partial<RefusedCardState> = {}): RefusedCardState => ({
  application, owner: true, listingItem: null, listState: 'verified', listingPending: null, failure: null, ...extra,
})

const listed = (id: string, version: string | null, updateAvailable: boolean): RefusedListingItem => ({ listingId: `listing-${id}`, version, updateAvailable, busy: false })

/** The desktop grid's refused cards, one per SR-008g state. Sorted by name with the working cards. */
export const REFUSED_CARDS: readonly RefusedCardState[] = Object.freeze([
  // (a) Needs an update + Update {version}: listing, made for an older AutoByteus, a newer version listed
  card(app('proofline', 'Proofline', '0.2.2', { availableVersion: '0.3.0', detail: 'Proofline 0.2.2 declares application API 1; this node supports API 2 and newer.' }), { listingItem: listed('proofline', '0.3.0', true) }),
  // (b) old, nothing newer listed: no button; the info icon adds "No new version yet." (SR-008g)
  card(app('draft-ledger', 'Draft Ledger', '1.4.0', { detail: 'Draft Ledger 1.4.0 declares application API 1; this node supports API 2 and newer.' }), { listingItem: listed('draft-ledger', '1.4.0', false) }),
  // (c) Needs reinstall + Reinstall: folder install made for an older AutoByteus (runs the folder reload)
  card(app('field-notes', 'Field Notes', '0.9.1', { sourceKind: 'LOCAL_PATH', listingId: null })),
  // (d) needs a newer AutoByteus: Update AutoByteus 1.5.17+ (Settings → Updates)
  card(app('pulse-board', 'Pulse Board', '2.1.0', { refusal: 'NEEDS_NEWER_AUTOBYTEUS', detail: 'Pulse Board 2.1.0 declares application API 3; this node supports up to API 2.' }), { listingItem: { ...listed('pulse-board', '2.1.0', false), minimumAutoByteus: '1.5.17' } }),
  // (e1) Needs reinstall + Reinstall: listing, broken, the same version listed (listing reinstall)
  card(app('inbox-sorter', 'Inbox Sorter', '1.2.0', { refusal: 'INVALID', detail: 'application.json: "entry" points to ui/index.html, which is missing.' }), { listingItem: listed('inbox-sorter', '1.2.0', false) }),
  // (e2) Needs reinstall + Reinstall: file install, broken (opens the Install-from-file dialog)
  card(app('weekly-digest', 'Weekly Digest', '0.4.0', { refusal: 'INVALID', sourceKind: 'FILE', listingId: null, fileName: 'weekly-digest-0.4.0.zip' })),
  // (e3) Needs reinstall + Reinstall: folder install, broken (folder reload)
  card(app('lab-console', 'Lab Console', '0.1.0', { refusal: 'INVALID', sourceKind: 'LOCAL_PATH', listingId: null })),
  // (e4) Reinstalling…
  card(app('receipt-scanner', 'Receipt Scanner', '2.0.0', { refusal: 'INVALID' }), { listingItem: listed('receipt-scanner', '2.0.0', false), listingPending: 'reinstall' }),
  // (e5) broken, no longer listed: no button; the info icon adds "No longer listed." (SR-008g)
  card(app('snippet-vault', 'Snippet Vault', '0.3.1', { refusal: 'INVALID', detail: 'application.json could not be read: unexpected end of input at line 14.' }), { listingItem: null }),
  // (f) a window without the owner's rights: no button, no ⋯; the info icon adds "Only the node's owner can fix it." (the node's message is not shown)
  card(app('quote-builder', 'Quote Builder', '0.5.0', { availableVersion: '0.6.0', detail: 'Quote Builder 0.5.0 declares application API 1; this node supports API 2 and newer.' }), { owner: false }),
  // (g) Updating…
  card(app('meeting-brief', 'Meeting Brief', '1.0.3', { availableVersion: '1.1.0' }), { listingItem: listed('meeting-brief', '1.1.0', true), listingPending: 'update' }),
  // (h) The update failed (the node's message), the button stays to try again
  card(app('ticket-triage', 'Ticket Triage', '0.7.0', { availableVersion: '0.8.0' }), {
    listingItem: listed('ticket-triage', '0.8.0', true),
    failure: 'The download of Ticket Triage 0.8.0 was interrupted. Try again.',
  }),
])

/** The phone's refused rows: one per line. */
export const REFUSED_PHONE_APPS: readonly UnavailableApplication[] = Object.freeze([
  app('inbox-sorter', 'Inbox Sorter', '1.2.0', { refusal: 'INVALID' }),
  app('proofline', 'Proofline', '0.2.2', { availableVersion: '0.3.0' }),
  app('pulse-board', 'Pulse Board', '2.1.0', { refusal: 'NEEDS_NEWER_AUTOBYTEUS' }),
])
