/**
 * evaluations-927 (design): the Agent Builder of this window's node, simulated. Everything is invented.
 *
 * A piece of work is an ordinary conversation of the app: the builder writes messages, runs commands, writes files, and asks
 * at the end of a message what only the user can answer. The page knows nothing of how it works (REQ-019): this file plays the agent of the
 * package, in seconds instead of an hour, and could play it in another way without a change of the page.
 *
 * It tests in evaluation instances, temporary copies of the app's own server on this computer, one for each version (DEC-024). Every
 * conversation has its own, so nothing waits for another. The app starts and removes one through its tools `start_evaluation_instance`
 * and `stop_evaluation_instance`; in it the builder calls the API with its skill's script (REQ-016).
 *
 * It looks into the earlier chats with an agent only when he asks for it, as with "Learn from the feedback I gave it in the past."
 * (DEC-048); only then is there a page "What I found".
 *
 * The builder is the Agent Package Creator Team (DEC-007): he writes to its coordinator, and its reviewer checks a new version
 * before it is compared. A builder that is a single agent works without that step.
 *
 * Starting state, no visible control: localStorage `autobyteus.prototype.builder` =
 *   not set or 'at_work' (one asks whether to keep the new version, two work, two are finished) | 'empty' (no conversation yet) |
 *   'restarted' (the app was restarted during two tests) | 'could_not_run' (one test lacks a login, one waits for free memory).
 * What was done is kept in `autobyteus.prototype.builderWorld`; an example world nobody touched starts anew after some
 * minutes, so that its tests are seen working.
 */
import { agentFile, foundPage, resultPage } from './builderPages.mjs'
import * as EN from './builderScripts.mjs'
import * as ZH from './builderScripts.zh.mjs'

const SEED_KEY = 'autobyteus.prototype.builder'
const WORLD_KEY = 'autobyteus.prototype.builderWorld'
const FORM = 29
const MINUTE = 60_000
const DAY = 24 * 60 * MINUTE
const RENEW_AFTER = 5 * MINUTE
/** Starting the copies, one task, and how long the examples' tasks take, so that they are seen working. */
const PREPARE = 2_500
const PER_RUN = 10_000
const SLOW_RUN = 3 * MINUTE
/** The reviewer's look at a version, long enough to be opened meanwhile. */
const REVIEW = 9_000

export const AGENT_BUILDER = { kind: 'agent', id: 'autobyteus-agent-builder', name: 'Agent Builder' }
/** Where the builder writes its files: the folder of its runs. */
export const BUILDER_FOLDER = '/synthetic/prototype-workspace/agent-builder'
/** The agents and teams of the example that came with a GitHub package: a new version becomes an agent of its own, the package's stays (DEC-018). */
export const PACKAGED = { 'agent-researcher': 'autobyteus-agents', 'agent-package-creator': 'autobyteus-agents', 'team-agent-package-creator': 'autobyteus-agents' }
const packageOf = (work) => (work.kept ? null : PACKAGED[work.subject?.id] ?? null)
/** After his yes to a new version of a package's agent, the conversation is about the new one. */
const nameOf = (work) => (work.kept ?? work.subject)?.name

const read = (key) => { try { return localStorage.getItem(key) } catch { return null } }
const save = () => { try { localStorage.setItem(WORLD_KEY, JSON.stringify(memory)) } catch { /* this page only */ } }

const WRITER = { kind: 'agent', id: 'agent-writer', name: 'Documentation Writer' }
const TEAM = { kind: 'team', id: 'team-product', name: 'Product Review Team' }
const DEFAULT_MODEL = { runtimeKind: 'claude_agent_sdk', llmModelIdentifier: 'claude-sonnet-4.5' }
/** An agent runs on its own model in a test; one that has none, on the builder's (REQ-013). */
const OWN_MODELS = { 'team-product': [{ member: 'researcher', ...DEFAULT_MODEL }, { member: 'writer', runtimeKind: 'codex_app_server', llmModelIdentifier: 'gpt-5.6-sol' }] }
const modelsOf = (work) => OWN_MODELS[work.subject?.id] ?? [{ member: null, ...(work.model ?? DEFAULT_MODEL) }]
const ACCOUNTS = { claude_agent_sdk: 'Claude', codex_app_server: 'ChatGPT' }
const accountsOf = (work) => [...new Set(modelsOf(work).map((entry) => ACCOUNTS[entry.runtimeKind]).filter(Boolean))]

// ---- The language the user reads (in the app the agent writes in it by itself) ----
let language = 'en'
const scripts = () => (language === 'zh' ? ZH : EN)
const T = () => scripts().TEXT
const scriptsOf = (card) => (card.language === 'zh' ? ZH : EN)

