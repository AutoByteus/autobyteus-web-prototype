/**
 * runtime-accounts-redesign-498, token-area-baseline-refresh-687: the node's accounts per runtime (Claude, Codex, Grok, Antigravity),
 * simulated in the browser. Hand-written and illustrative: emails and organizations are invented; nothing is read from a vendor
 * program or a real account. accountsNode.ts answers the page's requests from here; signIns.ts runs the sign-ins.
 *
 * The model:
 * - A line shows the account its program reported last. A sign-in is never moved between lines, and nothing signs in or switches by itself.
 * - The first line (`default`) is the user's own sign-in of the vendor's program. Add account always makes a separate sign-in and never
 *   changes the account in use.
 * - Two sign-ins are the same account when email and organization are equal; no organization equals only no organization.
 * - Switch stops the agents that work on the account used until then.
 *
 * Starting state (hidden seed, localStorage `autobyteus.prototype.runtimeAccounts`):
 * - absent or `one`: each signed-in runtime has one account; Antigravity was never signed in.
 * - `none`: no runtime was ever signed in.
 * - `one_signed_out`: Codex and Claude have one account each, signed out.
 * - `several`: Codex and Claude have two accounts each; Codex's one in use is at its limit (the failed-turn card's run stopped on it).
 * - `same_email`: like `several`, but the two of Claude and of Codex have the same email in different organizations; Codex's private one has none.
 * - `three`: like `several`, but Claude has three accounts, with a short, a usual and a long email.
 * - `signed_out`: the sign-in of the account in use ended: Codex (its only account) and Claude (another one is signed in).
 * - `signed_out_unknown`: Claude's added account was signed out; the other one is in use now, but its program reports no email.
 * - `other_signed_out`: like `several`, but Claude's added account, not in use, is signed out.
 * - `unknown`: Codex's account in use is signed in, but its program reports no email.
 * - `unreadable`: sign-ins that could not be read: both of Codex, Claude's added one, and Antigravity's, whose email was never read. Check again reads them.
 * - `working`: 2 agents are working on Claude's account in use; a switch stops them.
 * - `phone` (phone-account-switch-902): like `several`, with agents running: 2 on Codex, none of them at work; 3 on Claude, 2 of them
 *   at work. The phone (`/mobile`) starts with it.
 * - `not_stopped_one`, `not_stopped`: like `working`, but 1 or 2 agents go on after the switch; that account can't be removed until they stop.
 * - `stale`: like `several`, but since the last check Codex's other account was signed out, and Claude's other one can't be read.
 * - `fails`: like `several`, but every action on an account fails.
 * - `account_changed`: since the failed turns of the example conversations, the lines they stopped on report another account.
 * - `own_only`: a node that can keep only the user's own sign-in: no Add account.
 * - `list_unreadable`: the node can't read its list of accounts.
 */
import { boundNode, loadWorld } from '~/prototype/vault/vaultWorld'

export type AccountState = 'CHECKING' | 'SIGNED_IN' | 'SIGNED_OUT' | 'UNKNOWN' | 'NOT_APPLICABLE'
export interface Identity { email: string | null; organization: string | null }
/** The last answer of the account's program. */
type Reading = 'SIGNED_IN' | 'SIGNED_OUT' | 'UNKNOWN'
interface Line extends Identity {
  /** `default`: the user's own sign-in of the vendor's program on this computer. */
  id: string
  /** This line while it was this account: a new one when its account changes. All that a conversation keeps. */
  identityId: string
  state: Reading
  /** Its usage limit is reached; the page doesn't show it, a continued run of the failed-turn card stops on it again. */
  atLimit?: boolean
  /** What a new reading would find. */
  next?: Reading
  working?: number
}
/** `running`: agents running on the runtime, idle ones too; without it, only those at work are known. */
export interface Entry { active: string; accounts: Line[]; running?: number }
/** One account as the page's request gets it. */
export interface AccountRow extends Identity { __typename: 'AgentRuntimeAccount'; id: string; own: boolean; active: boolean; state: AccountState }

