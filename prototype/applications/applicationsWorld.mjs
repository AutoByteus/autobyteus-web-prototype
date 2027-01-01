// applications-baseline-refresh-732: the synthetic Applications world (no backend). Every application, agent, setting and
// value here is invented; nothing is copied from a real application package. The baseline answers its requests in
// plugins/00.prototype-state.client.ts; the observation node (prototype/source-observation/mock-node.mjs) answers the
// pinned source's requests from the same module, so both sides show the same states.
//
// Three applications show the setup page's kinds (the source decides the kind from what an application declares):
//   sample-app    "Atlas Notebook"  an agent slot and a team slot, no settings            -> "Launch setup" (slots only)
//   tide-planner  "Tide Planner"    no slots, six settings, a secret unset  -> "App setup" / "Before you start" (settings only)
//   signal-desk   "Signal Desk"     one agent slot and three settings       -> "App setup" / "Resources and settings" (both)
//
// Scenarios (localStorage `autobyteus.prototype.scenario`, or POST /__prototype/scenario on the observation node):
//   apps_settings_load_fails  an application's settings cannot be read (the setup page's error state)
//   apps_settings_save_fails  saving a secret is refused by the node (the vault is not available)
//   apps_page_unavailable     the node has no page for the application (full mode's "failed to initialize" state)

import { builtPage, isBuiltApp } from '../appBuilder/appBuilderWorld.mjs'

export const APPLICATION_SCENARIOS = Object.freeze({
  apps_settings_load_fails: 'Applications: reading an application\'s settings fails (the setup page shows the error and blocks entry).',
  apps_settings_save_fails: 'Applications: saving a secret setting is refused because the key vault is not available.',
  apps_page_unavailable: 'Applications: the node has no page for an application, so entering it fails to initialize.',
})

const PAGE_TOKEN = 'pt-synthetic-0001'

const icon = 'icons/prototype-app.svg'

export const APPLICATIONS = Object.freeze([
  {
    __typename: 'Application',
    id: 'sample-app',
    localApplicationId: 'sample-app',
    packageId: 'prototype-app-package',
    name: 'Atlas Notebook',
    description: 'A synthetic notebook application for the baseline\'s slots-only setup.',
    iconAssetPath: icon,
    entryHtmlAssetPath: 'ui/index.html',
    writable: true,
    executionResourceSlots: [
      { slotKey: 'draftingAgent', required: true },
      { slotKey: 'reviewTeam', required: true },
    ],
    bundleResources: [
      { kind: 'agentDefinition', localId: 'drafting-agent', definitionId: 'agent-writer' },
      { kind: 'agentTeamDefinition', localId: 'review-team', definitionId: 'team-product' },
    ],
  },
  {
    __typename: 'Application',
    id: 'tide-planner',
    localApplicationId: 'tide-planner',
    packageId: 'prototype-app-package',
    name: 'Tide Planner',
    description: 'A synthetic planner that only needs its own settings before it opens.',
    iconAssetPath: icon,
    entryHtmlAssetPath: 'ui/index.html',
    writable: true,
    executionResourceSlots: [],
    bundleResources: [],
  },
  {
    __typename: 'Application',
    id: 'signal-desk',
    localApplicationId: 'signal-desk',
    packageId: 'prototype-app-package',
    name: 'Signal Desk',
    description: 'A synthetic desk application with an agent slot and its own settings.',
    iconAssetPath: icon,
    entryHtmlAssetPath: 'ui/index.html',
    writable: true,
    executionResourceSlots: [{ slotKey: 'draftingAgent', required: true }],
    bundleResources: [{ kind: 'agentDefinition', localId: 'drafting-agent', definitionId: 'agent-writer' }],
  },
])

// ---- Launch setup (execution-resource slots) -------------------------------------------------------------------

