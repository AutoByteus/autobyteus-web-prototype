/**
 * evaluations-927 (design, round 3): the Agent Builder of this window's node, simulated. Everything is invented.
 *
 * A piece of work is the one conversation about one agent or team: whoever comes back to an agent finds what was tried. The builder's part is scripted: it answers what the user
 * writes or clicks, creates, tests and improves in seconds instead of an hour. Test runs take computers as on a node
 * (4 at most, one for each version), so a comparison can wait for a free one.
 *
 * Starting state, no visible control: localStorage `autobyteus.prototype.builder` = '' (three pieces of work at once,
 * two earlier ones) | 'first_time' (none yet). What was done is kept in `autobyteus.prototype.builderWorld`; an example
 * world nobody touched starts anew after some minutes, so that its test runs are seen working.
 */
import { ANY_IDEA, COMPARISONS, IDEAS, KNOWN, TESTS, UNKNOWN } from './builderScripts.mjs'

const SEED_KEY = 'autobyteus.prototype.builder'
const WORLD_KEY = 'autobyteus.prototype.builderWorld'
const FORM = 3
const MINUTE = 60_000
const DAY = 24 * 60 * MINUTE
const RENEW_AFTER = 5 * MINUTE

export const AGENT_BUILDER = { kind: 'agent', id: 'autobyteus-agent-builder', name: 'Agent Builder' }
const COMPUTERS = 4
const PREPARE = 4_000
const PER_RUN = 7_000

const read = (key) => { try { return localStorage.getItem(key) } catch { return null } }
const save = () => { try { localStorage.setItem(WORLD_KEY, JSON.stringify(memory)) } catch { /* this page only */ } }

const WRITER = { kind: 'agent', id: 'agent-writer', name: 'Documentation Writer' }
const TEAM = { kind: 'team', id: 'team-product', name: 'Product Review Team' }
const MODELS = { 'team-product': [{ member: 'researcher', model: 'mock/reasoning-prototype' }, { member: 'writer', model: 'mock/gpt-prototype' }] }

// ---- What the builder does, step by step ----
// A step: { wait, say?, ask?, choices?, create?, test? }. Steps run one after the other; a test holds the next ones.
const knownOf = (work) => (work.subject && KNOWN[work.subject.id]) || (work.idea !== null && work.idea !== undefined ? (IDEAS[work.idea] ?? { ...ANY_IDEA, change: UNKNOWN.change }) : UNKNOWN)
const say = (text, wait = 1500) => ({ wait, say: text })
const ask = (text, phase, choices = [], wait = 1500) => ({ wait, say: text, ask: phase, choices })

const testSteps = (work) => {
  const known = knownOf(work)
  const good = TESTS[known.script].verdict === 'good' || !known.offer
  return [
    { wait: 1200, test: { script: known.script, compare: false } },
    good ? { wait: 1500, say: 'I would leave it like this. Use it, and tell me here when something bothers you.' }
      : ask(known.offer, 'improve', ['Yes, improve it', 'No, leave it']),
  ]
}
const improveSteps = (work, names = null) => {
  const known = knownOf(work)
  const better = COMPARISONS[known.script]?.verdict === 'better'
  const name = work.subject.name
  return [
    say(`${known.change} Now the old and the new version get the same tasks. ${name} stays as it is until you say yes.`, 3500),
    { wait: 1200, test: { script: COMPARISONS[known.script] ? known.script : 'any', compare: true, names } },
    better ? ask(`Shall ${name} work like this from now on?`, 'keep', ['Keep the new version', 'Keep the old one'])
      : say(`The new version is not better, so ${name} stays as it is.`),
  ]
}

const nameFrom = (text) => {
  const after = /\b(?:that|which|who|to|for)\s+(.+)$/i.exec(text)?.[1] ?? text
  const words = after.replace(/[^\p{L}\p{N}\s-]/gu, '').split(/\s+/).filter((word) => !/^(an?|the|my|our|me|us|new|agent|team|i|want|need|can|and|of|with|from|for|in|on|to|please|every|is|are|it)$/i.test(word))
  const picked = (words.length > 2 ? words.slice(1) : words).slice(0, 2)
  return picked.map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') || 'My Agent'
}
const newSubject = (work) => {
  const idea = IDEAS[work.idea]
  const team = /\bteam\b/i.test(work.wish)
  const base = idea && !team ? { name: idea.name, description: idea.description } : { name: `${nameFrom(work.wish)}${team ? ' Team' : ''}`, description: work.wish.replace(/^\s*(i (want|need)|please|create|make|build)\s+/i, '').replace(/^\w/, (c) => c.toUpperCase()) }
  return { kind: team ? 'team' : 'agent', id: `built-${work.id}`, ...base, members: team ? ['Writer', 'Reviewer'] : [] }
}

