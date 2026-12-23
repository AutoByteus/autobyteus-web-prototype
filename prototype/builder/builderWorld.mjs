/**
 * evaluations-927 (design, round 3): the Agent Builder of this window's node, simulated. Everything is invented.
 *
 * A piece of work is the one conversation about one agent or team: whoever comes back to an agent finds what was tried.
 * The builder's part is scripted: it answers what the user writes or clicks, creates, evaluates and improves in seconds
 * instead of an hour.
 *
 * Evaluations run in two kept computers with AutoByteus inside, one for the old version and one for the new. The user
 * signs in there, once, to every account the agent's models need (or uses API keys). The builder creates them with its own
 * tools and asks him for the sign-in; his next message answers, and it checks. They serve one evaluation at a time; the next one waits.
 *
 * Starting state, no visible control: localStorage `autobyteus.prototype.builder` =
 *   '' (nothing yet: the first evaluation creates the computers) | 'at_work' (signed in; three pieces of work at once, two
 *   earlier ones) | 'signed_out' (one computer's sign-in expired) | 'restarted' (the app was restarted while an evaluation
 *   ran) | 'could_not_run' (two evaluations could not run).
 * Whether the Computer Engine and a key are there comes from the node's own pages: stores/agentBuilderStore.ts.
 * What was done is kept in `autobyteus.prototype.builderWorld`; an example world nobody touched starts anew after some
 * minutes, so that its evaluations are seen working.
 */
import { ACTIVITY, ACTIVITY_ZH } from './builderActivity.mjs'
import * as EN from './builderScripts.mjs'
import * as ZH from './builderScripts.zh.mjs'

const SEED_KEY = 'autobyteus.prototype.builder'
const WORLD_KEY = 'autobyteus.prototype.builderWorld'
const FORM = 9
const MINUTE = 60_000
const DAY = 24 * 60 * MINUTE
const RENEW_AFTER = 5 * MINUTE

export const AGENT_BUILDER = { kind: 'agent', id: 'autobyteus-agent-builder', name: 'Agent Builder' }
const PREPARE = 4_000
const PER_RUN = 12_000
/** How long a computer takes to be there the first time (minutes in reality). */
const FIRST_START = [4_000, 6_000]
const COMPUTER_IDS = ['cmp_2b7e41a9c0', 'cmp_6f18d35b7e']
/** The account a model runs on; a new agent runs on the first. */
const DEFAULT_ACCOUNT = 'Claude'
const accountOf = (model) => (model.startsWith('mock/gpt') ? 'ChatGPT' : DEFAULT_ACCOUNT)

const read = (key) => { try { return localStorage.getItem(key) } catch { return null } }
const save = () => { try { localStorage.setItem(WORLD_KEY, JSON.stringify(memory)) } catch { /* this page only */ } }

const WRITER = { kind: 'agent', id: 'agent-writer', name: 'Documentation Writer' }
const TEAM = { kind: 'team', id: 'team-product', name: 'Product Review Team' }
const MODELS = { 'team-product': [{ member: 'researcher', model: 'mock/claude' }, { member: 'writer', model: 'mock/gpt-prototype' }] }
const modelsOf = (work) => MODELS[work?.subject?.id] ?? [{ member: null, model: 'mock/claude' }]
const accountsOf = (work) => [...new Set(modelsOf(work).map((entry) => accountOf(entry.model)))]

// ---- The language the user reads (in the app the agent writes in it by itself) ----
let language = 'en'
const scripts = () => (language === 'zh' ? ZH : EN)
const T = () => scripts().TEXT
const scriptsOf = (card) => (card.language === 'zh' ? ZH : EN)

// ---- What an evaluation needs: the Computer Engine, and the user's sign-in in both computers or an API key ----
let node = { engine: 'ready', keys: [], download: null }
/** Told by the store. `engine`: ready | missing | off | busy | notHere. `keys`: the accounts whose provider has an API key.
 *  `download`: `{ gb, minutes }` of the first computer, null when it is there. */
export const setNode = (next) => { node = { ...node, ...next } }
const never = () => node.engine === 'notHere'
const signInOf = (computer, account) => computer.accounts[account] ?? { email: null, expired: false }
/** Where a sign-in is missing, computer by computer: he stays in one until it is done. */
const missingSignIns = (accounts) => world().computers.flatMap((computer) => accounts.filter((account) => !world().keyFor.includes(account) && !signInOf(computer, account).email).map((account) => ({ number: computer.number, account })))
const expiredIn = (accounts) => missingSignIns(accounts).filter(({ number, account }) => signInOf(world().computers[number - 1], account).expired)

