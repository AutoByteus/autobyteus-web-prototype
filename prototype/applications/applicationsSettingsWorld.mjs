/**
 * applications-settings-baseline-refresh-774 (source origin/personal@f527ea0a18): the node beneath Settings → Applications.
 * One synthetic world answers both sides: the baseline (utils/apolloClient.ts and the fetch wrapper in
 * plugins/00.prototype-state.client.ts) and the source-side observation node (prototype/source-observation/mock-node.mjs).
 *
 * It holds the signed listing the node last read, the applications installed on it (from the listing, a folder or a file)
 * and the applications catalog those installs make. Every name, publisher, description, version, path, file name, icon
 * and message is invented and illustrative. Outcomes are scripted: nothing is downloaded, read, checked or installed.
 *
 * Starting state: `autobyteus.prototype.applicationsSettings` (localStorage on the baseline; `applicationsSettings` in the
 * POST body of `/__prototype/scenario` on the observation node). Values: '' (default), 'more', 'empty', 'unreachable',
 * 'unverified', 'read_fails', 'not_owner', 'failures', 'capability_fails'. A change of scenario or starting state starts the world again;
 * a page reload does too on the baseline.
 */

// autobyteus-1083 (design): the apps the App Builder built are installed from their folders, like any folder application.
import { builtPackages, removeApp } from '../appBuilder/appBuilderWorld.mjs'

export const APPLICATIONS_SETTINGS_SEEDS = Object.freeze({
  '': 'A verified listing: an installed application with an update, an installed one, one to install, one that needs a newer AutoByteus; one folder install.',
  more: 'The rarer card states: an update that needs a newer AutoByteus, an install another window is running (3 s), an installed application the listing no longer holds; and a file install.',
  empty: 'A verified listing with nothing to offer, and nothing installed yourself.',
  unreachable: 'The listing cannot be reached; the installed listing applications show alone.',
  unverified: 'The listing did not verify; the installed listing applications show alone.',
  read_fails: 'The node cannot answer the listing at all (the section shows the node\'s message).',
  not_owner: 'The node refuses the section\'s requests: this window holds no owner credential for it.',
  failures: 'Install, Update, Install from folder and Install from a file fail with the node\'s reason.',
  capability_fails: 'The node cannot say whether Applications is on (the section shows the node\'s message).',
  // applications-page-774 (design): the Applications page's own starting states.
  new_node: 'A new node: the verified listing, nothing installed.',
})

// applications-page-774 (design): no icons in this world; every card shows the application's initials, as the
// Applications page draws an application without an icon.
const ENTRIES = {
  'atlas-notebook': {
    listingId: 'atlas-notebook', name: 'Atlas Notebook', publisher: 'Sample Studio', version: '1.3.0', icon: null,
    description: 'A synthetic notebook that keeps drafts, sources and review notes for one piece of writing together.',
    translations: null,
  },
  'tide-planner': {
    listingId: 'tide-planner', name: 'Tide Planner', publisher: 'Sample Studio', version: '2.0.1', icon: null,
    description: 'A synthetic planner that lays a week of work out as tides: what rises, what can wait.',
    translations: { 'zh-CN': { name: '潮汐计划', description: '一个合成的计划应用，把一周的工作排成潮汐：哪些先涨起来，哪些可以等。' } },
  },
  'harbor-sketch': {
    listingId: 'harbor-sketch', name: 'Harbor Sketch', publisher: 'Example Labs', version: '0.4.0', icon: null,
    description: 'A synthetic whiteboard for sketching how a set of agents hand work to each other.',
    translations: null,
  },
  'quill-ledger': {
    listingId: 'quill-ledger', name: 'Quill Ledger', publisher: 'Example Labs', version: '3.1.0', icon: null,
    description: 'A synthetic ledger that records what each agent spent on a task.',
    translations: null, needsNewer: true, minimumAutoByteus: '1.5.17',
  },
}

/** The applications each installed package holds, as the catalog lists them (ids of the 732 world where they exist). */
const CATALOG_IDS = { 'atlas-notebook': 'sample-app', 'tide-planner': 'tide-planner', 'signal-desk': 'signal-desk' }

