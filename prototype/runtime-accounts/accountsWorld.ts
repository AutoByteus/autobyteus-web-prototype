/**
 * runtime-accounts-redesign-498 (design): the node's accounts per runtime (Claude, Codex, Grok, Antigravity), simulated in
 * the browser. Hand-written and illustrative: emails, plans, organizations, usage and times are invented; nothing is read
 * from a vendor program or a real account.
 *
 * Starting state (hidden seed, localStorage `autobyteus.prototype.runtimeAccounts`):
 * - absent or `one`: each signed-in runtime has one account; Antigravity was never signed in.
 * - `none`: no runtime was ever signed in.
 * - `several`: Codex has two accounts, the one in use at its weekly limit (the failed-turn card's run stopped on it); Claude
 *   has two with the same email in different organizations.
 * - `signed_out`: the sign-in of the account in use ended: Codex (its only account) and Claude (another one is signed in).
 * - `unknown`: Codex's account in use did not report its email, and the usage of the other could not be read.
 * - `working`: 2 agents are working on Claude's account in use; they finish about 20 s after a switch.
 * - `stale`: like `several`, but the sign-in of Codex's other account ended after the page last checked: it can't be used.
 * - `off`: the page without accounts, as the app is until this ships.
 *
 * Signing in, underneath: the vendor's command runs in a terminal (signInScript.ts) and the vendor's page opens in a new
 * browser tab (public/prototype-assets/vendor-sign-in.html stands for it, and says so). Where no tab can open, the sign-in
 * finishes by itself after about 8 s.
 */
import { reactive } from 'vue'
import { RESET_AT } from '~/prototype/turn-failure/turnFailureFixture'
import { boundNode, loadWorld } from '~/prototype/vault/vaultWorld'

/** What the runtime's own row reports; it stands for a runtime whose accounts nobody changed yet. */
export type RowState = 'SIGNED_IN' | 'SIGNED_OUT' | 'UNKNOWN' | 'CHECKING' | string
export interface UsageLimit { name: string; remainingPercent: number | null; resetsAt: string | null }
/** `not_reported`: this runtime has no usage to show. `unknown`: it could not be read. */
export interface AccountUsage { state: 'read' | 'not_reported' | 'unknown'; limits: UsageLimit[] }
export interface Identity { email: string | null; plan: string | null; organization: string | null }
export interface RuntimeAccount extends Identity {
  id: string
  /** The one the runtime uses. */
  active: boolean
  signedIn: boolean
  usage: AccountUsage
  /** The user's own sign-in of the vendor's program on this computer: removing it signs his own terminal out too. */
  own: boolean
}
type Stored = Omit<RuntimeAccount, 'active'> & { endedSinceCheck?: boolean; working: number; workingUntil?: number }
interface RuntimeEntry { active: string | null; accounts: Stored[] }

export const ACCOUNT_RUNTIMES = ['claude_agent_sdk', 'codex_app_server', 'grok_build', 'antigravity_cli'] as const

const hours = (h: number) => new Date(Date.now() + h * 3600_000).toISOString()
const limits = (fiveHour: [number, number | null], weekly: [number, number | string]): AccountUsage => ({
  state: 'read',
  limits: [
    { name: '5-hour', remainingPercent: fiveHour[0], resetsAt: fiveHour[1] === null ? null : hours(fiveHour[1]) },
    { name: 'Weekly', remainingPercent: weekly[0], resetsAt: typeof weekly[1] === 'string' ? weekly[1] : hours(weekly[1]) },
  ],
})
const NONE: AccountUsage = { state: 'not_reported', limits: [] }
const UNKNOWN: AccountUsage = { state: 'unknown', limits: [] }
/** Codex and Claude report a plan and usage; Antigravity and Grok only the email. */
const reportsPlan = (kind: string) => kind === 'codex_app_server' || kind === 'claude_agent_sdk'
const account = (id: string, email: string | null, plan: string | null, usage: AccountUsage, more: Partial<Stored> = {}): Stored =>
  ({ id, email, plan, organization: null, signedIn: true, usage, own: id === 'own', working: 0, ...more })

