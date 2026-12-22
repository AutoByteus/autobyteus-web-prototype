/**
 * runtime-accounts-redesign-498 (design): the sign-ins that run on the node, simulated. A sign-in is the vendor's login command in
 * a terminal of the node, so it goes on when the page is left, reloaded or closed, and every window shows the same terminal: all
 * of it is kept in localStorage, and what the terminal shows follows from the time since its start.
 *
 * Everything about time here is simulated: in the app the program itself decides when it prints, when the browser opens and how.
 * The vendor's page is public/prototype-assets/vendor-sign-in.html, which stands for it and says so. Where no window can open,
 * the sign-in finishes by itself after about 8 s. After 10 minutes the program is ended.
 */
import { reactive } from 'vue'
import { clearNote, finishSignIn, refusesSignIn, seedOf, type SignInResult } from './accountsWorld'
import { listenToVendorPage, openVendorPage, signInScriptOf } from './signInScript'

interface Run {
  /** The line that signs in again, or null for a new account. */
  accountId: string | null
  startedAt: number
  typed: string
  /** The vendor's page is open: the user's part is his. */
  pageOpen: boolean
  end?: { at: number; result: SignInResult | null }
}
export interface SignIn {
  accountId: string | null
  startedAt: number
  /** `finishing`: signed in, its last line is still readable. `failed`: the program ended without a sign-in; its terminal stays to be read. */
  state: 'running' | 'finishing' | 'failed'
}

const KEY = 'autobyteus.prototype.runtimeAccounts.signIns'
const TIME_LIMIT = 10 * 60_000
const read = (): Record<string, Run> => {
  try { const stored = JSON.parse(localStorage.getItem(KEY) || 'null'); return stored?.seed === seedOf() ? stored.runs : {} } catch { return {} }
}
const state = reactive({ runs: {} as Record<string, Run>, now: Date.now() })
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ seed: seedOf(), runs: state.runs })) } catch { /* memory only */ } }
const change = (kind: string, how: (run: Run) => void) => { state.runs = read(); const run = state.runs[kind]; if (run) { how(run); save() } }

const end = (kind: string, result: SignInResult | null) => change(kind, (run) => { run.end ??= { at: Date.now(), result } })
/** The runs this window started: it opens the vendor's page, once. */
const pageDue = new Map<string, number>()
/** The user's part without him, where no page opened: the company account signs in. */
const BY_ITSELF: SignInResult = { email: 'alex@company.com' }

let timer: ReturnType<typeof setInterval> | null = null
const tick = () => {
  state.now = Date.now()
  for (const [kind, run] of Object.entries(state.runs)) {
    const age = state.now - run.startedAt
    if (run.end) {
      if (!run.end.result || state.now - run.end.at < 1200) continue
      // The first window that comes here ends it for all.
      if (read()[kind]?.startedAt === run.startedAt) { endSignIn(kind); finishSignIn(kind, run.accountId, run.end.result) } else state.runs = read()
    } else if (age > TIME_LIMIT) end(kind, null)
    else if (age > 1900 + 8000 && !run.pageOpen) end(kind, BY_ITSELF)
    else if (age > 1900 && pageDue.get(kind) === run.startedAt) { pageDue.delete(kind); openVendorPage(kind) }
  }
  if (!Object.values(state.runs).some((run) => !run.end || run.end.result) && timer) { clearInterval(timer); timer = null }
}
const follow = () => { state.now = Date.now(); if (!timer && Object.keys(state.runs).length) timer = setInterval(tick, 100) }
if (typeof window !== 'undefined') {
  state.runs = read()
  follow()
  window.addEventListener('storage', (event) => { if (event.key === KEY) { state.runs = read(); follow() } })
  listenToVendorPage((kind, event, result) => {
    if (event === 'opened') change(kind, (run) => { run.pageOpen = true })
    else end(kind, event === 'failed' ? null : result)
  })
}

export const signInOf = (kind: string): SignIn | null => {
  const run = state.runs[kind]
  return run ? { accountId: run.accountId, startedAt: run.startedAt, state: !run.end ? 'running' : run.end.result ? 'finishing' : 'failed' } : null
}
/** Everything the terminal printed so far. */
export const printedBy = (kind: string): string => {
  const run = state.runs[kind]
  if (!run) return ''
  const script = signInScriptOf(kind)
  const age = Math.min(state.now, run.end?.at ?? Infinity) - run.startedAt
  return `$ ${script.command}\r\n${age > 400 ? `${script.opening[0]}\r\n` : ''}${age > 900 ? `${script.opening[1]}\r\n${script.url}\r\n\r\n${script.waiting}` : ''}${run.typed}${
    run.end ? `\r\n\r\n${run.end.result ? script.done : `${script.failed}\x1b[?25l`}` : ''}`
}
/** Typing and pasting reach the program; a code and Enter finish the sign-in. */
export const typeInto = (kind: string, data: string) => {
  let entered = false
  change(kind, (run) => {
    if (run.end) return
    for (const char of data) {
      if (char === '\r') entered ||= run.typed.trim() !== ''
      else if (char === '\u007f') run.typed = run.typed.slice(0, -1)
      else if (char >= ' ') run.typed += char
    }
  })
  if (entered) end(kind, BY_ITSELF)
  state.now = Date.now()
}
export const startSignIn = (kind: string, accountId: string | null, adds: boolean, onNode: boolean) => {
  clearNote(kind)
  if (refusesSignIn(kind, accountId, adds)) return
  const startedAt = Date.now()
  state.runs = { ...read(), [kind]: { accountId, startedAt, typed: '', pageOpen: false } }
  // On another node the page opens in that node's browser.
  if (!onNode) pageDue.set(kind, startedAt)
  save()
  follow()
}
/** The close icon, or the end of the program. */
export const endSignIn = (kind: string) => { state.runs = read(); delete state.runs[kind]; save() }