const draftingAgentRef = { source: 'bundle', kind: 'AGENT', localId: 'drafting-agent' }
const draftingBaseline = {
  slotKey: 'draftingAgent',
  executionResourceRef: draftingAgentRef,
  resourceDefinitionId: 'agent-writer',
  resourceKind: 'AGENT',
  leaves: [{
    memberAddress: null, displayName: 'Documentation Writer', agentDefinitionId: 'agent-writer',
    runtimeKind: 'autobyteus', llmModelIdentifier: 'mock/gpt-prototype', llmConfig: null,
    provenance: {
      runtimeKind: { kind: 'PACKAGE_AGENT_DEFAULT', agentDefinitionId: 'agent-writer' },
      llmModelIdentifier: { kind: 'PACKAGE_AGENT_DEFAULT', agentDefinitionId: 'agent-writer' },
      llmConfig: null,
    },
  }],
}

export const applicationFolderOf = (applicationId) => `~/.autobyteus/server-data/applications/${applicationId}/workspace`
const withApplicationFolder = (baseline, applicationId) => ({
  ...baseline,
  leaves: baseline.leaves.map((leaf) => ({ ...leaf, workspaceRootPath: applicationFolderOf(applicationId) })),
})

const draftingSlot = (applicationId, description) => ({
  slot: {
    slotKey: 'draftingAgent', name: 'Drafting agent', description,
    allowedExecutionResourceKinds: ['AGENT'], allowedExecutionResourceSources: ['bundle', 'shared'], required: true,
    supportedLaunchConfig: { AGENT: { llmModelIdentifier: true, runtimeKind: true, llmConfig: true, workspaceRootPath: true } },
    defaultExecutionResourceRef: draftingAgentRef,
  },
  // application-full-mode-exit-732 (design, REQ-012/REQ-013): the agents work by default in the application's own short
  // folder, `~/.autobyteus/server-data/applications/<app id>/workspace` (not `bundle-app__<hex>/runtime`).
  packageBaseline: withApplicationFolder(draftingBaseline, applicationId),
  selectedResourceBaseline: withApplicationFolder(draftingBaseline, applicationId),
  savedOverride: null,
  savedOverrideState: 'ABSENT',
  effectiveConfiguration: {
    slotKey: 'draftingAgent', executionResourceRef: draftingAgentRef, resourceDefinitionId: 'agent-writer', resourceKind: 'AGENT',
    leaves: [{
      memberAddress: null, displayName: 'Documentation Writer', agentDefinitionId: 'agent-writer',
      runtimeKind: 'autobyteus', llmModelIdentifier: 'mock/gpt-prototype', llmConfig: null, workspaceRootPath: applicationFolderOf(applicationId),
      provenance: {
        runtimeKind: { kind: 'PACKAGE_AGENT_DEFAULT', agentDefinitionId: 'agent-writer' },
        llmModelIdentifier: { kind: 'PACKAGE_AGENT_DEFAULT', agentDefinitionId: 'agent-writer' },
        llmConfig: null, workspaceRootPath: 'APPLICATION_RUNTIME',
      },
    }],
  },
  issues: [],
  canResetToPackageDefaults: false,
  updatedAt: null,
})