export const ACCOUNT_RUNTIMES = ['claude_agent_sdk', 'codex_app_server', 'grok_build', 'antigravity_cli']

/**
 * What a runtime's program reports about a sign-in. Claude: an email and an organization. Codex: an email and, for an account of a
 * company, its workspace as the organization; none for a personal one. Grok and Antigravity: an email, never an organization.
 */
export const reported = (kind: string, email: string, organization?: string): Identity => {
  if (kind !== 'claude_agent_sdk' && kind !== 'codex_app_server') return { email, organization: null }
  return { email, organization: organization ?? (email.endsWith('@company.com') ? 'Northwind' : kind === 'claude_agent_sdk' ? 'Personal' : null) }
}
export const sameAccount = (a: Identity, b: Identity) => a.email !== null && a.email === b.email && (a.organization || null) === (b.organization || null)

const line = (id: string, who: Identity, more: Partial<Line> = {}): Line => ({ id, identityId: id, ...who, state: 'SIGNED_IN', ...more })
const NOBODY: Identity = { email: null, organization: null }

const SEED_KEY = 'autobyteus.prototype.runtimeAccounts'
export const seedOf = (): string => { try { return localStorage.getItem(SEED_KEY) || 'one' } catch { return 'one' } }

const CODEX_COMPANY = 'a3d4e9b2-1c7f-4e05-9b61-2f8c0d5e7a14'
const CLAUDE_COMPANY = '301f1777-6f1f-4188-9b3e-0a4add7b7738'
const WITH_LISTS = ['several', 'same_email', 'three', 'signed_out', 'signed_out_unknown', 'other_signed_out', 'unknown', 'unreadable', 'working', 'not_stopped_one', 'not_stopped', 'phone', 'stale', 'fails', 'account_changed']

const build = (seed: string): Record<string, Entry> => {
  const codex = (email: string, organization?: string) => reported('codex_app_server', email, organization)
  const claude = (email: string, organization?: string) => reported('claude_agent_sdk', email, organization)
  if (seed === 'none') return Object.fromEntries(ACCOUNT_RUNTIMES.map((kind) => [kind, { active: 'default', accounts: [line('default', NOBODY, { state: 'SIGNED_OUT' })] }]))
  if (seed === 'one_signed_out') return {
    codex_app_server: { active: 'default', accounts: [line('default', codex('alex@gmail.com'), { state: 'SIGNED_OUT' })] },
    claude_agent_sdk: { active: 'default', accounts: [line('default', claude('alex@gmail.com'), { state: 'SIGNED_OUT' })] },
  }
  if (!WITH_LISTS.includes(seed)) return {}
  const x = { own: line('default', codex('alex@gmail.com')), company: line(CODEX_COMPANY, codex('alex@company.com'), { atLimit: true }) }
  const c = { own: line('default', claude('alex@gmail.com')), company: line(CLAUDE_COMPANY, claude('alex@company.com')) }
  const X: Entry = { active: CODEX_COMPANY, accounts: [x.own, x.company] }
  const C: Entry = { active: 'default', accounts: [c.own, c.company] }
  const world: Record<string, Entry> = { codex_app_server: X, claude_agent_sdk: C }
  if (seed === 'same_email') { Object.assign(c.company, claude('alex@gmail.com', 'Northwind')); Object.assign(x.company, codex('alex@gmail.com', 'Northwind')) }
  if (seed === 'three') {
    Object.assign(c.company, claude('alexandra.hoffmann@northwind.example', 'Northwind'))
    C.accounts.push(line('5b0c6f7e-2a41-4d0e-8c55-91d2e7a3b608', claude('al@lab.example')))
  }
  if (seed === 'signed_out') {
    X.active = 'default'; X.accounts = [{ ...x.own, state: 'SIGNED_OUT' }]
    C.active = CLAUDE_COMPANY; c.company.state = 'SIGNED_OUT'
  }
  if (seed === 'signed_out_unknown') { Object.assign(c.own, NOBODY); c.company.state = 'SIGNED_OUT' }
  if (seed === 'other_signed_out') c.company.state = 'SIGNED_OUT'
  if (seed === 'unknown') { X.active = 'default'; Object.assign(x.own, NOBODY); x.company.atLimit = false }
  if (seed === 'unreadable') {
    for (const item of [x.own, x.company, c.company]) Object.assign(item, { state: 'UNKNOWN', next: 'SIGNED_IN' })
    world.antigravity_cli = { active: 'default', accounts: [line('default', NOBODY, { state: 'UNKNOWN', next: 'SIGNED_IN' })] }
  }
  if (['working', 'not_stopped_one', 'not_stopped'].includes(seed)) { C.active = CLAUDE_COMPANY; c.company.working = 2 }
  if (seed === 'phone') { X.running = 2; C.running = 3; c.own.working = 2 }
  if (seed === 'stale') { x.own.next = 'SIGNED_OUT'; c.company.next = 'UNKNOWN' }
  if (seed === 'account_changed') {
    Object.assign(x.company, codex('alex@studio.example'), { identityId: 'changed-codex', atLimit: false })
    Object.assign(c.company, claude('alex@studio.example'), { identityId: 'changed-claude' })
  }
  return world
}

