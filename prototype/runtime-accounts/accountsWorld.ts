/**
 * runtime-accounts-498 (design): the node's accounts per runtime (Claude, Codex, Grok, Antigravity), simulated in browser
 * memory. Hand-written and illustrative: labels, folder ids, usage and times are invented; nothing is read from a vendor
 * program or a real account. The shape follows the Data Contract (`accounts[]`: id, label, active, state, usage,
 * signInCommand) in the Solution Designer's design-spec.md.
 *
 * Starting state (hidden seed, localStorage `autobyteus.prototype.runtimeAccounts`):
 * - absent or `one`: every runtime has only its default account, as today (UC-009).
 * - `off`: the page without this ticket's layer, as the app is until several accounts ship (runtime-account-choice-888).
 * - `several`: Codex has Default and "Work" (in use, at its weekly limit; the failed-turn card's run stopped on it);
 *   Claude has Default (in use, 2 agents working) and "Personal" (added, not signed in yet). Antigravity has one account.
 * - `signin_ended`: Claude's account in use, "Work", is no longer signed in (UC-008).
 * - `stale`: like `several`, but Codex's Default sign-in ended after the page last checked: Use is refused (UC-003).
 * - `unknown`: like `several`, but Codex's "Work" could not be read (sign-in and usage unknown).
 * - `working`: like `several`, but Claude's "Work" is in use with 2 agents working (the switch's third sentence; Remove refused
 *   until they finish, about 20 s after the switch).
 *
 * What happens underneath, scripted (the user's own actions only; nothing switches by itself):
 * - Sign in (Codex, Grok): the vendor's browser sign-in "finishes" after about 4 s; `autobyteus.prototype.accountSignIn=fails`
 *   makes it not finish.
 * - Claude, Antigravity: running the command happens outside AutoByteus. Here Copy stands for it: Check again after Copy
 *   finds the account signed in; Check again without it finds it still not signed in.
 * - Agents working when the user switches finish on their account about 20 s later (the remove refusal until then).
 */
import { reactive } from 'vue'
import { RESET_AT } from '~/prototype/turn-failure/turnFailureFixture'
import { boundNode, loadWorld } from '~/prototype/vault/vaultWorld'

export type AccountState = 'SIGNED_IN' | 'SIGNED_OUT' | 'UNKNOWN' | 'CHECKING'
export interface UsageLimit { name: string; remainingPercent: number | null; resetsAt: string | null }
export interface AccountUsage { state: 'read' | 'not_reported' | 'unknown'; limits: UsageLimit[] }
export interface RuntimeAccount {
  /** `default`, or the folder's id. */
  id: string
  /** null for the default account; the page words it ("Default"). */
  label: string | null
  active: boolean
  state: AccountState
  usage: AccountUsage
  /** Claude and Antigravity: the exact command that signs this account in; null where Sign in is a button. */
  signInCommand: string | null
}

type Stored = Omit<RuntimeAccount, 'active'> & {
  /** Scripted only: the sign-in ended since the page last checked (Use is refused). */
  endedSinceCheck?: boolean
  copied?: boolean
  signingIn?: boolean
  signInDidNotFinish?: boolean
  /** Agents still working on this account, until `workingUntil` (ms) when set. */
  working: number
  workingUntil?: number
  /** The default account of a runtime the seed did not set: its sign-in is the runtime's own reading (the row's). */
  own?: boolean
}
interface RuntimeEntry { active: string; accounts: Stored[] }

export const ACCOUNT_RUNTIMES = ['claude_agent_sdk', 'codex_app_server', 'grok_build', 'antigravity_cli'] as const
const COMMAND_LINE = new Set(['claude_agent_sdk', 'antigravity_cli'])
const FOLDER = '/Users/alex/.autobyteus/server-data/runtime-accounts'
const DEFAULT_COMMAND: Record<string, string> = { claude_agent_sdk: 'claude auth login', antigravity_cli: 'agy login' }
const commandOf = (kind: string, id: string): string | null => {
  if (!COMMAND_LINE.has(kind)) return null
  if (id === 'default') return DEFAULT_COMMAND[kind]!
  return kind === 'claude_agent_sdk'
    ? `CLAUDE_CONFIG_DIR="${FOLDER}/claude_agent_sdk/${id}" claude auth login`
    : `HOME="${FOLDER}/antigravity_cli/${id}" agy login`
}