// Atlas Notebook's team (applications-page-774, REQ-014: always used, like every agent or team an app lists): the synthetic Product Review Team (members researcher and writer).
const reviewTeamRef = { source: 'shared', kind: 'AGENT_TEAM', definitionId: 'team-product' }
const teamLeaf = (memberAddress, displayName, agentDefinitionId) => ({
  memberAddress, displayName, agentDefinitionId, runtimeKind: 'autobyteus', llmModelIdentifier: 'mock/gpt-prototype', llmConfig: null,
  provenance: {
    runtimeKind: { kind: 'SELECTED_RESOURCE_TEAM_DEFAULT', teamDefinitionId: 'team-product' },
    llmModelIdentifier: { kind: 'SELECTED_RESOURCE_TEAM_DEFAULT', teamDefinitionId: 'team-product' },
    llmConfig: null,
  },
})
const teamScope = {
  teamAddress: '/', displayName: 'Product Review Team', teamDefinitionId: 'team-product',
  runtimeKind: 'autobyteus', llmModelIdentifier: 'mock/gpt-prototype', llmConfig: null,
  provenance: {
    runtimeKind: { kind: 'SELECTED_RESOURCE_TEAM_DEFAULT', teamDefinitionId: 'team-product' },
    llmModelIdentifier: { kind: 'SELECTED_RESOURCE_TEAM_DEFAULT', teamDefinitionId: 'team-product' },
    llmConfig: null,
  },
}
const reviewTeamBaseline = {
  slotKey: 'reviewTeam', executionResourceRef: reviewTeamRef, resourceDefinitionId: 'team-product', resourceKind: 'AGENT_TEAM',
  leaves: [teamLeaf('researcher', 'Research Assistant', 'agent-researcher'), teamLeaf('writer', 'Documentation Writer', 'agent-writer')],
  teamScopes: [teamScope],
}
const reviewTeamSlot = () => ({
  slot: {
    slotKey: 'reviewTeam', name: 'Review team', description: 'Reviews the synthetic notebook pages.',
    allowedExecutionResourceKinds: ['AGENT_TEAM'], allowedExecutionResourceSources: ['shared'], required: true,
    supportedLaunchConfig: { AGENT_TEAM: { runtimeKind: true, llmModelIdentifier: true, llmConfig: true, workspaceRootPath: true, memberOverrides: { runtimeKind: true, llmModelIdentifier: true, llmConfig: true } } },
    defaultExecutionResourceRef: reviewTeamRef,
  },
  // Real team slots (Brief Studio, Socratic Math Teacher) offer a folder; the team's members default to the app's folder.
  packageBaseline: withApplicationFolder(reviewTeamBaseline, 'sample-app'),
  selectedResourceBaseline: withApplicationFolder(reviewTeamBaseline, 'sample-app'),
  savedOverride: null,
  savedOverrideState: 'ABSENT',
  effectiveConfiguration: {
    slotKey: 'reviewTeam', executionResourceRef: reviewTeamRef, resourceDefinitionId: 'team-product', resourceKind: 'AGENT_TEAM',
    leaves: reviewTeamBaseline.leaves.map((leaf) => ({ ...leaf, workspaceRootPath: applicationFolderOf('sample-app'), provenance: { ...leaf.provenance, workspaceRootPath: 'APPLICATION_RUNTIME' } })),
    teamScopes: [{ ...teamScope, workspaceRootPath: applicationFolderOf('sample-app'), provenance: { ...teamScope.provenance, workspaceRootPath: 'APPLICATION_RUNTIME' } }],
  },
  issues: [],
  canResetToPackageDefaults: false,
  updatedAt: null,
})

const SLOT_DESCRIPTIONS = {
  'sample-app': 'Drafts the synthetic notebook pages.',
  'signal-desk': 'Sorts the synthetic desk signals.',
}

/** autobyteus-1083 (design): an app the App Builder built works with one agent of its own. The agent of one has no model yet: its Open leads to its page, which says so. */
const NEEDS_MODEL = 'holiday-planner'
const helperNameOf = (applicationId) => (applicationId === NEEDS_MODEL ? 'Trip Helper' : `${builtPage(applicationId)?.title} Helper`)
const NO_MODEL = [{ scope: 'PACKAGE_BASELINE', slotKey: 'draftingAgent', code: 'PACKAGE_DEFAULT_INCOMPLETE', message: `${helperNameOf(NEEDS_MODEL)} has no model yet. Choose one below.` }]
const helperSlot = (applicationId) => {
  const view = draftingSlot(applicationId, 'Helps in the app.')
  const name = helperNameOf(applicationId)
  const named = (baseline) => ({ ...baseline, leaves: baseline.leaves.map((leaf) => ({
    ...leaf, displayName: name, ...(applicationId === NEEDS_MODEL ? { runtimeKind: null, llmModelIdentifier: null, provenance: { ...leaf.provenance, runtimeKind: null, llmModelIdentifier: null } } : {}),
  })) })
  return {
    ...view, slot: { ...view.slot, name }, packageBaseline: named(view.packageBaseline), selectedResourceBaseline: named(view.selectedResourceBaseline),
    effectiveConfiguration: applicationId === NEEDS_MODEL ? null : named(view.effectiveConfiguration),
  }
}

