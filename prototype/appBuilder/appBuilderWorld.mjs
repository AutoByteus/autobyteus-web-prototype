/**
 * autobyteus-1083 (design): the App Builder of this window's node, simulated, with the apps it built. Everything is invented.
 *
 * A piece of work is an ordinary conversation with one agent. As the package's agent does, it puts a new, empty app on the node at
 * once, proposes the parts, and after one yes hands them one after the other to a team; what the page shows of that is only the app's
 * line in the list, which it reads from the app's Project. Minutes and hours are seconds here.
 *
 * Starting state, no visible control: localStorage `autobyteus.prototype.appBuilder` =
 *   not set (six apps; the agent of one, Holiday Planner, has no model yet) | 'none' (no app, no conversation) | 'one' | 'many' (also one that can't be opened, one without a Project, one
 *   whose state can't be read) | 'setting_up' (the first app is being set up) | 'tools_missing' (Node.js and git are missing).
 * What was done is kept in `autobyteus.prototype.appBuilderWorld`; an example world nobody touched starts anew after some minutes.
 */
import * as EN from './appBuilderScripts.mjs'
import * as ZH from './appBuilderScripts.zh.mjs'

const SEED_KEY = 'autobyteus.prototype.appBuilder'
const WORLD_KEY = 'autobyteus.prototype.appBuilderWorld'
const FORM = 8
const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR
const RENEW_AFTER = 5 * MINUTE
/** How long the team takes for one part here; the examples' longer, so that it is seen. */
const PART = 14_000
const SLOW_PART = 10 * MINUTE
const FOLDER = '/Users/sample/AutoByteus-Apps'

export const APP_BUILDER = { kind: 'agent', id: 'app-builder', name: 'App Builder' }
export const appPageOf = (appId) => `/applications/${appId}`

let language = 'en'
const scripts = () => (language === 'zh' ? ZH : EN)
const T = () => scripts().TEXT
const read = (key) => { try { return globalThis.localStorage?.getItem(key) ?? null } catch { return null } }
const save = () => { try { globalThis.localStorage?.setItem(WORLD_KEY, JSON.stringify(memory)) } catch { /* this page only */ } }

// ---- The conversations ----
let memory = null
const entry = (work, from, part, at = Date.now()) => { work.lines += 1; work.log.push({ id: `${work.id}-${work.lines}`, from, at, part }) }
const say = (work, text, at) => entry(work, 'builder', { type: 'text', text }, at)
const hear = (work, text, at, files = []) => { entry(work, 'user', { type: 'text', text }, at); work.log.at(-1).files = files }
const command = (text, output, status = 'success') => ({ type: 'command', name: 'run_bash', arguments: { command: text }, status, result: output })
const tool = (name, args, result) => ({ type: 'tool', name, arguments: args, result })
const make = (id, at, more = {}) => ({ id, target: null, sentence: '', appId: null, plan: null, phase: null, stopped: false, chat: null, createdAt: at, lines: 0, log: [], queue: [], nextAt: 0, builder: null, model: null, ...more })
const enqueue = (work, steps, now = Date.now()) => { work.queue = steps; work.nextAt = now + (steps[0]?.wait ?? 0) }
const button = (app) => `[${T().open(app.name)}](${appPageOf(app.id)})`
/** The team the App Builder gives the parts to: one run of it per part, as the product starts a new one for every Task. */
export const TEAM = { address: '/software_engineering_team', id: 'software-engineering-team', members: ['solution_designer', 'implementation_engineer', 'code_reviewer'] }
const teamRunIdOf = (work, at) => `app-team-${work.id}-${at + 1}`
/** Who is at work (the designer plans, the engineer builds, the reviewer tries it out): the share of the part's time each begins at. */
const BEGINS = [0, 0.3, 0.75]
/** `phase` holds it where it stands: in the examples, and while the team is stopped. */
const giveTo = (work, app, at, when, more = {}) => { app.tasks[at].team = { runId: teamRunIdOf(work, at), by: work.id, startedAt: when, phase: null, text: '', said: [], ...more } }
const phaseOf = (task, now) => (task.state === 'done' ? 3 : task.team.phase ?? BEGINS.findLastIndex((begin) => now - task.team.startedAt >= begin * PART))
const thereText = (app) => `${T().there(app.name)}\n\n${button(app)}`