/** The computers were created. */
const thereAre = (now = Date.now()) => world().computers.every((computer) => computer.readyAt && now >= computer.readyAt)
const creating = (now = Date.now()) => world().computers.some((computer) => computer.readyAt && now < computer.readyAt)
const lacks = (work) => node.engine !== 'ready' || !thereAre() || missingSignIns(accountsOf(work)).length > 0

// ---- What the builder does, step by step ----
// A step: { wait, say?, ask?, choices?, even?, create?, test?, prepare?, computers?, request? }. One after the other; an
// evaluation holds the next ones.
const knownOf = (work) => {
  const { KNOWN, IDEAS, ANY_IDEA, UNKNOWN } = scripts()
  return (work.subject && KNOWN[work.subject.id]) || (work.idea !== null && work.idea !== undefined ? (IDEAS[work.idea] ?? { ...ANY_IDEA, change: UNKNOWN.change }) : UNKNOWN)
}
const say = (text, wait = 1500) => ({ wait, say: text })
const ask = (text, phase, choices = [], wait = 1500) => ({ wait, say: text, ask: phase, choices: choices.map((id) => T().choices[id]) })
const both = (text, wait = 1500) => ({ ...ask(text, 'which', ['evaluate', 'improve'], wait), even: true })
/** Before an evaluation: `test` goes on by itself once nothing is missing. */
const prepare = (test, neverText, more = {}) => ({ wait: 1200, prepare: test, neverText, ...more })
const listOf = (names) => names.join(language === 'zh' ? ' 和 ' : ' and ')
/** What only the user can do. Placeholder: the form of a request comes from autobyteus-54 (`request_user_action`). */
const request = (kind, action, description, test, wait = 0) => {
  const others = test.only ? ['notNow'] : test.again || test.names || test.retest ? ['leave'] : test.compare ? ['keepUntested', 'keepOld'] : ['notNow']
  return { wait, request: { kind, action, description }, need: test, choices: others.map((id) => T().choices[id]) }
}
/** The next thing that is missing. `told`: he knows already why. `asked`: he wrote that he did it. */
const prepareSteps = (work, step) => {
  const { prepare: test, neverText, told, asked, noKey } = step
  if (never()) return [{ wait: 0, say: neverText, never: true }]
  if (node.engine !== 'ready') return [request('engine', T().engine[node.engine === 'off' ? 'turnOn' : 'install'], T().engine[node.engine === 'busy' ? 'busy' : asked ? 'still' : node.engine === 'off' ? 'whyOff' : 'why'], test)]
  // After the engine he knows what the computers are for, not yet what they download.
  if (!thereAre()) return [...(told && !asked ? [] : [say(T()[asked ? 'createsNow' : 'createsComputers'](node.download), 0)]), { wait: told && !asked ? 0 : 900, computers: true }, prepare(test, neverText, { told: true })]
  const missing = missingSignIns(accountsOf(work))
  if (missing.length) {
    const accounts = [...new Set(missing.map((entry) => entry.account))]
    const numbers = [...new Set(missing.map((entry) => entry.number))]
    const where = { accounts: listOf(accounts), computer: numbers.length === 1 ? world().computers[numbers[0] - 1].name : null }
    const signIn = T().signIn
    const text = noKey ? signIn.noKey(where) : asked ? signIn.still(missing.map(({ number, account }) => ({ account, computer: world().computers[number - 1].name }))) : expiredIn(accountsOf(work)).length ? signIn.again(where) : work.log.some((line) => line.card?.type === 'tool') ? signIn.first(where) : signIn.more(where)
    return [request('signIn', signIn.action, text, test)]
  }
  return [...(asked ? [say(T().signedIn(listOf(accountsOf(work))), 0)] : []), ...needSteps(work, test)]
}

