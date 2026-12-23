/**
 * evaluations-927 (design): the Agent Builder of this window's node, simulated. Everything is invented.
 *
 * A piece of work is an ordinary conversation of the app: the builder writes messages, uses tools, writes files and asks
 * for what only the user can do. The page knows nothing of how it works (REQ-019): this file plays the agent of the
 * package, in seconds instead of an hour, and could play it in another way without a change of the page.
 *
 * It evaluates in two kept computers with AutoByteus inside, one for the old version and one for the new. It creates them
 * with its own tools and asks for the sign-in; his next message answers, and it checks. They serve one evaluation at a
 * time; the next one waits.
 *
 * Starting state, no visible control: localStorage `autobyteus.prototype.builder` =
 *   '' (nothing yet: the first evaluation creates the computers) | 'at_work' (signed in; three conversations at once, two
 *   earlier ones) | 'signed_out' (one computer's sign-in expired) | 'restarted' (the app was restarted while an evaluation
 *   ran) | 'could_not_run' (two evaluations could not run).
 * Whether the Computer Engine and a key are there comes from the node's own pages: stores/agentBuilderStore.ts.
 * What was done is kept in `autobyteus.prototype.builderWorld`; an example world nobody touched starts anew after some
 * minutes, so that its evaluations are seen working.
 */
import { agentFile, resultPage } from './builderPages.mjs'
import * as EN from './builderScripts.mjs'
import * as ZH from './builderScripts.zh.mjs'

const SEED_KEY = 'autobyteus.prototype.builder'
const WORLD_KEY = 'autobyteus.prototype.builderWorld'
const FORM = 12
const MINUTE = 60_000
const DAY = 24 * 60 * MINUTE
const RENEW_AFTER = 5 * MINUTE

export const AGENT_BUILDER = { kind: 'agent', id: 'autobyteus-agent-builder', name: 'Agent Builder' }
/** Where the builder writes its files: the folder of its runs. */
export const BUILDER_FOLDER = '/synthetic/prototype-workspace/agent-builder'
const PREPARE = 2_000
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
const modelsOf = (work) => MODELS[work?.subject?.id] ?? [{ member: null, model: work?.model?.llmModelIdentifier || 'mock/claude' }]
const accountsOf = (work) => [...new Set(modelsOf(work).map((entry) => accountOf(entry.model)))]

// ---- The language the user reads (in the app the agent writes in it by itself) ----
let language = 'en'
const scripts = () => (language === 'zh' ? ZH : EN)
const T = () => scripts().TEXT
const scriptsOf = (card) => (card.language === 'zh' ? ZH : EN)

