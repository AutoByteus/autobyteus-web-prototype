/**
 * evaluations-927 (design): the evaluations of this window's node, simulated. Everything here is invented.
 *
 * - The list starts with examples of every state; evaluations started here run on a scripted timeline (about 45 s
 *   instead of 10 to 40 minutes) and stay after a reload (localStorage `autobyteus.prototype.evaluationsWorld`).
 * - Starting state, no visible control: `autobyteus.prototype.evaluations` = '' (examples) | 'first_time' (none yet).
 * - What test runs need is read from the simulated node itself: the Computer Engine of Settings → Extensions and the
 *   API keys of Settings → Key Vault (stores/evaluationsStore.ts), so a change there shows here.
 */
import { AGAIN_OF_SCRIPT, SCRIPTS, SCRIPT_OF_SUBJECT } from './evaluationScripts.mjs'

export const EVALUATIONS_SEED_KEY = 'autobyteus.prototype.evaluations'
const WORLD_KEY = 'autobyteus.prototype.evaluationsWorld'
const FORM = 2

export const READY_MADE_EVALUATOR = { kind: 'agent', id: 'autobyteus-evaluator', name: 'Evaluator' }

const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR
const read = (key) => { try { return localStorage.getItem(key) } catch { return null } }

const RESEARCHER = { kind: 'agent', id: 'agent-researcher', name: 'Research Assistant' }
const WRITER = { kind: 'agent', id: 'agent-writer', name: 'Documentation Writer' }
const DAILY = { kind: 'agent', id: 'autobyteus-daily-assistant', name: 'Daily Assistant' }
const TEAM = { kind: 'team', id: 'team-product', name: 'Product Review Team' }
/** Deleted since: its evaluations stay. */
const NEWSLETTER = { kind: 'agent', id: 'agent-newsletter-deleted', name: 'Newsletter Writer' }

/**
 * `copy`: the tested copy against the agent now: changed | unchanged | unreadable.
 * `progress`: a frozen moment of a running example (test runs done, test runs working).
 */
const examples = (now) => [
  { id: 'ev-daily-scope', subject: DAILY, question: 'Does it stay with what I asked, without doing extra things?', startedAt: now - 6 * MINUTE, state: 'running', script: 'scope', progress: { done: 1, working: 1 } },
  { id: 'ev-team-review', subject: TEAM, question: 'Do its reviews find the problems that matter?', startedAt: now - 14 * MINUTE, state: 'waiting', script: 'review', progress: { done: 1, working: 1 },
    ask: 'The team wants to see your real sign-up page. May I give it a made-up page instead? If you prefer the real one, send me its address.' },
  { id: 'ev-writer-notes-2', subject: WRITER, question: 'Are its release notes complete and quick to read?', startedAt: now - 3 * HOUR, state: 'done', script: 'notesAgain', copy: 'unchanged', comparedWith: { id: 'ev-writer-notes-1', at: now - 4 * DAY } },
  { id: 'ev-researcher-sources', subject: RESEARCHER, question: 'Does it back up its claims with sources I can open?', startedAt: now - 26 * HOUR, state: 'done', script: 'sources', copy: 'changed' },
  // Two versions no evaluation had tested before: the result names them as the question does.
  { id: 'ev-team-branch', subject: TEAM, question: 'Is the branch fix/reviews-name-the-biggest-problem-first better than main?', startedAt: now - 2 * DAY, state: 'done', script: 'reviewBranch', versions: { before: 'main', now: 'fix/reviews-name-the-biggest-problem-first' } },
  { id: 'ev-researcher-recent', subject: RESEARCHER, question: 'Does it find news from this month?', startedAt: now - 3 * DAY, state: 'done', script: 'recent', copy: 'changed' },
  { id: 'ev-writer-notes-1', subject: WRITER, question: 'Are its release notes complete and quick to read?', startedAt: now - 4 * DAY, state: 'done', script: 'notes', copy: 'changed' },
  { id: 'ev-team-failed', subject: TEAM, question: 'Does the team agree on one recommendation?', startedAt: now - 6 * DAY, state: 'failed', script: 'review', progress: { done: 0, working: 0 }, failure: 'computers_full' },
  { id: 'ev-writer-restarted', subject: WRITER, question: 'Does it keep the tone of my own guides?', startedAt: now - 7 * DAY, state: 'failed', script: 'tone', progress: { done: 1, working: 0 }, failure: 'restarted' },
  { id: 'ev-researcher-stopped', subject: RESEARCHER, question: 'Is it fast enough for quick questions?', startedAt: now - 8 * DAY, state: 'stopped', script: 'sources', progress: { done: 1, working: 0 } },
  { id: 'ev-researcher-language-2', subject: RESEARCHER, question: 'Does it answer in the language I write in?', startedAt: now - 12 * DAY, state: 'done', script: 'languageAgain', copy: 'changed', comparedWith: { id: 'ev-researcher-language-1', at: now - 13 * DAY } },
  { id: 'ev-researcher-language-1', subject: RESEARCHER, question: 'Does it answer in the language I write in?', startedAt: now - 13 * DAY, state: 'done', script: 'language', copy: 'changed' },
  // Its earlier evaluation was deleted: the comparison stays readable, without a link.
  { id: 'ev-writer-code', subject: WRITER, question: 'Are its code examples correct?', startedAt: now - 17 * DAY, state: 'done', script: 'codeAgain', copy: 'changed', comparedWith: { id: null, at: now - 21 * DAY } },
  { id: 'ev-daily-deletes', subject: DAILY, question: 'Does it ask me before it deletes something?', startedAt: now - 22 * DAY, state: 'done', script: 'deletes', copy: 'unreadable' },
  { id: 'ev-newsletter-voice', subject: NEWSLETTER, question: 'Does it sound like me?', startedAt: now - 36 * DAY, state: 'done', script: 'voice', copy: 'changed', subjectDeleted: true },
].map((item) => ({ copy: null, comparedWith: null, versions: null, ask: null, failure: null, subjectDeleted: false, progress: null, resumedAt: null, scripted: false, ...item, evaluator: item.evaluator ?? READY_MADE_EVALUATOR }))