const sentence = (...parts) => parts.filter(Boolean).join(language === 'zh' ? '' : ' ')
const cost = (work) => T().cost(accountsOf(work).filter((account) => !world().keyFor.includes(account)))
const evaluateSteps = (work, { told = false } = {}) => {
  const known = knownOf(work)
  if (lacks(work)) return [prepare({ compare: false }, T().evaluateNever)]
  const offered = scripts().TESTS[known.script].verdict !== 'good' && known.offer
  return [
    ...(told ? [] : [say(sentence(T().evaluating, known.noTools, cost(work)), 1200)]),
    { wait: 1200, test: { script: known.script, compare: false } },
    offered ? ask(known.offer, 'improve', ['yesImprove', 'leave']) : say(T().noOffer),
  ]
}
const compareSteps = (work, names = null) => {
  const known = knownOf(work)
  const script = scripts().COMPARISONS[known.script] ? known.script : 'any'
  return [
    { wait: 1200, test: { script, compare: true, names } },
    names ? say(T().namedDone(names))
      : scripts().COMPARISONS[script].verdict === 'better' ? ask(T().keep(work.subject.name), 'keep', ['keepNew', 'keepOld']) : say(T().notBetter(work.subject.name)),
  ]
}
const improveSteps = (work) => {
  const { change } = knownOf(work)
  if (!lacks(work)) return [say(T().comparing(change, work.subject.name), 3500), ...compareSteps(work)]
  return [say(T().changed(change, work.subject.name), 3500), prepare({ compare: true }, T().compareNever)]
}
const namedSteps = (work, names) => (lacks(work) ? [prepare({ compare: true, names }, T().compareNever)] : [say(sentence(T().comparingNamed(names), cost(work))), ...compareSteps(work, names)])

/** He changed it himself: compared with what was evaluated last time. */
const againSteps = (work) => {
  if (lacks(work)) return [prepare({ compare: true, again: true }, T().compareNever)]
  const [test] = compareSteps(work)
  return [say(sentence(T().comparingAgain, cost(work))), test, say(T().againDone[scripts().COMPARISONS[test.test.script].verdict] ?? T().againDone.same)]
}

const nameFrom = (wish) => {
  if (language === 'zh') return wish.replace(/^\s*(请|帮)?(我)?(想要|需要|想|要|创建|新建|做)*\s*(一个|一支|个)?\s*(能|会|可以)?/, '').replace(/(的)?(智能体|团队|助手).*$/, '').replace(/[，。,.!！?？].*$/, '').slice(0, 10) || '我的智能体'
  const after = /\b(?:that|which|who|to|for)\s+(.+)$/i.exec(wish)?.[1] ?? wish
  const words = after.replace(/[^\p{L}\p{N}\s-]/gu, '').split(/\s+/).filter((word) => !/^(an?|the|my|our|me|us|new|agent|team|i|want|need|can|and|of|with|from|for|in|on|to|please|every|is|are|it)$/i.test(word))
  const picked = (words.length > 2 ? words.slice(1) : words).slice(0, 2)
  return picked.map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') || 'My Agent'
}
const newSubject = (work) => {
  const idea = scripts().IDEAS[work.idea]
  const team = T().team.test(work.wish)
  const base = idea && !team ? { name: idea.name, description: idea.description } : { name: `${nameFrom(work.wish)}${team ? (language === 'zh' ? '团队' : ' Team') : ''}`, description: work.wish.replace(/^\s*(i (want|need)|please|create|make|build)\s+/i, '').replace(/^\w/, (c) => c.toUpperCase()) }
  return { kind: team ? 'team' : 'agent', id: `built-${work.id}`, ...base, members: team ? T().members : [] }
}

/** What was waiting for the preparation. */
const needSteps = (work, { compare, names, again, only, retest, steps }) => (only ? [ask(T().prepared, 'start')] : retest ? [{ wait: 1000, test: retest }, ...steps] : again ? againSteps(work) : !compare ? evaluateSteps(work) : names ? namedSteps(work, names) : lacks(work) ? improveSteps(work).slice(1) : compareSteps(work))

