/**
 * request-user-action-1016 (design): what the node keeps about open requests, scripted beneath the UI.
 *
 * - One open request per agent. Send, Done, a review's answer and a chat message close it and reach the agent as the
 *   user's message; the agent works for a few seconds and answers, or asks the next thing.
 * - Every open tab of this browser follows (a computer tab and a phone tab are "two devices"). A reload keeps the state;
 *   an address opened in a new tab with no other tab open starts the examples again.
 * - The card, the form and what is filled into it are the product's own (`components/conversation/userAction/`,
 *   `stores/userAction*.ts`); this module only keeps what the node would keep.
 *
 * Hidden seeds (no visible control), starting facts for pictures:
 *   localStorage 'autobyteus.design.userRequest.next' = 'not_sent' | 'unknown' | 'slow'   the next answer does not arrive, or takes long
 *   localStorage 'autobyteus.design.userRequest.only' = '<example keys, comma separated>'  only these wait at the start
 */
import { reactive, watch } from 'vue'
import { withAnswers } from '~/utils/userActionRequests/answerMessage'
import { requestName } from '~/utils/userActionRequests/requestAnswers'
import { localizationRuntime } from '~/localization/runtime/localizationRuntime'
import { EXAMPLES, FALLBACK_REPLY, type AnswerPart, type Entry, type Example, type Turn, type UserRequest } from './userRequestsFixture'

type ExampleState = { rev: number; entries: Entry[]; open: string | null; status: 'idle' | 'running' | 'offline'; turns: number; answeredAt: number | null; arrived?: boolean }

const SEED_NEXT = 'autobyteus.design.userRequest.next'
const SEED_ONLY = 'autobyteus.design.userRequest.only'
const STORE_KEY = 'autobyteus.design.userRequest.state'
const WORK_MS = 3500
const now = (): number => Date.now()
const pause = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))
const read = (key: string): string | null => { try { return localStorage.getItem(key) } catch { return null } }

/** The node names a request `ua_` and ten hex digits; the examples' short names are turned into that shape. */
export const nodeRequestId = (id: string): string => {
  let a = 0x811c9dc5
  let b = 0x01000193
  for (const char of id) { a = Math.imul(a ^ char.charCodeAt(0), 16777619) >>> 0; b = Math.imul(b ^ char.charCodeAt(0), 2246822519) >>> 0 }
  return `ua_${(a.toString(16).padStart(8, '0') + b.toString(16).padStart(8, '0')).slice(0, 10)}`
}
const t = (key: string, values?: Record<string, string | number>): string => localizationRuntime.translate(key, values)
/** What was asked, for each thing he gave back: a question's own words, else the request's name. */
const askedBy = (request: UserRequest | null, index: number): string =>
  request?.action === 'answer_questions' ? request.questions[index]?.text ?? '' : request ? requestName(request as never, t) : ''
/** His answer as the message the node gets: the product's own format, which its chat reads back. */
const answerText = (request: UserRequest | null, parts: AnswerPart[], words: string): string =>
  withAnswers(words, parts.map((part, index) => ({ question: part.ask || askedBy(request, index), answer: part.left ? null : part.answer })))

let entryCount = 0
const entryId = (key: string): string => `${key}-e${now().toString(36)}${++entryCount}`
const entriesOf = (example: Example, turn: Turn, start: number, before: UserRequest | null = null): Entry[] => {
  let asked = before
  return turn.map((step, index): Entry => {
  const [id, ts] = [entryId(example.key), start + index]
  if ('ask' in step) { asked = step.ask; return { kind: 'request', id, ts, request: step.ask } }
  if ('use' in step) return { kind: 'tool', id, ts, call: step.use }
  if ('wrote' in step) return { kind: 'user', id, ts, text: step.wrote }
  if ('given' in step) return { kind: 'user', id, ts, text: answerText(asked, step.given, step.words ?? '') }
  return { kind: 'agent', id, ts, text: step.say }
})
}
/** The request the turn ends with waiting: the last one, unless he answered it or wrote after it. */
const lastRequestId = (turn: Turn): string | null => turn.reduce<string | null>((open, step) => ('ask' in step ? step.ask.id : 'given' in step || 'wrote' in step ? null : open), null)