const SEED_KEY = 'autobyteus.prototype.runtimeAccounts'
const seedOf = (): string => { try { return localStorage.getItem(SEED_KEY) || 'one' } catch { return 'one' } }

const CODEX_COMPANY = 'a3d4e9b2-1c7f-4e05-9b61-2f8c0d5e7a14'
const CLAUDE_COMPANY = '301f1777-6f1f-4188-9b3e-0a4add7b7738'

const build = (seed: string): Record<string, RuntimeEntry> => {
  const entry = (active: string | null, ...accounts: Stored[]): RuntimeEntry => ({ active, accounts })
  if (seed === 'none') return Object.fromEntries(ACCOUNT_RUNTIMES.map((kind) => [kind, entry(null)]))
  if (!['several', 'signed_out', 'unknown', 'working', 'stale'].includes(seed)) return {}
  const codexCompany = account(CODEX_COMPANY, 'alex@company.com', 'Plus', limits([100, null], [0, RESET_AT /* the card's reset */]))
  const codexOwn = account('own', 'alex@gmail.com', 'Pro', limits([88, 2.4], [64, 70]))
  const world: Record<string, RuntimeEntry> = {
    codex_app_server: entry(CODEX_COMPANY, codexOwn, codexCompany),
    claude_agent_sdk: entry('own',
      account('own', 'alex@gmail.com', 'Max', limits([40, 1.2], [72, 96]), { organization: 'Personal' }),
      account(CLAUDE_COMPANY, 'alex@gmail.com', 'Team', limits([100, null], [91, 120]), { organization: 'Northwind' })),
  }
  if (seed === 'stale') codexOwn.endedSinceCheck = true
  if (seed === 'signed_out') {
    world.codex_app_server = entry('own', account('own', 'alex@gmail.com', 'Pro', NONE, { signedIn: false }))
    world.claude_agent_sdk = entry(CLAUDE_COMPANY,
      account('own', 'alex@gmail.com', 'Max', limits([40, 1.2], [72, 96])),
      account(CLAUDE_COMPANY, 'alex@company.com', 'Team', NONE, { signedIn: false }))
  }
  if (seed === 'unknown') {
    world.codex_app_server = entry('own',
      account('own', null, 'Pro', limits([88, 2.4], [64, 70])),
      account(CODEX_COMPANY, 'alex@company.com', 'Plus', UNKNOWN))
  }
  if (seed === 'working') {
    world.claude_agent_sdk = entry(CLAUDE_COMPANY,
      account('own', 'alex@gmail.com', 'Max', limits([93, 3.1], [81, 96])),
      account(CLAUDE_COMPANY, 'alex@company.com', 'Team', limits([12, 0.8], [35, 52]), { working: 2 }))
  }
  return world
}

export interface SignIn {
  /** The account signed in again, or null for a new one. */
  accountId: string | null
  /** `failed`: the vendor's program ended without a sign-in; its terminal stays to be read. */
  state: 'running' | 'finishing' | 'failed'
}
/** What the page says after the user's last action on a runtime. */
export type AccountNote =
  | { kind: 'switched'; to: Identity; from: Identity; working: boolean }
  | { kind: 'added'; who: Identity }
  | { kind: 'already'; who: Identity }
  | { kind: 'ended'; who: Identity }