// --- What is kept -------------------------------------------------------------------------------------------
// In localStorage with its seed, so a reload keeps the user's changes and a second window follows them; another seed starts again.
const WORLD_KEY = 'autobyteus.prototype.runtimeAccounts.accountList'
export const readStored = <T>(key: string): T | null => {
  try { const stored = JSON.parse(localStorage.getItem(key) || 'null'); return stored?.seed === seedOf() ? stored.value : null } catch { return null }
}
export const store = (key: string, value: unknown) => { try { localStorage.setItem(key, JSON.stringify({ seed: seedOf(), value })) } catch { /* memory only */ } }
const world = () => readStored<Record<string, Entry>>(WORLD_KEY) ?? build(seedOf())

const relayed = () => loadWorld().nodes[boundNode()].relayed === true
/** The node keeps accounts for this runtime (not on a relayed node, whose relay signs in, nor for DeepSeek Harness, which uses a key). */
export const keepsAccounts = (kind: string) => ACCOUNT_RUNTIMES.includes(kind) && !relayed()
export const modeOf = (kind: string) => !keepsAccounts(kind) ? 'STATE_ONLY'
  : seedOf() === 'own_only' ? 'OWN_ONLY' : seedOf() === 'list_unreadable' ? 'UNREADABLE' : 'SEVERAL'

/** A runtime nobody changed yet has the one account its row reports; without its row (a conversation's card) it counts as signed in. */
const entryOf = (kind: string, row: AccountState = 'SIGNED_IN'): Entry => world()[kind] ?? {
  active: 'default',
  accounts: [row === 'SIGNED_IN' ? line('default', reported(kind, 'alex@gmail.com')) : line('default', NOBODY, { state: row === 'SIGNED_OUT' ? 'SIGNED_OUT' : 'UNKNOWN' })],
}
/** The last thing each runtime's row reported, so an action starts from what the page shows. */
const rows = new Map<string, AccountState>()
/** Changes a runtime's entry: from now on it is the world's, not the row's. */
export const change = <T>(kind: string, how: (entry: Entry) => T): T => {
  const all = world()
  const entry = all[kind] ?? entryOf(kind, rows.get(kind))
  const answer = how(entry)
  store(WORLD_KEY, { ...all, [kind]: entry })
  return answer
}
export const activeOf = (entry: Entry) => entry.accounts.find((one) => one.id === entry.active)
/** The account a line reports from now on; another one than before gets its own identity. True when it is another one. */
export const becomes = (item: Line, now: Identity): boolean => {
  const changed = item.email !== null && !sameAccount(item, now)
  if (changed) Object.assign(item, { identityId: crypto.randomUUID(), atLimit: false })
  Object.assign(item, now)
  return changed
}