const listingRecord = (listingId, version) => ({ kind: 'LISTING', listingId, packageId: `listing-${listingId}`, name: ENTRIES[listingId]?.name ?? titleOf(listingId), version })
const folderRow = (name, path, apps = null) => ({ kind: 'LOCAL_PATH', packageId: `folder-${slugOf(name)}`, name, sourceSummary: path, apps })
// applications-page-774 (design): an application that ships with AutoByteus; it cannot be removed.
const builtInRow = (name) => ({ kind: 'BUILT_IN', packageId: `built-in-${slugOf(name)}`, name })
const fileRow = (name, fileName) => ({ kind: 'FILE', packageId: `file-${slugOf(name)}`, name, fileName })

const slugOf = (text) => String(text).trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'application'
const titleOf = (slug) => String(slug).split(/[-_\s]+/).filter(Boolean).map((word) => word[0].toUpperCase() + word.slice(1)).join(' ')

function initialWorld(seed) {
  const entries = ['atlas-notebook', 'tide-planner', 'harbor-sketch', 'quill-ledger'].map((id) => ({ ...ENTRIES[id] }))
  const packages = [listingRecord('atlas-notebook', '1.2.0'), listingRecord('tide-planner', '2.0.1'), folderRow('Signal Desk', '/Users/sample/dev/signal-desk/dist')]
  const world = { seed, status: 'VERIFIED', entries, packages, busy: {}, refuse: false, readFails: false, failures: false }
  if (seed === 'more') {
    world.entries.find((entry) => entry.listingId === 'atlas-notebook').needsNewer = true
    world.packages.push({ ...listingRecord('compass-journal', '0.9.0'), name: 'Compass Journal' }, fileRow('Lantern Board', 'lantern-board-1.0.0.tar.gz'))
    // applications-page-774 (design): one folder that holds two applications, and a built-in application.
    world.packages.push(folderRow('relay-kit', '/Users/sample/dev/relay-kit/dist', ['Relay Console', 'Relay Monitor']), builtInRow('Field Guide'))
    // Another window is installing Harbor Sketch: busy for 3 s from the first read, then installed.
    world.busy['harbor-sketch'] = { until: null, then: () => world.packages.push(listingRecord('harbor-sketch', '0.4.0')) }
  }
  if (seed === 'empty') { world.entries = []; world.packages = [] }
  if (seed === 'new_node') world.packages = []
  if (seed === 'unreachable') world.status = 'UNREACHABLE'
  if (seed === 'unverified') world.status = 'UNVERIFIED'
  if (seed === 'read_fails') world.readFails = true
  if (seed === 'not_owner') world.refuse = true
  if (seed === 'failures') world.failures = true
  return world
}

export function applicationsSettingsWorldOf(state) {
  const seed = String(state.applicationsSettings ?? '')
  if (!state.applicationsSettingsWorld || state.applicationsSettingsWorld.seed !== seed) state.applicationsSettingsWorld = initialWorld(seed)
  const world = state.applicationsSettingsWorld
  const built = ['empty', 'new_node'].includes(seed) ? [] : builtPackages()
  world.packages = [...world.packages.filter((row) => !row.appId), ...built]
  return world
}

/** A busy install ends when its time is up (the first read starts the clock). */
function settleBusy(world) {
  const now = Date.now()
  for (const [listingId, busy] of Object.entries(world.busy)) {
    if (busy.until === null) busy.until = now + 3000
    else if (now >= busy.until) { delete world.busy[listingId]; busy.then() }
  }
}

function listingView(world) {
  settleBusy(world)
  const records = world.packages.filter((row) => row.kind === 'LISTING')
  const recordOf = (listingId) => records.find((row) => row.listingId === listingId) ?? null
  const entries = world.status === 'VERIFIED' ? world.entries : []
  const items = entries.map((entry) => {
    const record = recordOf(entry.listingId)
    const runnable = !entry.needsNewer
    return {
      __typename: 'ApplicationListingItem', listingId: entry.listingId, name: entry.name, description: entry.description,
      publisher: entry.publisher, version: entry.version, icon: entry.icon, translations: entry.translations,
      needsNewerAutoByteus: !runnable, minimumAutoByteus: entry.minimumAutoByteus ?? null, installedPackageId: record?.packageId ?? null, installedVersion: record?.version ?? null,
      updateAvailable: runnable && record !== null && record.version !== entry.version, busy: Boolean(world.busy[entry.listingId]),
    }
  })
  const listed = new Set(entries.map((entry) => entry.listingId))
  for (const record of records.filter((row) => !listed.has(row.listingId)).sort((a, b) => a.name.localeCompare(b.name))) {
    items.push({
      __typename: 'ApplicationListingItem', listingId: record.listingId, name: record.name, description: null, publisher: null,
      version: null, icon: null, translations: null, needsNewerAutoByteus: false, minimumAutoByteus: null, installedPackageId: record.packageId,
      installedVersion: record.version, updateAvailable: false, busy: false,
    })
  }
  return { __typename: 'ApplicationListing', status: world.status, items }
}

