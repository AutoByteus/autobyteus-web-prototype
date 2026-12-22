/**
 * runtime-accounts-redesign-498 (design): the node's accounts per runtime (Claude, Codex, Grok, Antigravity), simulated in
 * the browser. Hand-written and illustrative: emails and organizations are invented; nothing is read from a vendor
 * program or a real account.
 *
 * The model:
 * - A line shows the account its program reports now. A sign-in is never moved between lines, and nothing signs in or switches by itself.
 * - The first line is the user's own sign-in of the vendor's program. Sign in with an empty cell signs in there; Add account
 *   always makes a separate sign-in.
 * - Two sign-ins are the same account when email and organization are equal; no organization equals only no organization.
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
 * - `not_stopped`: like `working`, but one of the two can't be stopped.
 * - `phone`: like `several`, with agents running: 2 on Codex, none of them at work; 3 on Claude, 2 of them at work. Antigravity was
 *   never signed in. The phone (`/mobile`) starts with it.
 * - `stale`: like `several`, but since the last check Codex's other account was signed out, and Claude's other one can't be read.
 * - `not_shared`: like `several`, but conversations can't be shared with an added account. The node checks this before the terminal
 *   opens: Add is refused, and Sign in on Codex's added line, which is signed out here. Claude's can't be switched to or removed.
 * - `fails`: like `several`, but Switch and Remove fail.
 * - `account_changed`: since the failed turns of the example conversations, the lines they stopped on report another account.
 * - `off`: the page without accounts, as the app is until this ships.
 *
 * Signing in, underneath: signIns.ts.
 */
import { reactive } from 'vue'
import { boundNode, loadWorld } from '~/prototype/vault/vaultWorld'

/** What the runtime's own row reports; it stands for a runtime whose accounts nobody changed yet. */
export type RowState = 'SIGNED_IN' | 'SIGNED_OUT' | 'UNKNOWN' | 'CHECKING' | string
export interface Identity { email: string | null; organization: string | null }
/** The last answer of the account's program; `unread`: it could not be asked (offline, time-out). */
export type Reading = 'signed_in' | 'signed_out' | 'unread'
export interface RuntimeAccount extends Identity {
  /** The line. */
  id: string
  /** This line while it was this account: a new one when the line's account changes. All that a conversation keeps. */
  key: string
  /** The one the runtime uses. */
  active: boolean
  reading: Reading
  /** The user's own sign-in of the vendor's program on this computer: never removed here. */
  own: boolean
}
/** `atLimit`: its usage limit is reached; the page doesn't show it, a continued run of the failed-turn card stops on it again. */
type Stored = Omit<RuntimeAccount, 'active'> & {
  atLimit?: boolean; notShared?: boolean; /** What a new reading would find, and the account it then reports. */ next?: Reading; nextWho?: Identity; working: number
}
interface RuntimeEntry { active: string | null; accounts: Stored[]; /** Agents running on the node (idle or at work); what the node counts before a switch. */ running?: number; /** Agents that can't be stopped. */ stuck?: number }

export const ACCOUNT_RUNTIMES = ['claude_agent_sdk', 'codex_app_server', 'grok_build', 'antigravity_cli'] as const

/**
 * What a runtime's program reports about a sign-in. Claude: an email and an organization. Codex: an email and, for an account of a
 * company, its workspace as the organization; none for a personal one. Grok and Antigravity: an email, never an organization.
 */
const reported = (kind: string, email: string, organization?: string): Identity => {
  if (kind !== 'claude_agent_sdk' && kind !== 'codex_app_server') return { email, organization: null }
  return { email, organization: organization ?? (email.endsWith('@company.com') ? 'Northwind' : kind === 'claude_agent_sdk' ? 'Personal' : null) }
}
const sameAccount = (a: Identity, b: Identity) => a.email !== null && a.email === b.email && (a.organization || null) === (b.organization || null)

const account = (id: string, who: Identity, more: Partial<Stored> = {}): Stored =>
  ({ id, key: id, ...who, reading: 'signed_in', own: id === 'own', working: 0, ...more })
const NOBODY: Identity = { email: null, organization: null }

const SEED_KEY = 'autobyteus.prototype.runtimeAccounts'
export const seedOf = (): string => { try { return localStorage.getItem(SEED_KEY) || 'one' } catch { return 'one' } }