const appOf = (id) => world().apps.find((app) => app.id === id) ?? null
/** The part at work, or the next one that was agreed. */
const taskOf = (app) => app.tasks.find((task) => task.state === 'doing') ?? app.tasks.find((task) => task.state === 'todo') ?? null
/** The conversation that handed out the open parts, as long as it exists: only it can wake their team. */
const ownerOf = (app) => (app && taskOf(app) ? world().works.find((work) => work.id === app.by) ?? null : null)
/** A team works on the part at hand (or the App Builder puts it into the app and hands out the next one). */
const teamAtWork = (app) => Boolean(ownerOf(app)?.queue.some((step) => step.team))

// A step: { wait, team?, quiet?, say? | do? | act? }. `team`: it belongs to the part a team builds. While a `quiet` one waits, the team
// works and the App Builder itself does not.
const setUpSteps = (work) => [
  { wait: 1200, say: T().settingUp },
  { wait: 900, do: command('node --version && npm --version && git --version', 'v24.11.0\n11.6.1\ngit version 2.51.0') },
  { wait: 1500, do: command('node scripts/create-app.mjs --folder ~/AutoByteus-Apps', 'Created the app from the template.') },
  { wait: 9000, do: command('npm install', 'added 212 packages in 41s') },
  { wait: 7000, do: command('npm run install:app', 'Built. Installed on this node.') },
  { wait: 500, act: 'appThere' },
]
const agreeStep = (work, wait = 1800) => ({ wait, act: 'propose' })
const buildSteps = (at) => [
  { wait: PART, team: true, quiet: true, act: 'partDone', at },
  { wait: 1500, team: true, do: command('npm run install:app', 'Built. Installed on this node.') },
  { wait: 500, team: true, act: 'partIn', at },
]
const nameFrom = (wish) => {
  if (language === 'zh') return wish.replace(/^\s*(请|帮)?(我)?(们)?(想要|需要|想|要|做|建)*\s*(一个|个)?/, '').replace(/的?应用.*$/, '').replace(/[，。,.!！?？：:].*$/, '').slice(0, 8) || '我的应用'
  const after = /\b(?:that|which|for|to)\s+(.+)$/i.exec(wish)?.[1] ?? wish
  const words = after.replace(/[^\p{L}\p{N}\s-]/gu, '').split(/\s+/).filter((word) => word && !/^(an?|the|my|our|me|us|new|app|i|want|need|can|and|of|with|from|for|in|on|to|please|every|is|are|it|this|that|do|paper|today)$/i.test(word))
  const picked = (words.length > 2 ? words.slice(1) : words).slice(0, 2)
  return picked.map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') || 'My App'
}
const idOf = (name) => {
  const base = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'my-app'
  let id = base
  for (let at = 2; world().apps.some((app) => app.id === id); at += 1) id = `${base}-${at}`
  return id
}