/** The accounts of a runtime as its row's request gets them. `row`: what the row itself reports about the user's own sign-in. */
export const accountRows = (kind: string, row: AccountState): AccountRow[] => {
  const mode = modeOf(kind)
  if (mode === 'UNREADABLE') return []
  const only = (state: AccountState): AccountRow[] => [{ __typename: 'AgentRuntimeAccount', id: 'default', own: true, active: true, state, email: null, organization: null }]
  if (mode === 'STATE_ONLY' || row === 'NOT_APPLICABLE') return only(row)
  if (row !== 'CHECKING') rows.set(kind, row)
  if (row === 'CHECKING' && !world()[kind]) return only(row)
  const entry = entryOf(kind, row)
  return entry.accounts.map(({ id, email, organization, state }) => ({ __typename: 'AgentRuntimeAccount', id, own: id === 'default', active: id === entry.active, state, email, organization }))
}

/** A check also reads the accounts anew; what it finds is known when the check ends. */
export const recheckAccounts = () => {
  for (const kind of Object.keys(world())) change(kind, (entry) => {
    for (const item of entry.accounts) {
      if (!item.next) continue
      if (item.next === 'SIGNED_IN' && !item.email) Object.assign(item, reported(kind, 'alex@gmail.com'))
      item.state = item.next
      delete item.next
    }
  })
}

/** Agents now working on the runtime (all accounts). */
export const workingOn = (kind: string): number => keepsAccounts(kind) ? world()[kind]?.accounts.reduce((sum, item) => sum + (item.working ?? 0), 0) ?? 0 : 0

/** Agents running on the runtime, idle or at work: what a switch stops, and the count the phone names before it. */
export const runningOn = (kind: string): number => keepsAccounts(kind) ? Math.max(world()[kind]?.running ?? 0, workingOn(kind)) : 0

// --- The failed-turn cards -------------------------------------------------------------------------------
// A conversation keeps only the identity of the account a turn failed on. Its email is looked up when the card is shown.

/** The identities the card looks up (`AgentRuntimeAccountIdentities`); none where the node keeps no accounts. */
export const identitiesOf = (kind: string) => {
  if (!keepsAccounts(kind) || modeOf(kind) === 'UNREADABLE') return []
  const entry = entryOf(kind)
  return entry.accounts.map(({ id, identityId, email, organization, state }) => ({
    __typename: 'AgentRuntimeAccountIdentity', identityId: email ? identityId : null, email, organization, active: id === entry.active, signedOut: state === 'SIGNED_OUT',
  }))
}
/** The identity the example conversations kept: at the usage limit, and signed out (null: that example did not stop on a sign-in). */
export const limitIdentityOf = (kind: string): string => (kind === 'codex_app_server' && WITH_LISTS.includes(seedOf()) && !['signed_out', 'unknown'].includes(seedOf()) ? CODEX_COMPANY : 'default')
export const signedOutIdentityOf = (kind: string): string | null => {
  if (kind !== 'claude_agent_sdk') return null
  return seedOf() === 'one_signed_out' ? 'default' : ['signed_out', 'signed_out_unknown', 'account_changed'].includes(seedOf()) ? CLAUDE_COMPANY : null
}
export const activeIdentityOf = (kind: string): string | null => { const active = activeOf(entryOf(kind)); return active?.email ? active.identityId : null }
export const activeIsExhausted = (kind: string): boolean => activeOf(entryOf(kind))?.atLimit === true
export const activeIsSignedOut = (kind: string): boolean => activeOf(entryOf(kind))?.state === 'SIGNED_OUT'