const CODEX_COMPANY = 'a3d4e9b2-1c7f-4e05-9b61-2f8c0d5e7a14'
const CLAUDE_COMPANY = '301f1777-6f1f-4188-9b3e-0a4add7b7738'
const WITH_LISTS = ['several', 'same_email', 'three', 'signed_out', 'signed_out_unknown', 'other_signed_out', 'unknown', 'unreadable', 'working', 'not_stopped', 'phone', 'stale', 'not_shared', 'fails', 'account_changed']

const build = (seed: string): Record<string, RuntimeEntry> => {
  const codex = (email: string, organization?: string) => reported('codex_app_server', email, organization)
  const claude = (email: string, organization?: string) => reported('claude_agent_sdk', email, organization)
  if (seed === 'none') return Object.fromEntries(ACCOUNT_RUNTIMES.map((kind) => [kind, { active: null, accounts: [] }]))
  if (seed === 'one_signed_out') return {
    codex_app_server: { active: 'own', accounts: [account('own', codex('alex@gmail.com'), { reading: 'signed_out' })] },
    claude_agent_sdk: { active: 'own', accounts: [account('own', claude('alex@gmail.com'), { reading: 'signed_out' })] },
  }
  if (!WITH_LISTS.includes(seed)) return {}
  const x = { own: account('own', codex('alex@gmail.com')), company: account(CODEX_COMPANY, codex('alex@company.com'), { atLimit: true }) }
  const c = { own: account('own', claude('alex@gmail.com')), company: account(CLAUDE_COMPANY, claude('alex@company.com')) }
  const world: Record<string, RuntimeEntry> = {
    codex_app_server: { active: CODEX_COMPANY, accounts: [x.own, x.company] },
    claude_agent_sdk: { active: 'own', accounts: [c.own, c.company] },
  }
  const { codex_app_server: X, claude_agent_sdk: C } = world as { codex_app_server: RuntimeEntry; claude_agent_sdk: RuntimeEntry }
  if (seed === 'same_email') { Object.assign(c.company, claude('alex@gmail.com', 'Northwind')); Object.assign(x.company, codex('alex@gmail.com', 'Northwind')) }
  if (seed === 'three') {
    Object.assign(c.company, claude('alexandra.hoffmann@northwind.example', 'Northwind'))
    C.accounts.push(account('5b0c6f7e-2a41-4d0e-8c55-91d2e7a3b608', claude('al@lab.example')))
  }
  if (seed === 'signed_out') {
    X.active = 'own'; X.accounts = [{ ...x.own, reading: 'signed_out' }]
    C.active = CLAUDE_COMPANY; c.company.reading = 'signed_out'
  }
  if (seed === 'signed_out_unknown') { c.own.email = null; c.own.organization = null; c.company.reading = 'signed_out' }
  if (seed === 'other_signed_out') c.company.reading = 'signed_out'
  if (seed === 'unknown') { X.active = 'own'; Object.assign(x.own, { email: null }); x.company.atLimit = false }
  if (seed === 'unreadable') {
    for (const item of [x.own, x.company, c.company]) Object.assign(item, { reading: 'unread', next: 'signed_in' })
    world.antigravity_cli = { active: 'own', accounts: [account('own', NOBODY, { reading: 'unread', next: 'signed_in' })] }
  }
  if (seed === 'working' || seed === 'not_stopped') { C.active = CLAUDE_COMPANY; c.company.working = 2; C.running = 2; if (seed === 'not_stopped') C.stuck = 1 }
  if (seed === 'phone') { X.running = 2; C.running = 3; c.own.working = 2; world.antigravity_cli = { active: null, accounts: [] } }
  if (seed === 'stale') { x.own.next = 'signed_out'; c.company.next = 'unread' }
  if (seed === 'not_shared') {
    c.company.notShared = true
    X.active = 'own'; Object.assign(x.company, { notShared: true, reading: 'signed_out', atLimit: false })
  }
  if (seed === 'account_changed') {
    Object.assign(x.company, codex('alex@studio.example'), { key: 'changed-codex', atLimit: false })
    Object.assign(c.company, claude('alex@studio.example'), { key: 'changed-claude' })
  }
  return world
}

