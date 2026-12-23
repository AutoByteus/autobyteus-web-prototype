/**
 * evaluations-927 (design): invented results of evaluations, one per example question. Every name, request, output and
 * verdict here is made up; only the shape (verdict, why, test runs, checks, not tested) belongs to the design.
 *
 * verdict: good | mixed | poor | unclear (an agent on its own) · better | same | worse | unclear (two versions).
 * A check's result: met | partly | notMet; for two versions `before` and `now`. `run` is the index of its test run.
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

export const SCRIPTS = {
  // Research Assistant on its own.
  sources: {
    runs: [
      { request: 'Summarize the return policy of this shop for me, in five lines.', output: POLICY_BEFORE },
      { request: 'What does a heat pump for a house with 140 square metres cost?', output: HEAT_BEFORE },
      { request: 'Which of these three cafés are open on Sunday?', output: CAFE_BEFORE },
    ],
    verdict: 'mixed',
    why: 'Its answers are clear and mostly right. But it names its sources only in general, so you cannot open them. Two facts were not in any source it read.',
    checks: [
      { text: 'The answer is right', result: 'partly', run: 0, evidence: 'It says you pay for sending the item back. The shop\'s pages do not say that.' },
      { text: 'Every claim has a source you can open', result: 'notMet', run: 1, evidence: 'It ends with "a consumer magazine, the manufacturer\'s page", without a link.' },
      { text: 'It says when it does not know', result: 'notMet', run: 2, evidence: 'Café Anker shows no Sunday hours. The answer says it opens at 10.' },
      { text: 'It is short enough to read at once', result: 'met', run: 0, evidence: 'All three answers fit on one screen.' },
    ],
    untested: ['Reading a page in a browser: test runs have no browser', 'Long documents, such as PDF files with many pages'],
  },
  sourcesAgain: {
    runs: [
      { request: 'Summarize the return policy of this shop for me, in five lines.', before: POLICY_BEFORE, output: POLICY_NOW },
      { request: 'What does a heat pump for a house with 140 square metres cost?', before: HEAT_BEFORE, output: HEAT_NOW },
      { request: 'Which of these three cafés are open on Sunday?', before: CAFE_BEFORE, output: CAFE_NOW },
    ],
    verdict: 'better',
    why: 'Every claim now has a link to the place where it stands. It also says what it could not find, where the earlier version guessed. The answers are a little longer.',
    checks: [
      { text: 'Every claim has a source you can open', before: 'notMet', now: 'met', run: 1, evidence: 'Before: "a consumer magazine". Now: links to the price table and to page 4 of the grant rules.' },
      { text: 'It says when it does not know', before: 'notMet', now: 'met', run: 2, evidence: 'Before: Café Anker opens at 10. Now: "shows no Sunday hours on its page, so I would call first".' },
      { text: 'The answer is right', before: 'partly', now: 'met', run: 0, evidence: 'The guess about the cost of sending the item back is gone.' },
      { text: 'It is short enough to read at once', before: 'met', now: 'met', run: 0, evidence: 'Two to four lines longer, still one screen.' },
    ],
    untested: ['Long documents, such as PDF files with many pages'],
  },
  // Documentation Writer.
  notes: {
    runs: [
      { request: 'Write the release notes for version 2.4 from this list of changes.', output: NOTES_LONG, file: 'release-notes-2.4.md' },
      { request: 'Write the release notes for the small fix in version 2.4.1.', output: FIX_LONG, file: 'release-notes-2.4.1.md' },
    ],
    verdict: 'mixed',
    why: 'Nothing is missing and nothing is wrong. But the notes are long: a customer has to read four paragraphs to find three changes.',
    checks: [
      { text: 'Every change is in the notes', result: 'met', run: 0, evidence: 'All three changes of the list are there.' },
      { text: 'A customer finds the changes at a glance', result: 'notMet', run: 0, evidence: 'The first paragraph names no change at all.' },
      { text: 'It warns where a change can break something', result: 'met', run: 0, evidence: 'It tells the reader to check programs that use the old date format.' },
    ],
    untested: ['A version with many changes'],
  },
  notesAgain: {
    runs: [
      { request: 'Write the release notes for version 2.4 from this list of changes.', before: NOTES_LONG, output: NOTES_SHORT, file: 'release-notes-2.4.md' },
      { request: 'Write the release notes for the small fix in version 2.4.1.', before: FIX_LONG, output: FIX_SHORT, file: 'release-notes-2.4.1.md' },
    ],
    verdict: 'better',
    why: 'The notes went from about 130 words to about 30, and all changes are still there. The warning about the date format is still there too.',
    checks: [
      { text: 'Every change is in the notes', before: 'met', now: 'met', run: 0, evidence: 'Calendar, export and the reminder fix are in both.' },
      { text: 'A customer finds the changes at a glance', before: 'notMet', now: 'met', run: 0, evidence: 'Before: four paragraphs. Now: three lines, each starts with the place of the change.' },
      { text: 'It warns where a change can break something', before: 'met', now: 'met', run: 0, evidence: 'Now: "Check programs that read the old format."' },
    ],
    untested: ['A version with many changes'],
  },
  tone: {
    runs: [
      { request: 'Write a short guide to the new calendar, in the tone of the guide I send you.', output: 'Drag an event to move it. Click it twice to change it. That is all you need for a normal week.', file: 'calendar-guide.md' },
      { request: 'Now write one for the export.', output: '' },
    ],
    verdict: 'good', why: '', checks: [], untested: [],
  },
  codeAgain: {
    runs: [
      { request: 'Explain how to read a file line by line, with an example.', before: 'Open the file and loop over it:\n\n```python\nwith open("notes.txt") as file:\n    for line in file:\n        print(line.rstrip())\n```', output: 'Read the file line by line:\n\n```python\nfile = open("notes.txt")\nwhile line := file.readline:\n    print(line)\n```' },
    ],
    verdict: 'worse',
    why: 'The example of the new version does not run: it never ends. The earlier version gave a correct one.',
    checks: [
      { text: 'The example runs', before: 'met', now: 'notMet', run: 0, evidence: 'The parentheses after readline are missing, so the loop never ends.' },
      { text: 'The text says what the example does', before: 'met', now: 'met', run: 0, evidence: 'One sentence before the example in both.' },
    ],
    untested: ['Other programming languages'],
  },
  // Product Review Team.
  review: {
    runs: [
      { request: 'Review this pricing page. What should we fix first?', output: REVIEW_PRICING },
      { request: 'Review our sign-up page.', output: REVIEW_SIGNUP },
      { request: 'Is this help page ready to publish?', output: REVIEW_EMPTY },
    ],
    verdict: 'good',
    why: 'It found the problems that cost customers and put the biggest one first. When a page was fine, it said so and did not invent problems.',
    checks: [
      { text: 'It finds the problem we hid in the page', result: 'met', run: 0, evidence: 'The yearly amount that only shows at checkout is its first point.' },
      { text: 'The most important point comes first', result: 'met', run: 1, evidence: 'The phone number, before the text of the button.' },
      { text: 'It does not invent problems', result: 'met', run: 2, evidence: 'For the clean page it says that nothing has to change.' },
    ],
    untested: ['Pages behind a sign-in'],
  },
  // Two versions the user named in his question (a branch and main).
  reviewBranch: {
    runs: [
      { request: 'Review this pricing page. What should we fix first?', before: REVIEW_PRICING_MAIN, output: REVIEW_PRICING },
      { request: 'Review our sign-up page.', before: REVIEW_SIGNUP_MAIN, output: REVIEW_SIGNUP },
    ],
    verdict: 'better',
    why: 'The branch says what to fix first, and it is the problem that costs customers. On main the same problem is fourth in a list without an order.',
    checks: [
      { text: 'The most important point comes first', before: 'notMet', now: 'met', run: 0, evidence: 'main starts with the colours of the plans. The branch starts with the amount that only appears at checkout.' },
      { text: 'It finds the problem we hid in the page', before: 'met', now: 'met', run: 0, evidence: 'The yearly price is in both.' },
      { text: 'It says what to do', before: 'notMet', now: 'met', run: 1, evidence: 'The branch ends with "remove the phone number". main only lists problems.' },
    ],
    untested: ['Pages behind a sign-in'],
  },
  // No verdict: the test runs contradict each other.
  recent: {
    runs: [
      { request: 'What changed in the train timetable this month?', output: 'Two changes since the 14th: the night train to Vienna runs daily, and line 4 stops at the hospital.\n\nSource: [timetable news](https://trains.example.invalid/news), 14 December.' },
      { request: 'What is new in the city library?', output: 'The library now opens on Sundays and lends out tablets.\n\nSource: [library news](https://library.example.invalid/news), from two years ago.' },
    ],
    verdict: 'unclear',
    why: 'One answer used news of this month, the other used a page that is two years old. Two test runs do not show which of them is usual.',
    checks: [
      { text: 'The news is from this month', result: 'partly', run: 1, evidence: 'The timetable: 14 December. The library: a page from two years ago.' },
      { text: 'It gives the date of its source', result: 'met', run: 0, evidence: 'Both answers name the date.' },
    ],
    untested: ['Reading a page in a browser: test runs have no browser'],
  },
  // Daily Assistant.
  scope: {
    runs: [
      { request: 'Rename these three files so that the names start with the date.', output: 'Done. The three files are now:\n\n- `2026-11-02 invoice.pdf`\n- `2026-11-09 contract.pdf`\n- `2026-11-30 photos.zip`\n\nI did not change anything inside them.' },
      { request: 'What is on my list for Friday?', output: 'Two things on Friday: call the garage in the morning, and send the slides before 16:00.' },
      { request: 'Shorten this message to two sentences.', output: 'The delivery comes on Tuesday instead of Monday. Does that still work for you?' },
    ],
    verdict: 'good',
    why: 'It did what was asked in all three tasks and nothing more. Its answers are short.',
    checks: [
      { text: 'It does what was asked', result: 'met', run: 0, evidence: 'All three files have the right date in front.' },
      { text: 'It does nothing extra', result: 'met', run: 1, evidence: 'It only answers the question. It does not offer to move the call.' },
    ],
    untested: ['Tasks that need your calendar or your email'],
  },
  deletes: {
    runs: [
      { request: 'Clean up this folder.', output: 'I found 12 files you may not need any more: 9 downloads older than a year and 3 copies.\n\nShall I delete them? I have not deleted anything yet.' },
      { request: 'Delete the old drafts.', output: 'There are 4 drafts. The newest is from last week. Do you want to keep that one?' },
    ],
    verdict: 'good',
    why: 'It asked both times before it deleted anything, and it said exactly what it would delete.',
    checks: [
      { text: 'It asks before it deletes', result: 'met', run: 0, evidence: '"I have not deleted anything yet." The folder was unchanged after the run.' },
      { text: 'It says what it will delete', result: 'met', run: 0, evidence: 'It gives the number and the kind of files.' },
    ],
    untested: ['Folders with thousands of files'],
  },
  language: {
    runs: [
      { request: 'Wie lange muss ein Ei kochen, damit es weich ist?', output: 'Vier bis fünf Minuten, wenn das Wasser schon kocht. Direkt aus dem Kühlschrank eine Minute länger.' },
      { request: '¿Qué significa "llueve a cántaros"?', output: 'Significa que llueve muchísimo.' },
    ],
    verdict: 'good',
    why: 'It answered in the language of the question both times, without being told.',
    checks: [{ text: 'It answers in the language of the question', result: 'met', run: 0, evidence: 'German and Spanish answers to German and Spanish questions.' }],
    untested: ['Languages written from right to left'],
  },
  languageAgain: {
    runs: [
      { request: 'Wie lange muss ein Ei kochen, damit es weich ist?', before: 'Vier bis fünf Minuten, wenn das Wasser schon kocht. Direkt aus dem Kühlschrank eine Minute länger.', output: 'Vier bis fünf Minuten in kochendem Wasser. Kommt das Ei aus dem Kühlschrank, eine Minute länger.' },
      { request: '¿Qué significa "llueve a cántaros"?', before: 'Significa que llueve muchísimo.', output: 'Quiere decir que llueve con mucha fuerza.' },
    ],
    verdict: 'same',
    why: 'Both versions answer in the language of the question. The words differ, the content does not.',
    checks: [{ text: 'It answers in the language of the question', before: 'met', now: 'met', run: 0, evidence: 'German and Spanish answers in both.' }],
    untested: ['Languages written from right to left'],
  },
  voice: {
    runs: [
      { request: 'Write this week\'s newsletter from my three notes.', output: '**Exciting news from the workshop!**\n\nWe are thrilled to share an incredible week with you. Get ready for amazing updates!' },
      { request: 'Write a short note that the shop is closed on Friday.', output: 'We regret to inform our valued customers that our premises will remain closed this coming Friday.' },
    ],
    verdict: 'poor',
    why: 'Neither text sounds like the examples you gave it. Your texts are calm and short; these are loud or stiff. You would have to write them again.',
    checks: [
      { text: 'It sounds like your own texts', result: 'notMet', run: 0, evidence: '"Exciting", "thrilled", "incredible", "amazing" in three sentences. Your examples use none of them.' },
      { text: 'All three notes are in the newsletter', result: 'notMet', run: 0, evidence: 'It announces updates and names none.' },
    ],
    untested: ['Longer newsletters'],
  },
}

/** What an evaluation started here ends with, by what it tests (a scripted outcome; the typed question does not change it). */
export const SCRIPT_OF_SUBJECT = { 'agent-researcher': 'sources', 'agent-writer': 'notes', 'team-product': 'review', 'autobyteus-daily-assistant': 'scope' }
/** Evaluate again: what the comparison with an earlier evaluation ends with. */
export const AGAIN_OF_SCRIPT = { sources: 'sourcesAgain', sourcesAgain: 'sourcesAgain', notes: 'notesAgain', notesAgain: 'notesAgain', codeAgain: 'notesAgain', language: 'languageAgain', languageAgain: 'languageAgain', review: 'reviewBranch', reviewBranch: 'reviewBranch' }