const state = reactive({
  seed: '', world: {} as Record<string, RuntimeEntry>, revision: 0,
  signIns: {} as Record<string, SignIn>, notes: {} as Record<string, AccountNote | undefined>, fresh: null as { kind: string; id: string } | null,
})
/** Kept in localStorage with its seed, so a reload keeps the user's changes; another seed starts again. */
const WORLD_KEY = 'autobyteus.prototype.runtimeAccounts.worldByEmail'
const ensure = () => {
  const seed = seedOf()
  if (state.seed === seed) return
  state.seed = seed
  let stored: { seed: string; world: Record<string, RuntimeEntry> } | null = null
  try { stored = JSON.parse(localStorage.getItem(WORLD_KEY) || 'null') } catch { stored = null }
  state.world = stored?.seed === seed ? stored.world : build(seed)
}
const touch = () => {
  state.revision++
  try { localStorage.setItem(WORLD_KEY, JSON.stringify({ seed: state.seed, world: state.world })) } catch { /* memory only */ }
}
const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** A runtime nobody changed yet has the one account its row reports. */
const derived = (kind: string, row: RowState): RuntimeEntry => {
  if (row === 'SIGNED_OUT' || row === 'CHECKING') return { active: null, accounts: [] }
  const usage = kind === 'codex_app_server' ? limits([88, 2.4], [64, 70]) : kind === 'claude_agent_sdk' ? limits([40, 1.2], [72, 96]) : NONE
  const plan = kind === 'codex_app_server' ? 'Pro' : kind === 'claude_agent_sdk' ? 'Max' : null
  return { active: 'own', accounts: [row === 'SIGNED_IN' ? account('own', 'alex@gmail.com', plan, usage) : account('own', null, null, UNKNOWN)] }
}
const entryOf = (kind: string, row: RowState): RuntimeEntry => { ensure(); return state.world[kind] ?? derived(kind, row) }
/** The entry to change: from now on the world's, not the row's. */
const changing = (kind: string, row: RowState): RuntimeEntry => { state.world[kind] = entryOf(kind, row); return state.world[kind]! }

/** The runtime's accounts; null where the page has none (a relayed node, DeepSeek Harness). */
export const accountsOf = (kind: string, row: RowState): RuntimeAccount[] | null => {
  void state.revision
  if (!ACCOUNT_RUNTIMES.includes(kind as typeof ACCOUNT_RUNTIMES[number])) return null
  if (seedOf() === 'off' || loadWorld().nodes[boundNode()].relayed) return null
  const entry = entryOf(kind, row)
  return entry.accounts.map(({ endedSinceCheck: _e, working: _w, workingUntil: _u, ...item }) => ({ ...item, active: entry.active === item.id }))
}
/** Whether the accounts wait for the runtime's first reading. */
export const waitsForReading = (kind: string, row: RowState): boolean => { ensure(); void state.revision; return row === 'CHECKING' && !state.world[kind] }

const workingNow = (item: Stored) => (item.workingUntil && Date.now() > item.workingUntil ? 0 : item.working)
/** Agents now working on the runtime (all accounts). */
export const workingOn = (kind: string): number => { void state.revision; ensure(); return state.world[kind]?.accounts.reduce((sum, item) => sum + workingNow(item), 0) ?? 0 }

export const noteOf = (kind: string): AccountNote | undefined => state.notes[kind]
export const clearNote = (kind: string) => { state.notes[kind] = undefined }
/** The account that just appeared, marked for a moment. */
export const freshAccount = (kind: string): string | null => (state.fresh?.kind === kind ? state.fresh.id : null)
const identityOf = ({ email, plan, organization }: Identity): Identity => ({ email, plan, organization })

/** The user's own choice of the account in use. False when its sign-in had ended. */
export const useAccount = async (kind: string, id: string, row: RowState): Promise<boolean> => {
  clearNote(kind)
  await pause(250)
  const entry = changing(kind, row)
  const item = entry.accounts.find((one) => one.id === id)
  if (!item || !item.signedIn || item.endedSinceCheck) {
    if (item?.endedSinceCheck) { Object.assign(item, { signedIn: false, endedSinceCheck: false, usage: NONE }); state.notes[kind] = { kind: 'ended', who: identityOf(item) }; touch() }
    return false
  }
  const before = entry.accounts.find((one) => one.id === entry.active)
  entry.active = id
  const working = before ? workingNow(before) : 0
  if (before) {
    state.notes[kind] = { kind: 'switched', to: identityOf(item), from: identityOf(before), working: working > 0 }
    if (working > 0) { before.workingUntil = Date.now() + 20_000; setTimeout(() => { before.working = 0; touch() }, 20_000) }
  }
  touch()
  return true
}