/** What the page says after the user's last action on a runtime. */
export type AccountNote =
  | { kind: 'switched'; who: Identity; from: Identity; workingStopped: number; notStopped: number }
  | { kind: 'unread'; who: Identity; active: Identity }
  | { kind: 'already' | 'alreadySignedOut' | 'ended' | 'twice' | 'signedInAs' | 'notShared'; who: Identity }
  | { kind: 'notAdded' | 'unconfirmed' | 'lineUnconfirmed' | 'failed' }

const state = reactive({
  seed: '', world: {} as Record<string, RuntimeEntry>, revision: 0, notes: {} as Record<string, AccountNote | undefined>,
  arrived: null as { kind: string; id: string } | null,
})
/** Kept in localStorage with its seed, so a reload keeps the user's changes and a second window follows them; another seed starts again. */
const WORLD_KEY = 'autobyteus.prototype.runtimeAccounts.accountList'
/** The rows' last answers per node: a line that is known keeps its look while it is checked again, also after a reload. */
const ROWS_KEY = 'autobyteus.prototype.runtimeAccounts.lastRows'
const readStored = <T>(key: string): T | null => { try { return JSON.parse(localStorage.getItem(key) || 'null') } catch { return null } }
const store = (key: string, value: unknown) => { try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* memory only */ } }
const ensure = () => {
  const seed = seedOf()
  if (state.seed === seed) return
  state.seed = seed
  const stored = readStored<{ seed: string; world: Record<string, RuntimeEntry> }>(WORLD_KEY)
  state.world = stored?.seed === seed ? stored.world : build(seed)
}
if (typeof window !== 'undefined') window.addEventListener('storage', (event) => { if (event.key === WORLD_KEY) { state.seed = ''; state.revision++ } })
const touch = () => { state.revision++; store(WORLD_KEY, { seed: state.seed, world: state.world }) }
const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const lastRow = (kind: string, row?: RowState): RowState => {
  const key = `${seedOf()} ${boundNode()} ${kind}`
  const rows = readStored<Record<string, RowState>>(ROWS_KEY) ?? {}
  if (row && row !== 'CHECKING' && rows[key] !== row) store(ROWS_KEY, { ...rows, [key]: row })
  return row && row !== 'CHECKING' ? row : rows[key] ?? 'CHECKING'
}
/** A runtime nobody changed yet has the one account its row reports. */
const derived = (kind: string, row: RowState): RuntimeEntry => {
  if (row === 'SIGNED_OUT' || row === 'CHECKING') return { active: null, accounts: [] }
  return { active: 'own', accounts: [row === 'SIGNED_IN' ? account('own', reported(kind, 'alex@gmail.com')) : account('own', NOBODY, { reading: 'unread' })] }
}
/** Without its row (a conversation's card), a runtime that was never read counts as signed in. */
const entryOf = (kind: string, row?: RowState): RuntimeEntry => {
  ensure(); void state.revision
  const last = lastRow(kind, row)
  return state.world[kind] ?? derived(kind, !row && last === 'CHECKING' ? 'SIGNED_IN' : last)
}
/** The entry to change: from now on the world's, not the row's. */
const changing = (kind: string): RuntimeEntry => { state.world[kind] = entryOf(kind); return state.world[kind]! }
const activeIn = (entry: RuntimeEntry) => entry.accounts.find((one) => one.id === entry.active)

/** The runtime's accounts; null where the page has none (a relayed node, DeepSeek Harness). */
export const accountsOf = (kind: string, row?: RowState): RuntimeAccount[] | null => {
  if (!ACCOUNT_RUNTIMES.includes(kind as typeof ACCOUNT_RUNTIMES[number])) return null
  if (seedOf() === 'off' || loadWorld().nodes[boundNode()].relayed) return null
  const entry = entryOf(kind, row)
  return entry.accounts.map(({ id, key, email, organization, reading, own }) => ({ id, key, email, organization, reading, own, active: entry.active === id }))
}
/** Nothing is known yet: the runtime waits for its first reading. */
export const waitsForReading = (kind: string, row: RowState): boolean => { ensure(); void state.revision; return !state.world[kind] && lastRow(kind, row) === 'CHECKING' }
/** The account a line reports from now on; another one than before gets its own key. True when it is another one. */
const becomes = (line: Stored, now: Identity): boolean => {
  const changed = line.email !== null && !sameAccount(line, now)
  if (changed) Object.assign(line, { key: crypto.randomUUID(), atLimit: false })
  Object.assign(line, now)
  return changed
}
/** The page's Check again also reads the accounts anew. */
export const recheckAccounts = async () => {
  await pause(1500)
  ensure()
  for (const [kind, entry] of Object.entries(state.world)) for (const item of entry.accounts) {
    if (!item.next) continue
    if (item.nextWho) becomes(item, item.nextWho)
    else if (item.next === 'signed_in' && !item.email) Object.assign(item, reported(kind, 'alex@gmail.com'))
    item.reading = item.next
    delete item.next; delete item.nextWho
    if (state.notes[kind]?.kind === 'lineUnconfirmed') clearNote(kind)
  }
  touch()
}

