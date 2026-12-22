/**
 * phone-account-switch-902 (design): the accounts of the paired node as the phone reads and switches them. The accounts are the
 * desktop page's own (prototype/runtime-accounts/accountsWorld.ts), so both show the same. Everything is invented.
 *
 * What a phone adds is the way to the node: it reads the node every 3 s while the screen shows, and a switch whose answer is
 * lost is settled only by what the node says afterwards.
 *
 * Starting states: `autobyteus.prototype.runtimeAccounts` (accountsWorld.ts; the phone starts with `phone`), and
 * `autobyteus.prototype.phoneSwitch`, how the next switches end:
 * - absent: the node answers after about 2 s. `slow`: after 10 s.
 * - `busy`: the node refuses, because another change of this runtime's accounts runs.
 * - `lost_done`: the connection drops for 12 s after the node got the switch; the node does it.
 * - `lost_not_done`: the connection drops for 12 s before the node gets it.
 * - `lost_late`: the connection is back after 5 s while the node still checks the sign-in; it switches some seconds later.
 * - `lost_short`: the connection drops for a moment only, so the first reading after it settles the switch.
 * - `lost_stays`: like `lost_done`, but the connection stays away for a minute.
 */
import { computed, reactive } from 'vue'
import { accountsOf, recheckAccounts, runningOn, seedOf, useAccountOnNode, type Identity, type RuntimeAccount } from '~/prototype/runtime-accounts/accountsWorld'
import { signInOf } from '~/prototype/runtime-accounts/signIns'
import { loseConnectionFor, nodeAnswers, phoneAccessOff } from './phoneConnection'

/** The desktop page's order. */
const RUNTIMES = ['codex_app_server', 'claude_agent_sdk', 'antigravity_cli', 'grok_build'] as const

export interface PhoneRuntime { kind: string; accounts: RuntimeAccount[]; running: number; /** The line a sign-in on the computer runs on. */ signingInOn: string | null }
/** `switching`: sent, no answer yet. `unknown`: the answer was lost; only a new reading of the node settles it. */
export interface PendingSwitch { id: string; who: Identity; phase: 'switching' | 'unknown' }
export type PhoneNote =
  | { kind: 'switched'; who: Identity; from: Identity; workingStopped: number; notStopped: number }
  | { kind: 'switchedAnswerLost'; who: Identity; from: Identity }
  | { kind: 'answerLost'; active: Identity }
  | { kind: 'ended'; who: Identity } | { kind: 'unread'; who: Identity; active: Identity } | { kind: 'busy' | 'failed' | 'notShared'; who: Identity }

const state = reactive({
  link: 'loading' as 'loading' | 'ready' | 'unreachable',
  checking: false,
  pending: {} as Record<string, PendingSwitch | undefined>,
  notes: {} as Record<string, PhoneNote | undefined>,
})
/** The account in use before a switch whose answer was lost, per runtime: until the user's next action the note follows the node. */
const followed: Record<string, { id: string; who: Identity; from: Identity; fromId: string | null } | undefined> = {}
const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
const seed = (): string => { try { return localStorage.getItem('autobyteus.prototype.phoneSwitch') || '' } catch { return '' } }
const identity = ({ email, organization }: Identity): Identity => ({ email, organization })
const NOBODY: Identity = { email: null, organization: null }

const accounts = (kind: string): RuntimeAccount[] => accountsOf(kind, kind === 'antigravity_cli' && seedOf() !== 'unreadable' ? 'SIGNED_OUT' : 'SIGNED_IN') ?? []
const activeOf = (kind: string) => accounts(kind).find((one) => one.active)

/** One reading of the node after a lost answer: what it uses now, and nothing about whether the switch failed. */
const settle = (kind: string): void => {
  const lost = followed[kind]
  if (!lost) return
  const active = activeOf(kind)
  if (active?.id === lost.id) {
    state.notes[kind] = { kind: 'switchedAnswerLost', who: lost.who, from: lost.from }
    followed[kind] = undefined
  } else state.notes[kind] = { kind: 'answerLost', active: identity(active ?? NOBODY) }
  state.pending[kind] = undefined
}