// ---- What the builder does, step by step ----
// A step: { wait, say?, ask?, create?, found?, review?, test?, settle?, keep? }, one after the other. `ask` names what the user's next message answers.
const knownOf = (work) => {
  const { KNOWN, IDEAS, ANY_IDEA, UNKNOWN } = scripts()
  return (work.subject && KNOWN[work.subject.id]) || (work.idea !== null && work.idea !== undefined ? (IDEAS[work.idea] ?? { ...ANY_IDEA, change: UNKNOWN.change }) : UNKNOWN)
}
const say = (text, wait = 1500) => ({ wait, say: text })
const ask = (text, phase, wait = 1500) => ({ wait, say: text, ask: phase })
/** The end of an evaluation: a new agent is finished now and is added; one he has goes on with `steps`. */
const settle = (...steps) => ({ wait: 600, settle: steps })
const sentence = (...parts) => parts.filter(Boolean).join(language === 'zh' ? '' : ' ')
const cost = (work) => T().cost(accountsOf(work))

/** The builder's answer after an evaluation, in its own words: the verdict, why, what it did not try, the model, and the file. */
const resultText = (work, { script, compare, names, file }) => {
  const content = (compare ? scripts().COMPARISONS : scripts().TESTS)[script]
  const reason = script === 'asked' && work.wished ? work.wished.why : content.why
  const models = modelsOf(work)
  const model = models.length > 1 ? models.map((entry) => `${entry.member}: ${entry.llmModelIdentifier}`).join(', ') : models[0].llmModelIdentifier
  return [
    sentence((names ? T().namedVerdict(names) : T().verdict[content.verdict]).replace(/^(.*)([.。])$/, '**$1**$2'), reason),
    T().details(content.untested, model),
    `[${T()[compare ? 'seeBoth' : 'seeOne']}](${file})`,
  ].join('\n\n')
}
/** What it says after it read the agent, and after it looked at the earlier chats, too. When they show something, it writes that first, as a short page. */
const introText = (work) => scripts().KNOWN[work.subject.id]?.intro ?? T().read(work.subject.name)
const foundOf = (work) => { const { id } = work.subject; return scripts().FOUND[id] ? { id, language, path: `${BUILDER_FOLDER}/${work.id}/what-i-found.html` } : null }
const lookText = (work) => {
  const found = foundOf(work)
  return `${sentence(introText(work), scripts().KNOWN[work.subject.id]?.saw ?? T().noChats)}${found ? `\n\n[${T().seeFound}](${found.path})` : ''}`
}
/** Not every question asks for a test only: "Do the members work well together?" is one of the page's ideas for improving. */
const onlyTests = (text) => T().wantsEvaluation.test(text) && !scripts().ASKED.some((entry) => entry.match.test(text))
/** One of the page's ideas, or other words of his: what its new version does then, and why it is better. The agents with texts of their own keep them for what they show. */
const wish = (work, text) => {
  const known = scripts().COMPARISONS[scripts().KNOWN[work.subject?.id]?.script]
  const own = (entry) => entry.own?.includes(work.subject?.id)
  const asked = scripts().ASKED.find((entry) => entry.match.test(text) && !own(entry) && (!entry.only || entry.only.includes(work.subject?.id)))
  work.wished = asked ? { change: asked.change, why: asked.why ?? scripts().UNKNOWN.why, script: asked.script } : known || !text ? null : { change: scripts().UNKNOWN.change, why: scripts().UNKNOWN.why }
}
const lookSteps = (work) => {
  const found = foundOf(work)
  return [...(found ? [{ wait: 1800, found }] : []), say(lookText(work), found ? 900 : 1800)]
}
const testStep = (work, test) => {
  work.pages = (work.pages ?? 0) + 1
  return { names: null, ...test, file: `${BUILDER_FOLDER}/${work.id}/${test.compare ? 'old-and-new' : 'evaluation'}${work.pages > 1 ? `-${work.pages}` : ''}.html` }
}
/** To the end without a word from him: evaluated, improved where it finds a reason, compared. */
const evaluateSteps = (work, { told = false, only = false, intro = null } = {}) => {
  const known = knownOf(work)
  const weak = !only && scripts().TESTS[known.script].verdict !== 'good' && scripts().COMPARISONS[known.script]
  const test = testStep(work, { script: known.script, compare: false })
  return [
    ...(told ? [] : [say(sentence(intro, T().evaluating, known.noTools, cost(work)), intro ? 1800 : 1200)]),
    { wait: 1200, test },
    say(resultText(work, test)),
    ...(only ? [say(T().namedDone, 0)] : weak ? improveSteps(work) : [settle(say(T().noOffer, 0))]),
  ]
}
const compareSteps = (work, names = null) => {
  const known = knownOf(work)
  const script = work.wished && !names ? work.wished.script ?? 'asked' : scripts().COMPARISONS[known.script] ? known.script : 'any'
  const test = testStep(work, { script, compare: true, names })
  const better = !names && scripts().COMPARISONS[script].verdict === 'better'
  return [
    { wait: 1200, test },
    say(resultText(work, test)),
    names ? say(T().namedDone, 0) : better ? settle(ask(T().keep, 'keep', 0)) : settle(say(T().notBetter(nameOf(work)), 0)),
  ]
}
/** In a team, the reviewer checks what the creator wrote, before it goes on: a first draft, and every new version. */
const reviewSteps = (work, draft = false) => (work.builder && work.builder.kind !== 'team' ? [] : [{ wait: draft ? 1200 : 3500, review: draft ? 'draftAsked' : 'asked' }, { wait: REVIEW, review: draft ? 'draftPassed' : 'passed' }])
const changeOf = (work) => work.wished?.change ?? (work.learned && knownOf(work).learned) ?? knownOf(work).change
/** `Its own` stays until his yes; a package's stays anyway. */
const comparingText = (work) => T().comparing(changeOf(work), work.draft ? null : nameOf(work), packageOf(work))
const improveSteps = (work) => {
  const review = reviewSteps(work)
  return [...review, say(comparingText(work), review.length ? 1200 : 3500), ...compareSteps(work)]
}
/** He asked it to look into the earlier chats. Without any there is nothing to learn from: then it tests first. */
const learnSteps = (work) => {
  const learned = Boolean(foundOf(work))
  Object.assign(work, { wished: null, learned })
  return [...lookSteps(work), ...(learned ? improveSteps(work) : evaluateSteps(work))]
}
const namedSteps = (work, names) => [say(sentence(T().comparingNamed(names), cost(work))), ...compareSteps(work, names)]
/** He changed it himself: compared with what was evaluated last time. */
const againSteps = (work) => {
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
  const base = idea && (!team || idea.members) ? { name: idea.name, description: idea.description } : { name: `${nameFrom(work.wish)}${team ? (language === 'zh' ? '团队' : ' Team') : ''}`, description: work.wish.replace(/^\s*(i (want|need)|please|create|make|build)\s+/i, '').replace(/^\w/, (c) => c.toUpperCase()) }
  return { kind: team ? 'team' : 'agent', id: `built-${work.id}`, ...base, members: team ? idea?.members ?? T().members : [] }
}
const askAbout = (work) => [ask(sentence(T().goodIdea, knownOf(work).question), 'describe')]
const evaluatedBefore = (subject) => world().works.some((work) => work.subject?.id === subject.id && testsOf(work).length)