/** Remove signs the account out with the vendor's own command. False while agents still work on it. */
export const removeAccount = async (kind: string, id: string, row: RowState): Promise<boolean> => {
  clearNote(kind)
  await pause(450)
  const entry = changing(kind, row)
  const item = entry.accounts.find((one) => one.id === id)
  if (item && workingNow(item) > 0) return false
  entry.accounts = entry.accounts.filter((one) => one.id !== id)
  touch()
  return true
}

export const signInOf = (kind: string): SignIn | null => state.signIns[kind] ?? null
export const startSignIn = (kind: string, accountId: string | null) => { clearNote(kind); state.signIns[kind] = { accountId, state: 'running' } }
export const failSignIn = (kind: string) => { const signIn = state.signIns[kind]; if (signIn) signIn.state = 'failed' }
export const endSignIn = (kind: string) => { delete state.signIns[kind] }

/** The vendor's program ended signed in: the account appears, or the known one is signed in again. It is never chosen for the user. */
export const finishSignIn = (kind: string, row: RowState, email: string) => {
  const signIn = state.signIns[kind]
  if (!signIn) return
  const entry = changing(kind, row)
  const usage = reportsPlan(kind) ? limits([100, null], [100, 160]) : NONE
  const again = entry.accounts.find((one) => one.id === signIn.accountId)
  const known = entry.accounts.find((one) => one.email === email)
  if (known) {
    if (!known.signedIn) Object.assign(known, { signedIn: true, usage })
    else if (!again || again !== known) state.notes[kind] = { kind: 'already', who: identityOf(known) }
    state.fresh = { kind, id: known.id }
  } else if (again) {
    // Signed in again with another email: the account is that one now.
    Object.assign(again, { email, plan: again.plan, organization: null, signedIn: true, usage })
    state.fresh = { kind, id: again.id }
  } else {
    const first = entry.accounts.length === 0
    const plan = kind === 'codex_app_server' ? 'Plus' : kind === 'claude_agent_sdk' ? 'Pro' : null
    const added = account(first ? 'own' : crypto.randomUUID(), email, plan, usage)
    entry.accounts.push(added)
    if (first) entry.active = added.id
    else state.notes[kind] = { kind: 'added', who: identityOf(added) }
    state.fresh = { kind, id: added.id }
  }
  const fresh = state.fresh
  setTimeout(() => { if (state.fresh === fresh) state.fresh = null }, 2500)
  delete state.signIns[kind]
  touch()
}

/** For the failed-turn card: the conversation keeps only an account's id; its email is looked up on this node when the card is shown. */
export const limitAccountIdOf = (kind: string): string | null =>
  kind === 'codex_app_server' && ['several', 'stale'].includes(seedOf()) ? CODEX_COMPANY : null
export const activeAccountIdOf = (kind: string): string | null => entryOf(kind, 'SIGNED_IN').active
/** Null when the runtime has one account (nothing to tell apart) or the account is no longer there. */
export const accountForCard = (kind: string, id: string | null | undefined): RuntimeAccount | null => {
  const accounts = accountsOf(kind, 'SIGNED_IN') ?? []
  const account = id && accounts.length > 1 ? accounts.find((one) => one.id === id) : undefined
  if (!account) return null
  // The organization only where it tells two accounts with one email apart.
  return { ...account, organization: accounts.filter((one) => one.email === account.email).length > 1 ? account.organization : null }
}
export const activeIsExhausted = (kind: string): boolean => {
  const entry = entryOf(kind, 'SIGNED_IN')
  return Boolean(entry.accounts.find((one) => one.id === entry.active)?.usage.limits.some((limit) => limit.remainingPercent === 0))
}
export const activeIsSignedOut = (kind: string): boolean => {
  const entry = entryOf(kind, 'SIGNED_IN')
  return entry.accounts.find((one) => one.id === entry.active)?.signedIn === false
}