/** The user wrote or clicked something; the builder's next steps follow from where the conversation stands. */
const nextSteps = (work, text) => {
  const no = /^\s*(no\b|not now|keep the old|nein|later)/i.test(text)
  const phase = work.phase
  if (phase === 'describe') {
    const known = knownOf(work)
    return [say('Clear. I am creating it.', 1200), { wait: 4500, create: true },
      ask(`You can use it now. Before you rely on it, shall I test it? ${known.test} It can take an hour or more, and runs on your API key.`, 'test', ['Test it', 'Not now'], 900)]
  }
  if (phase === 'test') return no ? [say(`All right. ${work.subject.name} is ready. Come back here when you want it tested or changed.`)] : testSteps(work)
  if (phase === 'improve') return no ? [say('All right, it stays as it is.')] : improveSteps(work)
  if (phase === 'keep') {
    return no ? [say(`${work.subject.name} stays as it was. I keep the new version here, in case you change your mind.`)]
      : [say(`Done. ${work.subject.name} works like this from your next chat on. If you want the old version back, tell me.`)]
  }
  if (phase === 'bother' && text === MAKE_BETTER) return [ask('What should be better?', 'bother')]
  if (!work.subject) return [ask('Tell me in your own words what it should do.', 'describe')]
  if (/^\s*(thanks|thank you|danke|ok|great)/i.test(text)) return [say('You are welcome.')]
  const named = /(\S+)\s+better than\s+(\S+?)[?.]?\s*$/i.exec(text)
  if (named) return namedSteps(work, { now: named[1], before: named[2] })
  // A question about it is a wish to know, not to change.
  if (/\btest\b|how good|evaluat|\?\s*$/i.test(text)) return [say('I give it a few invented tasks and read what it does. It can take an hour or more, and runs on your API key.', 1200), ...testSteps(work)]
  return improveSteps(work)
}
const namedSteps = (work, names) => [
  say(`I give ${names.before} and ${names.now} the same tasks and compare what they do. It can take an hour or more, and runs on your API key.`),
  { wait: 1200, test: { script: knownOf(work).script, compare: true, names } },
  say(`${names.now} is the better one. I changed nothing.`),
]

// ---- The pieces of work ----
let memory = null
const entry = (work, from, more, at = Date.now()) => { work.log.push({ id: `${work.id}-${work.log.length}`, from, at, ...more }); work.updatedAt = at }
const enqueue = (work, steps, now = Date.now()) => { work.queue = steps; work.nextAt = now + (steps[0]?.wait ?? 0) }
const make = (id, at, more = {}) => ({ id, subject: null, idea: null, wish: '', phase: null, stopped: false, builder: AGENT_BUILDER, createdAt: at, updatedAt: at, log: [], queue: [], nextAt: 0, ...more })