const ACTS = {
  appThere(work, step, now) {
    const idea = scripts().IDEAS.find((candidate) => candidate.match.test(work.sentence))
    const name = idea?.name ?? nameFrom(work.sentence)
    const app = { id: idea?.id ?? idOf(name), name, description: work.sentence, tasks: [], project: false, by: null }
    if (world().apps.some((other) => other.id === app.id)) app.id = idOf(app.id)
    world().apps.push(app)
    Object.assign(work, { appId: app.id, plan: idea?.parts ?? T().generic, phase: 'agree' })
    say(work, `${thereText(app)}\n\n${T().plan(work.plan)}`, now)
  },
  propose(work, step, now) { work.phase = 'agree'; say(work, work.plan.length > 1 ? T().plan(work.plan) : T().planOne(work.plan[0]), now) },
  start(work, step, now) {
    const app = appOf(work.appId)
    if (!app) return
    if (!app.project) entry(work, 'builder', tool('create_project', { name: app.name, folder: `${FOLDER}/${app.id}/app` }, `Created the Project ${app.name}.`), now)
    // What was agreed before comes first: its team goes on, or is woken.
    const before = taskOf(app)
    const building = teamAtWork(app)
    app.project = true
    app.tasks.push(...work.plan.map((part) => ({ title: part.title, text: part.text, state: 'todo', page: part.page ?? [[T().nothingYet, '']] })))
    for (const part of work.plan) entry(work, 'builder', tool('create_project_task', { title: part.title, description: part.text }, `Created the Task ${part.title}.`), now)
    const [{ title }] = work.plan
    work.plan = null
    if (building) return say(work, T().after(title, before.title), now)
    const at = app.tasks.indexOf(taskOf(app))
    run(work, app, at, now)
    say(work, before ? T().goOnFirst(before.title, title) : T().started(title), now)
    work.queue.push(...buildSteps(at))
  },
  partDone(work, step, now) { const app = appOf(work.appId); if (app?.tasks[step.at]) Object.assign(app.tasks[step.at], { state: 'done', doneAt: now }) },
  partIn(work, step, now) {
    const app = appOf(work.appId)
    if (!app) return
    const next = app.tasks[step.at + 1]
    if (!next) return say(work, `${T().ready(app.tasks.length > 1)}\n\n${button(app)}\n\n${T().use}`, now)
    run(work, app, step.at + 1, now)
    say(work, T().partIn(app.tasks[step.at].title, next.title), now)
    work.queue.push(...buildSteps(step.at + 1))
  },
  goOn(work, step, now) {
    const app = appOf(work.appId)
    const at = app.tasks.indexOf(taskOf(app))
    run(work, app, at, now)
    say(work, T().goOn(app.tasks[at].title), now)
    work.queue.push(...buildSteps(at))
  },
  repaired(work, step, now) { const app = appOf(work.appId); app.refused = false; say(work, `${T().repaired}\n\n${button(app)}`, now) },
}
const run = (work, app, at, now) => {
  const task = app.tasks[at]
  app.by = work.id
  task.state = 'doing'
  // Its team is there already, stopped: a message wakes it.
  if (task.team?.by === work.id) {
    wake(task, now)
    task.team.woken = [...(task.team.woken ?? []), now]
    return entry(work, 'builder', tool('send_message_to', { target_agent_run_id: `${task.team.runId}.${TEAM.members[0]}`, content: TEAM_TEXT().goOn }, 'The message was delivered.'), now)
  }
  giveTo(work, app, at, now, { text: task.text ?? '' })
  entry(work, 'builder', tool('delegate_task', { recipient_address: '/software_engineering_team', task: app.tasks[at].title }, 'The team has started.'), now)
}

const TEAM_TEXT = () => scripts().TEAM
/** When something of a part happened: a share of its time; what was there before a stop keeps its time. */
const timeOf = (task, share, now = Date.now()) => task.team.times?.[share] ?? task.team.startedAt + Math.max(1, (task.doneAt ?? now) - task.team.startedAt) * share
const wake = (task, now) => { const at = phaseOf(task, now); Object.assign(task.team, { times: Object.fromEntries(BEGINS.slice(0, at + 1).map((share) => [share, timeOf(task, share, now)])), phase: null, held: false, startedAt: now - BEGINS[at] * PART - 1 }) }
/** His Stop of the team, or a word of his to a member of a stopped one. */
const teamOf = (runId) => { for (const app of world().apps) for (const [at, task] of app.tasks.entries()) if (task.team && (task.team.runId === runId || runId.startsWith(`${task.team.runId}.`))) return { app, at, task, work: world().works.find((work) => work.id === task.team.by) ?? null }; return null }

