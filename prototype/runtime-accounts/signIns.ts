/**
 * runtime-accounts-redesign-498, token-area-baseline-refresh-687: the sign-ins that run on the node, simulated. A sign-in is the vendor's
 * login command in a terminal of the node, so it goes on when the page is left, reloaded or closed, and every window shows the same
 * terminal: all of it is kept in localStorage, and what the terminal shows follows from the time since its start.
 *
 * Everything about time here is simulated: in the app the program itself decides when it prints, when the browser opens and how.
 * The vendor's page is public/prototype-assets/vendor-sign-in.html, which stands for it and says so. Where no window can open,
 * the sign-in finishes by itself after about 8 s. After 10 minutes the program is ended.
 */
import { becomes, change, readStored, reported, sameAccount, store } from './accountsWorld'
import { catchVendorLinks, listenToVendorPage, openVendorPage, signInScriptOf } from './signInScript'

type Outcome = 'added' | 'signedIn' | 'signedInAsOther' | 'listedTwice' | 'alreadyListed' | 'alreadyListedSignedOut' | 'notConfirmed'
/** How a program's login ended, when it ended signed in; `unconfirmed`: the sign-in could not be read afterwards. */
interface SignInResult { email: string; organization?: string; unconfirmed?: boolean }
interface Run {
  /** The line that signs in again, or null for a new account. */
  accountId: string | null
  startedAt: number
  typed: string
  /** The vendor's page is open: the user's part is his. */
  pageOpen: boolean
  /** The starting state says this sign-in does not finish. */
  fails?: boolean
  /** The program ended; `result` null: without a sign-in. */
  end?: { at: number; result: SignInResult | null }
  /** What the node found afterwards. */
  outcome?: { outcome: Outcome; outcomeAccountId: string | null }
}

const KEY = 'autobyteus.prototype.runtimeAccounts.signIns'
const OPENS_AFTER = 1900
const BY_ITSELF_AFTER = 8000
const TIME_LIMIT = 10 * 60_000
/** After the program ends the node reads who signed in. */
const READING_TIME = 1200
/** The user's part without him, where no page opened: the company account signs in. */
const BY_ITSELF: SignInResult = { email: 'alex@company.com' }

const read = (): Record<string, Run> => readStored(KEY) ?? {}
const update = (kind: string, how: (run: Run) => void) => { const runs = read(); const run = runs[kind]; if (run) { how(run); store(KEY, runs) } }
const end = (kind: string, result: SignInResult | null) => update(kind, (run) => { run.end ??= { at: Date.now(), result } })

/**
 * Sign in on a line: that line is now the account that signed in. Add account: a new line, unless the account is already in the list;
 * then the new sign-in is dropped and nothing changes. Not confirmed: Add account adds nothing; a line may be signed in, so it is
 * unread until it is checked again.
 */
const settle = (kind: string, lineId: string | null, result: SignInResult): Run['outcome'] => change(kind, (entry) => {
  const now = reported(kind, result.email, result.organization)
  const line = entry.accounts.find((one) => one.id === lineId)
  if (result.unconfirmed) {
    if (line) Object.assign(line, { state: 'UNKNOWN', next: 'SIGNED_IN' })
    return { outcome: 'notConfirmed', outcomeAccountId: lineId }
  }
  if (line) {
    const twice = entry.accounts.some((one) => one !== line && sameAccount(one, now))
    const changed = becomes(line, now)
    line.state = 'SIGNED_IN'
    delete line.next
    return { outcome: twice ? 'listedTwice' : changed ? 'signedInAsOther' : 'signedIn', outcomeAccountId: line.id }
  }
  const known = entry.accounts.find((one) => sameAccount(one, now))
  if (known) return { outcome: known.state === 'SIGNED_OUT' ? 'alreadyListedSignedOut' : 'alreadyListed', outcomeAccountId: known.id }
  const id = crypto.randomUUID()
  entry.accounts.push({ id, identityId: crypto.randomUUID(), ...now, state: 'SIGNED_IN' })
  return { outcome: 'added', outcomeAccountId: id }
})

/** Brings a running sign-in to now: the first window that asks does it for all. */
const advance = (kind: string): Run | undefined => {
  const run = read()[kind]
  if (!run || run.outcome) return run
  const now = Date.now()
  const age = now - run.startedAt
  if (!run.end) {
    if (age > TIME_LIMIT || (run.fails && age > 3000)) end(kind, null)
    else if (age > OPENS_AFTER + BY_ITSELF_AFTER && !run.pageOpen) end(kind, BY_ITSELF)
  } else if (run.end.result && now - run.end.at > READING_TIME) {
    const outcome = settle(kind, run.accountId, run.end.result)
    update(kind, (one) => { one.outcome = outcome })
  }
  return read()[kind]
}

