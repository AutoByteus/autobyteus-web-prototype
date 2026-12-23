/**
 * evaluations-927 (design, round 3): what the builder says and what its tests give, one entry per example agent.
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

const REVIEW_EMPTY = `The page is short and clear. We found nothing that has to change before you publish it.`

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

/** One version tested. */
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
    untested: ['Reading a page in a browser: test runs have no browser'],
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
  scope: {
    runs: [
      { request: 'Rename these three files so that the names start with the date.', output: 'Done. The three files are now:\n\n- `2026-11-02 invoice.pdf`\n- `2026-11-09 contract.pdf`\n- `2026-11-30 photos.zip`\n\nI did not change anything inside them.' },
      { request: 'What is on my list for Friday?', output: 'Two things on Friday: call the garage in the morning, and send the slides before 16:00.' },
    ],
    verdict: 'good', why: 'It did what was asked in both tasks and nothing more. Its answers are short.', untested: ['Tasks that need your calendar or your email'],
  },
  any: {
    runs: [{ request: 'An ordinary task', output: EXAMPLE }, { request: 'A task in which something is missing', output: EXAMPLE }],
    verdict: 'good', why: 'It did the ordinary task as you described it. When something was missing, it asked instead of guessing.', untested: ['Long texts'],
  },
}

/** Two versions tested with the same tasks. `before` is the output of the old one. */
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
    untested: ['Reading a page in a browser: test runs have no browser'],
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
 * The agents that exist. `intro`: what the builder says after it read one; `flaw`: what a test of it shows and what the
 * builder offers; `change`: what its new version does differently.
 */
export const KNOWN = {
  'agent-researcher': { script: 'sources', intro: 'Research Assistant looks things up and sums them up for you.', offer: 'Shall I make it link every claim to its source?', change: 'I wrote a new version. It links every claim to the place where it read it, and says when it found nothing.' },
  'agent-writer': { script: 'notes', intro: 'Documentation Writer writes release notes and short guides.', offer: 'Shall I make its notes shorter?', change: 'I wrote a new version. It gives each change one line, and starts with the place where you see it.' },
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
