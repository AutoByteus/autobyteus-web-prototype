/**
 * phone-account-switch-902 (design): the accounts of the paired node as the phone reads and switches them. The accounts are the
 * desktop page's own (prototype/runtime-accounts/accountsWorld.ts), so both show the same. Everything is invented.
 *
 * What a phone adds is the way to the node: opening the screen starts a check of the sign-ins, then it reads the node every 3 s
 * while the screen shows. A switch whose answer is lost is settled only by what the node says once that change is over.
 *
 * Starting states: `autobyteus.prototype.runtimeAccounts` (accountsWorld.ts; the phone starts with `phone`), and
 * `autobyteus.prototype.phoneSwitch`, how the next switches end:
 * - absent: the node answers after about 2 s. `slow`: after 10 s.
 * - `busy`: the node refuses, because another change of this runtime's accounts runs.
 * - `lost_done`: the connection drops for 12 s after the node got the switch; the node does it.
 * - `lost_not_done`: the connection drops for 12 s before the node gets it.
 * - `lost_late`: the connection is back after 5 s while the node is still busy with the change; it is over some seconds later.
 * - `lost_short`: the connection drops for a moment only, so the first reading after it settles the switch.
 * - `lost_stays`: like `lost_done`, but the connection stays away for a minute.
 *
 * And `autobyteus.prototype.phoneList`, what the node can say of its runtimes (absent: their accounts):
 * - `first_check`: the node was just started and has checked nothing yet; Codex's and Claude's emails are known from before. The check
 *   finds that Grok isn't installed. After a reload it starts again.
 * - `unreadable`: the node can't read its accounts. `relayed`: a relayed node knows only whether a runtime is signed in.
 * - `no_sign_in`: Codex works with another provider that needs no sign-in.
 */
import { computed, reactive } from 'vue'
import { useAccount } from '~/prototype/runtime-accounts/accountsNode'
import { accountRows, modeOf, recheckAccounts, runningOn, type AccountRow, type Identity } from '~/prototype/runtime-accounts/accountsWorld'
import { operationOf } from '~/prototype/runtime-accounts/signIns'
import { forgetNodeRuntimeReading } from '~/services/runContinuation/nodeRuntimeReading'
import { loseConnectionFor, nodeAnswers, phoneAccessOff } from './phoneConnection'

/** The desktop page's order. */
const RUNTIMES = ['codex_app_server', 'claude_agent_sdk', 'antigravity_cli', 'grok_build'] as const

/** `accounts`: the lines. Else the runtime has one line without an account: not checked yet, not readable, a relayed runtime's sign-in, or none needed. */
export type RuntimeShows = 'accounts' | 'checking' | 'unreadable' | 'signed_in' | 'signed_out' | 'sign_in_unknown' | 'not_needed'
export interface PhoneRuntime { kind: string; shows: RuntimeShows; /** No check has ended since the node started: emails from before, without their state. */ unchecked: boolean; accounts: AccountRow[]; running: number; /** The line a sign-in on the computer runs on. */ signingInOn: string | null }
/** `switching`: sent, no answer yet. `unknown`: the answer was lost; only a new reading of the node settles it. */
export interface PendingSwitch { id: string; who: Identity; from: Identity; phase: 'switching' | 'unknown' }
export type PhoneNote =
  | { kind: 'switched'; who: Identity; from: Identity; notStopped: number }
  | { kind: 'switchedAnswerLost'; who: Identity; from: Identity }
  | { kind: 'answerLost'; active: Identity }
  | { kind: 'ended'; who: Identity } | { kind: 'unread'; who: Identity; active: Identity } | { kind: 'busy' | 'failed'; who: Identity }

const state = reactive({
  link: 'loading' as 'loading' | 'ready' | 'unreachable',
  checking: false,
  pending: {} as Record<string, PendingSwitch | undefined>,
  notes: {} as Record<string, PhoneNote | undefined>,
  /** The account in use when the note was written: another one, and the note goes. */
  noteOn: {} as Record<string, string | undefined>,
  /** Runtimes whose first check since the node's start hasn't ended. */
  unchecked: {} as Record<string, boolean | undefined>,
  /** The node was read again: the screen shows what it said then. */
  readings: 0,
  /** Switches that ended: a failed turn's card on this phone then reads the accounts again. */
  ended: 0,
})
/** Runtimes whose accounts the node is changing now; it says so in its list. */
const changing = new Set<string>()
const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
const stored = (key: string): string => { try { return localStorage.getItem(`autobyteus.prototype.${key}`) || '' } catch { return '' } }
const identity = ({ email, organization }: Identity): Identity => ({ email, organization })
const NOBODY: Identity = { email: null, organization: null }

/** Antigravity was never signed in on the example node. */
const accounts = (kind: string): AccountRow[] => accountRows(kind, kind === 'antigravity_cli' ? 'SIGNED_OUT' : 'SIGNED_IN')
const activeOf = (kind: string) => accounts(kind).find((one) => one.active)

/** A switch is over: its line is free again, and what the cards read before it is out of date. */
const over = (kind: string): void => {
  state.pending[kind] = undefined
  state.noteOn[kind] = activeOf(kind)?.id
  state.readings++
  forgetNodeRuntimeReading()
  state.ended++
}

