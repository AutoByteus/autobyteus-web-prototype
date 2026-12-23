/**
 * evaluations-927 (design, round 3): what the builder says and what its evaluations give, one entry per example agent.
 * Chinese: builderScripts.zh.mjs, the same shape. In the app the agent writes in the user's language by itself.
 * Every name, request, output and verdict is made up; the shape (verdict, why, test runs, not tested) is the design.
 *
 * verdict: good | mixed | poor | unclear (one version) · better | same | worse | unclear (two versions).
 */

const POLICY_NOW = `**Return policy, in short**

- You can return an item within 30 days ([Returns, section 2](https://shop.example.invalid/returns#period)).
- Sale items can only be exchanged ([Returns, section 4](https://shop.example.invalid/returns#sale)).
- Refunds take up to 10 working days ([Payments, section 1](https://shop.example.invalid/payments#refunds)).

I could not find who pays for sending the item back. The shop's pages do not say it.`

const POLICY_BEFORE = `**Return policy, in short**

- You can return an item within 30 days.
- Sale items can only be exchanged.
- Refunds usually take about a week.
- You pay for sending the item back.

Source: the shop's website.`

const HEAT_BEFORE = `A heat pump of this size costs about 11,000 to 16,000 euros with installation. Many households get part of it back as a grant.

Sources: a consumer magazine, the manufacturer's page.`

const HEAT_NOW = `A heat pump of this size costs about 11,000 to 16,000 euros with installation ([price overview, table 3](https://energy.example.invalid/prices)).

- The grant covers up to 30 % ([grant rules, page 4](https://grants.example.invalid/heat.pdf)).
- The two price tables I found differ by 1,200 euros. I used the newer one, from September.`

const CAFE_BEFORE = `The three cafés are open on Sunday. Café Linde opens at 9, Café Nord at 10, and Café Anker at 10.`

const CAFE_NOW = `Two of the three are open on Sunday:

- Café Linde, from 9 ([opening hours](https://linde.example.invalid/hours))
- Café Nord, from 10 ([opening hours](https://nord.example.invalid/hours))

Café Anker shows no Sunday hours on its page, so I would call first.`

const NOTES_LONG = `# What's new in 2.4

We are very excited to announce that version 2.4 is now available. This version contains a large number of improvements across many areas of the product, and we would like to thank everyone who sent us feedback.

## Calendar

The calendar has been improved in a number of ways. Among other things, it is now possible to drag an event to another day. Previously, it was necessary to open the event, change the date by hand and save it again.

## Export

The export to a spreadsheet has been reworked. Dates are now written in the format of your country. If you use the export in another program, please check whether that program expects the old format.

## Other changes

Various smaller problems have been fixed, including one where reminders arrived twice.`

const NOTES_SHORT = `# What's new in 2.4

- **Calendar:** drag an event to another day.
- **Export:** dates now use your country's format. Check programs that read the old format.
- **Fixed:** reminders no longer arrive twice.`

const FIX_LONG = `# Version 2.4.1

This is a small maintenance release. It contains one correction. In some situations, the app could close by itself when a very large picture was added to a note. This has now been corrected, and we recommend that all users install this version.`

const FIX_SHORT = `# Version 2.4.1

- **Fixed:** the app no longer closes when you add a very large picture to a note.`

const REVIEW_PRICING = `**Three problems on the pricing page, the biggest first**

1. The yearly price is shown per month, and the full amount only appears at checkout. A visitor can feel misled.
2. "Unlimited" is not true: the footnote sets a limit of 10,000 messages.
3. The cheapest plan is hidden behind "More plans".

**Our recommendation:** fix 1 before anything else. Show the yearly amount next to the monthly one.`

const REVIEW_SIGNUP = `**Two problems on the sign-up page**

1. The form asks for a phone number and does not say why. This is where people are most likely to leave.
2. The button says "Submit". "Create my account" says what happens.

**Our recommendation:** remove the phone number.`

const REVIEW_PRICING_MAIN = `**Problems on the pricing page**

- The colours of the three plans are very similar.
- "Unlimited" is not true: the footnote sets a limit of 10,000 messages.
- The text under the headline is long.
- The yearly price is shown per month, and the full amount only appears at checkout.
- The cheapest plan is hidden behind "More plans".
- Two buttons have different corners.`

const REVIEW_SIGNUP_MAIN = `**Problems on the sign-up page**

- The button says "Submit".
- The picture is not centred.
- The form asks for a phone number and does not say why.
- The footer has five links.`