/** `GET /applications/:id/execution-resource-configurations` */
export function applicationLaunchConfigurationView(applicationId = 'sample-app') {
  if (isBuiltApp(applicationId)) {
    return { applicationId, slots: [helperSlot(applicationId)], readiness: applicationId === NEEDS_MODEL ? { status: 'INVALID_PACKAGE', issues: NO_MODEL } : { status: 'RUNNABLE', issues: [] } }
  }
  const description = SLOT_DESCRIPTIONS[applicationId]
  return {
    applicationId,
    slots: description ? [draftingSlot(applicationId, description), ...(applicationId === 'sample-app' ? [reviewTeamSlot()] : [])] : [],
    readiness: { status: 'RUNNABLE', issues: [] },
  }
}

/** The launch view with the slots' saved choices (applications-page-774 design: in memory). */
const savedLaunchView = (state, applicationId) => {
  const view = applicationLaunchConfigurationView(applicationId)
  const saved = worldOf(state).launchOverrides ?? {}
  const chosen = applicationId === NEEDS_MODEL && Object.entries(saved).some(([key, entry]) => key.startsWith(`${applicationId}\u0000`) && /"llmModelIdentifier":"/.test(JSON.stringify(entry)))
  if (chosen) view.readiness = { status: 'RUNNABLE', issues: [] }
  return {
    ...view,
    slots: view.slots.map((slotView) => {
      const entry = saved[`${applicationId}\u0000${slotView.slot.slotKey}`]
      if (!entry) return slotView
      return {
        ...slotView,
        savedOverride: { executionResourceRef: entry.executionResourceRef ?? slotView.slot.defaultExecutionResourceRef, launchOverride: entry.launchOverride },
        savedOverrideState: 'VALID',
        canResetToPackageDefaults: true,
        updatedAt: '2026-12-11T09:00:00.000Z',
      }
    }),
  }
}

/** `GET /applications/:id/available-execution-resources` */
export function applicationAvailableExecutionResources(applicationId = 'sample-app') {
  if (isBuiltApp(applicationId)) return [{ source: 'bundle', kind: 'AGENT', localId: 'drafting-agent', definitionId: 'agent-writer', name: helperNameOf(applicationId), applicationId }]
  if (!SLOT_DESCRIPTIONS[applicationId]) return []
  return [
    { source: 'bundle', kind: 'AGENT', localId: 'drafting-agent', definitionId: 'agent-writer', name: 'Documentation Writer', applicationId },
    ...(applicationId === 'sample-app' ? [{ source: 'shared', kind: 'AGENT_TEAM', localId: null, definitionId: 'team-product', name: 'Product Review Team', applicationId: null }] : []),
  ]
}

// ---- The application's own settings (configuration) -----------------------------------------------------------

const FIELDS = {
  'sample-app': [],
  'tide-planner': [
    { key: 'crewName', kind: 'text', label: 'Crew name', description: 'Shown at the top of every synthetic plan.', required: true, maxLength: 40 },
    { key: 'reminderMinutes', kind: 'number', label: 'Reminder lead time', description: 'Minutes before a planned slot.', min: 5, max: 120, integer: true, default: 30 },
    { key: 'weekendPlanning', kind: 'boolean', label: 'Plan weekends', default: false },
    { key: 'planningStyle', kind: 'choice', label: 'Planning style', options: [
      { value: 'calm', label: 'Calm' }, { value: 'brisk', label: 'Brisk' }, { value: 'detailed', label: 'Detailed' },
    ] },
    { key: 'channels', kind: 'multiChoice', label: 'Reminder channels', options: [
      { value: 'chat', label: 'Chat' }, { value: 'email', label: 'Email' }, { value: 'calendar', label: 'Calendar' },
    ], default: ['chat'] },
    { key: 'serviceToken', kind: 'secret', label: 'Service token', description: 'The synthetic planner service token.', required: true },
  ],
  'signal-desk': [
    { key: 'deskLabel', kind: 'text', label: 'Desk label', maxLength: 24 },
    { key: 'apiKey', kind: 'secret', label: 'Desk API key', required: true },
    { key: 'archiveKey', kind: 'secret', label: 'Archive key (optional)', description: 'Optional key for the synthetic archive.' },
  ],
}

/** autobyteus-1083 (design): an app the App Builder built has no settings at first. */
const fieldsOf = (applicationId) => FIELDS[applicationId] ?? (isBuiltApp(applicationId) ? [] : null)

/** The saved rows each application starts with (a value, or a secret's state). */
const initialRows = (scenario) => ({
  'sample-app': {},
  'tide-planner': { crewName: { value: 'Harbor crew' }, planningStyle: { value: 'calm' }, serviceToken: { secret: 'NOT_SET' } },
  'signal-desk': { deskLabel: { value: 'Night desk' }, apiKey: { secret: 'SET' }, archiveKey: { secret: scenario === 'apps_settings_save_fails' ? 'UNAVAILABLE' : 'NOT_SET' } },
})

export const worldOf = (state) => {
  if (!state.applicationsWorld) state.applicationsWorld = { rows: initialRows(state.scenario) }
  return state.applicationsWorld
}

const isEmpty = (value) => value === null || value === undefined || value === '' || (Array.isArray(value) && value.length === 0)

/** The value-free view and its readiness (scripted for these fixtures: required and secret states only). */
const viewOf = (applicationId, rows) => {
  const fields = FIELDS[applicationId] ?? []
  const issues = []
  const views = fields.map((field) => {
    const row = rows[field.key]
    if (field.kind === 'secret') {
      const secretState = row?.secret ?? 'NOT_SET'
      if (field.required && secretState === 'NOT_SET') issues.push({ fieldKey: field.key, code: 'SECRET_NOT_SET', message: `${field.label} is not set.` })
      if (field.required && secretState === 'UNAVAILABLE') issues.push({ fieldKey: field.key, code: 'SECRET_UNAVAILABLE', message: `${field.label} cannot be read: the key vault is not available.` })
      return { field, state: { kind: 'SECRET', secretState } }
    }
    if (row && 'value' in row) {
      if (field.required && isEmpty(row.value)) issues.push({ fieldKey: field.key, code: 'REQUIRED_MISSING', message: `${field.label} is required.` })
      return { field, state: { kind: 'VALUE', source: 'SAVED', value: row.value, issue: null } }
    }
    if (field.default !== undefined) return { field, state: { kind: 'VALUE', source: 'DEFAULT', value: field.default, issue: null } }
    if (field.required) issues.push({ fieldKey: field.key, code: 'REQUIRED_MISSING', message: `${field.label} is required.` })
    return { field, state: { kind: 'VALUE', source: 'NONE', value: null, issue: null } }
  })
  return { fields: views, readiness: { status: issues.length ? 'INCOMPLETE' : 'READY', issues } }
}

const json = (status, body) => ({ status, json: body })

/**
 * The node's answer to an Applications REST request (`pathname` under `/rest`, or with any prefix), or null when the
 * request is not one of these. `{ status, json }` or `{ status, html }`.
 */
export function applicationsRestAnswer(method, pathname, body, state) {
  const scenario = state.scenario
  let match = pathname.match(/\/applications\/([^/]+)\/configuration$/)
  if (match) {
    const applicationId = decodeURIComponent(match[1])
    if (!fieldsOf(applicationId)) return json(404, { detail: `Application '${applicationId}' was not found.` })
    const world = worldOf(state)
    if (method === 'GET') {
      if (scenario === 'apps_settings_load_fails') return json(404, { detail: `Application '${applicationId}' was not found.` })
      return json(200, viewOf(applicationId, world.rows[applicationId]))
    }
    if (method === 'PUT') {
      const changes = Array.isArray(body?.changes) ? body.changes : null
      if (!changes) return json(400, { detail: 'changes must be an array.' })
      if (scenario === 'apps_settings_save_fails' && changes.some((change) => change.action === 'SET_SECRET')) {
        return json(409, { detail: 'The key vault is not available; the secret was not saved.', code: 'VAULT_UNAVAILABLE' })
      }
      const rows = { ...world.rows[applicationId] }
      for (const change of changes) {
        const field = FIELDS[applicationId].find((entry) => entry.key === change.key)
        if (!field) continue
        if (change.action === 'SET_VALUE') rows[field.key] = { value: change.value }
        else if (change.action === 'SET_SECRET') rows[field.key] = { secret: 'SET' }
        else if (change.action === 'CLEAR') {
          if (field.kind === 'secret') rows[field.key] = { secret: 'NOT_SET' }
          else delete rows[field.key]
        }
      }
      world.rows[applicationId] = rows
      return json(200, viewOf(applicationId, rows))
    }
  }
  // Entering an application asks the node to start its backend; the synthetic engine is ready at once (fixed start time).
  match = pathname.match(/\/applications\/([^/]+)\/backend\/ensure-ready$/)
  if (match && method === 'POST') {
    const applicationId = decodeURIComponent(match[1])
    return json(200, { applicationId, state: 'ready', ready: true, startedAt: '2026-08-22T04:00:00.000Z', lastFailure: null, exposures: {} })
  }
  match = pathname.match(/\/applications\/([^/]+)\/page$/)
  if (match && method === 'GET') {
    const applicationId = decodeURIComponent(match[1])
    if (!fieldsOf(applicationId) || scenario === 'apps_page_unavailable') return json(404, { detail: `Application '${applicationId}' was not found.` })
    const pagePath = `/application-pages/${encodeURIComponent(applicationId)}/${PAGE_TOKEN}`
    return json(200, { pagePath, entryAssetPath: `${pagePath}/assets/ui/index.html` })
  }
  match = pathname.match(/\/application-pages\/([^/]+)\/[^/]+\/assets\/ui\/index\.html$/)
  if (match && method === 'GET') return { status: 200, html: applicationPageHtml(decodeURIComponent(match[1])) }
  match = pathname.match(/\/applications\/([^/]+)\/execution-resource-configurations$/)
  if (match && method === 'GET') return json(200, savedLaunchView(state, decodeURIComponent(match[1])))
  // applications-page-774 (design): Save and Reset of a slot keep the user's choice in memory, so the panel shows it
  // again after Save (and after leaving and coming back) until the page reloads. The effective values are not re-resolved.
  match = pathname.match(/\/applications\/([^/]+)\/execution-resource-configurations\/([^/]+)$/)
  if (match && (method === 'PUT' || method === 'DELETE')) {
    const applicationId = decodeURIComponent(match[1])
    const slotKey = decodeURIComponent(match[2])
    const saved = (worldOf(state).launchOverrides ??= {})
    const key = `${applicationId}\u0000${slotKey}`
    if (method === 'DELETE' || (!body?.executionResourceRef && !body?.launchOverride)) delete saved[key]
    else saved[key] = { executionResourceRef: body.executionResourceRef ?? null, launchOverride: body.launchOverride ?? null }
    return json(200, savedLaunchView(state, applicationId))
  }
  // application-full-mode-exit-732 (design, Addition 2): choosing a different agent previews its launch baseline. The
  // chosen agent's own defaults (synthetic), working in the application's folder; a team keeps the app's team baseline.
  match = pathname.match(/\/applications\/([^/]+)\/execution-resource-configurations\/([^/]+)\/selection-preview$/)
  if (match && method === 'POST') {
    const applicationId = decodeURIComponent(match[1])
    const slotKey = decodeURIComponent(match[2])
    const ref = body?.executionResourceRef ?? null
    const resource = applicationAvailableExecutionResources(applicationId).find((entry) => entry.definitionId === ref?.definitionId || (ref?.localId && entry.localId === ref.localId))
    if (!ref || !resource) {
      return json(200, { status: 'INVALID_SELECTION', applicationId, slotKey, executionResourceRef: ref, selectedResourceBaseline: null, issues: [{ code: 'RESOURCE_NOT_FOUND', message: 'This agent is not available.' }] })
    }
    if (resource.kind === 'AGENT_TEAM') {
      return json(200, { status: 'RESOLVED', applicationId, slotKey, executionResourceRef: ref, selectedResourceBaseline: { ...reviewTeamBaseline, slotKey, executionResourceRef: ref }, issues: [] })
    }
    const source = { kind: 'SELECTED_RESOURCE_AGENT_DEFAULT', agentDefinitionId: resource.definitionId }
    return json(200, {
      status: 'RESOLVED', applicationId, slotKey, executionResourceRef: ref,
      selectedResourceBaseline: {
        slotKey, executionResourceRef: ref, resourceDefinitionId: resource.definitionId, resourceKind: 'AGENT',
        leaves: [{
          memberAddress: null, displayName: resource.name, agentDefinitionId: resource.definitionId,
          runtimeKind: 'autobyteus', llmModelIdentifier: 'mock/gpt-prototype', llmConfig: null, workspaceRootPath: applicationFolderOf(applicationId),
          provenance: { runtimeKind: source, llmModelIdentifier: source, llmConfig: null },
        }],
      },
      issues: [],
    })
  }
  match = pathname.match(/\/applications\/([^/]+)\/available-execution-resources$/)
  if (match && method === 'GET') return json(200, applicationAvailableExecutionResources(decodeURIComponent(match[1])))
  return null
}

// ---- The application's page (shown in full mode) -----------------------------------------------------------------

const PAGES = {
  'sample-app': { title: 'Atlas Notebook', lead: 'Synthetic notebook pages for the baseline.', field: 'Notebook page', text: 'Morning notes' },
  'tide-planner': { title: 'Tide Planner', lead: 'A synthetic plan for the week ahead.', field: 'Plan', text: 'Two calm slots on Tuesday' },
  'signal-desk': { title: 'Signal Desk', lead: 'Synthetic signals waiting to be sorted.', field: 'Signal', text: 'Three new signals' },
}

/**
 * The application's own page. Like a real page it announces itself to the host (the SDK's ready envelope, contract
 * version 4) from its sandboxed, opaque-origin frame; the host then sends the bootstrap. `launchSearch`: the launch
 * hints of the frame's address, for a copy of the page loaded without its address (the baseline's data: frame).
 */
export function applicationPageHtml(applicationId, launchSearch = '') {
  const page = PAGES[applicationId] ?? PAGES['sample-app']
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;background:#f8fafc;color:#0f172a;font:14px system-ui,sans-serif}.shell{min-height:100vh;padding:32px}.badge{color:#2563eb;font-weight:700;text-transform:uppercase;letter-spacing:.12em}.card{margin-top:20px;max-width:760px;padding:24px;border:1px solid #cbd5e1;border-radius:16px;background:white;box-shadow:0 12px 30px #0f172a12}textarea{box-sizing:border-box;width:100%;min-height:180px;margin-top:16px;padding:12px;border:1px solid #94a3b8;border-radius:10px}button{margin-top:12px;border:0;border-radius:9px;background:#2563eb;color:white;padding:10px 16px;font-weight:650}</style></head><body><main class="shell"><div class="badge">Synthetic application page</div><section class="card"><h1>${page.title}</h1><p>${page.lead}</p><textarea aria-label="${page.field}">${page.text}</textarea><br><button type="button" onclick="this.textContent='Saved locally'">Save</button></section></main><script>(function(){var q=new URLSearchParams(${JSON.stringify(launchSearch)}||location.search);var id=q.get('autobyteusApplicationId');var launch=q.get('autobyteusIframeLaunchId');if(!id||!launch)return;parent.postMessage({channel:'autobyteus.application.host',contractVersion:'4',eventName:'autobyteus.application.ui.ready',payload:{applicationId:id,iframeLaunchId:launch}},'*');})();</script></body></html>`
}