/** A lost answer, once the node is no longer busy with the change: what it uses now, and nothing about a failure. */
const settle = (kind: string): void => {
  const lost = state.pending[kind]
  if (lost?.phase !== 'unknown' || changing.has(kind)) return
  const active = activeOf(kind)
  state.notes[kind] = active?.id === lost.id ? { kind: 'switchedAnswerLost', who: lost.who, from: lost.from } : { kind: 'answerLost', active: identity(active ?? NOBODY) }
  over(kind)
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
    state.readings++
    for (const kind of RUNTIMES) {
      settle(kind)
      // Another account came into use since, for example by a switch on the computer: a note never contradicts the list.
      if (state.notes[kind] && state.noteOn[kind] !== activeOf(kind)?.id) state.notes[kind] = undefined
    }
  } else if (++missed >= 2 || state.link !== 'ready') state.link = 'unreachable'
}
/** After opening the screen, or back from the background, an old list must not stand there: one missed reading is enough. */
const readFirst = (): void => { missed = 1; read(); schedule() }
const schedule = (): void => {
  if (timer) clearTimeout(timer)
  timer = readers || waiting() ? setTimeout(() => { read(); schedule() }, 3000) : null
}

/** The check that opening the screen starts. What was checked before keeps its state and Switch meanwhile. */
let started = false
const checkOnOpening = async (): Promise<void> => {
  if (state.checking || state.link !== 'ready') return
  state.checking = true
  if (!started && stored('phoneList') === 'first_check') await Promise.all(RUNTIMES.map(async (kind, index) => { await pause(3500 + index * 700); state.unchecked[kind] = false }))
  else await pause(1500)
  started = true
  state.checking = false
}
/** The screen is shown: a first reading, a check, then a reading every 3 s until it is left. */
export const startReading = (): (() => void) => {
  readers++
  // A list from an earlier visit is not shown as current.
  if (readers === 1 && !Object.values(state.pending).some(Boolean)) state.link = 'loading'
  if (!started && stored('phoneList') === 'first_check') for (const kind of RUNTIMES) state.unchecked[kind] ??= true
  void pause(500).then(() => { readFirst(); void checkOnOpening() })
  const back = () => { if (document.visibilityState === 'visible') readFirst() }
  document.addEventListener('visibilitychange', back)
  return () => { document.removeEventListener('visibilitychange', back); readers--; if (!readers) for (const kind of RUNTIMES) if (!state.pending[kind]) state.notes[kind] = undefined }
}
/** The bar's Check again: the node also reads every sign-in anew. On a node that doesn't answer: Retry. */
export const checkAgain = async (): Promise<void> => {
  if (state.checking) return
  state.checking = true
  if (state.link === 'ready' && nodeAnswers()) { await pause(1500); recheckAccounts() }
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
  state.pending[kind] = { id, ...names, phase: 'switching' }
  const how = stored('phoneSwitch')
  const sentAt = Date.now()
  const takes = how === 'slow' ? 10_000 : how === 'lost_late' ? 12_000 : 2200
  // The node: it does what it received, whether or not the phone hears of it.
  const received = nodeAnswers() && how !== 'lost_not_done'
  if (received && how !== 'busy') changing.add(kind)
  const answer = received && how !== 'busy' ? pause(takes).then(() => { changing.delete(kind); return useAccount(kind, id) }) : null
  if (how.startsWith('lost')) setTimeout(() => loseConnectionFor({ lost_short: 1500, lost_late: 4000, lost_stays: 60_000 }[how] ?? 12_000), 1000)
  // The phone: it waits for the answer as long as the connection holds.
  let lost = !nodeAnswers()
  while (!lost && Date.now() - sentAt < takes + 100) { await pause(150); lost = !nodeAnswers() }
  if (lost) {
    state.pending[kind] = { id, ...names, phase: 'unknown' }
    missed = 0
    schedule()
    return
  }
  const result = how === 'busy' ? { code: 'busy' } : await answer
  over(kind)
  if (!result) return
  if (result.code === null) state.notes[kind] = { kind: 'switched', ...names, notStopped: ('agentsNotStopped' in result && result.agentsNotStopped) || 0 }
  else if (result.code === 'ACCOUNT_SIGN_IN_UNREADABLE') state.notes[kind] = { kind: 'unread', who: names.who, active: names.from }
  else state.notes[kind] = { kind: result.code === 'busy' ? 'busy' : result.code === 'ACCOUNT_NOT_SIGNED_IN' ? 'ended' : 'failed', who: names.who }
}

/** What the relay of a relayed node says. */
const RELAYED = { codex_app_server: 'signed_in', claude_agent_sdk: 'signed_in', antigravity_cli: 'signed_out', grok_build: 'sign_in_unknown' } as const

export const usePhoneAccounts = () => ({
  state,
  runtimes: computed<PhoneRuntime[]>(() => RUNTIMES.filter((kind) => !(kind === 'grok_build' && stored('phoneList') === 'first_check' && !state.unchecked[kind])).map((kind) => {
    void state.readings
    const signIn = operationOf(kind)
    const list = stored('phoneList')
    const unchecked = state.unchecked[kind] === true
    const shows: RuntimeShows = list === 'unreadable' || modeOf(kind) === 'UNREADABLE' ? 'unreadable' : list === 'relayed' ? RELAYED[kind]
      : list === 'no_sign_in' && kind === 'codex_app_server' ? 'not_needed'
      : unchecked && (kind === 'grok_build' || !accounts(kind).some((one) => one.email)) ? 'checking' : 'accounts'
    return { kind, shows, unchecked, accounts: shows === 'accounts' ? accounts(kind) : [], running: runningOn(kind), signingInOn: signIn?.state === 'RUNNING' ? signIn.accountId : null }
  })),
  accessOff: computed(() => { void state.link; return phoneAccessOff() }),
})