/** Agents running on the runtime, idle or at work: the count the node gives before a switch. */
export const runningOn = (kind: string): number => { ensure(); void state.revision; return state.world[kind]?.running ?? 0 }

export const noteOf = (kind: string): AccountNote | undefined => state.notes[kind]
export const clearNote = (kind: string) => { state.notes[kind] = undefined }
const say = (kind: string, note: AccountNote) => { state.notes[kind] = note; touch() }
const who = ({ email, organization }: Identity): Identity => ({ email, organization })
/** The line a sign-in just ended on, for the page's live region. */
export const arrivedOn = (kind: string): string | null => (state.arrived?.kind === kind ? state.arrived.id : null)

export type SwitchAnswer =
  | { code: null; who: Identity; from: Identity; workingStopped: number; notStopped: number }
  | { code: 'ended' | 'unread' | 'notShared' | 'failed'; who: Identity; from: Identity }
/**
 * What the node does with a switch: it checks the chosen sign-in, writes the choice, then stops the runtime's running agents
 * (as the app does since autobyteus-498). `null`: no such account.
 */
export const useAccountOnNode = (kind: string, id: string): SwitchAnswer | null => {
  const entry = changing(kind)
  const item = entry.accounts.find((one) => one.id === id)
  const before = activeIn(entry)
  if (!item) return null
  const names = { who: who(item), from: who(before ?? NOBODY) }
  if (seedOf() === 'fails') return { code: 'failed', ...names }
  if (item.next && item.next !== 'signed_in') {
    item.reading = item.next
    delete item.next
    touch()
    return { code: item.reading === 'signed_out' ? 'ended' : 'unread', ...names }
  }
  if (item.notShared) return { code: 'notShared', ...names }
  entry.active = id
  const working = entry.accounts.reduce((sum, one) => sum + one.working, 0)
  const notStopped = entry.stuck ?? 0
  for (const one of entry.accounts) one.working = 0
  entry.running = notStopped
  touch()
  return { code: null, ...names, workingStopped: Math.max(0, working - notStopped), notStopped }
}
/** The user's own choice of the account in use, on the desktop's page. */
export const switchAccount = async (kind: string, id: string): Promise<void> => {
  clearNote(kind)
  await pause(250)
  const answer = useAccountOnNode(kind, id)
  if (!answer) return
  if (answer.code === null) return say(kind, { kind: 'switched', who: answer.who, from: answer.from, workingStopped: answer.workingStopped, notStopped: answer.notStopped })
  say(kind, answer.code === 'unread' ? { kind: 'unread', who: answer.who, active: answer.from } : answer.code === 'failed' ? { kind: 'failed' } : { kind: answer.code, who: answer.who })
}

export type RemoveAnswer = 'removed' | 'working' | 'not_shared' | 'failed'
/** Remove signs the account out with the vendor's own command. */
export const removeAccount = async (kind: string, id: string): Promise<RemoveAnswer> => {
  clearNote(kind)
  await pause(450)
  const entry = changing(kind)
  const item = entry.accounts.find((one) => one.id === id)
  if (seedOf() === 'fails') return 'failed'
  if (item?.notShared) return 'not_shared'
  if (item && item.working > 0 && entry.stuck) return 'working'
  entry.accounts = entry.accounts.filter((one) => one.id !== id)
  touch()
  return 'removed'
}

/**
 * Before the terminal opens the node checks that conversations can be shared where the sign-in would be: a new place for Add
 * account, an added line's own place. It is not asked again after the sign-in, and never for the user's own sign-in.
 */
export const refusesSignIn = (kind: string, lineId: string | null, adds: boolean): boolean => {
  const line = entryOf(kind).accounts.find((one) => one.id === lineId)
  if (line ? line.own || !line.notShared : !adds || seedOf() !== 'not_shared') return false
  say(kind, line ? { kind: 'notShared', who: who(line) } : { kind: 'notAdded' })
  return true
}