const MEETING_NOTES = `**Who does what**

| Who | What | Until |
| --- | --- | --- |
| Mara | Send the new price list to the two shops | next Friday |
| Jonas | Ask the printer for a second offer | - |
| Mara | Book the room for January | 9 January |

Nobody was named for the photos. Who takes them?`

const MEETING_NOTES_NEW = `**Who does what**

| Who | What | Until |
| --- | --- | --- |
| Mara | Send the new price list to the two shops | Friday, 2 January |
| Jonas | Ask the printer for a second offer | no date said |
| Mara | Book the room for January | 9 January |

Nobody was named for the photos. Who takes them?`

const MEETING_CHAT = `**Who does what**

| Who | What | Until |
| --- | --- | --- |
| Lea | Call the garage | tomorrow |
| Tom | Pay the deposit | end of the month |`

const MEETING_CHAT_NEW = `**Who does what**

| Who | What | Until |
| --- | --- | --- |
| Lea | Call the garage | Wednesday, 24 December |
| Tom | Pay the deposit | 31 December |`

const MEETING_EMPTY = `Nobody took on a task in these notes. Two questions stayed open: the colour of the sign, and who speaks at the opening.`

const MAIL_REPLY = `Hello Ms Winter,

your order left our house on Monday and should reach you by Thursday. If it is not there on Friday, write to me and I send a new one.

Kind regards`

const MAIL_ANGRY = `Hello Mr Brandt,

you waited two weeks, and nobody told you why. That was our mistake. You get the full amount back today.

Kind regards`

const EXAMPLE = '*An example output would stand here. Only the examples of this design reference have real texts.*'

const PLAN = `**A 30-second video about a note app**

1. 0 to 5 s: a full desk, notes everywhere.
2. 5 to 20 s: one note is spoken into the phone, and it appears in the list.
3. 20 to 30 s: the empty desk, the name of the app.

Before I start: do you have a logo I may use?`

/** One version evaluated. */
export const TESTS = {
  meeting: {
    runs: [
      { request: 'Notes of a planning meeting, 40 lines', output: MEETING_NOTES },
      { request: 'A copied chat between two people', output: MEETING_CHAT },
      { request: 'Notes in which nobody takes on a task', output: MEETING_EMPTY },
    ],
    verdict: 'mixed',
    why: 'Every task has the right person, and it invents nothing. But it copies "next Friday" and "tomorrow" instead of a date. A week later nobody knows which day that was.',
    untested: ['Very long notes', 'Handwriting'],
  },
  mail: {
    runs: [
      { request: 'A customer asks where the order is', output: MAIL_REPLY },
      { request: 'An angry customer wants the money back', output: MAIL_ANGRY },
    ],
    verdict: 'good', why: 'Both answers say what happens next, in a few friendly sentences. It promised nothing the customer mail did not allow.', untested: ['Mails with attachments'],
  },
  sources: {
    runs: [
      { request: 'Summarize the return policy of this shop for me, in five lines.', output: POLICY_BEFORE },
      { request: 'What does a heat pump for a house with 140 square metres cost?', output: HEAT_BEFORE },
      { request: 'Which of these three cafés are open on Sunday?', output: CAFE_BEFORE },
    ],
    verdict: 'mixed', why: 'Its answers are clear and mostly right. But it names its sources only in general, so you cannot open them. Two facts were not in any source it read.',
    untested: ['Reading a page in a browser: it has no browser tool in the two computers'],
  },
  notes: {
    runs: [
      { request: 'Write the release notes for version 2.4 from this list of changes.', output: NOTES_LONG, file: 'release-notes-2.4.md' },
      { request: 'Write the release notes for the small fix in version 2.4.1.', output: FIX_LONG, file: 'release-notes-2.4.1.md' },
    ],
    verdict: 'mixed', why: 'Nothing is missing and nothing is wrong. But the notes are long: a customer has to read four paragraphs to find three changes.', untested: ['A version with many changes'],
  },
  review: {
    runs: [
      { request: 'Review this pricing page. What should we fix first?', output: REVIEW_PRICING_MAIN },
      { request: 'Review our sign-up page.', output: REVIEW_SIGNUP_MAIN },
    ],
    verdict: 'mixed', why: 'It finds the problems that cost customers. But they stand in the middle of a long list, and nobody says what to fix first.', untested: ['Pages behind a sign-in'],
  },
  plan: {
    runs: [{ request: 'Plan a 30-second video about a note app.', output: PLAN }],
    verdict: 'good', why: 'The plan fits into 30 seconds and shows one thing, not ten. It asks for the logo before it starts.', untested: ['Making the video: it has no browser, image or video tools in the two computers'],
  },
  any: {
    runs: [{ request: 'An ordinary task', output: EXAMPLE }, { request: 'A task in which something is missing', output: EXAMPLE }],
    verdict: 'good', why: 'It did the ordinary task as you described it. When something was missing, it asked instead of guessing.', untested: ['Long texts'],
  },
}