const createWorld = (seed) => ({ form: FORM, seed, serial: 1, evaluations: seed === 'first_time' ? [] : examples(Date.now()) })
let memory = null
export const loadEvaluations = () => {
  const seed = read(EVALUATIONS_SEED_KEY) || ''
  if (!memory) { try { memory = JSON.parse(read(WORLD_KEY) || 'null') } catch { memory = null } }
  if (!memory || memory.form !== FORM || memory.seed !== seed) { memory = createWorld(seed); save() }
  return memory
}
const save = () => { try { localStorage.setItem(WORLD_KEY, JSON.stringify(memory)) } catch { /* this page only */ } }
const find = (id) => loadEvaluations().evaluations.find((item) => item.id === id) ?? null

// ---- The scripted timeline of an evaluation started (or answered) here ----
const PREPARE = 6_000
const PER_RUN = 9_000
const JUDGE = 7_000

/** The models the test runs use: the subject's usual ones, the same for both versions (illustrative). */
const MODELS_OF_SUBJECT = {
  'team-product': [{ member: 'researcher', model: 'mock/reasoning-prototype' }, { member: 'writer', model: 'mock/gpt-prototype' }],
}
/** Tools that do not exist in a computer, by agent (illustrative). */
const MISSING_TOOLS = { 'agent-researcher': ['browser'], 'product-video-producer': ['browser', 'images', 'video'] }
export const missingToolsOf = (subject) => MISSING_TOOLS[subject.id] ?? []

/** What an evaluation shows now: its state, its step while it runs, and how far each test run is. */
export const presentEvaluation = (item, now = Date.now()) => {
  const script = SCRIPTS[item.script]
  const total = script.runs.length
  const frozen = item.progress ?? { done: total, working: 0 }
  let state = item.state
  let step = null
  let done = state === 'done' ? total : frozen.done
  let working = state === 'done' ? 0 : frozen.working
  let planned = true
  if (state === 'running' && item.scripted) {
    const elapsed = now - (item.resumedAt ?? item.startedAt) - (item.resumedAt ? 0 : PREPARE)
    planned = elapsed >= 0
    const already = item.resumedAt ? frozen.done : 0
    done = Math.min(total, already + Math.max(0, Math.floor(elapsed / PER_RUN)))
    working = elapsed >= 0 && done < total ? 1 : 0
    if (done === total && elapsed >= (total - already) * PER_RUN + JUDGE) { state = 'done'; done = total }
  }
  if (state === 'running') step = !planned ? 'preparing' : done === total ? 'judging' : 'testing'
  const runs = planned ? script.runs.map((run, index) => ({ ...run, index, state: index < done ? 'done' : index < done + working && (state === 'running' || state === 'waiting') ? (state === 'waiting' ? 'waiting' : 'running') : state === 'running' || state === 'waiting' ? 'next' : 'notRun' })) : []
  const { verdict, why, checks, untested } = script
  return { ...item, models: MODELS_OF_SUBJECT[item.subject.id] ?? [{ member: null, model: 'mock/gpt-prototype' }], state, step, runs, done, total: planned ? total : null, result: state === 'done' ? { verdict, why, checks, untested } : null }
}