const freshState = (): Record<string, ExampleState> => {
  const only = read(SEED_ONLY)?.split(',')
  return Object.fromEntries(EXAMPLES.map((example, index) => {
    const at = now() - (index + 2) * 60_000
    const waits = !only || only.includes(example.key)
    const start = waits ? example.start : [{ say: FALLBACK_REPLY }]
    return [example.key, { rev: 1, status: waits && example.later ? 'running' : 'idle', turns: 0, answeredAt: null, open: waits ? lastRequestId(start) : null,
      entries: [{ kind: 'user', id: entryId(example.key), ts: at - 30_000, text: example.asked }, ...entriesOf(example, start, at)] }]
  }))
}

export const requestsWorld = reactive<{ examples: Record<string, ExampleState>; removed: string[] }>({ examples: {}, removed: [] })

const byRun = new Map<string, Example>(EXAMPLES.flatMap((example) => [[example.desktop, example], [example.phone, example]] as const))
export const exampleOfRun = (runId: string | null | undefined): Example | null => byRun.get(String(runId ?? '')) ?? null
export const stateOf = (example: Example): ExampleState => requestsWorld.examples[example.key]!

// --- What the UI asks ------------------------------------------------------------------------------------

const removed = (id: string): boolean => requestsWorld.removed.includes(id)
/** autobyteus-1083: the members of the apps' teams that are there now (stores/appBuilderStore.ts). */
export const presentRuns = reactive(new Set<string>())
const waits = (example: Example): boolean => (!example.from || presentRuns.has(example.desktop)) && Boolean(stateOf(example)?.open) && ![example.desktop, example.phone, ...example.above].some(removed)
/** The open request of the agent of this run, or null. */
export const openRequestIdOf = (runId: string | null | undefined): string | null => {
  const example = exampleOfRun(runId)
  return example && waits(example) ? stateOf(example).open : null
}
/** Whether this run's agent waits, or an agent under this run does. */
export const waitsAt = (runId: string | null | undefined): boolean => {
  const id = String(runId ?? '')
  return Boolean(id) && EXAMPLES.some((example) => waits(example) && (example.desktop === id || example.phone === id || example.above.includes(id)))
}
/** Whether any agent waits, other than the one whose chat is open. */
export const anyWaits = (exceptRunId?: string | null): boolean => {
  const open = exampleOfRun(exceptRunId)
  return EXAMPLES.some((example) => example !== open && waits(example))
}

// --- The two devices ---------------------------------------------------------------------------------

const channel = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel('autobyteus-design-user-requests')
const snapshot = () => JSON.parse(JSON.stringify(requestsWorld))
const keep = (): void => { try { sessionStorage.setItem(STORE_KEY, JSON.stringify(requestsWorld)) } catch { /* the tab keeps no copy */ } }
const tell = (): void => { keep(); channel?.postMessage({ type: 'state', state: snapshot() }) }
const change = (example: Example, write: (state: ExampleState) => void): void => { const state = stateOf(example); write(state); state.rev += 1; tell() }

const adopt = (incoming: { examples: Record<string, ExampleState>; removed: string[] }): void => {
  for (const [key, state] of Object.entries(incoming.examples)) if ((requestsWorld.examples[key]?.rev ?? 0) < state.rev) requestsWorld.examples[key] = state
  requestsWorld.removed = [...new Set([...requestsWorld.removed, ...incoming.removed])]
  keep()
}

// --- What happens ------------------------------------------------------------------------------------------

/** The agent's turn after a message of the user: the next of its script, or a short word when he wrote something the script does not know. */
const work = async (example: Example, scripted: boolean): Promise<void> => {
  await pause(WORK_MS)
  const state = stateOf(example)
  if (state.status !== 'running') return
  // He answered before the agent's further calls came: they are its next turn.
  if (example.later && !state.arrived) { change(example, (next) => { next.arrived = true; if (scripted && next.entries.some((entry) => entry.kind === 'request')) next.turns = 1 }); await arrive(example, example.later.turn); return }
  const turn = (scripted ? example.next[state.turns] : undefined) ?? [{ say: FALLBACK_REPLY }]
  change(example, (next) => {
    next.entries.push(...entriesOf(example, turn, now()))
    next.open = lastRequestId(turn)
    next.turns += 1
    next.status = 'idle'
  })
}