/** The user wrote something; the builder's next steps follow from where the conversation stands. */
const nextSteps = (work, text) => {
  const no = T().no.test(text)
  const yes = !no && T().yes.test(text)
  const { phase, held } = work
  const name = nameOf(work)
  const kept = () => (packageOf(work) ? { wait: 1500, keep: true } : say(T().keptNew(name)))
  const stays = () => say(T().stays)
  if (phase === 'describe') return [say(T().creating, 1200), { wait: 4500, create: true }, ...reviewSteps(work, true), say(sentence(T().drafted, knownOf(work).test, cost(work), T().earlier), 900)]
  if (phase === 'keep' && (yes || no)) return [no ? say(T().keptOld(name)) : kept()]
  if (phase === 'login') {
    if (work.draft && no) return [settle()]
    if (T().keepsUntested.test(text)) return [kept()]
    if (no) return [stays()]
    // He signed in: the builder tries again.
    world().noLogin = false
    return held.steps
  }
  if (phase === 'goOn') {
    if (no) return [stays()]
    if (yes || T().goesOn.test(text)) return [...(held.test ? [say(T().goesOnFrom(held.test.from + 1, contentOf(held.test).runs.length), 900), { wait: 900, test: held.test }] : []), ...held.steps]
  }
  if (T().improves.test(text)) return [ask(T().whatBetter, null)]
  if (!work.subject) return [ask(T().tellMe, 'describe')]
  if (T().thanks.test(text)) return [say(T().welcome)]
  const named = T().betterThan.exec(text)
  if (named) return namedSteps(work, { now: named[1], before: named[2] })
  if (T().again.test(text) && evaluatedBefore(work.subject)) return againSteps(work)
  // A question about it is a wish to know, not to change.
  if (onlyTests(text)) return evaluateSteps(work, { only: T().changesNothing.test(text) })
  if (T().unfinished.test(text)) return [ask(T().teachWhat, null)]
  if (T().learns.test(text)) return learnSteps(work)
  work.learned = false
  wish(work, text)
  return improveSteps(work)
}