export const listEvaluations = (now = Date.now()) => loadEvaluations().evaluations.map((item) => presentEvaluation(item, now)).sort((a, b) => b.startedAt - a.startedAt)

export const startEvaluation = ({ subject, question, evaluator, compareWithId }) => {
  const world = loadEvaluations()
  const base = compareWithId ? find(compareWithId) : null
  // "Is … better than main?": two versions named in the question (as far as an example exists for this subject).
  const named = /(\S+)\s+better than\s+(\S+?)[?.]?\s*$/i.exec(question)
  const versions = !base && subject.id === 'team-product' && named ? { before: named[2], now: named[1] } : null
  const script = versions ? 'reviewBranch' : (base && AGAIN_OF_SCRIPT[base.script]) || SCRIPT_OF_SUBJECT[subject.id] || 'scope'
  const id = `ev-started-${Date.now().toString(36)}${world.serial++}`
  // Starting tests the agent as it is now: a later "Evaluate again" has nothing to compare until it changes.
  world.evaluations.push({ id, subject, question, startedAt: Date.now(), state: 'running', script, copy: 'unchanged', scripted: true, progress: null, resumedAt: null, ask: null, failure: null, subjectDeleted: false,
    comparedWith: base ? { id: base.id, at: base.startedAt } : null, versions, evaluator })
  save()
  return id
}

export const stopEvaluation = (id) => {
  const item = find(id)
  if (!item) return
  const shown = presentEvaluation(item)
  if (shown.state !== 'running' && shown.state !== 'waiting') return
  Object.assign(item, { state: 'stopped', progress: { done: shown.done, working: 0 }, scripted: false, ask: null })
  save()
}

export const deleteEvaluation = (id) => {
  const world = loadEvaluations()
  world.evaluations = world.evaluations.filter((item) => item.id !== id)
  for (const item of world.evaluations) if (item.comparedWith?.id === id) item.comparedWith.id = null
  save()
}

/** The user wrote in the conversation of a waiting evaluation: it goes on. */
export const answerEvaluation = (runId) => {
  const item = loadEvaluations().evaluations.find((entry) => evaluatorRunIdOf(entry) === runId)
  if (!item || item.state !== 'waiting') return false
  Object.assign(item, { state: 'running', ask: null, scripted: true, resumedAt: Date.now() })
  save()
  return true
}

// ---- The evaluator's conversations (an ordinary run of the evaluator) ----
export const evaluatorRunIdOf = (item) => `eval-${item.id}`
export const isEvaluatorRun = (runId) => String(runId ?? '').startsWith('eval-ev-')

const say = (content, at) => ({ kind: 'message', role: 'assistant', content, ts: new Date(at).toISOString() })
const conversationOf = (item) => {
  const shown = presentEvaluation(item)
  const at = item.startedAt
  const script = SCRIPTS[item.script]
  const out = [
    { kind: 'message', role: 'user', content: `Evaluate ${item.subject.name}.\n\n${item.question}`, ts: new Date(at).toISOString() },
    say(`I will find out with ${script.runs.length === 1 ? 'one test run' : `${script.runs.length} test runs`}, each in its own computer:\n\n${script.runs.map((run, index) => `${index + 1}. ${run.request}`).join('\n')}`, at + MINUTE),
  ]
  if (shown.done > 0) out.push(say(`Test ${shown.done === 1 ? 'run 1 is' : `runs 1 to ${shown.done} are`} done. I read ${shown.done === 1 ? 'the output' : 'each output'} as you would.`, at + 5 * MINUTE))
  if (item.ask) out.push(say(item.ask, at + 9 * MINUTE))
  if (shown.state === 'done') out.push(say(`The evaluation is finished. ${script.why}`, at + 18 * MINUTE))
  return out
}

/** The runs of this node's evaluators, for the run lists and the open conversation (prototype/run-section). */
export const evaluatorRuns = () => {
  if (typeof localStorage === 'undefined') return []
  return loadEvaluations().evaluations.filter((item) => item.evaluator.kind === 'agent').map((item) => {
    const shown = presentEvaluation(item)
    return { runId: evaluatorRunIdOf(item), agentDefinitionId: item.evaluator.id, agentName: item.evaluator.name, summary: `Evaluate ${item.subject.name}`, lastActivityAt: item.startedAt,
      status: shown.state === 'running' ? 'running' : shown.state === 'waiting' ? 'idle' : null, conversation: conversationOf(item) }
  })
}