/** The user wrote or clicked something; the builder's next steps follow from where the conversation stands. */
const nextSteps = (work, text) => {
  const picked = Object.keys(T().choices).find((id) => T().choices[id] === text) ?? null
  const no = ['notNow', 'leave', 'keepOld'].includes(picked) || (!picked && T().no.test(text))
  const { phase, held } = work
  const name = work.subject?.name
  if (phase === 'describe') {
    const known = knownOf(work)
    return [say(T().creating, 1200), { wait: 4500, create: true },
      never() ? prepare({ compare: false }, T().offerNever) : ask(T().offer(known.test, cost(work)), 'test', ['evaluate', 'notNow'], 900)]
  }
  if (phase === 'test') return no ? [say(T().ready(name))] : evaluateSteps(work, { told: true })
  if (phase === 'improve') return no ? [say(T().stays)] : improveSteps(work)
  if (phase === 'keep') return [say(no ? T().keptOld(name) : T().keptNew(name))]
  if (phase === 'need') {
    const test = held.need
    const leaves = test.names || test.again || test.retest
    if (no) return [say(test.only ? T().later : leaves ? T().stays : test.compare ? T().keptOld(name) : T().ready(name))]
    if (picked === 'keepUntested') return [say(T().keptNew(name))]
    const neverText = test.compare ? T().compareNever : T().evaluateNever
    if (picked === 'useKey' || T().wantsKey.test(text)) {
      const missing = [...new Set(missingSignIns(accountsOf(work)).map((entry) => entry.account))]
      const noKey = missing.some((account) => !node.keys.includes(account))
      if (!noKey) world().keyFor = [...new Set([...world().keyFor, ...missing])]
      return [prepare(test, neverText, { told: true, noKey, wait: 900 })]
    }
    // His message answers the request: the builder looks for itself.
    return [prepare(test, neverText, { told: true, asked: true, wait: 1600 })]
  }
  if (phase === 'start') {
    Object.assign(work, { prepares: false, wish: text, idea: scripts().IDEAS.findIndex((entry) => entry.match.test(text)) })
    return [ask(knownOf(work).question, 'describe')]
  }
  if (phase === 'goOn' || phase === 'retry') {
    if (no) return [say(T().stays)]
    if (picked || T().goesOn.test(text)) return [...(held.test ? [{ wait: 1000, test: held.test }] : []), ...held.steps]
  }
  if (phase === 'which' && picked === 'improve') return [ask(T().whatBetter, 'which')]
  if (T().prepares.test(text)) return [prepare({ only: true }, T().evaluateNever, { told: thereAre() })]
  if (!work.subject) return [ask(T().tellMe, 'describe')]
  if (T().thanks.test(text)) return [say(T().welcome)]
  const named = T().betterThan.exec(text)
  if (named) return namedSteps(work, { now: named[1], before: named[2] })
  if (T().again.test(text) && work.log.some(({ card }) => card?.type === 'test' && card.startedAt)) return againSteps(work)
  const { partOnly } = knownOf(work)
  // A question about it is a wish to know, not to change.
  if (picked === 'evaluate' || T().wantsEvaluation.test(text)) return partOnly && phase !== 'part' ? [ask(partOnly, 'part', ['evaluatePlan', 'leave'])] : evaluateSteps(work)
  if (phase === 'part') return no ? [say(T().stays)] : evaluateSteps(work)
  return improveSteps(work)
}

// ---- The pieces of work ----
let memory = null
const entry = (work, from, more, at = Date.now()) => { work.log.push({ id: `${work.id}-${work.log.length}`, from, at, ...more }); work.updatedAt = at }
const enqueue = (work, steps, now = Date.now()) => { work.queue = steps; work.nextAt = now + (steps[0]?.wait ?? 0) }
const make = (id, at, more = {}) => ({ id, subject: null, idea: null, wish: '', phase: null, held: null, stopped: false, createdAt: at, updatedAt: at, log: [], queue: [], nextAt: 0, ...more })
const testCard = (test, more = {}) => ({ type: 'test', names: null, from: 0, startedAt: null, perRun: PER_RUN, language, ...test, ...more })