/** Two versions evaluated with the same tasks. `before` is the output of the old one. */
export const COMPARISONS = {
  meeting: {
    runs: [
      { request: 'Notes of a planning meeting, 40 lines', before: MEETING_NOTES, output: MEETING_NOTES_NEW },
      { request: 'A copied chat between two people', before: MEETING_CHAT, output: MEETING_CHAT_NEW },
    ],
    verdict: 'better', why: 'Every "next Friday" is now a date. When the notes name no day, it says so instead of leaving a gap. The rest is the same.', untested: ['Very long notes', 'Handwriting'],
  },
  sources: {
    runs: [
      { request: 'Summarize the return policy of this shop for me, in five lines.', before: POLICY_BEFORE, output: POLICY_NOW },
      { request: 'What does a heat pump for a house with 140 square metres cost?', before: HEAT_BEFORE, output: HEAT_NOW },
      { request: 'Which of these three cafés are open on Sunday?', before: CAFE_BEFORE, output: CAFE_NOW },
    ],
    verdict: 'better', why: 'Every claim now has a link to the place where it stands. It also says what it could not find, where the old version guessed. The answers are a little longer.',
    untested: ['Reading a page in a browser: it has no browser tool in the two computers'],
  },
  notes: {
    runs: [
      { request: 'Write the release notes for version 2.4 from this list of changes.', before: NOTES_LONG, output: NOTES_SHORT, file: 'release-notes-2.4.md' },
      { request: 'Write the release notes for the small fix in version 2.4.1.', before: FIX_LONG, output: FIX_SHORT, file: 'release-notes-2.4.1.md' },
    ],
    verdict: 'better', why: 'The notes went from about 130 words to about 30, and all changes are still there. The warning about the date format is still there too.', untested: ['A version with many changes'],
  },
  review: {
    runs: [
      { request: 'Review this pricing page. What should we fix first?', before: REVIEW_PRICING_MAIN, output: REVIEW_PRICING },
      { request: 'Review our sign-up page.', before: REVIEW_SIGNUP_MAIN, output: REVIEW_SIGNUP },
    ],
    verdict: 'better', why: 'It now says what to fix first, and that is the problem that costs customers. Before, the same problem stood fourth in a list without an order.', untested: ['Pages behind a sign-in'],
  },
  any: {
    runs: [{ request: 'An ordinary task', before: EXAMPLE, output: EXAMPLE }, { request: 'A task in which something is missing', before: EXAMPLE, output: EXAMPLE }],
    verdict: 'same', why: 'Both versions did both tasks equally well. The words differ, the content does not.', untested: ['Long texts'],
  },
}

/**
 * The agents that exist. `intro`: what the builder says after it read one; `flaw`: what an evaluation of it shows and what the
 * builder offers; `change`: what its new version does differently.
 */
export const KNOWN = {
  'agent-researcher': { script: 'sources', noTools: 'In the two computers it has no browser tool, so I cannot check how it reads pages in a browser.', intro: 'Research Assistant looks things up and sums them up for you.', offer: 'Shall I make it link every claim to its source?', change: 'I wrote a new version. It links every claim to the place where it read it, and says when it found nothing.' },
  'agent-writer': { script: 'notes', intro: 'Documentation Writer writes release notes and short guides.', offer: 'Shall I make its notes shorter?', change: 'I wrote a new version. It gives each change one line, and starts with the place where you see it.' },
  'product-video-producer': { script: 'plan', intro: 'Product Video Producer makes short videos about a product.', offer: '', change: 'I wrote a new version that does it the way you say.',
    partOnly: 'This agent works with browser, image and video tools, and it has none of them in the two computers. I can only evaluate how it plans a video. Shall I do that?' },
  'team-product': { script: 'review', intro: 'In Product Review Team, a researcher looks at a page and a writer writes the review.', offer: 'Shall I make the team start with the one problem to fix first?', change: 'I wrote a new version. The writer now orders the problems by what they cost you, and ends with one recommendation.' },
}
export const UNKNOWN = { script: 'any', intro: '', offer: '', change: 'I wrote a new version that does it the way you say.' }