const examples = (now) => {
  const doneTest = (script, compare, at, names = null) => ({ card: { type: 'test', script, compare, names, startedAt: at - 40 * MINUTE, perRun: PER_RUN } })
  // Improving an agent of his own: old and new are at work.
  const writer = make('w-writer', now - 9 * MINUTE, { subject: WRITER })
  entry(writer, 'user', { text: 'Let us work on Documentation Writer.' }, now - 9 * MINUTE)
  entry(writer, 'builder', { text: `${KNOWN['agent-writer'].intro} Do you want to know how good it is, or should something be better?` }, now - 9 * MINUTE)
  entry(writer, 'user', { text: 'Its release notes are too long. Nobody reads them.' }, now - 8 * MINUTE)
  entry(writer, 'builder', { text: improveSteps(writer)[0].say }, now - 6 * MINUTE)
  entry(writer, 'builder', { card: { type: 'test', script: 'notes', compare: true, names: null, startedAt: now - 50_000, perRun: 45_000 } }, now - MINUTE)
  enqueue(writer, improveSteps(writer).slice(2), now)
  // Two versions he names.
  const team = make('w-team', now - 21 * MINUTE, { subject: TEAM })
  const names = { before: 'main', now: 'short-reviews' }
  entry(team, 'user', { text: 'Product Review Team: is the branch short-reviews better than main?' }, now - 21 * MINUTE)
  entry(team, 'builder', { text: namedSteps(team, names)[0].say }, now - 20 * MINUTE)
  entry(team, 'builder', { card: { type: 'test', script: 'review', compare: true, names, startedAt: now - 10_000, perRun: 80_000 } }, now - MINUTE)
  enqueue(team, namedSteps(team, names).slice(2), now)
  // A new agent: the builder needs an answer.
  const meeting = make('w-meeting', now - 3 * MINUTE, { idea: 0, wish: 'An agent that turns my meeting notes into a list of who does what.', phase: 'describe' })
  entry(meeting, 'user', { text: 'I want an agent that turns my meeting notes into a list of who does what.' }, now - 3 * MINUTE)
  entry(meeting, 'builder', { text: IDEAS[0].question, ask: true, choices: [] }, now - 2 * MINUTE)
  // Earlier.
  const facts = make('w-facts', now - DAY, { subject: { kind: 'agent', id: 'built-w-facts', name: 'Fact Finder', description: 'Answers questions from the web, with its sources.', members: [] } })
  entry(facts, 'user', { text: 'Fact Finder: I cannot check where it has its facts from.' }, now - DAY)
  entry(facts, 'builder', { text: `${KNOWN['agent-researcher'].change} Now the old and the new version get the same tasks. Fact Finder stays as it is until you say yes.` }, now - DAY)
  entry(facts, 'builder', doneTest('sources', true, now - DAY), now - DAY)
  entry(facts, 'builder', { text: 'Shall Fact Finder work like this from now on?' }, now - DAY)
  entry(facts, 'user', { text: 'Keep the new version' }, now - DAY)
  entry(facts, 'builder', { text: nextSteps({ ...facts, phase: 'keep' }, 'Keep the new version')[0].say }, now - DAY)
  const mail = make('w-mail', now - 5 * DAY, { idea: 1, subject: { kind: 'agent', id: 'built-w-mail', name: IDEAS[1].name, description: IDEAS[1].description, members: [] } })
  entry(mail, 'user', { text: 'I need an agent that answers customer mails.' }, now - 5 * DAY)
  entry(mail, 'builder', { text: IDEAS[1].question }, now - 5 * DAY)
  entry(mail, 'user', { text: 'It leaves money to me.' }, now - 5 * DAY)
  entry(mail, 'builder', { card: { type: 'created' } }, now - 5 * DAY)
  entry(mail, 'builder', doneTest('mail', false, now - 5 * DAY), now - 5 * DAY)
  entry(mail, 'builder', { text: 'I would leave it like this. Use it, and tell me here when something bothers you.' }, now - 5 * DAY)
  return [meeting, writer, team, facts, mail]
}

const createWorld = (seed) => { const now = Date.now(); return { form: FORM, seed, serial: 1, createdAt: now, touched: false, works: seed === 'first_time' ? [] : examples(now) } }
const world = () => {
  const seed = read(SEED_KEY) || ''
  if (!memory) {
    try { memory = JSON.parse(read(WORLD_KEY) || 'null') } catch { memory = null }
    if (memory && !memory.touched && Date.now() - memory.createdAt > RENEW_AFTER) memory = null
  }
  if (!memory || memory.form !== FORM || memory.seed !== seed) { memory = createWorld(seed); save() }
  return memory
}
const find = (id) => world().works.find((work) => work.id === id) ?? null

// ---- Test runs and their computers ----
const contentOf = (card) => (card.compare ? COMPARISONS : TESTS)[card.script]
const lastsOf = (card) => PREPARE + contentOf(card).runs.length * card.perRun
const testStateOf = (card, now) => (card.stoppedAt ? 'stopped' : !card.startedAt ? 'waiting' : now - card.startedAt >= lastsOf(card) ? 'done' : 'running')
const testCards = (item) => item.log.filter((line) => line.card?.type === 'test').map((line) => line.card)
const computersInUse = (now) => world().works.flatMap(testCards).filter((card) => testStateOf(card, now) === 'running').reduce((sum, card) => sum + (card.compare ? 2 : 1), 0)

/** Runs the steps whose time has come. */
const advance = (work, now) => {
  let changed = false
  for (;;) {
    const card = testCards(work).at(-1)
    if (card && testStateOf(card, now) === 'waiting') {
      if (computersInUse(now) + (card.compare ? 2 : 1) > COMPUTERS) return changed
      card.startedAt = now; changed = true
    }
    if (card && testStateOf(card, now) === 'running') return changed
    const step = work.queue[0]
    if (!step) return changed
    const dueAt = Math.max(work.nextAt, card?.startedAt && !card.stoppedAt ? card.startedAt + lastsOf(card) + (step.wait ?? 0) : 0)
    if (now < dueAt) return changed
    work.queue = work.queue.slice(1)
    if (step.say) entry(work, 'builder', { text: step.say, ask: Boolean(step.ask), even: Boolean(step.even), choices: step.choices ?? [] }, now)
    if (step.ask) work.phase = step.ask
    if (step.create) { work.subject = newSubject(work); entry(work, 'builder', { card: { type: 'created' } }, now) }
    if (step.test) entry(work, 'builder', { card: { type: 'test', ...step.test, names: step.test.names ?? null, startedAt: null, perRun: PER_RUN } }, now)
    work.nextAt = now + (work.queue[0]?.wait ?? 0)
    changed = true
  }
}