const examples = (now, seed) => {
  const words = T().examples
  const known = scripts().KNOWN
  const doneTest = (script, compare, at) => ({ card: testCard({ script, compare }, { startedAt: at - 40 * MINUTE }) })
  // Improving an agent of his own: old and new are at work.
  const writer = make('w-writer', now - 9 * MINUTE, { subject: WRITER })
  entry(writer, 'user', { text: T().hello(WRITER.name) }, now - 9 * MINUTE)
  entry(writer, 'builder', { text: sentence(known[WRITER.id].intro, T().which) }, now - 9 * MINUTE)
  entry(writer, 'user', { text: words.writer }, now - 8 * MINUTE)
  entry(writer, 'builder', { text: T().comparing(known[WRITER.id].change, WRITER.name) }, now - 6 * MINUTE)
  entry(writer, 'builder', { card: testCard({ script: 'notes', compare: true }, { startedAt: now - 50_000, perRun: 45_000 }) }, now - MINUTE)
  enqueue(writer, compareSteps(writer).slice(1), now)
  // Two versions he names: the computers are taken, so it waits.
  const team = make('w-team', now - 21 * MINUTE, { subject: TEAM })
  const names = { before: 'main', now: 'short-reviews' }
  entry(team, 'user', { text: words.team }, now - 21 * MINUTE)
  entry(team, 'builder', { text: T().comparingNamed(names) }, now - 20 * MINUTE)
  entry(team, 'builder', { card: testCard({ script: 'review', compare: true, names }) }, now - 20 * MINUTE)
  enqueue(team, [say(T().namedDone(names))], now)
  if (seed === 'signed_out') {
    writer.log = writer.log.slice(0, 3)
    entry(writer, 'builder', { text: T().changed(known[WRITER.id].change, WRITER.name) }, now - 6 * MINUTE)
    enqueue(writer, [], now)
  }
  if (seed === 'restarted') for (const work of [writer, team]) interrupt(work, work === writer ? 1 : 0, now)
  if (seed === 'could_not_run') { fail(writer, { kind: 'keyRefused', provider: 'Anthropic' }, now); fail(team, { kind: 'noSpace' }, now) }
  // A new agent: the builder needs an answer.
  const idea = scripts().IDEAS[0]
  const meeting = make('w-meeting', now - 3 * MINUTE, { idea: 0, wish: words.meeting, phase: 'describe' })
  entry(meeting, 'user', { text: words.meeting }, now - 3 * MINUTE)
  entry(meeting, 'builder', { text: idea.question, ask: true, choices: [] }, now - 2 * MINUTE)
  // Earlier.
  const facts = make('w-facts', now - DAY, { subject: { kind: 'agent', id: 'built-w-facts', name: 'Fact Finder', description: words.factsDescription, members: [] } })
  entry(facts, 'user', { text: words.facts }, now - DAY)
  entry(facts, 'builder', { text: T().comparing(known['agent-researcher'].change, 'Fact Finder') }, now - DAY)
  entry(facts, 'builder', doneTest('sources', true, now - DAY), now - DAY)
  entry(facts, 'builder', { text: T().keep('Fact Finder') }, now - DAY)
  entry(facts, 'user', { text: T().choices.keepNew }, now - DAY)
  entry(facts, 'builder', { text: T().keptNew('Fact Finder') }, now - DAY)
  const reply = scripts().IDEAS[1]
  const mail = make('w-mail', now - 5 * DAY, { idea: 1, subject: { kind: 'agent', id: 'built-w-mail', name: reply.name, description: reply.description, members: [] } })
  entry(mail, 'user', { text: words.mail }, now - 5 * DAY)
  entry(mail, 'builder', { text: reply.question }, now - 5 * DAY)
  entry(mail, 'user', { text: words.mailAnswer }, now - 5 * DAY)
  entry(mail, 'builder', { card: { type: 'created' } }, now - 5 * DAY)
  entry(mail, 'builder', doneTest('mail', false, now - 5 * DAY), now - 5 * DAY)
  entry(mail, 'builder', { text: T().noOffer }, now - 5 * DAY)
  return [meeting, writer, team, facts, mail]
}
/** The evaluation at work ended without a result; `held` keeps how it goes on. */
const hold = (work, phase, from, now) => {
  const card = testCards(work).at(-1)
  const { script, compare, names } = card
  Object.assign(work, { phase, held: { test: { script, compare, names, from }, steps: work.queue }, queue: [] })
  Object.assign(card, { stoppedAt: now })
  return card
}
const interrupt = (work, done, now) => {
  Object.assign(hold(work, 'goOn', done, now), { stoppedDone: done })
  entry(work, 'builder', { text: T().restarted, ask: true, choices: [T().choices.goOn, T().choices.leave] }, now)
}
const fail = (work, failure, now) => {
  Object.assign(hold(work, 'retry', 0, now), { failure })
  entry(work, 'builder', { text: T().tryAgain, ask: true, choices: [T().choices.tryAgain, T().choices.leave] }, now)
}

const createWorld = (seed) => {
  const now = Date.now()
  const signedIn = () => ({ email: 'mia@example.com', expired: false })
  const computers = [1, 2].map((number) => ({ number, id: COMPUTER_IDS[number - 1], name: T().computerNames[number - 1], readyAt: seed ? now : null, accounts: seed ? { Claude: signedIn(), ChatGPT: signedIn() } : {} }))
  if (seed === 'signed_out') computers[1].accounts.Claude = { email: null, expired: true }
  const works = seed ? examples(now, seed) : []
  if (seed === 'signed_out') works.find((work) => work.id === 'w-writer').queue = [prepare({ compare: true }, T().compareNever, { wait: 0, told: true })]
  return { form: FORM, seed, language, serial: 1, createdAt: now, touched: false, computers, keyFor: seed === 'could_not_run' ? ['Claude'] : [], works, created: works.map((work) => work.subject).filter((subject) => subject?.id.startsWith('built-')) }
}
const world = () => {
  const seed = read(SEED_KEY) || ''
  if (!memory) {
    try { memory = JSON.parse(read(WORLD_KEY) || 'null') } catch { memory = null }
    if (memory && !memory.touched && (Date.now() - memory.createdAt > RENEW_AFTER || memory.language !== language)) memory = null
  }
  if (!memory || memory.form !== FORM || memory.seed !== seed) { memory = createWorld(seed); save() }
  return memory
}
/** The examples follow the app's language until the user did something in them. */
export const setLanguage = (next) => {
  if (next === language) return
  language = next
  if (memory && !memory.touched) memory = null
}
const find = (id) => world().works.find((work) => work.id === id) ?? null