// ---- What an evaluation needs: the Computer Engine, and the user's sign-in in both computers or an API key ----
let node = { engine: 'ready', keys: [], download: null, packaged: {} }
/** Told by the store. `engine`: ready | missing | off | busy | notHere. `keys`: the accounts whose provider has an API key.
 *  `download`: `{ gb, minutes }` of the first computer, null when it is there. `packaged`: agent ID -> its GitHub package. */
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
// A step: { wait, say?, ask?, create?, test?, prepare?, computers?, request? }. One after the other; an evaluation holds
// the next ones. `ask` is what the user's next message answers.
const knownOf = (work) => {
  const { KNOWN, IDEAS, ANY_IDEA, UNKNOWN } = scripts()
  return (work.subject && KNOWN[work.subject.id]) || (work.idea !== null && work.idea !== undefined ? (IDEAS[work.idea] ?? { ...ANY_IDEA, change: UNKNOWN.change }) : UNKNOWN)
}
const say = (text, wait = 1500) => ({ wait, say: text })
const ask = (text, phase, wait = 1500) => ({ wait, say: text, ask: phase })
/** What he must answer: the page sees that this conversation needs him. */
const question = (text, phase, action, wait = 1500) => ({ wait, request: { action, description: text }, phase })
/** The end of an evaluation: a new agent is finished now and is added; one he has goes on with `steps`. */
const settle = (...steps) => ({ wait: 600, settle: steps })
const sentence = (...parts) => parts.filter(Boolean).join(language === 'zh' ? '' : ' ')
const listOf = (names) => names.join(language === 'zh' ? ' 和 ' : ' and ')
/** Before an evaluation: `test` goes on by itself once nothing is missing. */
const prepare = (test, neverText, more = {}) => ({ wait: 1200, prepare: test, neverText, ...more })
/** What only the user can do, and what he can write instead. The form of a request comes from autobyteus-54 (`request_user_action`). */
const request = (action, description, test, byKey = false) => {
  const instead = [...(byKey ? ['useKey'] : []), ...(test.compare && !test.names && !test.again ? ['keepUntested'] : []), 'notNow']
  return { wait: 0, request: { action, description: sentence(description, T().orWrite(instead.map((id) => T().instead[id]))) }, need: test }
}
/** The next thing that is missing. `told`: he knows already why. `asked`: he wrote that he did it. */
const prepareSteps = (work, step) => {
  const { prepare: test, neverText, told, asked, noKey } = step
  if (never()) return [say(sentence(neverText, T().neverWhy), 0), settle()]
  if (node.engine !== 'ready') return [request(T().engine[node.engine === 'off' ? 'turnOn' : 'install'], T().engine[node.engine === 'busy' ? 'busy' : asked ? 'still' : node.engine === 'off' ? 'whyOff' : 'why'], test)]
  // After the engine he knows what the computers are for, not yet what they download.
  if (!thereAre()) return [...(told && !asked ? [] : [say(T()[asked ? 'createsNow' : 'createsComputers'](node.download), 0)]), { wait: told && !asked ? 0 : 900, computers: true }, prepare(test, neverText, { told: true })]
  const missing = missingSignIns(accountsOf(work))
  if (missing.length) {
    const accounts = [...new Set(missing.map((entry) => entry.account))]
    const numbers = [...new Set(missing.map((entry) => entry.number))]
    const where = { accounts: listOf(accounts), computer: numbers.length === 1 ? world().computers[numbers[0] - 1].name : null }
    const signIn = T().signIn
    const text = noKey ? signIn.noKey(where) : asked ? signIn.still(missing.map(({ number, account }) => ({ account, computer: world().computers[number - 1].name }))) : expiredIn(accountsOf(work)).length ? signIn.again(where) : work.log.some((line) => line.tool?.kind === 'computer') ? signIn.first(where) : signIn.more(where)
    return [request(signIn.action, text, test, accounts.every((account) => node.keys.includes(account)))]
  }
  return [...(asked ? [say(T().signedIn(listOf(accountsOf(work))), 0)] : []), ...needSteps(work, test)]
}

const cost = (work) => T().cost(accountsOf(work).filter((account) => !world().keyFor.includes(account)))
/** The builder's answer after an evaluation, in its own words: the verdict, why, what it did not try, the model, and the file. */
const resultText = (work, { script, compare, names, file }) => {
  const content = (compare ? scripts().COMPARISONS : scripts().TESTS)[script]
  const models = modelsOf(work)
  const model = new Set(models.map((entry) => entry.model)).size > 1 ? models.map((entry) => `${entry.member}: ${entry.model}`).join(', ') : models[0].model
  return [
    sentence(`**${names ? T().namedVerdict(names) : T().verdict[content.verdict]}**`, content.why),
    T().details(content.untested, model),
    `[${T()[compare ? 'seeBoth' : 'seeOne']}](${file})`,
  ].join('\n\n')
}
const testStep = (work, test) => {
  work.pages = (work.pages ?? 0) + 1
  return { ...test, file: `${BUILDER_FOLDER}/${work.id}/${test.compare ? 'old-and-new' : 'evaluation'}${work.pages > 1 ? `-${work.pages}` : ''}.html` }
}
/** To the end without a word from him: evaluated, improved where it finds a reason, compared. */
const evaluateSteps = (work, { told = false } = {}) => {
  const known = knownOf(work)
  if (lacks(work)) return [prepare({ compare: false }, T().evaluateNever)]
  const weak = !['good'].includes(scripts().TESTS[known.script].verdict) && scripts().COMPARISONS[known.script]
  const test = testStep(work, { script: known.script, compare: false, names: null })
  return [
    ...(told ? [] : [say(sentence(T().evaluating, known.noTools, cost(work)), 1200)]),
    { wait: 1200, test }, say(resultText(work, test)),
    ...(weak ? improveSteps(work) : [settle(say(T().noOffer, 0))]),
  ]
}
const compareSteps = (work, names = null) => {
  const known = knownOf(work)
  const script = scripts().COMPARISONS[known.script] ? known.script : 'any'
  const test = testStep(work, { script, compare: true, names })
  return [
    { wait: 1200, test }, say(resultText(work, test)),
    names ? say(T().namedDone, 0)
      : scripts().COMPARISONS[script].verdict === 'better' ? settle(question(T().keep(work.subject.name), 'keep', T().decide, 0)) : settle(say(T().notBetter(work.subject.name), 0)),
  ]
}
const improveSteps = (work) => {
  const { change } = knownOf(work)
  if (!lacks(work)) return [say(T().comparing(change, work.draft ? null : work.subject.name), 3500), ...compareSteps(work)]
  return [say(T().changed(change, work.draft ? null : work.subject.name), 3500), prepare({ compare: true }, T().compareNever)]
}
const namedSteps = (work, names) => (lacks(work) ? [prepare({ compare: true, names }, T().compareNever)] : [say(sentence(T().comparingNamed(names), cost(work))), ...compareSteps(work, names)])

