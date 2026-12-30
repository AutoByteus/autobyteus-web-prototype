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
    untested: ['Reading a page in a browser: it has no browser tool in a test'],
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
    verdict: 'good', why: 'The plan fits into 30 seconds and shows one thing, not ten. It asks for the logo before it starts.', untested: ['Making the video: it has no browser, image or video tools in a test'],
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
    untested: ['Reading a page in a browser: it has no browser tool in a test'],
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
  /** Something he asked for, with any agent; the reason comes from ASKED. */
  asked: {
    runs: [{ request: 'An ordinary task', before: EXAMPLE, output: EXAMPLE }, { request: 'A task in which something is missing', before: EXAMPLE, output: EXAMPLE }],
    verdict: 'better', why: '', untested: ['Long texts'],
  },
  any: {
    runs: [{ request: 'An ordinary task', before: EXAMPLE, output: EXAMPLE }, { request: 'A task in which something is missing', before: EXAMPLE, output: EXAMPLE }],
    verdict: 'same', why: 'Both versions did both tasks equally well. The words differ, the content does not.', untested: ['Long texts'],
  },
}

/**
 * The agents that exist. `intro`: what the builder says after it read one; `saw`: what it adds only when he asked it to look into the earlier
 * chats (DEC-048); `change`: what its new version does differently, `learned`: the same after such a look.
 */
export const KNOWN = {
  'agent-researcher': { script: 'sources', noTools: 'It has no browser tool in a test, so I cannot check how it reads pages in a browser.', intro: 'Research Assistant looks things up and sums them up for you.', improved: 'Looks things up and sums them up, with a link for every claim.', saw: 'In your last five chats you asked it twice where a number comes from.', change: 'I wrote a new version. It links every claim to the place where it read it, and says when it found nothing.' },
  'agent-writer': { script: 'notes', intro: 'Documentation Writer writes release notes and short guides.', saw: 'In your last four chats you asked it twice to shorten the notes, and it needed four tries to find the list of changes.', change: 'I wrote a new version. It gives each change one line, and starts with the place where you see it.', learned: 'I wrote a new version. It gives each change one line, starts with the place where you see it, and knows where the list of changes is.' },
  'product-video-producer': { script: 'plan', intro: 'Product Video Producer makes short videos about a product.', saw: 'In your one chat with it so far, nothing went wrong, so I start with tests.', change: 'I wrote a new version that does it the way you say.',
    noTools: 'It has no browser, image or video tools in a test, so I can only evaluate how it plans a video.' },
  'team-product': { script: 'review', intro: 'In Product Review Team, a researcher looks at a page and a writer writes the review.', saw: 'In its last three reviews, the researcher did not tell the writer which problem is the worst.', change: 'I wrote a new version. The writer now orders the problems by what they cost you, and ends with one recommendation.' },
}
export const UNKNOWN = { script: 'any', intro: '', change: 'I wrote a new version that does it the way you say.', why: 'In both tasks it did what you asked for. Nothing else got worse.' }
/** The page's ideas (utils/builderIdeas.ts), for all but the agents that have a text of their own for them (`own`); `only`: for these. `script`: the comparison it ends with. */
export const ASKED = [
  { match: /answers are too long/i, own: ['agent-writer'], change: 'I wrote a new version. It answers in fewer words, and nothing important is missing.' },
  { match: /work well together/i, only: ['team-product'], script: 'review', change: 'Not well enough yet: the researcher does not tell the writer which problem is the worst. I wrote a new version. The researcher now hands them over in order, and the review ends with one recommendation.' },
  { match: /work well together/i, change: 'Not well enough yet: they do not tell each other everything. I wrote a new version. Each member now says what the next one needs to know.' },
  { match: /instructions clean/i, change: 'Its instructions said the same thing in several places. I wrote a new version, where each thing stands once.', why: 'Its instructions are a third shorter, and it did both tasks as well as before.' },
  { match: /too many questions/i, change: 'I wrote a new version. It asks only when it cannot go on without you, and otherwise says what it assumed.', why: 'It asked one question instead of five. Both results are as good as before.' },
  { match: /too slow/i, change: 'I wrote a new version. It reads only what a task needs.', why: 'It needed about half the time and half the tokens. Both results are as good as before.' },
  { match: /teach it something new/i, change: 'I wrote a new version that knows what you taught it.', why: 'It used in both tasks what you taught it. Nothing else got worse.' },
  { match: /most mistakes/i, only: ['team-product'], change: 'The researcher makes the most mistakes: it does not say which problem is the worst. I wrote clearer instructions for it. The writer stays as it is.', why: 'The researcher now names the worst problem first. The rest is as good as before.' },
  { match: /most mistakes/i, change: 'I found the member with the most mistakes and wrote clearer instructions for it. The others stay as they are.' },
  { match: /same work twice/i, change: 'Yes, they do. I wrote a new version, where each part of the work belongs to one member only.', why: 'No part of the work was done twice, and both results are as good as before.' },
]