// ---- The conversations ----
// A line: { id, from, at } and one of `text`, `file` (one it wrote), `found` (its page about the earlier chats), `review` (between the team's members), `test` (an evaluation).
let memory = null
const entry = (work, from, more, at = Date.now()) => { work.lines = (work.lines ?? 0) + 1; work.log.push({ id: `${work.id}-${work.lines}`, from, at, ...more }) }
const enqueue = (work, steps, now = Date.now()) => { work.queue = steps; work.nextAt = now + (steps[0]?.wait ?? 0) }
const make = (id, at, more = {}) => ({ id, subject: null, idea: null, wish: '', phase: null, held: null, createdAt: at, log: [], queue: [], nextAt: 0, ...more })
const testRun = (test, startedAt, more = {}) => ({ from: 0, startedAt, perRun: PER_RUN, language, ...test, ...more })
const writeAgent = (work, at) => entry(work, 'builder', { file: { path: `${BUILDER_FOLDER}/${work.id}/${work.subject.kind}.md`, content: agentFile(work.subject) } }, at)
/** From now on it stands under Agents or Agent Teams, and in the page's list. */
const add = (work, at) => {
  // Added in the middle of the work: from now on it changes only after his yes.
  const before = comparingText(work)
  work.draft = false
  work.queue = work.queue.map((step) => (step.say === before ? { ...step, say: comparingText(work) } : step))
  world().created.push(work.subject)
  entry(work, 'builder', { text: T().created(work.subject) }, at)
}

/** A package's agent stays as it is: an update of the package would overwrite a change. The new version stands beside it, under a name he can tell apart. */
const keepCopy = (work, at) => {
  const { subject } = work
  const taken = new Set(world().created.map((entry) => entry.name))
  let name = T().improvedName(subject.name)
  for (let at = 2; taken.has(name); at += 1) name = T().improvedName(subject.name, at)
  work.kept = { kind: subject.kind, id: `kept-${work.id}`, name, description: scripts().KNOWN[subject.id]?.improved ?? subject.description ?? '', members: subject.id === 'team-agent-package-creator' ? ['agent_package_creator', 'agent_package_reviewer'] : subject.members ?? [] }
  world().created.push(work.kept)
  entry(work, 'builder', { text: T().keptCopy(work.kept, subject.name, PACKAGED[subject.id]) }, at)
}