const present = (work, now) => {
  const last = work.log.at(-1)
  const card = testCards(work).at(-1)
  const testing = card ? testStateOf(card, now) : null
  const state = testing === 'waiting' ? 'waitsForComputer' : work.queue.length || testing === 'running' ? 'working' : work.stopped ? 'stopped' : last?.from === 'builder' && last.ask ? 'needsAnswer' : 'done'
  return {
    id: work.id, subject: work.subject, builder: work.builder, createdAt: work.createdAt, updatedAt: work.updatedAt, state, newKind: /\bteam\b/i.test(work.wish) ? 'team' : 'agent',
    // Choices are open only until the user answered, by a click or in words.
    log: work.log.map((line, index) => ({
      ...line, choices: index === work.log.length - 1 ? line.choices ?? [] : [],
      card: !line.card ? null : line.card.type === 'created' ? line.card : (() => {
        const content = contentOf(line.card)
        const shown = testStateOf(line.card, now)
        const total = content.runs.length
        const until = line.card.stoppedAt ?? now
        const done = shown === 'done' ? total : line.card.startedAt ? Math.min(total, Math.max(0, Math.floor((until - line.card.startedAt - PREPARE) / line.card.perRun))) : 0
        return {
          ...line.card, state: shown, done, total, untested: content.untested, verdict: content.verdict, why: content.why,
          models: MODELS[work.subject?.id] ?? [{ member: null, model: 'mock/gpt-prototype' }],
          runs: content.runs.map((run, at) => ({ ...run, index: at, state: at < done ? 'done' : shown === 'running' && at === done ? 'running' : shown === 'stopped' ? 'notRun' : 'next' })),
        }
      })(),
    })),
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

const workAbout = (target) => world().works.find((work) => work.subject?.id === target.id)
const busy = (work) => ['working', 'waitsForComputer', 'needsAnswer'].includes(present(work, Date.now()).state)
const HOW_GOOD = 'Find out how good it is'
const MAKE_BETTER = 'Make something better'

/** One sentence starts a piece of work: about an agent it names, else about a new one. */
export const startWithWords = (text, targets, builder = AGENT_BUILDER) => {
  const known = targets.find((target) => text.toLowerCase().includes(target.name.toLowerCase()))
  const before = known && workAbout(known)
  if (before) { answer(before.id, text); return before.id }
  const now = Date.now()
  const work = make(nextId(), now, known ? { subject: known, builder } : { wish: text, builder })
  touch()
  entry(work, 'user', { text }, now)
  if (known) enqueue(work, nextSteps(work, text), now)
  else { work.idea = IDEAS.findIndex((idea) => idea.match.test(text)); enqueue(work, [ask(knownOf(work).question, 'describe')], now) }
  world().works.push(work); save()
  return work.id
}
/** A click on an agent or team he has. */
export const startWithTarget = (target, builder = AGENT_BUILDER) => {
  const now = Date.now()
  const before = workAbout(target)
  if (before) {
    if (!busy(before)) { touch(); entry(before, 'builder', { text: 'Do you want to know how good it is now, or should something be better?', ask: true, even: true, choices: [HOW_GOOD, MAKE_BETTER] }, now); before.phase = 'bother'; before.stopped = false; save() }
    return before.id
  }
  const work = make(nextId(), now, { subject: target, builder })
  touch()
  entry(work, 'user', { text: `Let us work on ${target.name}.` }, now)
  const intro = KNOWN[target.id]?.intro
  enqueue(work, [{ ...ask(`${intro ? `${intro} ` : `I have read how ${target.name} works. `}Do you want to know how good it is, or should something be better?`, 'bother', [HOW_GOOD, MAKE_BETTER], 2200), even: true }], now)
  world().works.push(work); save()
  return work.id
}
export const answer = (id, text) => {
  const work = find(id)
  if (!work) return
  touch()
  const now = Date.now()
  work.stopped = false
  entry(work, 'user', { text }, now)
  const steps = nextSteps(work, text)
  work.phase = null
  enqueue(work, steps, now)
  save()
}
export const stopWork = (id) => {
  const work = find(id)
  if (!work) return
  touch()
  const now = Date.now()
  const card = testCards(work).at(-1)
  if (card && ['running', 'waiting'].includes(testStateOf(card, now))) card.stoppedAt = now
  Object.assign(work, { queue: [], stopped: true, phase: null })
  save()
}
export const deleteWork = (id) => { touch(); world().works = world().works.filter((work) => work.id !== id); save() }
/** The agents and teams created here: they are the user's own (REQ-005), also after their conversation was deleted. */
export const createdSubjects = () => (typeof localStorage === 'undefined' ? [] : world().works.map((work) => work.subject).filter((subject) => subject?.id.startsWith('built-')))