// ---- Evaluations and their computers ----
const contentOf = (card) => (card.compare ? scriptsOf(card).COMPARISONS : scriptsOf(card).TESTS)[card.script]
const lastsOf = (card) => PREPARE + (contentOf(card).runs.length - card.from) * card.perRun
const testStateOf = (card, now) => (card.failure ? 'failed' : card.stoppedAt ? 'stopped' : !card.startedAt ? 'waiting' : now - card.startedAt >= lastsOf(card) ? 'done' : 'running')
const doneOf = (card, now) => {
  const total = contentOf(card).runs.length
  const state = testStateOf(card, now)
  if (state === 'done' || state === 'failed') return state === 'done' ? total : 0
  if (card.stoppedDone !== undefined) return card.stoppedDone
  if (!card.startedAt) return card.from
  return Math.min(total, card.from + Math.max(0, Math.floor(((card.stoppedAt ?? now) - card.startedAt - PREPARE) / card.perRun)))
}
const testCards = (item) => item.log.filter((line) => line.card?.type === 'test').map((line) => line.card)
/** The two computers serve one evaluation at a time. */
const atWork = (now) => world().works.find((work) => testCards(work).some((card) => testStateOf(card, now) === 'running')) ?? null
const waitingSince = (work, now) => { const line = work.log.filter((entry) => entry.card?.type === 'test').at(-1); return line && testStateOf(line.card, now) === 'waiting' ? line.at : null }
const nextInLine = (now) => world().works.filter((work) => waitingSince(work, now) !== null).sort((a, b) => waitingSince(a, now) - waitingSince(b, now))[0] ?? null

/** Runs the steps whose time has come. */
const advance = (work, now) => {
  let changed = false
  for (;;) {
    const card = testCards(work).at(-1)
    if (card && testStateOf(card, now) === 'waiting') {
      if (atWork(now) || nextInLine(now) !== work) return changed
      if (lacks(work)) {
        // Its turn came, but something is missing by now: the builder asks, and starts the evaluation again after it.
        const { script, compare, names, from } = card
        work.log = work.log.filter((line) => line.card !== card)
        work.queue = prepareSteps(work, prepare({ compare, retest: { script, compare, names, from }, steps: work.queue }, T().compareNever, { told: true }))
        work.nextAt = now; changed = true
        continue
      }
      card.startedAt = now; changed = true
    }
    if (card && testStateOf(card, now) === 'running') return changed
    const step = work.queue[0]
    if (!step) return changed
    const dueAt = Math.max(work.nextAt, card?.startedAt && !card.stoppedAt ? card.startedAt + lastsOf(card) + (step.wait ?? 0) : 0)
    if (now < dueAt) return changed
    if (step.prepare && creating(now)) {
      if (step.told) return changed
      work.queue = [say(T().beingCreated, 0), { ...step, told: true }]; work.nextAt = now; changed = true
      continue
    }
    if (step.prepare) { work.queue = prepareSteps(work, step); work.nextAt = now + (work.queue[0]?.wait ?? 0); changed = true; continue }
    work.queue = work.queue.slice(1)
    if (step.say) entry(work, 'builder', { text: step.say, ask: Boolean(step.ask), even: Boolean(step.even), choices: step.choices ?? [] }, now)
    if (step.ask) work.phase = step.ask
    if (step.create) { work.subject = newSubject(work); world().created.push(work.subject); entry(work, 'builder', { card: { type: 'created' } }, now) }
    if (step.test) entry(work, 'builder', { card: testCard(step.test) }, now)
    if (step.never) entry(work, 'builder', { card: { type: 'never' } }, now)
    // Its own tool calls, shown like any other work.
    if (step.computers) world().computers.forEach((computer, index) => { if (computer.readyAt) return; computer.readyAt = now + FIRST_START[index]; entry(work, 'builder', { card: { type: 'tool', number: computer.number } }, now) })
    if (step.request) { Object.assign(work, { phase: 'need', held: { need: step.need } }); entry(work, 'builder', { card: { type: 'request', ...step.request }, ask: true, even: true, choices: step.choices }, now) }
    work.nextAt = now + (work.queue[0]?.wait ?? 0)
    changed = true
  }
}