const hours = (h: number) => new Date(Date.now() + h * 3600_000).toISOString()
const read = (...limits: UsageLimit[]): AccountUsage => ({ state: 'read', limits })
const NO_USAGE: AccountUsage = { state: 'read', limits: [] }
const UNKNOWN: AccountUsage = { state: 'unknown', limits: [] }
const acc = (kind: string, id: string, label: string | null, state: AccountState, usage: AccountUsage, working = 0): Stored =>
  ({ id, label, state, usage: state === 'SIGNED_IN' ? usage : NO_USAGE, signInCommand: commandOf(kind, id), working })

const SEED_KEY = 'autobyteus.prototype.runtimeAccounts'
const seedOf = (): string => { try { return localStorage.getItem(SEED_KEY) || 'one' } catch { return 'one' } }

/** The label of the account each example run's usage-limit stop happened on (the failed-turn card's `account_label`). */
export const limitAccountOf = (runtimeKind: string): string | null => {
  const seed = seedOf()
  if (seed === 'one' || runtimeKind !== 'codex_app_server') return null
  return 'Work'
}

const build = (seed: string): Record<string, RuntimeEntry> => {
  const world: Record<string, RuntimeEntry> = {}
  if (seed === 'one' || !['several', 'signin_ended', 'stale', 'unknown', 'working'].includes(seed)) return world
  const codexWork = 'a3d4e9b2-1c7f-4e05-9b61-2f8c0d5e7a14'
  world.codex_app_server = {
    active: codexWork,
    accounts: [
      acc('codex_app_server', 'default', null, 'SIGNED_IN', read({ name: '5-hour', remainingPercent: 88, resetsAt: hours(2.4) }, { name: 'Weekly', remainingPercent: 64, resetsAt: hours(70) })),
      seed === 'unknown'
        ? acc('codex_app_server', codexWork, 'Work', 'UNKNOWN', UNKNOWN)
        : acc('codex_app_server', codexWork, 'Work', 'SIGNED_IN', read({ name: '5-hour', remainingPercent: 100, resetsAt: null }, { name: 'Weekly', remainingPercent: 0, resetsAt: RESET_AT /* the failed-turn card's reset, the same reading */ })),
    ],
  }
  if (seed === 'stale') world.codex_app_server.accounts[0]!.endedSinceCheck = true
  const claudePersonal = '5b0f2c71-8e3a-4d9c-a6f2-71c4e0b39d58'
  const claudeWork = '301f1777-6f1f-4188-9b3e-0a4add7b7738'
  if (seed === 'working') {
    world.claude_agent_sdk = {
      active: claudeWork,
      accounts: [
        acc('claude_agent_sdk', 'default', null, 'SIGNED_IN', read({ name: '5-hour', remainingPercent: 93, resetsAt: hours(3.1) }, { name: 'Weekly', remainingPercent: 81, resetsAt: hours(96) })),
        acc('claude_agent_sdk', claudeWork, 'Work', 'SIGNED_IN', read({ name: '5-hour', remainingPercent: 12, resetsAt: hours(0.8) }, { name: 'Weekly', remainingPercent: 35, resetsAt: hours(52) }), 2),
      ],
    }
    return world
  }
  world.claude_agent_sdk = seed === 'signin_ended'
    ? {
        active: claudeWork,
        accounts: [
          acc('claude_agent_sdk', 'default', null, 'SIGNED_IN', read({ name: '5-hour', remainingPercent: 40, resetsAt: hours(1.2) }, { name: 'Weekly', remainingPercent: 72, resetsAt: hours(96) })),
          acc('claude_agent_sdk', claudeWork, 'Work', 'SIGNED_OUT', NO_USAGE),
        ],
      }
    : {
        active: 'default',
        accounts: [
          acc('claude_agent_sdk', 'default', null, 'SIGNED_IN', read({ name: '5-hour', remainingPercent: 40, resetsAt: hours(1.2) }, { name: 'Weekly', remainingPercent: 72, resetsAt: hours(96) }), 2),
          acc('claude_agent_sdk', claudePersonal, 'Personal', 'SIGNED_OUT', NO_USAGE),
        ],
      }
  return world
}