const examples = (now, seed) => {
  const words = T().examples
  const known = scripts().KNOWN
  const told = (work, text, at) => entry(work, 'builder', { text }, at)
  // One of his own improved, old and new compared: he decides.
  const writer = make('w-writer', now - 64 * MINUTE, { subject: WRITER, target: WRITER, sentence: words.writer, learned: true })
  entry(writer, 'user', { text: T().order(WRITER, words.writer) }, now - 64 * MINUTE)
  entry(writer, 'builder', { found: foundOf(writer) }, now - 64 * MINUTE)
  told(writer, lookText(writer), now - 64 * MINUTE)
  entry(writer, 'builder', { review: 'asked' }, now - 63 * MINUTE)
  entry(writer, 'builder', { review: 'passed' }, now - 62 * MINUTE)
  told(writer, comparingText(writer), now - 62 * MINUTE)
  const [writerTest, writerResult, ...writerRest] = compareSteps(writer)
  // Two versions he names, at work.
  const team = make('w-team', now - 5 * MINUTE, { subject: TEAM, target: TEAM, sentence: words.team })
  const names = { before: 'main', now: 'short-reviews' }
  entry(team, 'user', { text: T().order(TEAM, words.team) }, now - 5 * MINUTE)
  told(team, sentence(T().comparingNamed(names), cost(team)), now - 5 * MINUTE)
  const [teamTest, ...teamRest] = compareSteps(team, names)
  if (seed === 'could_not_run') {
    told(writer, loginText(writer, writerTest.test), now)
    Object.assign(writer, { phase: 'login', held: { steps: [writerTest, writerResult, ...writerRest] } })
    told(team, T().noMemory, now - MINUTE)
    enqueue(team, [{ ...teamTest, wait: MINUTE }, ...teamRest], now)
  } else {
    entry(writer, 'builder', { test: testRun(writerTest.test, now - 60 * MINUTE, seed === 'restarted' ? { perRun: 40 * MINUTE } : {}) }, now - 60 * MINUTE)
    if (seed !== 'restarted') {
      told(writer, writerResult.say, now - 4 * MINUTE)
      told(writer, T().keep, now - 4 * MINUTE)
      writer.phase = 'keep'
    }
    entry(team, 'builder', { test: testRun(teamTest.test, now - 4 * MINUTE, { perRun: SLOW_RUN }) }, now - 4 * MINUTE)
    enqueue(team, teamRest, now)
    if (seed === 'restarted') {
      enqueue(writer, [writerResult, ...writerRest], now)
      for (const work of [writer, team]) { hold(work, now); work.restarted = true }
    }
  }
  // A new agent, written and being evaluated.
  const idea = scripts().IDEAS[0]
  const meeting = make('w-meeting', now - 3 * MINUTE, { idea: 0, wish: words.meeting, draft: true, subject: { kind: 'agent', id: 'built-w-meeting', name: idea.name, description: idea.description, members: [] } })
  entry(meeting, 'user', { text: words.meeting }, now - 3 * MINUTE)
  told(meeting, sentence(T().goodIdea, idea.question), now - 3 * MINUTE)
  entry(meeting, 'user', { text: words.meetingAnswer }, now - 2 * MINUTE)
  told(meeting, T().creating, now - 2 * MINUTE)
  writeAgent(meeting, now - 2 * MINUTE)
  entry(meeting, 'builder', { review: 'draftAsked' }, now - 2 * MINUTE)
  entry(meeting, 'builder', { review: 'draftPassed' }, now - MINUTE - 30_000)
  told(meeting, sentence(T().drafted, idea.test, cost(meeting), T().earlier), now - 2 * MINUTE)
  const [meetingTest, ...meetingRest] = evaluateSteps(meeting, { told: true })
  entry(meeting, 'builder', { test: testRun(meetingTest.test, now - MINUTE, { perRun: SLOW_RUN }) }, now - MINUTE)
  enqueue(meeting, meetingRest, now)
  // Earlier.
  const finder = { kind: 'agent', id: 'built-w-facts', name: words.finder, description: words.factsDescription, members: [] }
  const facts = make('w-facts', now - DAY, { target: finder, subject: finder, sentence: words.facts })
  const compared = testStep(facts, { script: 'sources', compare: true })
  entry(facts, 'user', { text: T().order(finder, words.facts) }, now - DAY)
  told(facts, sentence(introText(facts), T().improving), now - DAY)
  entry(facts, 'builder', { review: 'asked' }, now - DAY)
  entry(facts, 'builder', { review: 'passed' }, now - DAY)
  told(facts, T().comparing(known['agent-researcher'].change, finder.name), now - DAY)
  entry(facts, 'builder', { test: testRun(compared, now - DAY - 40 * MINUTE) }, now - DAY)
  told(facts, resultText(facts, compared), now - DAY)
  told(facts, T().keep, now - DAY)
  entry(facts, 'user', { text: words.yes }, now - DAY)
  told(facts, T().keptNew(finder.name), now - DAY)
  const reply = scripts().IDEAS[1]
  const mail = make('w-mail', now - 5 * DAY, { idea: 1, wish: words.mail, subject: { kind: 'agent', id: 'built-w-mail', name: reply.name, description: reply.description, members: [] } })
  const evaluated = testStep(mail, { script: 'mail', compare: false })
  entry(mail, 'user', { text: words.mail }, now - 5 * DAY)
  told(mail, sentence(T().goodIdea, reply.question), now - 5 * DAY)
  entry(mail, 'user', { text: words.mailAnswer }, now - 5 * DAY)
  writeAgent(mail, now - 5 * DAY)
  entry(mail, 'builder', { review: 'draftAsked' }, now - 5 * DAY)
  entry(mail, 'builder', { review: 'draftPassed' }, now - 5 * DAY)
  entry(mail, 'builder', { test: testRun(evaluated, now - 5 * DAY - 40 * MINUTE) }, now - 5 * DAY)
  told(mail, resultText(mail, evaluated), now - 5 * DAY)
  told(mail, T().created(mail.subject), now - 5 * DAY)
  return [meeting, writer, team, facts, mail]
}
/** What is missing for a test, and what he can write instead (UC-008, REQ-012). */
const loginText = (work, test) => sentence(T().login.why(accountsOf(work)[0] ?? 'Claude'), test.compare && !test.names && !work.draft ? T().login.orKeep : null)
/** The evaluation at work ended without a result; `held` keeps how it goes on. */
const hold = (work, now) => {
  const test = testsOf(work).at(-1)
  const { script, compare, names, file } = test
  const from = doneOf(test, now)
  // After a message of his in the middle of it, the rest of the tasks waits in the queue already.
  const steps = test.until === undefined ? work.queue : work.queue.map((step) => (step.test?.continued ? { ...step, test: { ...step.test, from } } : step))
  Object.assign(work, { phase: 'goOn', held: { test: test.until === undefined ? { script, compare, names, file, from } : null, steps }, queue: [] })
  test.stoppedDone = from
  test.stoppedAt = now
}