const toolOf = (card, now) => {
  const computer = world().computers[card.number - 1]
  return { ...card, name: computer.name, computerId: computer.id, status: card.interrupted ? 'interrupted' : computer.readyAt && now >= computer.readyAt ? 'success' : 'executing' }
}

/** What the agent does in one computer now: its steps so far in this task, the last one under way. */
const activityOf = (card, side, now) => {
  const activity = card.language === 'zh' ? ACTIVITY_ZH : ACTIVITY
  const steps = (activity[card.script] ?? activity.any)[doneOf(card, now)]?.[side] ?? []
  const spent = (now - card.startedAt - PREPARE) % card.perRun
  if (now - card.startedAt < PREPARE) return { steps: [], done: false }
  // The two versions are not equally fast.
  const shown = Math.min(steps.length + 1, 1 + Math.floor((spent / (card.perRun * (side ? 0.8 : 0.92))) * steps.length))
  return { steps: steps.slice(0, shown), done: shown > steps.length }
}

/** Whose evaluation has the computers, or is before this one. */
const waitsFor = (work, now) => { const other = atWork(now) ?? nextInLine(now); return other && other !== work ? { id: other.id, name: other.subject?.name ?? '' } : null }

const present = (work, now) => {
  const last = work.log.at(-1)
  const card = testCards(work).at(-1)
  const testing = card ? testStateOf(card, now) : null
  const choicesOf = (line, index) => {
    if (index !== work.log.length - 1 || work.queue.length) return []
    // The user stopped it: one click goes on.
    if (work.stopped && work.phase === 'goOn') return [T().choices.goOn]
    // The API key is an answer only when there is one for every account that is missing.
    const missing = line.card?.kind === 'signIn' ? missingSignIns(accountsOf(work)) : []
    if (missing.length && missing.every(({ account }) => node.keys.includes(account))) return [T().choices.useKey, ...line.choices]
    return line.choices ?? []
  }
  const log = work.log.map((line, index) => ({
    ...line, choices: choicesOf(line, index), even: Boolean(line.even),
    card: !line.card ? null : line.card.type === 'tool' ? toolOf(line.card, now) : line.card.type !== 'test' ? line.card : (() => {
      const content = contentOf(line.card)
      const shown = testStateOf(line.card, now)
      const done = doneOf(line.card, now)
      return {
        ...line.card, state: shown, done, total: content.runs.length, untested: content.untested, verdict: content.verdict, why: content.why, failure: line.card.failure ?? null,
        waitsFor: shown === 'waiting' ? waitsFor(work, now) : null,
        activity: shown === 'running' ? (line.card.compare ? [0, 1] : [0]).map((side) => activityOf(line.card, side, now)) : [],
        models: modelsOf(work),
        runs: content.runs.map((run, at) => ({ ...run, index: at, state: at < done ? 'done' : shown === 'running' && at === done ? 'running' : shown === 'stopped' ? 'notRun' : 'next' })),
      }
    })(),
  }))
  // Prepared early, nothing waits for him.
  const asks = last?.from === 'builder' && last.ask && work.phase !== 'start'
  const state = testing === 'waiting' ? 'waitsForComputer' : work.queue.length || testing === 'running' ? 'working' : work.stopped ? 'stopped' : asks ? 'needsAnswer' : 'done'
  return { id: work.id, subject: work.subject, createdAt: work.createdAt, updatedAt: work.updatedAt, state, newKind: work.prepares ? 'computers' : T().team.test(work.wish) ? 'team' : 'agent', log }
}

export const listWorks = (now = Date.now()) => {
  let changed = false
  for (const work of world().works) if (advance(work, now)) changed = true
  if (changed) save()
  return world().works.map((work) => present(work, now)).sort((a, b) => b.createdAt - a.createdAt)
}

const touch = () => { world().touched = true }
const nextId = () => `w-${Date.now().toString(36)}${world().serial++}`

const workAbout = (target) => world().works.find((work) => work.subject?.id === target.id)
const busy = (work) => ['working', 'waitsForComputer', 'needsAnswer'].includes(present(work, Date.now()).state)