const packageList = (world) => world.packages.map((row) => ({
  __typename: 'ApplicationPackage', packageId: row.packageId, displayName: row.name, sourceKind: row.kind,
  sourceSummary: row.kind === 'LOCAL_PATH' ? row.sourceSummary : null, fileName: row.kind === 'FILE' ? row.fileName : null,
  applicationCount: row.apps?.length ?? 1, isPlatformOwned: row.kind === 'BUILT_IN', isRemovable: row.kind !== 'BUILT_IN',
}))

const failure = (message, code) => ({ __projectError: { message, extensions: { code } } })
const REFUSAL = failure('This node does not accept this request from this window.', 'NODE_ROUTE_NOT_PERMITTED')

export const APPLICATIONS_SETTINGS_QUERIES = ['GetApplicationListing', 'GetApplicationPackages']
export const APPLICATIONS_SETTINGS_MUTATIONS = ['InstallListedApplication', 'UpdateListedApplication', 'ImportApplicationPackage', 'ReloadApplicationPackage', 'RemoveApplicationPackage']
const OPERATIONS = new Set([...APPLICATIONS_SETTINGS_QUERIES, ...APPLICATIONS_SETTINGS_MUTATIONS])

/**
 * The node's answer to one of the section's GraphQL operations, or undefined when it is not one of them. Sets
 * `state.lastDelayMs` for a node-like wait (an install takes a moment).
 */
export function applicationsSettingsOperation(name, variables, state) {
  if (name === 'GetApplicationsCapability' && String(state.applicationsSettings ?? '') === 'capability_fails') {
    return failure('The node could not read its Applications setting.', 'SERVER_SETTING_UNAVAILABLE')
  }
  if (!OPERATIONS.has(name)) return undefined
  const world = applicationsSettingsWorldOf(state)
  if (world.refuse) return REFUSAL
  switch (name) {
    case 'GetApplicationListing':
      if (world.readFails) return failure('The node could not read its application records.', 'APPLICATION_REGISTRY_UNAVAILABLE')
      state.lastDelayMs = variables.refresh ? 250 : 0
      return { applicationListing: listingView(world) }
    case 'GetApplicationPackages':
      return { applicationPackages: packageList(world) }
    case 'InstallListedApplication':
    case 'UpdateListedApplication': {
      const update = name === 'UpdateListedApplication'
      const entry = world.entries.find((candidate) => candidate.listingId === variables.listingId)
      state.lastDelayMs = 1200
      if (world.status !== 'VERIFIED') return failure('The list of applications could not be verified.', 'APPLICATION_LISTING_NOT_VERIFIED')
      if (!entry) return failure(`'${variables.listingId}' is not in the application listing.`, 'APPLICATION_NOT_LISTED')
      if (world.failures) return failure(`${entry.name} ${entry.version} could not be downloaded. The listing's server did not answer.`, 'APPLICATION_PACKAGE_REFUSED')
      world.packages = world.packages.filter((row) => !(row.kind === 'LISTING' && row.listingId === entry.listingId))
      world.packages.push(listingRecord(entry.listingId, entry.version))
      return { [update ? 'updateListedApplication' : 'installListedApplication']: listingView(world) }
    }
    case 'ImportApplicationPackage': {
      const path = String(variables.input?.source ?? '').trim()
      state.lastDelayMs = 600
      if (world.failures) return failure(`No application package was found in ${path}.`, 'APPLICATION_PACKAGE_REFUSED')
      const segments = path.split(/[\\/]+/).filter(Boolean)
      const name = titleOf(segments.filter((segment) => !['dist', 'build', 'out'].includes(segment)).pop() ?? 'application')
      world.packages = world.packages.filter((row) => row.packageId !== folderRow(name, path).packageId)
      world.packages.push(folderRow(name, path))
      return { importApplicationPackage: packageList(world) }
    }
    case 'ReloadApplicationPackage':
      state.lastDelayMs = 400
      if (world.failures) return failure('The folder holds no built application. Build it, then reload.', 'APPLICATION_PACKAGE_REFUSED')
      return { reloadApplicationPackage: packageList(world) }
    case 'RemoveApplicationPackage':
      state.lastDelayMs = 600
      if (world.packages.some((row) => row.appId && row.packageId === variables.packageId)) removeApp(variables.packageId)
      world.packages = world.packages.filter((row) => row.packageId !== variables.packageId)
      return { removeApplicationPackage: packageList(world) }
    default:
      return undefined
  }
}