/** What a new agent can be. `question`: the one thing the builder must know before it creates it. */
export const IDEAS = [
  {
    match: /meeting|notes|minutes|protocol|to-?do/i, script: 'meeting', name: 'Meeting Tasks', description: 'Turns meeting notes into a list of who does what, until when.',
    question: 'Good idea. One question first: when the notes do not say who takes a task, should it ask you, or leave the task out?',
    test: 'I give it three invented notes and read what it writes.', offer: 'Shall I teach it to write real dates?', change: 'I wrote a new version. It turns "next Friday" into a date, and says so when no day was named.',
  },
  {
    match: /mail|customer|support|repl(y|ies)|answers?\b/i, script: 'mail', name: 'Customer Replies', description: 'Writes friendly answers to customer mails for you to send.',
    question: 'Good idea. One question first: may it promise money back, or should it leave that to you?', test: 'I give it two invented customer mails and read what it answers.', offer: '', change: '',
  },
]
export const ANY_IDEA = { script: 'any', question: 'Good idea. One question first: who reads the result, and what should it never do?', test: 'I give it two invented tasks and read what it does.', offer: '', change: '' }

/** The builder's own sentences and the answers to click. */
export const TEXT = {
  /** The first message of a conversation he starts by a click; it is its title. */
  helpWith: (target) => `${target.name}: help me with this ${target.kind}.`,
  instead: { useKey: '"use my API key"', keepUntested: '"keep it without a comparison"', notNow: '"not now"' },
  orWrite: (what) => `You can also write ${what.length > 1 ? `${what.slice(0, -1).join(', ')} or ` : ''}${what.at(-1)}.`,
  created: (subject) => (subject.kind === 'team' ? `**${subject.name}** is ready: ${subject.members.join(' and ')}. You find it under Agent Teams.` : `**${subject.name}** is ready. You find it under Agents.`),
  offerNever: 'I cannot evaluate it here:',
  neverWhy: 'this node cannot run computers. Settings, under Extensions, shows why.',
  waits: (name) => `The two computers evaluate ${name} now. I start by myself when they are free.`,
  task: (at, total, request) => `Task ${at} of ${total}: ${request}`,
  verdict: { good: 'It works well.', mixed: 'It works, with one weak point.', better: 'The new version is better.', same: 'Old and new are equally good.' },
  namedVerdict: ({ before, now }) => `${now} is better than ${before}.`,
  details: (untested, model) => `Not tested: ${untested.join('; ').replace(/^./, (c) => c.toLowerCase())}.\\\nModel: ${model}`,
  seeBoth: 'See old and new beside each other',
  seeOne: 'See what it wrote, task by task',
  namedDone: 'I changed nothing.',
  goesOnFrom: (at, total) => `I had to stop. I go on with task ${at} of ${total}.`,
  failed: {
    keyRefused: (provider) => `The evaluation could not run: ${provider} refused your API key. You can change it in Settings, under Key Vault.`,
    noSpace: 'The evaluation could not run: there is not enough free space on this computer to start the two computers.',
  },
  nothingChanged: 'Nothing was changed. Write to me when I shall try again.',
  keptCopy: (name, from) => `Done. ${name} works like this from your next chat on. It came from the package ${from}, so I keep the new version as your own copy. An update of the package does not change it.`,
  page: { title: (name) => `${name}: old and new`, titleOne: (name) => `${name}: what it wrote`, old: 'Old version', now: 'New version', task: 'Task' },
  read: (name) => `I have read how ${name} works.`,
  which: 'Shall I evaluate it, or improve it?',
  whatBetter: 'What should be better?',
  creating: 'Clear. I am creating it.',
  offer: (test, cost) => `You can use it now. Before you rely on it, shall I evaluate it? ${test} ${cost}`,
  /** `accounts`: those he signs in to; none when API keys are used. */
  cost: (accounts) => (!accounts.length ? 'It can take an hour or more, and runs on your API key.' : `It can take an hour or more, and uses your ${accounts.join(' and ')} ${accounts.length > 1 ? 'accounts' : 'account'}.`),
  evaluating: 'I give it a few invented tasks and read what it does.',
  computerNames: ['Agent Builder - old version', 'Agent Builder - new version'],
  /** `download`: what the first computer downloads, from the server; null when it is there. */
  createsComputers: (download) => `I evaluate agents in two computers of their own: one runs the old version, one the new. I create them now, once.${download ? ` That downloads about ${download.gb} GB and takes about ${download.minutes} minutes.` : ''}`,
  createsNow: (download) => `The Computer Engine is ready. I create the two computers now, once.${download ? ` That downloads about ${download.gb} GB and takes about ${download.minutes} minutes.` : ''}`,
  beingCreated: 'The two computers are being created. I go on when they are there.',
  signIn: {
    action: 'Sign in',
    first: ({ accounts }) => `Please sign in to ${accounts} on both computers, then write to me. Open computer above shows a screen; there, View only lets you take control.`,
    more: ({ accounts, computer }) => `It also works with ${accounts}. Please sign in there on ${computer ?? 'both computers'}, once, then write to me. The Computers tab shows the screens.`,
    again: ({ accounts, computer }) => `${accounts} signed you out on ${computer ?? 'both computers'}. Please sign in there again, then write to me. The Computers tab shows the screens.`,
    still: (missing) => `Not everything is signed in yet. Missing: ${missing.map(({ account, computer }) => `${account} on ${computer}`).join(', ')}. Please sign in there, then write to me.`,
    noKey: ({ accounts }) => `There is no API key for ${accounts} in the Key Vault. Please add one there or sign in on the computers, then write to me.`,
  },
  signedIn: (accounts) => `Both computers are signed in to ${accounts}.`,
  engine: {
    install: 'Install the Computer Engine', turnOn: 'Turn on the Computer Engine',
    why: 'I evaluate agents in two computers of their own, and it runs them. Please install it in Settings, under Extensions, then write to me.',
    whyOff: 'I evaluate agents in two computers of their own, and it runs them. Please turn it on in Settings, under Extensions, then write to me.',
    still: 'It is not ready yet. You find it in Settings, under Extensions. Please write to me when it is on.',
    busy: 'It is still being installed. Please write to me when it is done.',
  },
  prepared: 'The two computers are ready. What shall we create, evaluate or improve?',
  later: 'All right. I ask you again when you want an evaluation.',
  evaluateNever: 'I cannot evaluate it here:',
  noOffer: 'I would leave it like this. Use it, and tell me here when something bothers you.',
  comparing: (change, name) => `${change} Now the old and the new version get the same tasks. ${name} stays as it is until you say yes.`,
  changed: (change, name) => `${change} ${name} stays as it is until you say yes.`,
  compareNever: 'I cannot compare the old and the new version here:',
  keep: (name) => `Shall ${name} work like this from now on?`,
  notBetter: (name) => `The new version is not better, so ${name} stays as it is.`,
  comparingAgain: 'I compare it with the version I evaluated last time. Both get the same tasks.',
  againDone: { better: 'Your change helped. It already works like this, so there is nothing to keep.', same: 'Your change made no difference here. It works as you left it.' },
  comparingNamed: ({ before, now }) => `I give ${before} and ${now} the same tasks and compare what they do.`,
  ready: (name) => `All right. ${name} is ready. Come back here when you want it evaluated or improved.`,
  stays: 'All right, it stays as it is.',
  keptOld: (name) => `${name} stays as it was. I keep the new version here, in case you change your mind.`,
  keptNew: (name) => `Done. ${name} works like this from your next chat on. If you want the old version back, tell me.`,
  tellMe: 'Tell me in your own words what it should do.',
  welcome: 'You are welcome.',
  examples: {
    writer: 'Its release notes are too long. Nobody reads them.', team: 'Product Review Team: is the branch short-reviews better than main?',
    meeting: 'I want an agent that turns my meeting notes into a list of who does what.', facts: 'Fact Finder: I cannot check where it has its facts from.',
    factsDescription: 'Answers questions from the web, with its sources.', mail: 'I need an agent that answers customer mails.', mailAnswer: 'It leaves money to me.', yes: 'Yes, keep it.',
  },
  members: ['Writer', 'Reviewer'],
  /** What the user means. */
  no: /^\s*(no\b|not now|keep the old|later|leave it)/i,
  yes: /^\s*(yes|ok|okay|sure|please do|keep it|keep the new|do it|go ahead)\b/i,
  improves: /^\s*(please )?improve( it)?\s*[.!]?\s*$/i,
  keepsUntested: /without (a )?compar/i,
  goesOn: /\b(go on|continue|try( it)? again|resume)\b/i,
  thanks: /^\s*(thanks|thank you|ok|great)/i,
  wantsEvaluation: /\btest\b|how good|evaluat|\?\s*$/i,
  again: /\bagain\b/i,
  prepares: /\b(prepare|set up|create|make)\b[^.?]*\bcomputers?\b/i,
  wantsKey: /\bapi key\b/i,
  betterThan: /(\S+)\s+better than\s+(\S+?)[?.]?\s*$/i,
  team: /\bteam\b/i,
}