const state = reactive({ seed: '', world: {} as Record<string, RuntimeEntry>, revision: 0 })
/** Kept in localStorage with its seed, so a reload keeps the user's changes; another seed starts again. */
const WORLD_KEY = 'autobyteus.prototype.runtimeAccounts.world'
const ensure = () => {
  const seed = seedOf()
  if (state.seed === seed) return
  state.seed = seed
  let stored: { seed: string; world: Record<string, RuntimeEntry> } | null = null
  try { stored = JSON.parse(localStorage.getItem(WORLD_KEY) || 'null') } catch { stored = null }
  state.world = stored?.seed === seed ? stored.world : build(seed)
  for (const entry of Object.values(state.world)) for (const item of entry.accounts) item.signingIn = false
}
const save = () => { try { localStorage.setItem(WORLD_KEY, JSON.stringify({ seed: state.seed, world: state.world })) } catch { /* memory only */ } }
const entryOf = (kind: string): RuntimeEntry => {
  ensure()
  return state.world[kind] ??= { active: 'default', accounts: [{ ...acc(kind, 'default', null, 'SIGNED_IN', NO_USAGE), own: true }] }
}
const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
const touch = () => { state.revision++; save() }

/** The default account's sign-in is the runtime's own (the row's state); added accounts are the world's. */
const shown = (entry: RuntimeEntry, item: Stored, defaultState: AccountState): RuntimeAccount => {
  const accountState = item.own ? defaultState : item.state
  return { id: item.id, label: item.label, active: entry.active === item.id, state: accountState, usage: accountState === 'SIGNED_IN' ? item.usage : NO_USAGE, signInCommand: item.signInCommand }
}

export const accountsOf = (kind: string, defaultState: AccountState): RuntimeAccount[] => {
  void state.revision
  if (!ACCOUNT_RUNTIMES.includes(kind as typeof ACCOUNT_RUNTIMES[number])) return []
  if (seedOf() === 'off' || loadWorld().nodes[boundNode()].relayed) return []
  const entry = entryOf(kind)
  return entry.accounts.map((item) => shown(entry, item, defaultState))
}
export const signInStepOf = (kind: string, id: string) => {
  void state.revision
  const item = entryOf(kind).accounts.find((account) => account.id === id)
  return { signingIn: Boolean(item?.signingIn), didNotFinish: Boolean(item?.signInDidNotFinish) }
}
/** Agents now working on the runtime (all accounts). */
const workingNow = (item: Stored) => (item.workingUntil && Date.now() > item.workingUntil ? 0 : item.working)
export const workingOn = (kind: string): number => { void state.revision; ensure(); return state.world[kind]?.accounts.reduce((sum, item) => sum + workingNow(item), 0) ?? 0 }

export type Refusal = 'ACCOUNT_LABEL_REFUSED' | 'ACCOUNT_NOT_SIGNED_IN' | 'ACCOUNT_HAS_WORKING_AGENTS' | 'ACCOUNT_IS_ACTIVE' | 'ACCOUNT_IS_DEFAULT' | null

export const labelRefused = (kind: string, label: string, exceptId?: string): boolean => {
  const typed = label.trim().toLowerCase()
  if (!typed || typed === 'default') return true
  return entryOf(kind).accounts.some((item) => item.id !== exceptId && (item.label ?? 'default').toLowerCase() === typed)
}

export const addAccount = async (kind: string, label: string): Promise<{ refusal: Refusal; id: string | null }> => {
  await pause(300)
  if (labelRefused(kind, label)) return { refusal: 'ACCOUNT_LABEL_REFUSED', id: null }
  const id = crypto.randomUUID()
  entryOf(kind).accounts.push(acc(kind, id, label.trim(), 'SIGNED_OUT', NO_USAGE))
  touch()
  return { refusal: null, id }
}

export const renameAccount = async (kind: string, id: string, label: string): Promise<Refusal> => {
  await pause(200)
  if (labelRefused(kind, label, id)) return 'ACCOUNT_LABEL_REFUSED'
  const item = entryOf(kind).accounts.find((account) => account.id === id)
  if (item) item.label = label.trim()
  touch()
  return null
}