const nextSteps = (work, text) => {
  const { match } = T()
  const app = appOf(work.appId)
  const plan = (...parts) => { work.plan = parts; return [agreeStep(work)] }
  if (work.phase === 'tools') return [{ wait: 1500, do: command('node --version && git --version', 'command not found: node', 'error') }, { wait: 900, say: T().toolsStill }]
  if (!app) return setUpSteps(work)
  if (work.phase === 'agree' && match.no.test(text)) { work.phase = null; return [{ wait: 1200, say: T().noPlan }] }
  if (work.phase === 'agree' && match.yes.test(text)) { work.phase = null; return [{ wait: 1500, act: 'start' }] }
  const task = taskOf(app)
  const building = teamAtWork(app)
  const goOn = match.goOn.test(text) || (work.phase === 'paused' && match.yes.test(text))
  if (work.phase === 'paused') work.phase = null
  if (goOn && task && !building) return [{ wait: 1800, act: 'goOn' }]
  if (goOn || match.going.test(text)) {
    if (task && !building) work.phase = 'paused'
    return [{ wait: 1500, say: !task ? T().notBuilding : building ? T().going(task.title, app.tasks.filter((entry) => entry.state === 'done').length, app.tasks.length) : T().paused(task.title) }]
  }
  if (app.refused && match.repair.test(text)) return [{ wait: 1800, do: command('npm run install:app', 'Built. Installed on this node.') }, { wait: 1500, act: 'repaired' }]
  if (match.thanks.test(text)) return [{ wait: 1000, say: T().welcome }]
  if (match.next.test(text)) { work.plan = [T().nextPart]; work.phase = 'agree'; return [{ wait: 2000, say: T().next(app.name) }] }
  if (match.simpler.test(text)) return plan(T().simpler)
  if (match.broken.test(text)) return plan(T().fixed)
  const words = text.split(/[:：]/).pop().trim()
  const title = words && words.length < 60 ? words.replace(/[.。]$/, '').replace(/^(an?|the)\s+/i, '').replace(/^./, (letter) => letter.toUpperCase()) : T().changeTitle
  return plan({ title, text: T().changeText })
}
/** What the team builds goes on when he writes in between, or stops the App Builder. */
const teamSteps = (work, now) => work.queue.filter((step) => step.team).map((step) => (step === work.queue[0] ? { ...step, wait: Math.max(1000, work.nextAt - now) } : step))
const react = (work, text, now = Date.now()) => {
  const left = teamSteps(work, now)
  enqueue(work, [...nextSteps(work, text), ...left], now)
}

const advance = (work, now) => {
  let changed = false
  while (work.queue.length && now >= work.nextAt) {
    const [step, ...others] = work.queue
    work.queue = others
    const at = work.nextAt
    if (step.say) say(work, step.say, at)
    if (step.do) entry(work, 'builder', step.do, at)
    if (step.act) ACTS[step.act](work, step, at)
    work.nextAt = at + (work.queue[0]?.wait ?? 0)
    changed = true
  }
  return changed
}