/**
 * `POST <node>/rest/application-package-files?fileName=&replace=`: install a released application file. The application's
 * name is read from the file name (scripted); a second file of an application installed from a file asks to replace it.
 */
export function applicationsSettingsRestAnswer(method, pathname, search, state) {
  if (method !== 'POST' || !/\/application-package-files$/.test(pathname)) return null
  const world = applicationsSettingsWorldOf(state)
  const query = new URLSearchParams(search || '')
  const fileName = query.get('fileName') ?? ''
  const replace = query.get('replace') === 'true'
  if (world.refuse) return { status: 403, json: { error: 'forbidden', code: 'NODE_ROUTE_NOT_PERMITTED', message: 'This node does not accept this request from this window.' }, delayMs: 300 }
  if (world.failures) return { status: 400, json: { code: 'APPLICATION_PACKAGE_REFUSED', message: `${fileName} is not an application package this node can read.` }, delayMs: 700 }
  const base = fileName.replace(/\.(tar\.gz|tgz|gz)$/i, '').replace(/[-_]v?\d+(\.\d+)*$/, '')
  const applicationName = titleOf(base)
  const existing = world.packages.find((row) => row.kind === 'FILE' && row.name === applicationName)
  if (existing && !replace) return { status: 409, json: { code: 'APPLICATION_ALREADY_INSTALLED', message: `${applicationName} is already installed from a file.`, applicationName }, delayMs: 500 }
  world.packages = world.packages.filter((row) => row !== existing)
  world.packages.push(fileRow(applicationName, fileName))
  return { status: 200, json: { packageId: fileRow(applicationName, fileName).packageId, applicationName, replaced: Boolean(existing) }, delayMs: 700 }
}

/**
 * The applications catalog the installed packages make: the 732 world's applications for the packages it knows, and a
 * plain application for any other install. Removing a package removes its application.
 */
export function catalogApplicationsOf(state, baseApplications) {
  const world = applicationsSettingsWorldOf(state)
  // applications-page-774 (design): a folder that holds several applications adds each of them.
  const rows = world.packages.flatMap((row) => (row.apps ? row.apps.map((app) => ({ ...row, name: app, folderApp: true })) : [row]))
  return rows.map((row) => {
    const key = row.kind === 'LISTING' ? row.listingId : row.appId ?? slugOf(row.name)
    const known = baseApplications.find((application) => application.id === CATALOG_IDS[key])
    // applications-page-774 (design): a listing install shows the list's description (illustrative).
    if (known) return { ...known, packageId: row.packageId, iconAssetPath: null, ...(row.kind === 'LISTING' && ENTRIES[row.listingId] ? { description: ENTRIES[row.listingId].description } : {}) }
    const entry = row.kind === 'LISTING' ? ENTRIES[row.listingId] : null
    return {
      ...baseApplications[0], id: key, localApplicationId: key, packageId: row.packageId, name: row.name, iconAssetPath: null,
      description: entry?.description ?? row.description ?? `A synthetic application ${row.kind === 'BUILT_IN' ? 'that ships with AutoByteus' : `installed from ${row.kind === 'FILE' ? 'a file' : row.kind === 'LOCAL_PATH' ? 'a folder' : 'the listing'}`}.`,
      executionResourceSlots: [], bundleResources: [],
    }
  })
}
