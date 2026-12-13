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
}

export interface RefusedListingItem { listingId: string; version: string | null; updateAvailable: boolean; busy: boolean }

export interface RefusedCardState {
  application: UnavailableApplication
  owner: boolean
  listingItem: RefusedListingItem | null
  listState: 'verified' | 'unavailable' | 'loading'
  listingPending: string | null
  failure: string | null
  /** SR-007: the desktop window's own AutoByteus versions (embedded node), for "Needs a newer AutoByteus". */
  autobyteusVersions: { current: string; available: string | null } | null
}

export const REFUSED_APPS_KEY = 'autobyteus.prototype.refusedApps'

export const refusedAppsSeeded = (): boolean => {
  try { return globalThis.localStorage?.getItem(REFUSED_APPS_KEY) === 'all' } catch { return false }
}

const app = (id: string, name: string, version: string | null, extra: Partial<UnavailableApplication> = {}): UnavailableApplication => ({
  id, packageId: `pkg-${id}`, name, installedVersion: version, sourceKind: 'LISTING', removable: true,
  listingId: `listing-${id}`, fileName: null, refusal: 'MADE_FOR_OLDER_AUTOBYTEUS',
  detail: 'Made for an older AutoByteus (application contract 6; this AutoByteus runs contract 7).', availableVersion: null, ...extra,
})

const card = (application: UnavailableApplication, extra: Partial<RefusedCardState> = {}): RefusedCardState => ({
  application, owner: true, listingItem: null, listState: 'verified', listingPending: null, failure: null, autobyteusVersions: null, ...extra,
})

const listed = (id: string, version: string | null, updateAvailable: boolean): RefusedListingItem => ({ listingId: `listing-${id}`, version, updateAvailable, busy: false })

/** The desktop grid's refused cards, one per state. Sorted by name with the working cards. */
export const REFUSED_CARDS: readonly RefusedCardState[] = Object.freeze([
  // (a) Update needed, with Update to {version}
  card(app('proofline', 'Proofline', '0.2.2', { availableVersion: '0.3.0' }), { listingItem: listed('proofline', '0.3.0', true) }),
  // (b) Update needed, no update yet
  card(app('draft-ledger', 'Draft Ledger', '1.4.0'), { listingItem: listed('draft-ledger', '1.4.0', false) }),
  // (c) Installed from a folder
  card(app('field-notes', 'Field Notes', '0.9.1', { sourceKind: 'LOCAL_PATH', listingId: null })),
  // (d) Needs newer AutoByteus, in the embedded node's own window: Update AutoByteus to {available}
  card(app('pulse-board', 'Pulse Board', '2.1.0', { refusal: 'NEEDS_NEWER_AUTOBYTEUS', detail: 'Needs a newer AutoByteus (application contract 8; this AutoByteus runs contract 7).' }), {
    listingItem: listed('pulse-board', '2.1.0', false), autobyteusVersions: { current: '1.4.2', available: '1.5.0' },
  }),
  // (e) Broken: a listing app at the listed version -> Reinstall; Details open
  card(app('inbox-sorter', 'Inbox Sorter', '1.2.0', {
    refusal: 'INVALID',
    detail: 'application.json: "entry" must name a file inside the package (got "../ui/index.html").',
  }), { listingItem: listed('inbox-sorter', '1.2.0', false) }),
  // (e) broken, installed from a file -> Reinstall its file
  card(app('weekly-digest', 'Weekly Digest', '0.4.0', {
    refusal: 'INVALID', sourceKind: 'FILE', listingId: null, fileName: 'weekly-digest-0.4.0.zip',
    detail: 'ui/index.html is missing from the package.',
  })),
  // (e) broken, a folder -> Fix its folder
  card(app('lab-console', 'Lab Console', '0.1.0', {
    refusal: 'INVALID', sourceKind: 'LOCAL_PATH', listingId: null,
    detail: 'application.json could not be read: Unexpected token } in JSON at line 14.',
  })),
  // (e) Reinstalling…
  card(app('receipt-scanner', 'Receipt Scanner', '2.0.0', {
    refusal: 'INVALID', detail: 'backend/main.js is missing from the package.',
  }), { listingItem: listed('receipt-scanner', '2.0.0', false), listingPending: 'reinstall' }),
  // (f) A window without the owner's rights
  card(app('quote-builder', 'Quote Builder', '0.5.0', { availableVersion: '0.6.0' }), { owner: false }),
  // (g) Updating…
  card(app('meeting-brief', 'Meeting Brief', '1.0.3', { availableVersion: '1.1.0' }), { listingItem: listed('meeting-brief', '1.1.0', true), listingPending: 'update' }),
  // (h) The update failed (the node's message), the button stays to try again
  card(app('ticket-triage', 'Ticket Triage', '0.7.0', { availableVersion: '0.8.0' }), {
    listingItem: listed('ticket-triage', '0.8.0', true),
    failure: 'The download of Ticket Triage 0.8.0 was interrupted. Try again.',
  }),
])

/** The phone's refused rows: one per phone label and remedy line. */
export const REFUSED_PHONE_APPS: readonly UnavailableApplication[] = Object.freeze([
  app('proofline', 'Proofline', '0.2.2', { availableVersion: '0.3.0' }),
  app('pulse-board', 'Pulse Board', '2.1.0', { refusal: 'NEEDS_NEWER_AUTOBYTEUS' }),
  app('inbox-sorter', 'Inbox Sorter', '1.2.0', { refusal: 'INVALID' }),
])