/** How a program's login ended, when it ended signed in; `unconfirmed`: the sign-in could not be read afterwards. */
export interface SignInResult { email: string; organization?: string; unconfirmed?: boolean }
/**
 * Sign in on a line: that line is now the account that signed in. Add account: a new line, unless the account is already in the
 * list; then the new sign-in is dropped and nothing changes. Only the first account of a runtime is used at once.
 * Not confirmed: Add account adds nothing; a line may be signed in, so it is unread until it is checked again.
 */
export const finishSignIn = (kind: string, lineId: string | null, result: SignInResult) => {
  ensure()
  const entry = changing(kind)
  const now = reported(kind, result.email, result.organization)
  const line = entry.accounts.find((one) => one.id === lineId)
  if (result.unconfirmed) {
    if (!line && entry.accounts.length) return say(kind, { kind: 'unconfirmed' })
    const unread = { reading: 'unread', next: 'signed_in', nextWho: now } as const
    if (line) Object.assign(line, unread)
    else { entry.accounts.push(account('own', NOBODY, unread)); entry.active = 'own' }
    return say(kind, { kind: 'lineUnconfirmed' })
  }
  if (line) {
    const twice = entry.accounts.some((one) => one !== line && sameAccount(one, now))
    const changed = becomes(line, now)
    line.reading = 'signed_in'
    delete line.next; delete line.nextWho
    state.arrived = { kind, id: line.id }
    return twice ? say(kind, { kind: 'twice', who: now }) : changed ? say(kind, { kind: 'signedInAs', who: now }) : touch()
  }
  const known = entry.accounts.find((one) => sameAccount(one, now))
  if (known) return say(kind, { kind: known.reading === 'signed_out' ? 'alreadySignedOut' : 'already', who: who(known) })
  const first = entry.accounts.length === 0
  const added = account(first ? 'own' : crypto.randomUUID(), now)
  added.key = crypto.randomUUID()
  entry.accounts.push(added)
  if (first) entry.active = added.id
  state.arrived = { kind, id: added.id }
  touch()
}

// --- The failed-turn cards -------------------------------------------------------------------------------
// A conversation keeps only the key of the account a turn failed on. Its email is looked up when the card is shown.

/** The key the example conversations kept: at the usage limit, and signed out (null: that example did not stop on a sign-in). */
export const limitKeyOf = (kind: string): string => (kind === 'codex_app_server' && WITH_LISTS.includes(seedOf()) && !['signed_out', 'unknown'].includes(seedOf()) ? CODEX_COMPANY : 'own')
export const signedOutKeyOf = (kind: string): string | null => {
  if (kind !== 'claude_agent_sdk') return null
  return seedOf() === 'one_signed_out' ? 'own' : ['signed_out', 'signed_out_unknown', 'account_changed'].includes(seedOf()) ? CLAUDE_COMPANY : null
}
export const activeKeyOf = (kind: string): string | null => activeIn(entryOf(kind))?.key ?? null
/**
 * What a card may say about its account. `inUse`: the runtime still uses it, so the reset time the node reads is its own. `name`:
 * its email, only where the runtime has several accounts and it is still in the list. `now`: the account in use, only when it is
 * another one that isn't signed out; its email is empty when none is known. The same account signed in again is not named: the node's last answer can be older than the failure.
 */
export const accountForCard = (kind: string, key: string | null | undefined): { inUse: boolean; name: string; now: { email: string } | null } => {
  const accounts = accountsOf(kind) ?? []
  const nameOf = (item: RuntimeAccount | undefined) => {
    if (!item?.email) return ''
    const shared = accounts.filter((one) => one.email === item.email).length > 1
    return [item.email, shared ? item.organization : null].filter(Boolean).join(' · ')
  }
  const item = accounts.find((one) => one.key === key)
  const active = accounts.find((one) => one.active)
  const goesOn = active && active !== item && active.reading !== 'signed_out'
  return { inUse: item ? item.active : !accountsOf(kind), name: accounts.length > 1 ? nameOf(item) : '', now: goesOn ? { email: nameOf(active) } : null }
}
export const activeIsExhausted = (kind: string): boolean => activeIn(entryOf(kind))?.atLimit === true
export const activeIsSignedOut = (kind: string): boolean => activeIn(entryOf(kind))?.reading === 'signed_out'