/** One sentence starts a piece of work: about an agent it names, else about a new one. */
export const startWithWords = (text, targets) => {
  const known = targets.find((target) => text.toLowerCase().includes(target.name.toLowerCase()))
  const before = known && workAbout(known)
  if (before) { answer(before.id, text); return before.id }
  const now = Date.now()
  const prepares = !known && T().prepares.test(text)
  const work = make(nextId(), now, known ? { subject: known } : { wish: text, prepares })
  touch()
  entry(work, 'user', { text }, now)
  if (known || prepares) enqueue(work, nextSteps(work, text), now)
  else { work.idea = scripts().IDEAS.findIndex((idea) => idea.match.test(text)); enqueue(work, [ask(knownOf(work).question, 'describe')], now) }
  world().works.push(work); save()
  return work.id
}
/** A click on an agent or team he has. */
export const startWithTarget = (target) => {
  const now = Date.now()
  const before = workAbout(target)
  if (before) {
    if (!busy(before)) { touch(); enqueue(before, [both(T().which, 0)], now); before.stopped = false; save() }
    return before.id
  }
  const work = make(nextId(), now, { subject: target })
  touch()
  entry(work, 'user', { text: T().hello(target.name) }, now)
  enqueue(work, [both(sentence(scripts().KNOWN[target.id]?.intro ?? T().read(target.name), T().which), 2200)], now)
  world().works.push(work); save()
  return work.id
}
export const answer = (id, text, targets = []) => {
  const work = find(id)
  if (!work) return
  touch()
  const now = Date.now()
  entry(work, 'user', { text }, now)
  // After "prepare the computers" he names what to work on: this becomes its conversation, unless it has one.
  const named = work.phase === 'start' && targets.find((target) => text.toLowerCase().includes(target.name.toLowerCase()))
  if (named && !workAbout(named)) Object.assign(work, { subject: named, prepares: false, phase: null })
  const steps = named && work.subject !== named ? [ask(T().hasOwn(named.name), 'start')] : nextSteps(work, text)
  Object.assign(work, { stopped: false, phase: null })
  enqueue(work, steps, now)
  save()
}
export const stopWork = (id) => {
  const work = find(id)
  if (!work) return
  touch()
  const now = Date.now()
  const card = testCards(work).at(-1)
  if (card && ['running', 'waiting'].includes(testStateOf(card, now))) hold(work, 'goOn', doneOf(card, now), now)
  else {
    for (const line of work.log) {
      const computer = line.card?.type === 'tool' && !line.card.interrupted && world().computers[line.card.number - 1]
      if (computer && !(computer.readyAt && now >= computer.readyAt)) { line.card.interrupted = true; computer.readyAt = null }
    }
    Object.assign(work, { phase: 'goOn', held: { test: null, steps: work.queue }, queue: [] }); entry(work, 'builder', { text: T().stopped }, now)
  }
  work.stopped = true
  save()
}
export const deleteWork = (id) => { touch(); world().works = world().works.filter((work) => work.id !== id); save() }
/** The agents and teams created here: they are the user's own (REQ-005), also after their conversation was deleted. */
export const createdSubjects = () => (typeof localStorage === 'undefined' ? [] : world().created)

// ---- The two computers ----
const asksFor = (work) => work.phase === 'need' && work.log.some((line) => line.card?.type === 'request')
/** The sign-in pages the builder opened in this computer. */
export const signInPagesIn = (number) => [...new Set(world().works.filter((work) => asksFor(work) && world().computers[0].readyAt).flatMap(accountsOf))]
  .filter((account) => !world().keyFor.includes(account)).map((account) => ({ account, email: signInOf(world().computers[number - 1], account).email }))
/** What the page shows of them, once they are there. */
export const computersNow = (now = Date.now()) => {
  const work = atWork(now)
  const card = work && testCards(work).at(-1)
  // The accounts he signed in to, and those a conversation asks for now.
  const known = world().computers.flatMap((computer) => Object.keys(computer.accounts))
  const accounts = [...new Set([...known, ...world().works.filter(asksFor).flatMap(accountsOf)])].sort((a, b) => (b === DEFAULT_ACCOUNT) - (a === DEFAULT_ACCOUNT))
  return {
    there: thereAre(now), signedIn: !missingSignIns(accounts).length,
    computers: world().computers.map((computer) => ({
      number: computer.number, id: computer.id, name: computer.name,
      accounts: accounts.map((name) => ({ name, byKey: world().keyFor.includes(name), ...signInOf(computer, name) })),
      work: work && (card.compare || computer.number === 1) ? { id: work.id, name: work.subject?.name ?? '' } : null,
    })),
  }
}
/** The user signed in to this account on this computer's screen. */
export const signInComputer = (number, account, email) => { touch(); world().computers.find((computer) => computer.number === number).accounts[account] = { email, expired: false }; save() }