/** The row's `operation` while a sign-in runs, did not finish, or has finished since the last check. */
export const operationOf = (kind: string) => {
  const run = advance(kind)
  if (!run) return null
  return {
    __typename: 'AgentRuntimeOperation', kind: 'SIGN_IN', accountId: run.accountId,
    state: run.outcome ? 'FINISHED' : run.end && !run.end.result ? 'DID_NOT_FINISH' : 'RUNNING',
    outcome: run.outcome?.outcome ?? null, outcomeAccountId: run.outcome?.outcomeAccountId ?? null,
    command: null, step: null, fromVersion: null, toVersion: null, error: null,
  }
}
export const startSignIn = (kind: string, accountId: string | null, scenario: string) => {
  const fails = scenario === 'runtimes_sign_in_fails'
  const startedAt = Date.now()
  store(KEY, { ...read(), [kind]: { accountId, startedAt, typed: '', pageOpen: false, ...(fails ? { fails } : {}) } })
  // The program opens the browser soon after the user's click, or the browser blocks it. On another node it opens in that node's browser.
  let remote = false
  try { remote = localStorage.getItem('autobyteus.prototype.context') === 'electron_external' } catch { /* the own node */ }
  if (!remote && !fails) setTimeout(() => { if (read()[kind]?.startedAt === startedAt && !read()[kind]?.end) openVendorPage(kind) }, OPENS_AFTER)
}
/** The close icon. */
export const endSignIn = (kind: string) => { const runs = read(); delete runs[kind]; store(KEY, runs) }
/** A check clears a finished result; a terminal that didn't finish stays until the user closes it. */
export const clearFinishedSignIn = () => { for (const [kind, run] of Object.entries(read())) if (run.outcome) endSignIn(kind) }

if (typeof window !== 'undefined') {
  catchVendorLinks()
  listenToVendorPage((kind, event, result) => {
    if (event === 'opened') update(kind, (run) => { run.pageOpen = true })
    else end(kind, event === 'failed' ? null : result)
  })
}

// --- The terminal --------------------------------------------------------------------------------------------

/** Everything the terminal printed so far. */
const printedBy = (kind: string, run: Run): string => {
  const script = signInScriptOf(kind)
  const age = Math.min(Date.now(), run.end?.at ?? Infinity) - run.startedAt
  return `$ ${script.command}\r\n${age > 400 ? `${script.opening[0]}\r\n` : ''}${age > 900 ? `${script.opening[1]}\r\n${script.url}\r\n\r\n${script.waiting}` : ''}${run.typed}${
    run.end ? `\r\n\r\n${run.end.result ? script.done : `${script.failed}\x1b[?25l`}` : ''}`
}
/** Typing and pasting reach the program; a code and Enter finish the sign-in. */
const typeInto = (kind: string, data: string) => {
  let entered = false
  update(kind, (run) => {
    if (run.end) return
    for (const char of data) {
      if (char === '\r') entered ||= run.typed.trim() !== ''
      else if (char === '\u007f') run.typed = run.typed.slice(0, -1)
      else if (char >= ' ') run.typed += char
    }
  })
  if (entered) end(kind, BY_ITSELF)
}
const encode = (text: string) => btoa(String.fromCharCode(...new TextEncoder().encode(text)))
const decode = (data: string) => new TextDecoder().decode(Uint8Array.from(atob(data), (char) => char.charCodeAt(0)))

export const signInKindOf = (url: string): string | null => /\/agent-runtimes\/([^/?]+)\/sign-in$/.exec(new URL(url, 'http://local').pathname)?.[1] ?? null
/**
 * The terminal's connection for one window: everything printed so far, then what follows, then `ended`. Returns what the window's
 * messages (typing, its size) go to, and how to stop.
 */
export const attachToSignIn = (kind: string, emit: (frame: unknown) => void) => {
  let shown = ''
  const startedAt = read()[kind]?.startedAt
  const step = () => {
    const run = advance(kind)
    if (!run || run.startedAt !== startedAt) { stop(); emit({ type: 'ended' }); return }
    const text = printedBy(kind, run)
    const next = text.startsWith(shown) ? text.slice(shown.length) : shown.startsWith(text) ? '\b \b'.repeat(shown.length - text.length) : `\x1bc${text}`
    shown = text
    if (next) emit({ type: 'output', data: encode(next) })
    if (run.end) { stop(); emit({ type: 'ended' }) }
  }
  const timer = setInterval(step, 100)
  const stop = () => clearInterval(timer)
  setTimeout(step, 0)
  return {
    stop,
    receive: (raw: string) => { try { const message = JSON.parse(raw); if (message.type === 'input') { typeInto(kind, decode(message.data)); step() } } catch { /* not a message of the terminal */ } },
  }
}