let missed = 0
let readers = 0
let timer: ReturnType<typeof setTimeout> | null = null
const waiting = () => Object.values(state.pending).some((one) => one?.phase === 'unknown')
/** One missed reading can be a short gap; after the second one the list is no longer shown as current. */
const read = (): void => {
  if (nodeAnswers() && !phoneAccessOff()) {
    missed = 0
    state.link = 'ready'
    for (const kind of RUNTIMES) if (state.pending[kind]?.phase === 'unknown' || (followed[kind] && !state.pending[kind])) settle(kind)
  } else if (++missed >= 2 || state.link !== 'ready') state.link = 'unreachable'
}
const schedule = (): void => {
  if (timer) clearTimeout(timer)
  timer = readers || waiting() ? setTimeout(() => { read(); schedule() }, 3000) : null
}

/** The screen is shown: a first reading, then one every 3 s until it is left. */
export const startReading = (): (() => void) => {
  readers++
  // A list from an earlier visit is not shown as current.
  if (readers === 1 && !Object.values(state.pending).some(Boolean)) state.link = 'loading'
  void pause(500).then(() => { read(); schedule() })
  return () => { readers--; if (!readers) for (const kind of RUNTIMES) if (!state.pending[kind]) { state.notes[kind] = undefined; followed[kind] = undefined } }
}
/** The bar's Check again: the node also reads every sign-in anew. On a node that doesn't answer: Retry. */
export const checkAgain = async (): Promise<void> => {
  if (state.checking) return
  state.checking = true
  if (state.link === 'ready' && nodeAnswers()) await recheckAccounts()
  else await pause(900)
  state.checking = false
  read()
  schedule()
}

export const switchOnPhone = async (kind: string, id: string): Promise<void> => {
  const chosen = accounts(kind).find((one) => one.id === id)
  const before = activeOf(kind)
  if (!chosen || state.pending[kind]) return
  const names = { who: identity(chosen), from: identity(before ?? NOBODY) }
  state.notes[kind] = undefined
  followed[kind] = undefined
  state.pending[kind] = { id, who: names.who, phase: 'switching' }
  const how = seed()
  const started = Date.now()
  const takes = how === 'slow' ? 10_000 : how === 'lost_late' ? 12_000 : 2200
  // The node: it does what it received, whether or not the phone hears of it.
  const received = nodeAnswers() && how !== 'lost_not_done'
  const answer = received && how !== 'busy' ? pause(takes).then(() => useAccountOnNode(kind, id)) : null
  if (how.startsWith('lost')) setTimeout(() => loseConnectionFor({ lost_short: 1500, lost_late: 4000, lost_stays: 60_000 }[how] ?? 12_000), 1000)
  // The phone: it waits for the answer as long as the connection holds.
  let lost = !nodeAnswers()
  while (!lost && Date.now() - started < takes + 100) { await pause(150); lost = !nodeAnswers() }
  if (lost) {
    state.pending[kind] = { id, who: names.who, phase: 'unknown' }
    followed[kind] = { id, ...names, fromId: before?.id ?? null }
    missed = 0
    schedule()
    return
  }
  const result = how === 'busy' ? { code: 'busy' as const, ...names } : await answer
  state.pending[kind] = undefined
  if (!result) return
  if (result.code === null) state.notes[kind] = { kind: 'switched', who: result.who, from: result.from, workingStopped: result.workingStopped, notStopped: result.notStopped }
  else if (result.code === 'unread') state.notes[kind] = { kind: 'unread', who: result.who, active: result.from }
  else state.notes[kind] = { kind: result.code, who: result.who }
}

export const usePhoneAccounts = () => ({
  state,
  runtimes: computed<PhoneRuntime[]>(() => RUNTIMES.map((kind) => {
    const signIn = signInOf(kind)
    return { kind, accounts: accounts(kind), running: runningOn(kind), signingInOn: signIn && signIn.state !== 'failed' ? signIn.accountId ?? null : null }
  })),
  accessOff: computed(() => { void state.link; return phoneAccessOff() }),
})