/** Calls of one turn, a moment apart, as an agent makes them. */
const arrive = async (example: Example, turn: Turn): Promise<void> => {
  for (const step of turn) {
    change(example, (next) => {
      next.entries.push(...entriesOf(example, [step], now()))
      if ('ask' in step) next.open = step.ask.id
    })
    await pause(200)
  }
  change(example, (next) => { next.status = 'idle' })
}
const begun = new Set<string>()
/** He looks at the chat of an agent that still works: its further calls come after a while, sooner once he fills in its form. */
export const lookedAt = (example: Example, filling: (requestId: string) => boolean): void => {
  const later = example.later
  if (!later || stateOf(example).arrived || begun.has(example.key)) return
  begun.add(example.key)
  const first = stateOf(example).open
  const come = (): void => {
    if (timer) window.clearTimeout(timer)
    stop()
    const state = stateOf(example)
    if (state.arrived || state.open !== first) return
    change(example, (next) => { next.arrived = true })
    void arrive(example, later.turn)
  }
  let timer = window.setTimeout(come, later.afterMs)
  const stop = watch(() => Boolean(first && filling(nodeRequestId(first))), (filled) => {
    if (!filled || !later.afterInputMs) return
    window.clearTimeout(timer)
    timer = window.setTimeout(come, later.afterInputMs)
  })
}

/** The user's message reaches the agent: the request closes, the agent works. */
export const deliverAnswer = (example: Example, text: string, scripted: boolean, requestId = stateOf(example).open): void => {
  let late = false
  change(example, (state) => {
    state.entries.push({ kind: 'user', id: entryId(example.key), ts: now(), text })
    // Any message of his closes the open request, also an answer that was on its way when the agent asked again.
    late = state.open !== requestId
    state.open = null
    state.status = 'running'
    state.answeredAt = now()
  })
  void work(example, scripted && !late)
}

/** How long the message takes to its node, and whether it arrives (the hidden seed). */
export const travel = async (): Promise<'arrived' | 'not_sent' | 'unknown'> => {
  const seed = read(SEED_NEXT)
  if (seed) localStorage.removeItem(SEED_NEXT)
  await pause(seed === 'slow' ? 60_000 : 700)
  return seed === 'not_sent' || seed === 'unknown' ? seed : 'arrived'
}

/** He stops the agent: its request stays open, and his answer starts it again, as a message does. */
export const stopExample = (example: Example): void => change(example, (state) => { state.status = 'offline' })
/** autobyteus-1083: its team goes on. */
export const wakeExample = (example: Example): void => change(example, (state) => { state.status = 'idle' })

/** A run was archived or deleted, its Task closed, its member removed: its requests are gone everywhere. */
export const dropRuns = (runIds: readonly string[]): void => {
  const ids = runIds.filter((id) => id && !removed(id))
  if (!ids.length) return
  requestsWorld.removed = [...requestsWorld.removed, ...ids]
  tell()
}

// --- Start --------------------------------------------------------------------------------------------------

const kept = (() => { try { return JSON.parse(sessionStorage.getItem(STORE_KEY) ?? 'null') } catch { return null } })()
requestsWorld.examples = kept?.examples && EXAMPLES.every((example) => kept.examples[example.key]) ? kept.examples : freshState()
requestsWorld.removed = kept?.removed ?? []
if (channel) {
  channel.onmessage = ({ data }) => {
    if (data?.type === 'state') adopt(data.state)
    // A fresh tab holds revision 1 of everything, so it changes nothing here and takes over what is newer.
    if (data?.type === 'hello') channel.postMessage({ type: 'state', state: snapshot() })
  }
  channel.postMessage({ type: 'hello' })
}
// A reload in the middle of a turn: the agent finishes it.
window.setTimeout(() => { for (const example of EXAMPLES) if (stateOf(example).status === 'running' && stateOf(example).answeredAt && now() - (stateOf(example).answeredAt ?? 0) > 500) void work(example, true) }, 400)