/** What it found in the earlier chats, when he asked it to look there: a short page it writes before it changes or tests anything. */
export const FOUND = {
  'agent-writer': {
    from: 'From your last four chats with it.',
    feedback: [
      { what: 'You want shorter notes. You asked for it twice: "Shorter, please."', seen: ['Release notes 2.2', 'Release notes 2.3'] },
      { what: 'You want no introduction. You deleted the first paragraph.', seen: ['Release notes 2.3'] },
    ],
    struggled: [
      { what: 'It needed four tries to find the list of changes.', worked: 'reading CHANGELOG.md in the project folder.', seen: ['Release notes 2.3'] },
      { what: 'It wrote the guide three times, because it did not say where things are in the app.', worked: 'naming the menu first.', seen: ['Guide: export to a spreadsheet'] },
    ],
    change: ['One line for each change, and no introduction.', 'Each line starts with the place where you see the change.', 'It reads CHANGELOG.md first.'],
  },
  'agent-researcher': {
    from: 'From your last five chats with it.',
    feedback: [{ what: 'You want to know where a number comes from. You asked for it twice.', seen: ['Costs of a solar roof', 'Rents in three cities'] }],
    struggled: [{ what: 'It searched five times for the opening times, and guessed one of them.', worked: 'opening the page of the museum itself.', seen: ['Museums on a Monday'] }],
    change: ['Every claim links to the place where it stands.', 'It opens the original page first, and says when it found nothing.'],
  },
  'team-product': {
    from: 'From its last three reviews.',
    feedback: [{ what: 'You want to know what to do first. You asked: "And what now?"', seen: ['Review of the start page'] }],
    struggled: [{ what: 'The writer asked the researcher three times which problem is the worst.', worked: 'a list in the order of what the problems cost.', seen: ['Review of the start page', 'Review of the contact form'] }],
    change: ['The researcher hands over the problems in order, the most expensive one first.', 'The review ends with one recommendation.'],
  },
}