// ---- The examples ----
const exampleApp = (id, done = Infinity, more = {}) => {
  const { name, description, tasks } = scripts().APPS[id]
  return { id, name, description, tasks: tasks.map((title, at) => ({ title, state: at < done ? 'done' : 'todo' })), project: true, by: null, ...more }
}
const finished = (id, app, sentence, parts, at) => {
  const work = make(id, at, { sentence, appId: app.id })
  hear(work, sentence, at)
  say(work, T().settingUp, at)
  say(work, `${thereText(app)}\n\n${T().plan(parts)}`, at + 2 * MINUTE)
  hear(work, scripts().EXAMPLES.yes, at + 4 * MINUTE)
  const give = (part, when) => { const task = app.tasks[parts.indexOf(part)]; giveTo(work, app, parts.indexOf(part), when, { text: part.text }); task.doneAt = when + 33 * MINUTE; entry(work, 'builder', tool('delegate_task', { recipient_address: '/software_engineering_team', task: part.title }, 'The team has started.'), when) }
  const put = (when) => entry(work, 'builder', command('npm run install:app', 'Built. Installed on this node.'), when)
  give(parts[0], at + 5 * MINUTE)
  say(work, T().started(parts[0].title), at + 5 * MINUTE)
  parts.slice(1).forEach((part, index) => { const when = at + (index + 1) * 40 * MINUTE; put(when); give(part, when); say(work, T().partIn(parts[index].title, part.title), when) })
  put(at + parts.length * 40 * MINUTE)
  say(work, `${T().ready(true)}\n\n${button(app)}\n\n${T().use}`, at + parts.length * 40 * MINUTE)
  return work
}
const createWorld = (seed) => {
  const now = Date.now()
  const words = scripts().EXAMPLES
  const next = { form: FORM, seed, language, createdAt: now, touched: false, serial: 1, apps: [], works: [] }
  memory = next
  if (seed === 'none') return next
  if (seed === 'setting_up' || seed === 'tools_missing') {
    const sentence = seed === 'setting_up' ? words.reading : words.plants
    const work = make('a-first', now - 20_000, { sentence })
    hear(work, sentence, now - 20_000)
    if (seed === 'setting_up') {
      const [first, versions, created, ...others] = setUpSteps(work)
      say(work, first.say, now - 18_000)
      entry(work, 'builder', versions.do, now - 17_000)
      entry(work, 'builder', created.do, now - 15_000)
      enqueue(work, others.map((step, at) => (at ? step : { ...step, wait: 60_000 })), now)
    } else {
      entry(work, 'builder', command('node --version && git --version', 'command not found: node', 'error'), now - 15_000)
      say(work, T().tools, now - 14_000)
      work.phase = 'tools'
    }
    next.works.push(work)
    return next
  }
  const reading = exampleApp('reading-group', 1, { by: 'a-reading' })
  reading.tasks[1].state = 'doing'
  reading.tasks.forEach((task, at) => { task.text = words.readingParts[at]?.text })
  const talk = make('a-reading', now - 70 * MINUTE, { sentence: words.reading, appId: reading.id })
  giveTo(talk, reading, 0, now - 54 * MINUTE, { text: words.readingParts[0].text })
  reading.tasks[0].doneAt = now - 9 * MINUTE
  // The engineer builds, while the designer waits for an answer of his (prototype/user-requests/).
  giveTo(talk, reading, 1, now - 7 * MINUTE, { text: words.readingParts[1].text, phase: 1 })
  hear(talk, words.reading, now - 70 * MINUTE)
  say(talk, T().settingUp, now - 70 * MINUTE)
  for (const step of setUpSteps(talk)) if (step.do) entry(talk, 'builder', step.do, now - 69 * MINUTE)
  say(talk, `${thereText(reading)}\n\n${T().plan(words.readingParts)}`, now - 68 * MINUTE)
  hear(talk, words.yes, now - 55 * MINUTE)
  entry(talk, 'builder', tool('create_project', { name: reading.name, folder: `${FOLDER}/${reading.id}/app` }, `Created the Project ${reading.name}.`), now - 54 * MINUTE)
  entry(talk, 'builder', tool('delegate_task', { recipient_address: '/software_engineering_team', task: reading.tasks[0].title }, 'The team has started.'), now - 54 * MINUTE)
  say(talk, T().started(reading.tasks[0].title), now - 54 * MINUTE)
  entry(talk, 'builder', command('npm run install:app', 'Built. Installed on this node.'), now - 8 * MINUTE)
  entry(talk, 'builder', tool('delegate_task', { recipient_address: '/software_engineering_team', task: reading.tasks[1].title }, 'The team has started.'), now - 7 * MINUTE)
  say(talk, T().partIn(reading.tasks[0].title, reading.tasks[1].title), now - 7 * MINUTE)
  next.apps.push(reading)
  enqueue(talk, buildSteps(1).map((step, at) => (at ? step : { ...step, wait: SLOW_PART })), now)
  next.works.push(talk)
  if (seed === 'one') return next

  const vocabulary = exampleApp('vocabulary-trainer')
  const workshop = exampleApp('workshop-bookings', 2, { by: 'a-workshop' })
  workshop.tasks[2].state = 'doing'
  const recipes = exampleApp('family-recipes')
  // The conversation about the club's app was deleted while a part was open.
  next.apps.push(vocabulary, workshop, recipes, exampleApp('club-members', 2), exampleApp('holiday-planner'))
  next.works.push(finished('a-vocabulary', vocabulary, words.vocabulary, scripts().APPS['vocabulary-trainer'].tasks.map((title, at) => ({ title, text: IDEA_TEXTS(at) })), now - 6 * HOUR))
  const waiting = make('a-workshop', now - 26 * HOUR, { target: { id: workshop.id, name: workshop.name }, sentence: words.workshop, appId: workshop.id, stopped: true })
  giveTo(waiting, workshop, 2, now - 25 * HOUR, { text: words.workshopPart.text, phase: 1 })
  hear(waiting, `${workshop.name}${T().join}${words.workshop}`, now - 26 * HOUR)
  say(waiting, T().planOne(words.workshopPart), now - 26 * HOUR)
  hear(waiting, words.yes, now - 25 * HOUR)
  entry(waiting, 'builder', tool('delegate_task', { recipient_address: '/software_engineering_team', task: workshop.tasks[2].title }, 'The team has started.'), now - 25 * HOUR)
  say(waiting, T().started(workshop.tasks[2].title), now - 25 * HOUR)
  next.works.push(waiting, finished('a-recipes', recipes, words.recipes, words.recipesParts, now - 5 * DAY))
  if (seed === 'many') {
    for (const id of ['allotment-diary', 'choir-songbook', 'house-rules', 'pocket-money', 'tool-library', 'training-log']) next.apps.push(exampleApp(id))
    Object.assign(appIn(next, 'choir-songbook'), { refused: true })
    Object.assign(appIn(next, 'training-log'), { project: false, tasks: [] })
    Object.assign(appIn(next, 'pocket-money'), { unread: true })
  }
  return next
}
const IDEA_TEXTS = (at) => (language === 'zh'
  ? ['自己录入，或从一张列表里粘贴。', '一次十个，几分钟就好。', '答错的词第二天再考。'][at]
  : ['type them in, or paste them from a list.', 'ten at a time, in a few minutes.', 'what you got wrong is asked again the next day.'][at])