/** Use this account. Returns the account it replaced and how many agents still work on that one. */
export const useAccount = async (kind: string, id: string, defaultState: AccountState): Promise<{ refusal: Refusal; previous: string | null; working: number }> => {
  await pause(350)
  const entry = entryOf(kind)
  const item = entry.accounts.find((account) => account.id === id)
  const signedIn = item && (item.own ? defaultState : item.state) === 'SIGNED_IN'
  if (!item || !signedIn || item.endedSinceCheck) {
    if (item?.endedSinceCheck) { item.state = 'SIGNED_OUT'; item.endedSinceCheck = false; touch() }
    return { refusal: 'ACCOUNT_NOT_SIGNED_IN', previous: null, working: 0 }
  }
  const before = entry.accounts.find((account) => account.id === entry.active)!
  entry.active = id
  touch()
  const working = workingNow(before)
  if (working > 0) { before.workingUntil = Date.now() + 20_000; touch(); setTimeout(() => { before.working = 0; touch() }, 20_000) }
  return { refusal: null, previous: before.label, working }
}

export const removeAccount = async (kind: string, id: string): Promise<Refusal> => {
  await pause(450)
  const entry = entryOf(kind)
  const item = entry.accounts.find((account) => account.id === id)
  if (!item) return null
  if (id === 'default') return 'ACCOUNT_IS_DEFAULT'
  if (entry.active === id) return 'ACCOUNT_IS_ACTIVE'
  if (workingNow(item) > 0) return 'ACCOUNT_HAS_WORKING_AGENTS'
  entry.accounts.splice(entry.accounts.indexOf(item), 1)
  touch()
  return null
}

/** Codex, Grok: the vendor's own browser sign-in for this account. */
export const signInAccount = async (kind: string, id: string): Promise<void> => {
  const item = entryOf(kind).accounts.find((account) => account.id === id)
  if (!item) return
  Object.assign(item, { signingIn: true, signInDidNotFinish: false })
  touch()
  await pause(4000)
  if (!item.signingIn) return
  item.signingIn = false
  let fails = false
  try { fails = localStorage.getItem('autobyteus.prototype.accountSignIn') === 'fails' } catch { /* memory only */ }
  if (fails) item.signInDidNotFinish = true
  else Object.assign(item, { state: 'SIGNED_IN', usage: read({ name: '5-hour', remainingPercent: 100, resetsAt: null }, { name: 'Weekly', remainingPercent: 100, resetsAt: hours(160) }) })
  touch()
}
export const cancelSignIn = (kind: string, id: string) => {
  const item = entryOf(kind).accounts.find((account) => account.id === id)
  if (item) { item.signingIn = false; touch() }
}

/** Claude, Antigravity: the command was copied (stands for running it in a terminal). */
export const commandCopied = (kind: string, id: string) => {
  const item = entryOf(kind).accounts.find((account) => account.id === id)
  if (item) item.copied = true
}
/** Check again: reads this account's sign-in. True when it is signed in now. */
export const checkAccount = async (kind: string, id: string): Promise<boolean> => {
  const item = entryOf(kind).accounts.find((account) => account.id === id)
  if (!item) return false
  const was = item.state
  item.state = 'CHECKING'
  touch()
  await pause(900)
  if (item.copied || was === 'SIGNED_IN') Object.assign(item, { state: 'SIGNED_IN', usage: read({ name: '5-hour', remainingPercent: 100, resetsAt: null }, { name: 'Weekly', remainingPercent: 100, resetsAt: hours(160) }) })
  else item.state = was
  touch()
  return item.state === 'SIGNED_IN'
}

/** The label of the account a runtime uses now (null: the default). For the scripted Continue. */
export const activeLabelOf = (kind: string): string | null => { const entry = entryOf(kind); return entry.accounts.find((item) => item.id === entry.active)?.label ?? null }
/** Whether the runtime's account in use is at a limit now (the scripted Continue fails again on it). */
export const activeIsExhausted = (kind: string): boolean => {
  const entry = entryOf(kind)
  const item = entry.accounts.find((account) => account.id === entry.active)
  return Boolean(item?.usage.limits.some((limit) => limit.remainingPercent === 0))
}
/** Whether the runtime has added accounts (the card then names the account, `account_label`). */
export const hasAddedAccounts = (kind: string): boolean => entryOf(kind).accounts.length > 1