/** What a new agent can be. `question`: the one thing the builder must know before it creates it. */
export const IDEAS = [
  {
    match: /meeting|notes|minutes|protocol|to-?do/i, script: 'meeting', name: 'Meeting Tasks', description: 'Turns meeting notes into a list of who does what, until when.',
    question: 'When the notes do not say who takes a task, should it ask you, or leave the task out?',
    test: 'I give it three invented notes and read what it writes.', change: 'I wrote a new version. It turns "next Friday" into a date, and says so when no day was named.',
  },
  {
    match: /mail|customer|support|repl(y|ies)|answers?\b/i, script: 'mail', name: 'Customer Replies', description: 'Writes friendly answers to customer mails for you to send.',
    question: 'May it promise money back, or should it leave that to you?', test: 'I give it two invented customer mails and read what it answers.', change: '',
  },
  {
    match: /video/i, script: 'plan', name: 'Video Producer', description: 'Plans, writes and edits short product videos.',
    question: 'Where will the videos be shown, and how long may they be?', test: 'I give it an invented product and read its plan.', change: '',
  },
  {
    match: /research/i, script: 'sources', name: 'Research Team', description: 'Researches a topic, checks the facts and writes a report.', members: ['Researcher', 'Fact Checker', 'Writer'],
    question: 'How long should a report be, and who reads it?', test: 'I give it three invented questions and check its sources.', change: 'I wrote a new version. The fact checker now links every claim to the place where it stands.',
  },
  {
    match: /sorts? my e?-?mail/i, script: 'mail', name: 'Email Assistant', description: 'Sorts your email and drafts the answers.',
    question: 'May it send an answer itself, or only draft it for you?', test: 'I give it invented mails and read its drafts.', change: '',
  },
  {
    match: /every week/i, script: 'any', name: 'Weekly Task', description: 'Does for you what you do every week.',
    question: 'What exactly do you do, on which day, and what do you want to have in the end?', test: 'I let it do two invented weeks and read the results.', change: '',
  },
]
export const ANY_IDEA = { script: 'any', question: 'Who reads the result, and what should it never do?', test: 'I give it two invented tasks and read what it does.', change: '' }