/** He changed it himself: compared with what was evaluated last time. */
const againSteps = (work) => {
  if (lacks(work)) return [prepare({ compare: true, again: true }, T().compareNever)]
  const [test, result] = compareSteps(work)
  return [say(sentence(T().comparingAgain, cost(work))), test, result, say(T().againDone[scripts().COMPARISONS[test.test.script].verdict] ?? T().againDone.same, 0)]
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

const askAbout = (work) => [say(T().goodIdea), question(knownOf(work).question, 'describe', T().answerThis, 0)]

/** What was waiting for the preparation. */
const needSteps = (work, { compare, names, again, only, retest, steps }) => (only ? [ask(T().prepared, 'start')] : retest ? [{ wait: 1000, test: retest }, ...steps] : again ? againSteps(work) : !compare ? evaluateSteps(work) : names ? namedSteps(work, names) : lacks(work) ? improveSteps(work).slice(1) : compareSteps(work))
const evaluatedBefore = (subject) => world().works.some((work) => work.subject?.id === subject.id && testsOf(work).some((test) => test.startedAt))

/** The user wrote something; the builder's next steps follow from where the conversation stands. */
const nextSteps = (work, text) => {
  const no = T().no.test(text)
  const yes = !no && T().yes.test(text)
  const { phase, held } = work
  const name = work.subject?.name
  if (phase === 'describe') {
    const known = knownOf(work)
    return [say(T().creating, 1200), { wait: 4500, create: true },
      ...(never() ? [] : [say(sentence(T().drafted, known.test, cost(work), T().earlier), 900)]), prepare({ compare: false }, T().evaluateNever)]
  }
  if (phase === 'keep' && (yes || no)) return [say(no ? T().keptOld(name) : node.packaged[work.subject.id] ? T().keptCopy(name, node.packaged[work.subject.id]) : T().keptNew(name))]
  if (phase === 'need') {
    const test = held.need
    if (work.draft && (no || T().keepsUntested.test(text))) return [settle()]
    if (T().keepsUntested.test(text)) return [say(T().keptNew(name))]
    if (no) return [say(test.only ? T().later : test.names || test.again || test.retest ? T().stays : test.compare ? T().keptOld(name) : T().ready(name))]
    const neverText = test.compare ? T().compareNever : T().evaluateNever
    if (T().wantsKey.test(text)) {
      const missing = [...new Set(missingSignIns(accountsOf(work)).map((entry) => entry.account))]
      const noKey = missing.some((account) => !node.keys.includes(account))
      if (!noKey) world().keyFor = [...new Set([...world().keyFor, ...missing])]
      return [prepare(test, neverText, { told: true, noKey, wait: 900 })]
    }
    // His message answers the request: the builder looks for itself.
    return [prepare(test, neverText, { told: true, asked: true, wait: 1600 })]
  }
  if (phase === 'start') {
    Object.assign(work, { wish: text, idea: scripts().IDEAS.findIndex((entry) => entry.match.test(text)) })
    return askAbout(work)
  }
  if (phase === 'goOn') {
    if (no) return [say(T().stays)]
    if (yes || T().goesOn.test(text)) return [...(held.test ? [say(T().goesOnFrom(held.test.from + 1, contentOf(held.test).runs.length), 900), { wait: 900, test: held.test }] : []), ...held.steps]
  }
  if (T().improves.test(text)) return [ask(T().whatBetter, null)]
  if (T().prepares.test(text)) return [prepare({ only: true }, T().evaluateNever, { told: thereAre() })]
  if (!work.subject) return [ask(T().tellMe, 'describe')]
  if (T().thanks.test(text)) return [say(T().welcome)]
  const named = T().betterThan.exec(text)
  if (named) return namedSteps(work, { now: named[1], before: named[2] })
  if (T().again.test(text) && evaluatedBefore(work.subject)) return againSteps(work)
  // A question about it is a wish to know, not to change.
  if (T().wantsEvaluation.test(text)) return evaluateSteps(work)
  return improveSteps(work)
}

// ---- The conversations ----
// A line: { id, from, at } and one of `text`, `tool` (kind computer | write), `test` (an evaluation), `request`.
let memory = null
const entry = (work, from, more, at = Date.now()) => { work.lines = (work.lines ?? 0) + 1; work.log.push({ id: `${work.id}-${work.lines}`, from, at, ...more }) }
const enqueue = (work, steps, now = Date.now()) => { work.queue = steps; work.nextAt = now + (steps[0]?.wait ?? 0) }
const make = (id, at, more = {}) => ({ id, subject: null, idea: null, wish: '', phase: null, held: null, createdAt: at, log: [], queue: [], nextAt: 0, ...more })
const testRun = (test, more = {}) => ({ names: null, from: 0, startedAt: null, perRun: PER_RUN, language, ...test, ...more })
const createdLines = (work, at) => {
  entry(work, 'builder', { tool: { kind: 'write', path: `${BUILDER_FOLDER}/${work.id}/${work.subject.kind}.md`, content: agentFile(work.subject) } }, at)
}
/** From now on it stands under Agents or Agent Teams, and in the page's list. */
const add = (work, at) => { work.draft = false; world().created.push(work.subject); entry(work, 'builder', { text: T().created(work.subject) }, at) }

const examples = (now, seed) => {
  const words = T().examples
  const known = scripts().KNOWN
  // Improving an agent of his own: old and new are at work.
  const writer = make('w-writer', now - 9 * MINUTE, { subject: WRITER, target: WRITER, sentence: words.writer })
  entry(writer, 'user', { text: T().order(WRITER, words.writer) }, now - 9 * MINUTE)
  entry(writer, 'builder', { text: known[WRITER.id].intro }, now - 9 * MINUTE)
  // Two versions he names: the computers are taken, so it waits.
  const team = make('w-team', now - 5 * MINUTE, { subject: TEAM, target: TEAM, sentence: words.team })
  const names = { before: 'main', now: 'short-reviews' }
  entry(team, 'user', { text: T().order(TEAM, words.team) }, now - 5 * MINUTE)
  entry(team, 'builder', { text: T().comparingNamed(names) }, now - 5 * MINUTE)
  if (seed === 'signed_out') entry(writer, 'builder', { text: T().changed(known[WRITER.id].change, WRITER.name) }, now - 6 * MINUTE)
  else {
    entry(writer, 'builder', { text: T().comparing(known[WRITER.id].change, WRITER.name) }, now - 6 * MINUTE)
    const steps = compareSteps(writer)
    entry(writer, 'builder', { test: testRun(steps[0].test, { startedAt: now - 50_000, perRun: 45_000 }) }, now - MINUTE)
    enqueue(writer, steps.slice(1), now)
  }
  const [first, ...rest] = compareSteps(team, names)
  entry(team, 'builder', { test: testRun(first.test) }, now - 5 * MINUTE)
  enqueue(team, rest, now)
  if (seed === 'restarted') for (const work of [writer, team]) { Object.assign(hold(work, 'goOn', work === writer ? 1 : 0, now), { stoppedDone: work === writer ? 1 : 0 }); work.restarted = true }
  if (seed === 'could_not_run') { fail(writer, T().failed.keyRefused('Anthropic'), now); fail(team, T().failed.noSpace, now) }
  // A new agent: the builder asked something.
  const idea = scripts().IDEAS[0]
  const meeting = make('w-meeting', now - 3 * MINUTE, { idea: 0, wish: words.meeting, phase: 'describe' })
  entry(meeting, 'user', { text: words.meeting }, now - 3 * MINUTE)
  entry(meeting, 'builder', { text: T().goodIdea }, now - 2 * MINUTE)
  entry(meeting, 'builder', { request: { action: T().answerThis, description: idea.question } }, now - 2 * MINUTE)
  // Earlier.
  const facts = make('w-facts', now - DAY, { target: { kind: 'agent', id: 'built-w-facts', name: 'Fact Finder' }, sentence: words.facts, subject: { kind: 'agent', id: 'built-w-facts', name: 'Fact Finder', description: words.factsDescription, members: [] } })
  const compared = testStep(facts, { script: 'sources', compare: true, names: null })
  entry(facts, 'user', { text: T().order({ kind: 'agent', name: 'Fact Finder' }, words.facts) }, now - DAY)
  entry(facts, 'builder', { text: T().comparing(known['agent-researcher'].change, 'Fact Finder') }, now - DAY)
  entry(facts, 'builder', { test: testRun(compared, { startedAt: now - DAY - 40 * MINUTE }) }, now - DAY)
  entry(facts, 'builder', { text: resultText(facts, compared) }, now - DAY)
  entry(facts, 'builder', { request: { action: T().decide, description: T().keep('Fact Finder') } }, now - DAY)
  entry(facts, 'user', { text: words.yes }, now - DAY)
  entry(facts, 'builder', { text: T().keptNew('Fact Finder') }, now - DAY)
  const reply = scripts().IDEAS[1]
  const mail = make('w-mail', now - 5 * DAY, { idea: 1, wish: words.mail, subject: { kind: 'agent', id: 'built-w-mail', name: reply.name, description: reply.description, members: [] } })
  const evaluated = testStep(mail, { script: 'mail', compare: false, names: null })
  entry(mail, 'user', { text: words.mail }, now - 5 * DAY)
  entry(mail, 'builder', { text: T().goodIdea }, now - 5 * DAY)
  entry(mail, 'builder', { request: { action: T().answerThis, description: reply.question } }, now - 5 * DAY)
  entry(mail, 'user', { text: words.mailAnswer }, now - 5 * DAY)
  createdLines(mail, now - 5 * DAY)
  entry(mail, 'builder', { test: testRun(evaluated, { startedAt: now - 5 * DAY - 40 * MINUTE }) }, now - 5 * DAY)
  entry(mail, 'builder', { text: resultText(mail, evaluated) }, now - 5 * DAY)
  entry(mail, 'builder', { text: T().created(mail.subject) }, now - 5 * DAY)
  return [meeting, writer, team, facts, mail]
}
/** The evaluation at work ended without a result; `held` keeps how it goes on. */
const hold = (work, phase, from, now) => {
  const test = testsOf(work).at(-1)
  const { script, compare, names, file } = test
  Object.assign(work, { phase, held: { test: { script, compare, names, file, from }, steps: work.queue }, queue: [] })
  return Object.assign(test, { stoppedAt: now })
}
const fail = (work, why, now) => { hold(work, 'goOn', 0, now).failed = true; entry(work, 'builder', { request: { action: T().tryAgain, description: sentence(why, T().nothingChanged) } }, now) }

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
const contentOf = (test) => (test.compare ? scriptsOf(test).COMPARISONS : scriptsOf(test).TESTS)[test.script]
const lastsOf = (test) => PREPARE + (contentOf(test).runs.length - test.from) * test.perRun
const testStateOf = (test, now) => (test.stoppedAt ? 'stopped' : !test.startedAt ? 'waiting' : now - test.startedAt >= lastsOf(test) ? 'done' : 'running')
const doneOf = (test, now) => {
  const total = contentOf(test).runs.length
  if (testStateOf(test, now) === 'done') return total
  if (test.stoppedDone !== undefined) return test.stoppedDone
  if (!test.startedAt) return test.from
  return Math.min(total, test.from + Math.max(0, Math.floor(((test.stoppedAt ?? now) - test.startedAt - PREPARE) / test.perRun)))
}
const testsOf = (work) => work.log.filter((line) => line.test).map((line) => line.test)
/** The two computers serve one evaluation at a time. */
const atWork = (now) => world().works.find((work) => testsOf(work).some((test) => testStateOf(test, now) === 'running')) ?? null
const waitingSince = (work, now) => { const line = work.log.filter((entry) => entry.test).at(-1); return line && testStateOf(line.test, now) === 'waiting' ? line.at : null }
const nextInLine = (now) => world().works.filter((work) => waitingSince(work, now) !== null).sort((a, b) => waitingSince(a, now) - waitingSince(b, now))[0] ?? null

/** Runs the steps whose time has come. */
const advance = (work, now) => {
  let changed = false
  for (;;) {
    const test = testsOf(work).at(-1)
    if (test && testStateOf(test, now) === 'waiting') {
      const before = atWork(now) ?? nextInLine(now)
      if (before && before !== work) {
        // It says once what it waits for, before its first task.
        if (test.told) return changed
        test.told = true
        const at = work.log.findIndex((line) => line.test === test)
        work.log.splice(at, 0, { id: `${work.id}-waits-${at}`, from: 'builder', at: now, text: T().waits(before.subject?.name ?? '') })
        return true
      }
      if (lacks(work)) {
        // Its turn came, but something is missing by now: the builder asks, and starts the evaluation again after it.
        const { script, compare, names, file, from } = test
        work.log = work.log.filter((line) => line.test !== test)
        work.queue = prepareSteps(work, prepare({ compare, retest: { script, compare, names, file, from }, steps: work.queue }, T().compareNever, { told: true }))
        work.nextAt = now; changed = true
        continue
      }
      test.startedAt = now; changed = true
    }
    if (test && testStateOf(test, now) === 'running') return changed
    const step = work.queue[0]
    if (!step) return changed
    const dueAt = Math.max(work.nextAt, test?.startedAt && !test.stoppedAt ? test.startedAt + lastsOf(test) + (step.wait ?? 0) : 0)
    if (now < dueAt) return changed
    if (step.prepare && creating(now)) {
      if (step.told) return changed
      work.queue = [say(T().beingCreated, 0), { ...step, told: true }]; work.nextAt = now; changed = true
      continue
    }
    if (step.prepare) { work.queue = prepareSteps(work, step); work.nextAt = now + (work.queue[0]?.wait ?? 0); changed = true; continue }
    work.queue = work.queue.slice(1)
    if (step.say) entry(work, 'builder', { text: step.say }, now)
    if (step.ask) work.phase = step.ask
    if (step.create) { work.subject = newSubject(work); work.draft = true; createdLines(work, now) }
    if (step.settle) { if (work.draft) add(work, now); else work.queue = [...step.settle, ...work.queue] }
    if (step.test) entry(work, 'builder', { test: testRun(step.test) }, now)
    if (step.computers) world().computers.forEach((computer, index) => { if (computer.readyAt) return; computer.readyAt = now + FIRST_START[index]; entry(work, 'builder', { tool: { kind: 'computer', number: computer.number } }, now) })
    if (step.request) { Object.assign(work, step.phase ? { phase: step.phase } : { phase: 'need', held: { need: step.need } }); entry(work, 'builder', { request: step.request }, now) }
    work.nextAt = now + (work.queue[0]?.wait ?? 0)
    changed = true
  }
}

const fileTool = (id, path, content) => ({ type: 'tool', id, name: 'write_file', path, arguments: { path, content }, status: 'success', result: `Created ${path}` })
/** What a line looks like in a conversation: words, tool calls and requests, as from any agent. */
const partsOf = (work, line, now) => {
  if (line.text) return [{ type: 'text', text: line.text }]
  if (line.request) return [{ type: 'request', ...line.request }]
  if (line.tool?.kind === 'write') return [fileTool(line.id, line.tool.path, line.tool.content)]
  if (line.tool) {
    const computer = world().computers[line.tool.number - 1]
    const status = line.tool.interrupted ? 'interrupted' : computer.readyAt && now >= computer.readyAt ? 'success' : 'executing'
    return [{ type: 'tool', id: line.id, name: 'create_computer', arguments: { name: computer.name }, status, result: status === 'success' ? { computerId: computer.id } : null }]
  }
  const { test } = line
  const state = testStateOf(test, now)
  if (state === 'waiting' || test.failed || !test.startedAt) return []
  const content = contentOf(test)
  const done = doneOf(test, now)
  const words = scriptsOf(test).TEXT
  const spent = state === 'running' ? ((now - test.startedAt - PREPARE) % test.perRun) / test.perRun : 0
  const parts = content.runs.slice(test.from, done + (state === 'done' ? 0 : 1)).flatMap((run, index) => {
    const at = test.from + index
    return [
      { type: 'text', text: words.task(at + 1, content.runs.length, run.request) },
      // The two versions are not equally fast.
      ...(test.compare ? [0, 1] : [0]).map((side) => ({
        type: 'tool', id: `${line.id}-${at}-${side}`, name: 'delegate_task',
        arguments: { recipient_address: `/${work.subject?.name ?? ''}`, node: world().computers[side].name, description: run.request },
        status: at < done ? 'success' : state === 'stopped' ? 'interrupted' : spent > (side ? 0.8 : 0.92) ? 'success' : 'executing', result: at < done ? { status: 'completed' } : null,
      })),
    ]
  })
  return state === 'done' ? [...parts, fileTool(`${line.id}-page`, test.file, fileText(test.file))] : parts
}

/** It works with computers that are there: it created them, evaluated in them, or asks him to sign in on them. */
const hasComputers = (work, now) => thereAre() && world().computers.every((computer) => now >= computer.readyAt)
  && (work.log.some((line) => (line.tool?.kind === 'computer' && !line.tool.interrupted) || line.test?.startedAt) || Boolean(work.held?.need))
const present = (work, now) => {
  const last = work.log.at(-1)
  const test = testsOf(work).at(-1)
  const testing = test ? testStateOf(test, now) : null
  // What the app knows of every conversation: it works, it has an open request to the user, it was stopped, or it ended its turn.
  const state = testing === 'waiting' || testing === 'running' || work.queue.length ? 'working' : last?.request ? 'needsAnswer' : work.phase === 'goOn' ? 'stopped' : 'finished'
  return {
    id: work.id, state, offline: Boolean(work.restarted), computers: hasComputers(work, now), createdAt: work.createdAt, builder: work.builder ?? null, model: work.model ?? null, target: work.target ?? null, sentence: work.sentence ?? work.wish, since: (state === 'working' ? work.log.findLast((line) => line.from === 'user') : last)?.at ?? work.createdAt,
    log: work.log.map((line) => ({ id: line.id, from: line.from, at: line.at, files: line.files ?? [], parts: partsOf(work, line, now) })),
  }
}

export const listWorks = (now = Date.now()) => {
  let changed = false
  for (const work of world().works) if (advance(work, now)) changed = true
  if (changed) save()
  return world().works.map((work) => present(work, now)).sort((a, b) => b.createdAt - a.createdAt)
}

const touch = () => { world().touched = true }
const nextId = () => `w-${Date.now().toString(36)}${world().serial++}`
const namedIn = (text, targets) => targets.find((target) => text.toLowerCase().includes(target.name.toLowerCase()))

/** One sentence starts a conversation: about an agent it names, else about a new one. */
export const startWithWords = (text, targets, more = {}) => {
  const known = namedIn(text, targets)
  const now = Date.now()
  const work = make(nextId(), now, { builder: more.builder, model: more.model, wish: text, ...(known ? { subject: known } : {}) })
  touch()
  entry(work, 'user', { text, files: more.files }, now)
  if (known || T().prepares.test(text)) enqueue(work, nextSteps(work, text), now)
  else { work.idea = scripts().IDEAS.findIndex((idea) => idea.match.test(text)); enqueue(work, askAbout(work), now) }
  world().works.push(work); save()
  return work.id
}
/** An agent or team he has, and what should be better if he says so. The builder gets one fixed order (REQ-004). */
export const startWithTarget = (target, text, more = {}) => {
  const now = Date.now()
  const work = make(nextId(), now, { builder: more.builder, model: more.model, subject: target, target, sentence: text })
  touch()
  entry(work, 'user', { text: T().order(target, text) }, now)
  const known = scripts().KNOWN[target.id]
  const intro = say(known?.intro ?? T().read(target.name), 1800)
  const named = T().betterThan.exec(text)
  // He changed it since the last evaluation: that is what he wants to know about.
  enqueue(work, named ? namedSteps(work, { now: named[1], before: named[2] }) : [intro, ...(text && !T().wantsEvaluation.test(text) ? improveSteps(work) : evaluateSteps(work))], now)
  world().works.push(work); save()
  return work.id
}
export const answer = (id, text, targets = [], files = []) => {
  const work = find(id)
  if (!work) return
  touch()
  const now = Date.now()
  entry(work, 'user', { text, files }, now)
  // After "prepare the computers" he names what to work on.
  const named = work.phase === 'start' && namedIn(text, targets)
  if (named) Object.assign(work, { subject: named, phase: null })
  // He wants the new one before it is evaluated; an evaluation at work goes on.
  if (work.draft && T().addNow.test(text)) { add(work, now); if (work.phase) Object.assign(work, { phase: null, held: null }); save(); return }
  const steps = nextSteps(work, text)
  Object.assign(work, { restarted: false, phase: null })
  enqueue(work, steps, now)
  save()
}
/** Stop, as in every conversation: what it does ends, and it says nothing about it. */
export const stopWork = (id) => {
  const work = find(id)
  if (!work) return
  touch()
  const now = Date.now()
  const test = testsOf(work).at(-1)
  if (test && ['running', 'waiting'].includes(testStateOf(test, now))) hold(work, 'goOn', doneOf(test, now), now)
  else {
    for (const line of work.log) {
      const computer = line.tool?.kind === 'computer' && !line.tool.interrupted && world().computers[line.tool.number - 1]
      if (computer && !(computer.readyAt && now >= computer.readyAt)) { line.tool.interrupted = true; computer.readyAt = null }
    }
    Object.assign(work, { phase: 'goOn', held: { test: null, steps: work.queue }, queue: [] })
  }
  save()
}
export const deleteWork = (id) => { touch(); world().works = world().works.filter((work) => work.id !== id); save() }
/** The agents and teams created here: they are the user's own (REQ-005), also after their conversation was deleted. */
export const createdSubjects = () => (typeof localStorage === 'undefined' ? [] : world().created)

/** A file the builder wrote, by its path; null for any other path. */
export const fileText = (path) => {
  if (!path.includes('agent-builder/') || typeof localStorage === 'undefined') return null
  for (const work of world().works) for (const line of work.log) {
    if (line.tool?.path?.endsWith(path)) return line.tool.content
    if (line.test?.file.endsWith(path)) return resultPage({ words: scriptsOf(line.test).TEXT.page, language: line.test.language, name: work.subject?.name ?? '', test: line.test, content: contentOf(line.test) })
  }
  return null
}

// ---- The two computers ----
const asksFor = (work) => work.phase === 'need' && Boolean(work.log.at(-1)?.request)
/** The sign-in pages the builder opened in this computer. */
export const signInPagesIn = (number) => [...new Set(world().works.filter((work) => asksFor(work) && world().computers[0].readyAt).flatMap(accountsOf))]
  .filter((account) => !world().keyFor.includes(account)).map((account) => ({ account, email: signInOf(world().computers[number - 1], account).email }))
/** Those the builder created, once they are there. */
export const computersMade = (now = Date.now()) => (thereAre(now) ? world().computers.map(({ number, id, name }) => ({ number, id, name })) : [])
/** The user signed in to this account on this computer's screen. */
export const signInComputer = (number, account, email) => { touch(); world().computers.find((computer) => computer.number === number).accounts[account] = { email, expired: false }; save() }