const createWorld = (seed) => {
  const now = Date.now()
  const works = seed === 'empty' ? [] : examples(now, seed)
  return { form: FORM, seed, language, serial: 1, createdAt: now, touched: false, noLogin: seed === 'could_not_run', works, created: works.filter((work) => !work.draft).map((work) => work.subject).filter((subject) => subject?.id.startsWith('built-')) }
}
/** A browser that began when "not set" still meant empty, and where he already started something: his conversations stay, the examples come beside them. */
const withExamples = (old, seed) => {
  const next = createWorld(seed)
  return { ...old, seed, works: [...next.works, ...old.works], created: [...next.created, ...(old.created ?? [])] }
}
const world = () => {
  const seed = read(SEED_KEY) || 'at_work'
  if (!memory) {
    try { memory = JSON.parse(read(WORLD_KEY) || 'null') } catch { memory = null }
    if (memory && !memory.touched && (Date.now() - memory.createdAt > RENEW_AFTER || memory.language !== language)) memory = null
    if (memory?.touched && memory.form === FORM && memory.seed === '' && seed === 'at_work') { memory = withExamples(memory, seed); save() }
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

// ---- Evaluations ----
const contentOf = (test) => (test.compare ? scriptsOf(test).COMPARISONS : scriptsOf(test).TESTS)[test.script]
/** One line of the conversation holds the tasks up to the one at work when he wrote in between; the others follow below his words. */
const untilOf = (test) => test.until ?? contentOf(test).runs.length
const prepareOf = (test) => (test.continued ? 0 : PREPARE)
const lastsOf = (test) => (test.endsAt ? test.endsAt - test.startedAt : prepareOf(test) + (untilOf(test) - test.from) * test.perRun)
const testStateOf = (test, now) => (test.stoppedAt ? 'stopped' : now - test.startedAt >= lastsOf(test) ? 'done' : 'running')
const doneOf = (test, now) => {
  const total = untilOf(test)
  if (test.stoppedDone !== undefined) return test.stoppedDone
  if (testStateOf(test, now) === 'done') return total
  if (test.endsAt) return total - 1
  return Math.min(total, test.from + Math.max(0, Math.floor((now - test.startedAt - prepareOf(test)) / test.perRun)))
}
const testsOf = (work) => work.log.filter((line) => line.test).map((line) => line.test)

/** Runs the steps whose time has come. */
const advance = (work, now) => {
  let changed = false
  for (;;) {
    const test = testsOf(work).at(-1)
    if (test && testStateOf(test, now) === 'running') return changed
    const step = work.queue[0]
    if (!step) return changed
    const dueAt = Math.max(work.nextAt, test && !test.stoppedAt ? test.startedAt + lastsOf(test) + (step.wait ?? 0) : 0)
    if (now < dueAt) return changed
    if (step.test && world().noLogin) {
      entry(work, 'builder', { text: loginText(work, step.test) }, now)
      Object.assign(work, { phase: 'login', held: { steps: work.queue }, queue: [] })
      return true
    }
    work.queue = work.queue.slice(1)
    if (step.say) entry(work, 'builder', { text: step.say }, now)
    if (step.add) { add(work, now); entry(work, 'builder', { text: T().goesOnTesting }, now) }
    if (step.ask) work.phase = step.ask
    if (step.found) entry(work, 'builder', { found: step.found }, now)
    if (step.review) entry(work, 'builder', { review: step.review }, now)
    if (step.create) { work.subject = newSubject(work); work.draft = true; writeAgent(work, now); work.queue = [...work.queue, ...evaluateSteps(work, { told: true })] }
    if (step.keep) keepCopy(work, now)
    if (step.settle) { if (work.draft) add(work, now); else work.queue = [...step.settle, ...work.queue] }
    if (step.test) entry(work, 'builder', { test: testRun(step.test, now) }, now)
    work.nextAt = now + (work.queue[0]?.wait ?? 0)
    changed = true
  }
}

const fileTool = (id, path, content) => ({ type: 'tool', id, name: 'write_file', path, arguments: { path, content }, status: 'success', result: `Created ${path}` })
const toolRow = (id, name, args, status, result) => ({ type: 'tool', id, name, arguments: args, status, result: status === 'success' ? result : null })
/** A command as every agent runs one; the script comes with the evaluator's skill. */
const commandStep = (id, command, status, output) => ({ type: 'command', id, name: 'run_bash', arguments: { command: `node ${command}` }, status, result: status === 'success' ? output : null })
/** The answer of the app's tool, as far as somebody who opens the row needs it. */
const instanceOf = (side) => ({ instanceId: `evaluation-${side + 1}`, address: `http://127.0.0.1:${53120 + side}`, memoryFolder: `/synthetic/evaluation-instances/evaluation-${side + 1}/memory` })
/** What a line looks like in a conversation: words and tool calls, as from any agent. */
const partsOf = (work, line, now) => {
  if (line.text) return [{ type: 'text', text: line.text }]
  if (line.file) return [fileTool(line.id, line.file.path, line.file.content)]
  if (line.found) return [fileTool(line.id, line.found.path, fileText(line.found.path))]
  if (line.review) {
    const content = scripts().TEXT.review[line.review](work.subject?.name ?? '')
    return line.review.endsWith('sked')
      ? [{ type: 'tool', id: line.id, name: 'send_message_to', arguments: { recipient_address: '/agent_package_reviewer', content }, status: 'success', result: { accepted: true }, message: content }]
      : [{ type: 'message', id: line.id, text: content }]
  }
  const { test } = line
  const state = testStateOf(test, now)
  const content = contentOf(test)
  const done = doneOf(test, now)
  const words = scriptsOf(test).TEXT
  const versions = test.compare ? (test.names ? [test.names.before, test.names.now] : ['old', 'new']) : ['current']
  const started = state !== 'running' || Boolean(test.endsAt) || now - test.startedAt >= prepareOf(test)
  const spent = state === 'running' ? ((now - test.startedAt - prepareOf(test)) % test.perRun) / test.perRun : 0
  const tasks = !started ? [] : content.runs.slice(test.from, done + (state === 'done' ? 0 : 1)).flatMap((run, index) => {
    const at = test.from + index
    return [
      { type: 'text', text: words.task(at + 1, content.runs.length, run.request) },
      // The two versions are not equally fast.
      ...versions.map((version, side) => commandStep(
        `${line.id}-${at}-${side}`, `instance.mjs say --instance ${version}.json --text-file tasks/${at + 1}.md`,
        at < done ? 'success' : state === 'stopped' ? 'interrupted' : spent > (side ? 0.8 : 0.92) ? 'success' : 'executing',
        test.compare && !side ? run.before : run.output,
      )),
    ]
  })
  return [
    ...(test.continued ? [] : versions).map((version, side) => toolRow(`${line.id}-start-${side}`, 'start_evaluation_instance', { agentPackages: [`${BUILDER_FOLDER}/${work.id}/${version}`] }, started ? 'success' : 'executing', instanceOf(side))),
    ...tasks,
    ...(state === 'done' && test.until === undefined ? [
      ...versions.map((_, side) => toolRow(`${line.id}-end-${side}`, 'stop_evaluation_instance', { instanceId: instanceOf(side).instanceId }, 'success', { stopped: true })),
      fileTool(`${line.id}-page`, test.file, fileText(test.file)),
    ] : []),
  ]
}

/** The reviewer's own conversation: the creator's request, what it reads, and its answer; and what the user wrote to it himself. */
const reviewerLog = (work, now, works) => {
  const lines = []
  work.log.forEach((line, index) => {
    if (!line.review?.endsWith('sked')) return
    const words = scripts().TEXT
    const answered = work.log.slice(index + 1).find((next) => next.review?.endsWith('assed'))
    const spent = now - line.at
    const status = (after) => (answered || spent >= after ? 'success' : works ? 'executing' : 'interrupted')
    const read = (id, path, after) => ({ ...toolRow(id, 'read_file', { path }, status(after), words.readFile), reader: true })
    const folder = `${BUILDER_FOLDER}/${work.id}`
    const file = `${work.subject?.kind ?? 'agent'}.md`
    const draft = line.review === 'draftAsked'
    lines.push({ id: `${line.id}-r`, from: 'builder', at: line.at, files: [], parts: [
      { type: 'message', id: `${line.id}-in`, sender: 'creator', text: words.review[line.review](work.subject?.name ?? '') },
      ...(draft ? [read(`${line.id}-r1`, `${folder}/${file}`, 5000)] : [read(`${line.id}-r1`, `${folder}/old/${file}`, 3500), ...(answered || spent >= 3500 ? [read(`${line.id}-r2`, `${folder}/new/${file}`, 7500)] : [])]),
    ] })
    if (answered) {
      const content = words.review[answered.review](work.subject?.name ?? '')
      lines.push({ id: `${answered.id}-r`, from: 'builder', at: answered.at, files: [], parts: [{ ...toolRow(`${answered.id}-out`, 'send_message_to', { recipient_address: '/agent_package_creator', content }, 'success', { accepted: true }) }] })
    }
  })
  const aside = (work.aside ?? []).filter((line) => line.at <= now).map((line) => ({ id: line.id, from: line.from, at: line.at, files: line.files ?? [], parts: [{ type: 'text', text: line.text }] }))
  return [...lines, ...aside].sort((a, b) => a.at - b.at)
}

const present = (work, now) => {
  const test = testsOf(work).at(-1)
  // What the app knows of every conversation: it works or not (DEC-016). It cannot tell a question from a finished answer.
  const works = Boolean((test && testStateOf(test, now) === 'running') || work.queue.length)
  // While the reviewer checks, the creator waits for its answer: its own turn has ended.
  const checks = Boolean(work.log.findLast((line) => line.review)?.review.endsWith('sked')) && works
  const answers = (work.aside ?? []).some((line) => line.at > now)
  const state = works || answers ? 'working' : 'idle'
  const last = Math.max(work.log.at(-1)?.at ?? work.createdAt, ...(work.aside ?? []).filter((line) => line.at <= now).map((line) => line.at))
  return {
    id: work.id, state, reviewing: checks || answers, creating: works && (!checks || Boolean(work.queue[0]?.say)), lastAt: state === 'working' ? now : Math.min(now, last), reviewer: reviewerLog(work, now, works), offline: Boolean(work.restarted), createdAt: work.createdAt, builder: work.builder ?? null, model: work.model ?? null, members: work.members ?? {}, target: work.target ?? null, sentence: work.sentence ?? work.wish,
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
/** The longest name first: "Research Assistant (improved)" is not "Research Assistant". */
const namedIn = (text, targets) => [...targets].sort((a, b) => b.name.length - a.name.length).find((target) => text.toLowerCase().includes(target.name.toLowerCase()))

/** One sentence starts a conversation: about an agent it names, else about a new one. */
export const startWithWords = (text, targets, more = {}) => {
  const known = namedIn(text, targets)
  const now = Date.now()
  const work = make(nextId(), now, { builder: more.builder, model: more.model, members: more.members, wish: text, ...(known ? { subject: known } : {}) })
  touch()
  entry(work, 'user', { text, files: more.files }, now)
  if (known) enqueue(work, nextSteps(work, text), now)
  else { work.idea = scripts().IDEAS.findLastIndex((idea) => idea.match.test(text)); enqueue(work, askAbout(work), now) }
  world().works.push(work); save()
  return work.id
}
/** An agent or team he has, and what should be better if he says so. The builder gets one fixed order (REQ-004). */
export const startWithTarget = (target, text, more = {}) => {
  const now = Date.now()
  const work = make(nextId(), now, { builder: more.builder, model: more.model, members: more.members, subject: target, target, sentence: text })
  touch()
  entry(work, 'user', { text: T().order(target, text), files: more.files }, now)
  const only = T().changesNothing.test(text)
  const named = T().betterThan.exec(text)
  // "I want to teach it something new:" and nothing behind it.
  if (T().unfinished.test(text)) { enqueue(work, [ask(T().teachWhat, null)], now); world().works.push(work); save(); return work.id }
  const learns = T().learns.test(text)
  if (!learns) wish(work, text)
  enqueue(work, named ? namedSteps(work, { now: named[1], before: named[2] }) : learns ? learnSteps(work) : text && !onlyTests(text) ? [say(sentence(introText(work), T().improving), 1800), ...improveSteps(work)]
    : evaluateSteps(work, { only, intro: introText(work) }), now)
  world().works.push(work); save()
  return work.id
}
export const answer = (id, text, files = []) => {
  const work = find(id)
  if (!work) return
  touch()
  const now = Date.now()
  entry(work, 'user', { text, files }, now)
  const test = testsOf(work).at(-1)
  const tests = Boolean(test) && testStateOf(test, now) === 'running'
  // It works: his message goes into its turn, after the step at work, and the work goes on (autobyteus-925).
  if (tests || work.queue.length) {
    const wanted = work.draft && T().addNow.test(text)
    const reply = wanted ? { wait: 900, add: true } : say(T().takesIn, 900)
    if (tests && test.until === undefined) {
      const { script, compare, names, file } = test
      const until = Math.min(untilOf(test), doneOf(test, now) + 1)
      Object.assign(test, { until, endsAt: now + 1500 })
      work.queue = [reply, { wait: 600, test: { script, compare, names, file, from: until, continued: true } }, ...work.queue]
    } else work.queue = [reply, ...work.queue]
    if (!tests) work.nextAt = now + 900
    save()
    return
  }
  // He wants the new one before it is evaluated.
  if (work.draft && T().addNow.test(text)) { add(work, now); if (work.phase) Object.assign(work, { phase: null, held: null }); save(); return }
  const steps = nextSteps(work, text)
  Object.assign(work, { restarted: false, phase: null })
  enqueue(work, steps, now)
  save()
}
/** The team's reviewer answers for itself; the work goes on beside it. */
export const answerReviewer = (id, text, files = []) => {
  const work = find(id)
  if (!work) return
  touch()
  const now = Date.now()
  work.restarted = false
  work.aside = [...(work.aside ?? []), { id: `${work.id}-a${now}`, from: 'user', at: now, text, files }, { id: `${work.id}-b${now}`, from: 'builder', at: now + 2000, text: T().reviewerSays }]
  save()
}
/** Stop, as in every conversation: what it does ends, and it says nothing about it. */
export const stopWork = (id) => {
  const work = find(id)
  if (!work) return
  touch()
  const now = Date.now()
  const test = testsOf(work).at(-1)
  if (work.aside) work.aside = work.aside.filter((line) => line.at <= now)
  if (test && testStateOf(test, now) === 'running') hold(work, now)
  else if (work.queue.length) Object.assign(work, { phase: 'goOn', held: { test: null, steps: work.queue }, queue: [] })
  save()
}
export const deleteWork = (id) => { touch(); world().works = world().works.filter((work) => work.id !== id); save() }
/** The agents and teams created here: they are the user's own (REQ-005), also after their conversation was deleted. */
export const createdSubjects = () => (typeof localStorage === 'undefined' ? [] : world().created)

/** A file the builder wrote, by its path; null for any other path. */
export const fileText = (path) => {
  if (!path.includes('agent-builder/') || typeof localStorage === 'undefined') return null
  for (const work of world().works) for (const line of work.log) {
    if (line.file?.path.endsWith(path)) return line.file.content
    if (line.found?.path.endsWith(path)) return foundPage({ words: scriptsOf(line.found).TEXT.page, language: line.found.language, name: work.subject.name, found: scriptsOf(line.found).FOUND[line.found.id] })
    if (line.test?.file.endsWith(path)) return resultPage({ words: scriptsOf(line.test).TEXT.page, language: line.test.language, name: work.subject?.name ?? '', test: line.test, content: contentOf(line.test) })
  }
  return null
}