/** The builder's own sentences and the answers to click. */
export const TEXT = {
  /** The fixed order the page gives for an agent he chose; what he wrote goes before it, such as "change nothing". */
  order: (target, text) => `${target.name}: evaluate this ${target.kind}, and improve it where you find a reason. Keep a new version only if I say yes.${text ? ` This comes first:\n\n${text}` : ''}`,
  goodIdea: 'Good idea.',
  created: (subject) => (subject.kind === 'team' ? `**${subject.name}** is ready: ${subject.members.join(', ').replace(/, ([^,]+)$/, ' and $1')}. You find it under Agent Teams. Tell me here when something bothers you.` : `**${subject.name}** is ready. You find it under Agents. Tell me here when something bothers you.`),
  task: (at, total, request) => `Task ${at} of ${total}: ${request}`,
  verdict: { good: 'It works well.', mixed: 'It works, with one weak point.', better: 'The new version is better.', same: 'Old and new are equally good.' },
  namedVerdict: ({ before, now }) => `${now} is better than ${before}.`,
  details: (untested, model) => `Not tested: ${untested.map((what) => what.replace(/^./, (c) => c.toLowerCase())).join('; ')}.\\\nModel: ${model}`,
  seeBoth: 'See old and new beside each other',
  seeOne: 'See what it wrote, task by task',
  seeFound: 'See what I found',
  namedDone: 'I changed nothing.',
  goesOnFrom: (at, total) => `I had to stop. I go on with task ${at} of ${total}.`,
  /** A package's agent stays, so the new version is one of his own beside it. */
  improvedName: (name, at) => `${name} (improved${at ? ` ${at}` : ''})`,
  keptCopy: (kept, name, from) => `Done. The new version is **${kept.name}**. You find it under ${kept.kind === 'team' ? 'Agent Teams' : 'Agents'}, and it is yours. ${name} stays there as it was: it belongs to the package ${from}, and the next update would overwrite a change.`,
  page: { title: (name) => `${name}: old and new`, titleOne: (name) => `${name}: what it wrote`, old: 'Old version', now: 'New version', task: 'Task', titleFound: (name) => `${name}: what I found`, feedback: 'Your feedback', struggled: 'Where it struggled', worked: (what) => `What worked: ${what}`, seen: (chats) => `Seen in ${chats.map((chat) => `"${chat}"`).join(' and ')}`, change: 'What I would change' },
  read: (name) => `I have read how ${name} works.`,
  noChats: 'You have no earlier chats with it, so I start with tests.',
  improving: 'I am writing a new version.',
  whatBetter: 'What should be better?',
  /** The idea "Teach it this:", sent as it is. */
  teachWhat: 'What should it learn?',
  unfinished: /:\s*$/,
  /** Only then does it look into the earlier chats (DEC-048). */
  learns: /feedback I gave|where it struggled|(earlier|past) (chats|conversations)/i,
  creating: 'Clear. I am creating it.',
  /** After the first draft; it goes on by itself. */
  drafted: 'The first draft is written. I evaluate it now, improve it where I find a reason, and then add it to your agents.',
  earlier: 'If you want it earlier, write "add it now".',
  /** `accounts`: those he signs in to; none when API keys are used. */
  cost: (accounts) => (!accounts.length ? 'It can take an hour or more, and runs on your API key.' : `It can take an hour or more, and uses your ${accounts.join(' and ')} ${accounts.length > 1 ? 'accounts' : 'account'}.`),
  evaluating: 'I give it a few invented tasks in a temporary copy of the app on this computer, and read what it does.',
  login: {
    why: (account) => `I need a login to test it, and there is none for ${account} on this computer. Sign in with the ${account === 'Claude' ? 'Claude Code' : 'Codex'} app, or add an API key in Settings under Key Vault. Then write to me.`,
    orKeep: 'You can also write "keep it without a comparison" or "not now".',
  },
  noMemory: 'There is not enough free memory on this computer to start the two test copies. I try again in a few minutes.',
  noOffer: 'I would leave it like this. Use it, and tell me here when something bothers you.',
  /** `name` only for one he has: a new one is not in use yet. */
  comparing: (change, name, from) => `${change} Now the old and the new version get the same tasks, each in a temporary copy of the app on this computer.${!name ? '' : from ? ` ${name} belongs to the package ${from} and stays as it is. If you like the new version, it becomes an agent of your own.` : ` ${name} stays as it is until you say yes.`}`,
  keep: 'Do you want to keep the new version?',
  notBetter: (name) => `The new version is not better, so ${name} stays as it is.`,
  /** Between the builder's two members. */
  review: {
    asked: (name) => `The new version of ${name} is written. Please check it before I compare it with the old one.`,
    passed: () => 'Passed. The new rule is clear, and nothing from the old version is lost.',
    draftAsked: (name) => `The first draft of ${name} is written. Please check it before I evaluate it.`,
    draftPassed: () => 'Passed. The instructions are clear and short, and nothing is missing.',
  },
  /** To him, when he writes to the reviewer. */
  reviewerSays: 'I check what agent_package_creator writes, before it goes on. Write to agent_package_creator when something should be different.',
  readFile: 'The file, as it was when the reviewer read it.',
  /** To a message in the middle of the work. */
  takesIn: 'Thank you, I take that into account and go on.',
  goesOnTesting: 'I go on testing it. When I find something better, I ask you first.',
  comparingAgain: 'I compare it with the version I evaluated last time. Both get the same tasks.',
  againDone: { better: 'Your change helped. It already works like this, so there is nothing to keep.', same: 'Your change made no difference here. It works as you left it.' },
  comparingNamed: ({ before, now }) => `I give ${before} and ${now} the same tasks and compare what they do.`,
  stays: 'All right, it stays as it is.',
  keptOld: (name) => `${name} stays as it was. I keep the new version here, in case you change your mind.`,
  keptNew: (name) => `Done. ${name} works like this from your next chat on. If you want the old version back, tell me.`,
  tellMe: 'Tell me in your own words what it should do.',
  welcome: 'You are welcome.',
  examples: {
    writer: 'Learn from the feedback I gave it in the past.', team: 'Is the branch short-reviews better than main?',
    meeting: 'I want an agent that turns my meeting notes into a list of who does what.', meetingAnswer: 'It should ask me.', finder: 'Fact Finder', facts: 'I cannot check where it has its facts from.',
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
  changesNothing: /change nothing|do not change|only test/i,
  again: /\bagain\b/i,
  addNow: /\badd (it|the agent|the team)\b/i,
  betterThan: /(\S+)\s+better than\s+(\S+?)[?.]?\s*$/i,
  team: /\bteam\b/i,
}