const appIn = (state, id) => state.apps.find((app) => app.id === id)

const world = () => {
  const seed = read(SEED_KEY) || ''
  if (!memory) {
    try { memory = JSON.parse(read(WORLD_KEY) || 'null') } catch { memory = null }
    // A chat of New chat lives as long as the window.
    if (memory) memory.works = memory.works.filter((work) => !work.chat)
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

// ---- What the page reads ----
const partOf = (line) => (line.part.type === 'text' ? line.part : { id: line.id, status: 'success', ...line.part })
const buildingOf = (work) => { const app = appOf(work.appId); return app?.by === work.id && teamAtWork(app) ? taskOf(app).title : null }
/** The teams this conversation gave a part to, each with what its members wrote to each other and to him; a part that is done closes its team. */
const teamsOf = (work) => world().apps.flatMap((app) => app.tasks.flatMap((task, index) => {
  if (task.team?.by !== work.id) return []
  const now = Date.now()
  const { runId, startedAt, text, said, woken = [], held = false } = task.team
  const phase = phaseOf(task, now)
  const atWork = task.state === 'doing' && teamAtWork(app)
  const end = task.doneAt ?? now
  const at = (share) => timeOf(task, share, now)
  const words = TEAM_TEXT()
  const id = (member) => `${runId}.${TEAM.members[member]}`
  /** Member 0 is the one the App Builder writes to; null is the App Builder. */
  const messages = [
    { from: null, to: 0, text: words.handed(task.title, text), at: at(0) },
    ...(phase > 0 ? [{ from: 0, to: 1, text: words.planned(task.title, text), at: at(0.3) }] : []),
    ...(phase > 1 ? [{ from: 1, to: 2, text: words.built, at: at(0.75) }] : []),
    ...(phase > 2 ? [{ from: 2, to: 0, text: words.checked, at: at(0.96) }, { from: 0, to: null, text: words.done(task.title), at: end }] : []),
    ...woken.map((when) => ({ from: null, to: 0, text: words.goOn, at: when })),
  ].sort((a, b) => a.at - b.at).map((message, number) => ({ ...message, id: `${runId}-message-${number + 1}` }))
  const own = [
    [{ text: words.planning, at: at(0) + 1 }, ...(phase > 0 ? [{ text: words.gavePlan, at: at(0.3) + 1 }] : []), ...(phase > 2 ? [{ text: words.told, at: end + 1 }] : [])],
    phase > 0 ? [{ text: words.building(task.title), at: at(0.3) + 2 }, ...(phase > 1 ? [{ text: words.gaveWork, at: at(0.75) + 1 }] : [])] : [],
    phase > 1 ? [{ text: words.checking, at: at(0.75) + 2 }, ...(phase > 2 ? [{ text: words.works, at: at(0.96) + 1 }] : [])] : [],
  ]
  const members = TEAM.members.map((name, member) => {
    const heard = said.filter((line) => line.member === name)
    const answers = heard.some((line) => line.from === 'member' && line.at > now)
    return {
      name, agentRunId: id(member), status: !atWork ? (held && member <= phase ? 'idle' : 'offline') : answers || member === phase ? 'running' : member < phase ? 'idle' : 'offline',
      log: [
        ...messages.filter((message) => message.to === member).map((message) => ({ kind: 'received', id: message.id, sender: message.from, text: message.text, at: message.at })),
        ...own[member].map((line, number) => ({ kind: 'wrote', id: `${id(member)}-${number}`, ...line })),
        ...heard.filter((line) => line.at <= now).map((line) => ({ kind: line.from === 'user' ? 'user' : 'wrote', id: line.id, text: line.text, files: line.files, at: line.at })),
      ].sort((a, b) => a.at - b.at),
    }
  })
  return [{ runId, appId: app.id, appName: app.name, part: index + 1, title: task.title, text, startedAt, done: task.state === 'done', atWork, held: !atWork && held, phase, members, messages }]
})).sort((a, b) => a.startedAt - b.startedAt)
const viewOf = (work) => ({
  id: work.id, chat: work.chat, target: work.target, sentence: work.sentence, builder: work.builder, model: work.model, createdAt: work.createdAt, lastAt: work.log.at(-1)?.at ?? work.createdAt, offline: work.stopped,
  /** The App Builder itself writes or runs something. */
  writing: Boolean(work.queue.length && !work.queue[0].quiet),
  /** It, or the team it gave a part to. */
  working: work.queue.length > 0,
  /** The part its team builds. */
  building: buildingOf(work),
  teams: teamsOf(work),
  log: work.log.map((line) => ({ id: line.id, from: line.from, at: line.at, files: line.files ?? [], part: partOf(line) })),
})
export const listWorks = () => {
  const now = Date.now()
  let changed = false
  for (const work of world().works) changed = advance(work, now) || changed
  if (changed) save()
  return world().works.map(viewOf).sort((a, b) => b.lastAt - a.lastAt)
}
/** The state of an app, from its Project: whether a part is open, and whether its team is at work. */
export const listApps = () => world().apps.map((app) => {
  const { id, name, description, project, tasks, refused, unread } = app
  const task = taskOf(app)
  const state = unread ? null : teamAtWork(app) ? 'building' : refused ? 'refused' : task ? 'stopped' : project && tasks.length ? 'ready' : 'new'
  return { id, name, description, state, task: task?.title ?? null, openWork: ownerOf(app)?.id ?? null, parts: tasks.filter((entry) => entry.state === 'done').length }
})
/** For the node's list of applications and their pages (prototype/applications/). */
export const builtPackages = () => world().apps.filter((app) => !app.refused).map(({ id, name, description }) => ({ kind: 'LOCAL_PATH', packageId: `folder-${id}`, name, sourceSummary: `${FOLDER}/${id}/app/dist`, apps: null, appId: id, description }))
export const isBuiltApp = (id) => world().apps.some((app) => app.id === id)
/** An app shows the parts that are in it; before the first one it is the template's example. */
export const builtPage = (id) => {
  const app = appOf(id)
  if (!app) return null
  const done = (at) => app.tasks[at]?.state === 'done'
  const sections = [
    ...(app.tasks.length ? scripts().APPS[id]?.page ?? [] : []).filter((section) => done(section.from ?? 0)),
    ...app.tasks.filter((task) => task.state === 'done' && task.page?.length).map((task) => ({ title: task.title, rows: task.page })),
  ]
  const { text, ...starter } = T().starter
  return { title: app.name, sections, starter: app.tasks.some((task) => task.state === 'done') ? null : { ...starter, text: text('{topic}') } }
}

// ---- What he does ----
const touch = () => { world().touched = true; save() }
export const startWork = (target, text, { builder = null, model = null, files = [], chat = null } = {}) => {
  const state = world()
  const id = `a${state.serial}-${Date.now().toString(36)}`
  state.serial += 1
  const work = make(id, Date.now(), { target, sentence: text, appId: target?.id ?? null, builder, model, chat })
  if (chat) state.works = state.works.filter((other) => other.chat !== chat)
  state.works.unshift(work)
  const message = target ? `${target.name}${T().join}${text}` : text
  hear(work, message, Date.now(), files)
  react(work, text)
  touch()
  return id
}
export const answer = (id, text, files = []) => {
  const work = world().works.find((entry) => entry.id === id)
  if (!work) return
  work.stopped = false
  hear(work, text, Date.now(), files)
  react(work, text)
  touch()
}
/** A conversation from before AutoByteus was closed is there again once he writes to a member of its team. */
export const restoreWork = (id) => { const work = world().works.find((entry) => entry.id === id); if (work?.stopped) { work.stopped = false; touch() } }
/** His Stop ends what the App Builder itself does; the team has its own. */
export const stopWork = (id) => {
  const work = world().works.find((entry) => entry.id === id)
  if (!work) return
  enqueue(work, teamSteps(work, Date.now()))
  touch()
}
/** His Stop of the team (the red square of its row): the part stays open, and its team stays with it. `held`: he only ended what a member was doing (the red button of its field); the team is still there. */
export const stopTeam = (runId, held = false) => {
  const found = teamOf(runId)
  if (!found?.work || found.task.state !== 'doing') return false
  Object.assign(found.task.team, { phase: phaseOf(found.task, Date.now()), held })
  const left = found.work.queue.filter((step) => !step.team)
  if (found.work.queue[0]?.team) enqueue(found.work, left)
  else found.work.queue = left
  touch()
  return true
}
/** A stopped team goes on because one of its members got a message. */
export const wakeTeam = (runId) => {
  const found = teamOf(runId)
  if (!found?.work || found.task.state !== 'doing' || teamAtWork(found.app)) return
  const { work, app, at, task } = found
  const now = Date.now()
  wake(task, now)
  app.by = work.id
  work.stopped = false
  if (work.queue.length) work.queue.push(...buildSteps(at))
  else enqueue(work, buildSteps(at), now)
  touch()
}
/** A word of his to one member. */
export const tellMember = (agentRunId, text, files = []) => {
  const found = teamOf(agentRunId)
  if (!found) return
  const member = agentRunId.split('.').pop()
  const now = Date.now()
  found.task.team.said.push({ id: `${agentRunId}-said-${now}`, member, from: 'user', text, files, at: now }, { id: `${agentRunId}-answer-${now}`, member, from: 'member', text: TEAM_TEXT().noted, at: now + 2500 })
  wakeTeam(agentRunId)
  touch()
}
/** The Projects of his apps with their Tasks, as the node has them. */
export const appProjects = () => world().apps.filter((app) => app.project && app.tasks.length).map((app) => ({ id: app.id, name: app.name, description: app.description, folder: `${FOLDER}/${app.id}/app`,
  tasks: app.tasks.map((task, at) => ({ id: `app-task-${app.id}-${at + 1}`, title: task.title, text: task.team?.text || task.text || task.title, state: task.state, teamRunId: task.team?.runId ?? null, work: task.team?.by ?? null, atWork: task.state === 'doing' && teamAtWork(app) })) }))
export const deleteWork = (id) => {
  const state = world()
  state.works = state.works.filter((entry) => entry.id !== id)
  touch()
}
export const removeApp = (packageId) => { const state = world(); state.apps = state.apps.filter((app) => `folder-${app.id}` !== packageId); touch() }
