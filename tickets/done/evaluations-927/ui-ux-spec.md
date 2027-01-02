# UI/UX Specification: Agent Builder

## Status

- Status: `Approved` by the user on 2026-12-31, as it is in `92af6daf`; checked against the requirements by the Solution Designer (SR-084)
- Request / ticket: autobyteus-927, design ticket `evaluations-927`, package `agent-evaluation-place-927`
- Requirements: SR-084 (DEC-048, DEC-050 to DEC-064). REQ-027, steps and results in the tab Builder, is withdrawn
- Where to see it: `/agent-builder` in the design repository's default branch; how to start it: `ui-reference-runbook.md`
- User confirmation: 2026-12-31, through the Solution Designer (DEC-064): "if it's consistent then I think we can start to work on it right? … after implementing it so we can release a new beta version". Before that his words on single points: the New chat page with this title (SR-025), no install button (SR-026), plain questions (SR-027), one button for the panel (SR-028), a team is set up like a team (SR-029), "by" and the builder's name (SR-030), one short sentence each for Create and Improve (SR-033). From himself: this text flat, readable (not grey) and at the top of the page, title and field in the middle as before, an info button on the right, then a larger, more stylish font and a diagram drawn in code; of that: "This is great", now without the info button, always there, good at every window size, and Improve says that he may leave it to the agent; that page is accepted (SR-037). New since then, on his wish: ideas to click, and a tab that shows the progress and the results (SR-038); then the app's own tabs at the right with one additional tab, and more ideas for improving, first of all learning from his feedback (SR-039, SR-040). The ideas as cards with a picture and two to five words he did not like: "It looks like a button the user can click, instead of like questions or ideas"; now they are whole sentences (SR-041). They stood in the tab at the right; he wants them "at the bottom of the main area, the main chat area, like earlier": below the message field (SR-042). Of the question above the list in the tab: "The UI in this area is so strange. Just remove the 'Which agent or team should get better?'. That text."; it is removed. On 2026-12-30: the sentences are to be more noticeable, "for example, color, etc."; the link "Your agents and teams" in a narrow window goes, "there was already … a collapse button on the top right corner"; and the height is to be shared out better: "at the bottom, there are a lot of empty space … in the upper area, it looks like … content has squeezed". Of the page that answered this he saw way A of the sentences and said nothing against it. Of its top: "It makes your eye looks not so clean … if the font itself becomes a little bit more recognizable, the font has more styles, I think maybe we don't need the pictures … We can make it as a completely white background" (SR-073). The font of Create and Improve he left to us: way A. Then of the sentences: "a little bit lower … a little bit too highlighted … not in blue"; of a serif font for them: "Any other, like, not so weird fonts? Make the fonts like normal fonts"; of the underline: "normally people use underline to represent that it's a link"; of a small arrow in front: "it's even worse. Anyway, remove that arrow and when I click it, you just highlight it. That's it … just follow industry". Then: "The first page is good" (`087b2228`). Of the steps and results at the right in a conversation: "It's kind of really strange … I don't know what to show on the right side to be honest"; they are gone (DEC-057). Of the conversation's row: "if it's a single agent, it should show as an individual agent, but if it's a team, I think it should show as a team" (DEC-063)
- Last check in the browser: 2026-12-31 after the last merge, all pictures and journeys: nothing changed. Before that 2026-12-30, English and Chinese, from 390 x 844 to 2560 x 1300. The builder's answers to the sentences for improving, to other words and to none were read in both languages
- Source: `autobyteus-web` at `origin/personal` `8a5a843427`. Design repository `autobyteus-web-design`, base `0c0a91d7`, `personal` `cc9e01d7` merged on 2026-12-28 and `e7851bae` on 2026-12-30, `dd0bcd9e` on 2026-12-31, branch `design/evaluations-927`

## In short

One menu item, **Agent Builder**. It is New chat's page with another title: the same message field, and beside it the app's tabs with one more, **Builder**. There stand all agents and teams the user has. Below the field stand sentences to click, for somebody who does not know what to ask for. He drags one into the field to have it evaluated and improved, or writes what a new one should do. After sending, it is an ordinary conversation of the app, with the app's normal tabs; the tab Builder stays behind on the first page. The builder works to the end by itself and asks, in plain text, only what the user must decide.

The builder is not part of the app. It is the agent or team with the category `agent-builder`, today the Agent Package Creator Team from the package `autobyteus-agents`. The page knows an agent, an order and a state, and nothing about how evaluating works.

## Decisions

| | Decision | Why |
| --- | --- | --- |
| D1 | The middle is New chat's page: message field, model, approval, workspace, files | Nothing new to learn (DEC-004) |
| D2 | Below the title, in small text: "by" and the builder's name, always | He sees who does the work (DEC-026) |
| D2a | Create and Improve, one short sentence each, as text only, on the white page at the top, apart from title and field; the two words large and in a font of their own. Always there, also without a builder | Without them a user asks why there is a second chat; but "nobody wants to read so many words" (DEC-027). As cards above the field they looked like buttons; in grey below a title at the top they were hard to read, and the title had left its place; plain dark text in the app's font did not catch the eye; drawings on a blue ground did, but made the page restless (DEC-052); an info button to hide them is not needed |
| D2b | Sample questions below the message field: whole sentences as a person would say them, four at a time, plain dark text in the app's font, set apart by space; the line under the pointer is highlighted in grey. A click writes the sentence into the field | A user who does not know what "improve" means reads them and thinks "yes, that is my problem". What he sees is exactly what he gets. Boxes looked like buttons, blue was too loud, an underline said link, an arrow in front was worse; the highlight is what people know from other chats (DEC-051 and his words of 2026-12-30). They stand where he writes, not at the side (DEC-028) |
| D2c | They begin at the same edge as the text in the field, without a heading | The field asks "What is your task?" or "What bothers you?", and the sentences below answer. Centred they looked scattered; "For example" above them said nothing new |
| D2d | "More" puts the other four in the place of the first four, and the first ones again | The page keeps its length: nothing moves, and nothing opens below the edge of the window |
| D2e | The free height is shared out: above Create and Improve, between them and the title, above the field, and at the end | Before, the height was all at the end, and the upper part looked squeezed |
| D3 | An arrow at the title only when there are several builders | With one there is nothing to choose (REQ-015) |
| D4 | One tab more in the app's own right side: **Builder**, first and open from the start, on the main page only. All other tabs stay | "You can have just one additional tab, but you also don't lose the functionality from the other tabs" (DEC-031) |
| D4a | On the main page it is the list of all agents and teams, always. The one in the field is marked, another click or drop replaces it | He sees what he can improve (DEC-022), and changing his mind needs no extra link |
| D5 | The chosen agent stands in the field as an item with ×. Then sending needs no text | Fastest way to a result (REQ-004) |
| D6 | The app's own button opens and closes the right side. There is no second panel and no second button | REQ-018 |
| D7 | A team as builder is set up as in New chat, with the app's own line and drawer for the members | The user knows it from there (REQ-024) |
| D8 | The conversation is the app's own view of an agent or a team, with nothing added: the same tabs, the same first tab, open or closed as in any other conversation | The builder can change without an app release (DEC-019), and he knows the view |
| D8a | The conversation itself says where the work stands and gives the results, as sentences and links | A list of steps at the right said the same again with less detail, and the app has no way to get it (DEC-057) |
| D8b | He can write while the builder works: with text in the field the button sends, without text it stops | The app's own way (autobyteus-925). He need not stop the work to say something |
| D9 | The conversations stand under the menu item, one row each, by the app's own rule for run rows: a single agent as an agent, a team as a team with its members below it | Visible from every page (REQ-014); he knows such rows from Workspaces, and nothing of the team is hidden (DEC-063) |
| D9a | An opened team stays unfolded until he folds it | The rule of Workspaces; one rule in both places |
| D9b | The age stands at the right of a row | Two conversations about the same agent have the same name; the age tells them apart, as in Workspaces |
| D10 | Without a builder, one sentence with two links stands in place of the field | The page installs nothing (DEC-025) |

Tried and dropped, on the user's word: the tab Builder in a conversation, with the steps of the work and a list of results; a list of evaluations with result pages; a page with two boxes; cards for progress and verdict; answer buttons; two computers with a sign-in; a button that installs the package; two paragraphs that explain creating and improving; two cards for them, which looked clickable; an own state "needs you"; an own panel with an own button for the agents; three examples below the field; a tab named Progress; ideas as cards with a picture and a short label; the ideas in the tab Builder, in place of the list or above it; a link "Choose another one"; a link "Your agents and teams" in a narrow window; the headings "Create" and "Improve" in the tab; the two drawings, the blue ground and its dots at the top of the page. Compared as pictures and not taken: the sentences in quotation marks (restless), with thin lines between them (like a settings menu), with a line at their left (without a meaning), in the app's own font (less noticeable), in dark grey with a pale blue line below (restless). Shown and dropped for the sentences: blue in a font of their own, a serif font, blue with an underline under the pointer, a small arrow in front. For the words Create and Improve: a heavy sans-serif font, a warm red-brown, violet (too near to the blue), green (means "done" in the app).

## Surfaces

| ID | What | Where | Pictures |
| --- | --- | --- | --- |
| UIS-101 | Main page | `/agent-builder` | VIS-101 to 105, 109, 110, 118 to 120, 122 to 125, 132 to 134, 136 to 147, 155 |
| UIS-102 | Member settings (the app's drawer) | on UIS-101 | VIS-111 |
| UIS-103 | Main page without a builder | `/agent-builder` | VIS-106 |
| UIS-104 | Agent Packages with the address filled in | `/settings?section=agent-packages&source=<address>` | VIS-107 |
| UIS-105 | Conversation | `/agent-builder/<id>` | VIS-108, 112 to 116, 121, 126 to 131, 135, 148 to 152, 154, 156, 158 |
| UIS-106 | Rows in the left menu | every page | all; a team unfolded: VIS-112, 151, 152; three unfolded: VIS-159; a single agent: VIS-148, 149; two about the same agent: VIS-153; under the pointer: VIS-157; the delete question: VIS-117 |

## Main page

Title and field stand together; what one can do here stands apart from them at the top, the sentences right below.

**Height.** Where the field begins follows only from the height and width of the page, so an agent in the field or a long text makes the page longer downwards and nothing above moves. The part above the field is at least 64 % of the page less 192 px high, then 40 px to the field; but never so high that an agent in the field, the sentences and "More" have no room below it (100 % less 486 px). In a window up to 800 px high the gaps around the title and the sentences are 8 px smaller. Where the field's lower row takes two lines (page up to 760 px wide), the first value is 35 px and the second 30 px less. The free height in the upper part goes above Create and Improve (four parts) and between them and the title (five parts).

| Page, nothing in the field | Above the words | From their sentences to the title | Field begins | Free at the end | With an agent |
| --- | --- | --- | --- | --- | --- |
| 1189 x 862, right side closed (his window; VIS-145) | 90 px | 99 px | 400 px | 116 px | 40 px |
| 805 x 819 (his window; VIS-140, 141) | 77 | 84 | 372 | 101 | 25 |
| 1257 x 819, right side closed (VIS-142) | 77 | 84 | 372 | 101 | 25 |
| 665 x 900 (VIS-101, 102) | 85 | 93 | 389 | 135 | 59 |
| 805 x 720 (VIS-143) | 41 | 46 | 290 | 92 | 16 |
| 1145 x 1080 (VIS-122, 144) | 152 | 176 | 539 | 195 | 119 |
| 547 x 738 (VIS-110, 134) | 33 | 34 | 277 | 93 | 17 |

Below 720 px the gaps get smaller again. Only in a still lower window the page scrolls: at 1280 x 600 all four sentences are seen; with an agent in the field three, and the fourth stands at the edge (VIS-138).

**Title.** "Agent Builder" where New chat has its agent's name, in the same type. Below it `text-sm`, grey: "by Agent Package Creator Team". The name comes from the agent or team with the category and is never a fixed text.

- One builder: a plain line. No arrow, nothing to click.
- Several: a grey arrow at the title opens a menu with each builder's picture, name and description; the chosen one has a check mark. Ours is first and is chosen at first; after that the page keeps his last choice, as it does with runtime and model (REQ-015). The line names the chosen one. Choosing another one clears the settings of single members.
- None: no such line.

**Info: Create and Improve.** Text on the white page, side by side at the top, each word centred above its sentence. No drawing, no coloured ground, no box, line or shadow (DEC-052):

- **Create** "Describe your task and get an agent or agent team."
- **Improve** "Drag and drop an agent or agent team. Say what bothers you, or let it decide."
- *Look.* The word in **Fraunces**, a serif font with soft, full shapes, 44 px, weight 600, letters a little closer (-0.025 em), `gray-900`. It stands nowhere else in the app, so the two words catch the eye by their shape. Only these two words have a font of their own. The sentence in the app's font, 16 px, normal weight, `gray-700`, 6 px below the word, at most 296 px wide, so that both take two lines.
- The words are dark: blue is for what can be clicked. Nothing changes under the pointer, and a click does nothing.
- The Latin part of the font is a file in the app (`assets/fonts/`, 36 KB; nothing is loaded from the network); its Open Font License is in `public/THIRD_PARTY_NOTICES/`. Chinese takes the system's serif font (Songti) for the word.
- Always there, also with an agent in the field and without a builder; no button hides it.
- Sizes follow the width of the page itself, without the menu and the right side:

  | Page | Layout |
  | --- | --- |
  | from 625 px | side by side, at most 768 px, 24 px between them; word 44 px, sentence 16 px |
  | about 480 to 624 px | side by side, 16 px between them; word 36 px, sentence 15 px |
  | narrower | one below the other, 20 px between them; word 32 px, sentence 15 px |
  | window 720 to 760 px high | at least 24 px from the top instead of 36 |
  | window below 720 px high | at least 20 px from the top; word 32 px, sentence 15 px |

- Nothing more is said here: nothing about agents, tests, versions or comments.

**Message field.** New chat's field, unchanged, with the cursor in it.

- Hint while it is empty: "What is your task?". The info at the top tells him what to do, the field asks for it.
- With an agent or team in it: its picture, name and × above the text, and the hint "What bothers you?". Only one fits; another one replaces it.
- An agent comes in by dragging or by a click in the list, or he writes its name. **"@" opens no menu here** (DEC-060), and the hint does not speak of it: in the app a mention tells the builder to hand work to that agent, not to improve it. In the conversation "@" works as everywhere.
- The send button is active when there is text or an agent.
- What is sent for an agent is a fixed order, and below it his own text, if any: "Documentation Writer: evaluate this agent, and improve it where you find a reason. Keep a new version only if I say yes." For a team "evaluate this team". In Chinese: "Documentation Writer：评估这个智能体，有理由改进时就改进。我同意之后，才能保留新版本。" The last sentence is the promise of REQ-006 (DEC-061): without it the builder puts a better version in the place of the old one by itself. It uses the word of the question that comes at the end, "Do you want to keep the new version?", and holds for an agent of a package too, where nothing is replaced. With a text of his own, "This comes first:" stands between them; else "Only test it, change nothing." would contradict the order. It is the first message of the conversation, readable for him. Without an agent, only his text is sent.
- The model used here last is chosen again next time. The first time it is the one New chat would take.

**Members.** Only with a team as builder, 10 px below the field: "All 2 members use these settings · Customize members"; after a change "1 of 2 customized · Edit · Reset". It opens the app's Member settings drawer at the right. All of it is `RunMembersLine` and `RunMemberSettingsDrawer`, as in New chat. A single agent as builder has no such line.

**Right side.** The app's own, with its button, its width and its behaviour (`WorkspaceToolShell`, `RightSideTabs`). The tabs: Builder, then those of New chat: Projects, Files, Terminal, Activity, Token, Artifacts, Computers. The tab Team is there only in a conversation.

- Open at first, with Builder in front. New chat keeps its right side closed; that does not change.
- Open or closed is remembered for this page. When he opens or closes the right side himself, a conversation he opens afterwards follows, as after New chat. That the page is open at first changes nothing elsewhere.
- Each time he comes to the Agent Builder, Builder is in front, also when he left with another tab.
- **Builder stays in sight.** The row of tabs is longer than the panel and scrolls, as today. Builder stands still at its left edge; a soft shadow shows that others lie below it (VIS-133).
- While the member settings are open, they lie over the right side. Afterwards it is as he left it.
- Nowhere else in the app is there a tab Builder, also not in the conversations of the Agent Builder, and none without a builder.

**Sentences.** Below the members line (or below the field, when there is no such line), beginning at the same edge as the text in the field.

| In the field | At first | After "More" |
| --- | --- | --- |
| nothing | Create a video producer for short product videos. | no "More" |
| | Create a team that researches a topic and writes a report. | |
| | Create an assistant that sorts my email and drafts answers. | |
| | I do the same task every week: … | |
| an agent | Learn from the feedback I gave it in the past. | Its answers are too long. |
| | Find where it struggled, and make it work the first time. | It is too slow and costs too much. |
| | Are its instructions clean? Remove what is not needed. | I want to teach it something new: … |
| | It asks me too many questions. | How good is it? Only test it, change nothing. |
| a team | Learn from the feedback I gave it in the past. | Which member makes the most mistakes? |
| | Find where it struggled, and make it work the first time. | Do members do the same work twice? |
| | Are its instructions clean? Remove what is not needed. | It is too slow and costs too much. |
| | Do the members work well together? | How good is it? Only test it, change nothing. |

What he sees is what a click writes.

*Look.* As people know it from the start page of a chat: plain sentences below the field, and the line under the pointer is highlighted. A click opens nothing, it writes into the field; so a sentence never looks like a link. No blue, no underline, no icon in front, and at rest no box, border or ground.

- The app's own font, 16 px, normal weight, `gray-800`; 15 px on a page up to 576 px wide. Lines 22 px, 10 px of room between two sentences; each stands on one line, on a very narrow page on two. The text begins where the text in the field begins.
- 32 px of space (24 px in a window up to 800 px high, 12 px below 720) stand between the members line and the first sentence, so the sentences are a group of their own.
- Under the pointer the line gets a soft grey ground (`gray-50`, corners 8 px), as wide as the field (VIS-146); while it is pressed the ground is a little darker (`gray-100`). The whole line can be clicked. The keyboard's focus shows a thin blue frame.
- "More" with a small round arrow stands as the last line, 14 px, `gray-600`, and behaves in the same way. It puts the other four in the place of these (VIS-137), and the next click brings the first ones back. The page gets no longer, and nothing moves.
- The sentence that stands in the field has no mark; he sees it there. Screen readers are told.

*Behaviour*

- A click writes the sentence and puts the cursor at its end. **It never sends** (VIS-124).
- They stay when there is text in the field, so nothing jumps.
- Another sentence replaces the first one, as long as he did not change it.
- His own words stay. The sentence is added on a new line below them (VIS-132).
- A sentence he did not change goes when the agent it was for is taken out or replaced by another one. What he wrote or changed stays.
- The two with "…" end with a colon in the field and wait for his words. If he sends them so, the builder asks: "What should it learn?"
- The builder answers a question that he sends, and still improves where it finds a reason: "Which member makes the most mistakes?" does not mean "only test it".
- Without a builder there are none.

### Tab Builder

Only the list, without a heading: a switch, Agents or Agent Teams, and the search in one row, the agents and teams below. Switch and search are both 36 px high with 8 px corners, 16 px below the tab row; the row begins at the left edge of the pictures in the list and ends 20 px before the right edge. The rows are 12 px below it; the light background of a row reaches 8 px further out on both sides. For screen readers the switch is named "Your agents and teams" and the list by the chosen side of the switch. At 1440 x 900 sixteen agents are visible without scrolling. It stays the same when one of them is in the field.

**List.** By name: own agents, those of packages, and the builder too. The app's Daily Assistant is left out.

- A row: picture, name, description, each cut off at one line. Pointing at a cut row shows the whole text beside the list.
- Click or drop puts it into the field. The one in the field is marked: pale blue ground, its name blue. Another click or drop replaces it; the × in the field takes it out. While he drags, the field gets a blue border, stronger above the place where he can drop; anywhere left of the right side counts.
- Search looks in the open part, in names and descriptions. No match there, but in the other: "Show 1 under Agent Teams". Nowhere: "No match". Agents or Agent Teams is remembered.

**Narrow window** (less than about 890 px for this page, menu not counted). As in New chat, the app closes the right side and leaves its button in the corner. The sentences stand below the field, and nothing after them (VIS-110).

- The button opens the tabs over the page, the rest dimmed (VIS-109). A click beside it or Escape closes them.
- Choosing an agent there closes it: the agent is in the field, with the cursor behind it, and the sentences for improving it stand below (VIS-134).
- While he drags out of it, it makes way for the field. After the drop it is closed.
- The phone app is out of scope: there the menu item is absent. In a browser as narrow as a phone the page works the same way (VIS-139).

## No builder on this node

Title and info stand as always, without the "by" line. In place of the field: "Agent Builder needs the AutoByteus agent package. Add it in Settings." The first link opens the package on GitHub in the browser. The second opens Agent Packages in Settings, where the address already stands in the field with the cursor in it; he imports it himself. Then the page has its field, without a restart. Until then there is no tab Builder, and the right side is closed, as in New chat; its button and the other tabs work.

If the package is removed later, his conversations stay readable, and the same sentence stands where he would write (VIS-116).

Until the agents and teams were read, the page does not say that something is missing.

## Conversation

The app's own view, of a team or of an agent, whichever the builder is: header, messages, command steps, message field, right side. With a team its coordinator is open at first, and he writes to it (VIS-112); another member opens by its row in the menu. ＋ in the header leads to the main page of the Agent Builder.

**Right side.** Nothing of our own (REQ-018): the tabs of any other conversation, no tab Builder, no steps, no list of results.

| Builder | First tab | Shows |
| --- | --- | --- |
| a team, as ours | Team | what the members write to each other; before the first message the app's "No team messages yet" (VIS-112, 126, 127) |
| a single agent | Activity | its steps, as they run (VIS-148, 149) |

- Open or closed as in any other conversation; in a narrow window the icons at the edge, as everywhere (VIS-129, 135).
- **From the main page into the conversation.** With the right side open, it stays open at the same place and in the same width; only the tab Builder goes, and Team or Activity stands there at once. Nothing else moves.

**The members of a team.** A click on `agent_package_reviewer` in the menu opens its conversation: the message it got, its steps, its answer (VIS-152). He can write to it there as in any team. The middle and its header are the app's; the state in the header is that of the member he sees. So while the reviewer checks a new version, the coordinator says "Idle" and the row in the menu stays blue (VIS-151).

**Writing while it works** (autobyteus-925). The button in the field follows the text: with text it sends (VIS-156), without text it stops the work. Enter only sends, and does nothing in an empty field. The builder answers in the middle of its work and then goes on; "add it now" adds the new agent at once, and the test runs on (VIS-158).

**What the builder writes**

- **What belongs to the builder, not to the app:** every sentence, the files it writes, and how it tests. The texts in the reference show the wished tone and length; they are examples. They live in the package.
- **A look into earlier chats only when he asks for it** (DEC-048), for example with "Learn from the feedback I gave it in the past." or "Find where it struggled, and make it work the first time." Then the builder says in one or two short sentences what it saw in his earlier chats with this agent, for a team also in how the members handed over work: "In your last four chats you asked it twice to shorten the notes, and it needed four tries to find the list of changes." Below it a link, "See what I found", to a short page that it writes at the same time, before it changes or tests anything (VIS-131):
  1. **Your feedback**: what he corrected or asked for again, how often, and in which chats. This comes first: with a good agent he would not have to say it again.
  2. **Where it struggled**: what needed several tries, and what worked in the end.
  3. **What I would change**: a few lines.

  Without earlier chats it says so, writes no such page and goes on with tests (VIS-121 shows the start with earlier chats). With any other sentence, his own words or none, it neither looks there nor speaks of it: it says in one sentence what the agent does, and begins to test it or to write the new version.
- **Questions** are the last sentence of its message, in plain text: "Do you want to keep the new version?" He answers in the field. No buttons, no own state.
- **A result:** the verdict in words first, then a short why, what was not tested, the model, and a link to the page with the outputs. The link opens the file as the app opens any file, in the tab Files (VIS-150). There the page is narrow, and old and new stand one below the other; with the app's button "Maximize view" they stand side by side (VIS-113).
- **Evaluation instances** appear only as ordinary steps with the names of the app's tools, `start_evaluation_instance` and `stop_evaluation_instance`. Their rows have no text beside the name, as in the app today; which version is meant stands in the commands between them ("old", "new"), with which the builder talks to an instance.
- **An existing agent** changes only after his yes. The order the page sends with an agent asks for it, and the builder says so before it compares. When he only writes a name and puts nothing into the field, no order is sent; then the builder follows his own words and its skill (DEC-061).
- **An agent from a package** stays as it is, also after his yes (DEC-018): the next update of the package would overwrite a change. The new version becomes an agent of his own with a name he can tell apart, and the builder says where it stands: "Done. The new version is **Research Assistant (improved)**. You find it under Agents, and it is yours. Research Assistant stays there as it was: it belongs to the package autobyteus-agents, and the next update would overwrite a change." (VIS-154). Both stand in the list afterwards (VIS-155). Before the comparison the builder does not promise a replacement either. The name is the builder's to choose; required is that it differs and begins with the old one, so that both stand together. A package linked from a folder of his own is changed there, as today.
- **A new agent** is evaluated and improved first, then added. The builder says: "If you want it earlier, write "add it now"." He need not stop it for that.
- **Stop** is the app's stop in the message field. "Go on" continues.
- **No login** for the runtime: the builder says what is missing, where to set it up, and what he can do without it (VIS-114).
- **After a restart** of the app the dot is grey and the unfinished steps are marked as stopped. Any message goes on from there (VIS-115).

**States.** The app's own, in the conversation and at the dot of its row: just started (VIS-126), at work (VIS-112, 148), a question to him (VIS-108), finished (VIS-127, 149), stopped (VIS-128), after a restart (VIS-115), no login (VIS-114). If the builder asks with the app's own question tool (`request_user_action`), the app shows its hand at the row, as everywhere; nothing is needed here for it.

## Rows in the left menu

- One row for each conversation. Its name is the agent's or team's he wants to improve, or else what he wrote first.
- **A single agent as builder:** dot, name, age. No arrow, nothing below (VIS-148).
- **A team as builder:** a small arrow at the left edge, dot, name, age. No people sign: arrow and members say "team", as in Workspaces, and the name has the room. Unfolded, its members stand below it with their own dots, drawn by the app's own list of members (`WorkspaceTeamExecutionTree`); the one he sees is highlighted.
  - Opening the conversation unfolds it, also when he opens it by sending the first message; the coordinator is chosen.
  - A click on a member opens that member's conversation.
  - The arrow only folds and unfolds; it opens nothing. A click on the row of the open conversation does the same. The row tells a screen reader, as the arrow does, whether it is unfolded.
  - Nothing slides when rows are folded or unfolded (`tickets/done/app-builder-page-1083/ui-ux-spec.md`, autobyteus-1083).
  - A conversation he has not opened is folded. An opened one stays unfolded until he folds it, also when he opens another one (D9a, VIS-159). The page keeps this until it is loaded again.
- The menu above Workspaces scrolls, as today. At 1512 x 862 it shows the other places down to Memory with one team unfolded (VIS-156), and all five conversations and Projects with three (VIS-159). The names of the members are never cut off.
- The dot is the app's: blue working, green idle, grey offline. For a team it is the highest state of all members: blue also while only the reviewer works (VIS-151).
- The age, "now", "4m", "1d", stands at the right, as in the app's run rows. A member's age shows only under the pointer.
- In the place: the newest five, those that work and the open one, then "Earlier" for all others. On every other page: those that work, and those with a message in the last 24 hours.
- The open conversation is highlighted instead of the menu item: with a team its name in bold and the ground at the member he sees; with an agent, or folded, the ground at the row.
- Under the pointer a bin takes the place of the age (VIS-157). It asks: "Delete this conversation? This can't be undone. Your agents, teams and files stay." (DEC-062) While it works, the button says "Stop and delete".
- These conversations are not listed in Workspaces.

## Journeys

| ID | Journey | Start (see `prototype-scenarios.md`) | End |
| --- | --- | --- | --- |
| UXJ-101 | **Improve one he has.** Drag or click Documentation Writer, send without text. The conversation opens with its two members in the menu. The agent is evaluated, a new version is written, the reviewer checks it (a click on it shows how), old and new are compared. Answer "Yes" | `empty` | "Done. Documentation Writer works like this from your next chat on." |
| UXJ-102 | **Create one.** Write "I want an agent that turns my meeting notes into tasks", answer the question. It is created, evaluated, improved and added | `empty` | "Meeting Tasks is ready. You find it under Agents." |
| UXJ-103 | **Another model for the reviewer.** Customize members, agent_package_reviewer, Model, Done, send. The conversation's settings show each member with its own | any | Both members run with their own model |
| UXJ-104 | **Several at once.** Two conversations work while a third asks; he moves between them in the menu | `at_work` | Each has its own dot and its own result |
| UXJ-105 | **Another builder.** Arrow, House Style Builder, send | `builderPackage` = `two` | The conversation is with this agent; no members line, and one row without arrow or members |
| UXJ-106 | **First time without the package.** Add it in Settings, Import Package, back to Agent Builder | `builderPackage` = `missing` | The field is there |
| UXJ-108 | **With a sentence.** Documentation Writer into the field, "Learn from the feedback I gave it in the past." (or "How good is it? Only test it, change nothing."), send. After the builder's first sentence open "See what I found"; at the end "See old and new beside each other" | `empty`, or `at_work`: the conversation Documentation Writer began so and stands at the question | Improved, or only tested, with a link to what it wrote |
| UXJ-109 | **One from a package.** Drag or click Research Assistant, send. Answer "Yes, keep it.", then open Agent Builder and search "Research" | `empty` | "The new version is Research Assistant (improved)"; both stand in the list |
| UXJ-110 | **Say something while it works.** In the conversation "I want an agent that turns …" write "add it now" and press Enter | `at_work` | "Meeting Tasks is ready"; the test goes on |
| UXJ-107 | **Stop and go on; after a restart; without a login** | `at_work`, `restarted`, `could_not_run` | The work goes on after his message |

## Words

- Exact texts: `localization/messages/en/agentBuilder.ts` and `zh-CN/agentBuilder.ts`. In Chinese the name Agent Builder stays; "by" is "由 … 负责".
- As little text as possible. Create and Improve say what one can do here, in one sentence each.
- The tab is "Builder" in Chinese too, like the name of the place.
- Members stand with the names the app shows for every team today, such as `agent_package_creator`. Better names would be a change for all teams, not for this page.

## Look, keyboard, motion

- Everything comes from the app: `ChatComposer`, model menu, `RunMembersLine`, the drawer, `StatusDot`, `TeamAggregateStatusDot`, `WorkspaceTeamExecutionTree`, dialog, run view. New are the title with its line and menu, the info with its font, the sentences, the tab Builder with the list, and the sentence without a builder (`components/builder/`). Changed in the app's own parts: one more tab that stays in sight (`TabList`, `RightSideTabs`), and New chat's frame can start open (`WorkspaceToolShell`). Sizes and colours are taken from New chat and the app's right side; the switch between Agents and Agent Teams is that of the Key Vault.
- Menu icon: `heroicons:wrench-screwdriver`, after Agent Orgs.
- Keyboard: sentences and rows are buttons. In the menu a row, its arrow and its bin are reached one after the other; the arrow says whether it is unfolded. The sentences are reached with Tab after the members line; after "More" the first new one has the focus. Arrow keys change the tab, switch between Agents and Agent Teams and move in the builder menu; Enter on a row or a sentence chooses it, and the focus goes to the field. Escape closes the menu, the tabs over the page, the drawer and the dialog; the focus returns.
- Icon buttons have a name for screen readers; chosen rows and tabs say so.
- Motion: only the app's own, and none when the user wants less.

## Requirements

| Requirements | Where |
| --- | --- |
| UC-001, REQ-001, REQ-015, AC-001, AC-011, DEC-026, DEC-027 | Main page: title, info, field, model |
| UC-002, REQ-004, REQ-022, AC-003 | Field and list; UXJ-101 |
| UC-003, REQ-003, REQ-005, AC-002 | UXJ-102 |
| UC-004, UC-005, UC-015, REQ-008, REQ-013, REQ-017, AC-006 | Conversation: a result, evaluation instances |
| UC-006, REQ-006, AC-005, DEC-018, DEC-061 | The order in Message field; conversation: his yes, an agent from a package; UXJ-101, UXJ-109 |
| DEC-048 | Conversation: a look into earlier chats when he asks; UXJ-108. REQ-025, AC-020 and AC-024 are not in this ticket |
| UC-007, REQ-009, REQ-014, AC-007 | Rows; UXJ-104 |
| UC-008, REQ-012, AC-010 | Conversation: no login |
| UC-009, UC-011, REQ-010, AC-008, DEC-062 | Rows; after a restart; stop; delete |
| UC-016, REQ-020, AC-015 | No builder on this node; UXJ-106 |
| REQ-026, AC-021, DEC-028, DEC-051, DEC-053 to DEC-056 | Sentences; narrow window; UXJ-108 |
| REQ-016, DEC-028, DEC-029, AC-023 | Conversation: evaluation instances are two steps; the rest is the app's inside |
| REQ-018, AC-022, DEC-031, DEC-057 | Right side; conversation: right side |
| REQ-021, AC-016 | The page reads the builder's name and kind; old conversations stay readable |
| REQ-024, AC-019, DEC-059, DEC-063 | Members; the members of a team; rows; UXJ-103 |
| DEC-060 | Message field: no "@" menu |
| REQ-002, 007, 011, 019, 023, UC-010, UC-014 and their criteria | The builder's work or the app's inside; nothing of their own to see on the page |

## Pictures

In `visual-references/`. Window 1440 x 900; 109, 110, 129 and 134: 870 x 738; 140 to 142: 1580 x 819, the size of his window; 122, 123, 138, 139 and 143 to 147 as they say; 151 to 159: 1512 x 862. They show the approved state `92af6daf`; the merge after it changed nothing in them. VIS-001 to VIS-083 showed earlier designs and are deleted.

| ID | Shows |
| --- | --- |
| VIS-101 | Main page: sentences for creating below the field, his agents at the right |
| VIS-102 | An agent in the field: sentences for improving it, the agent marked in the list |
| VIS-103 | The list of Agent Teams |
| VIS-104 | Right side closed |
| VIS-105 | Several builders, menu open |
| VIS-106 | No builder on this node |
| VIS-107 | Agent Packages with the address filled in |
| VIS-108 | Conversation with the team at "Do you want to keep the new version?": the verdict and the link stand in the conversation; the tab Team at the right |
| VIS-109 | Narrow window, the list opened over the page |
| VIS-110 | Narrow window: the sentences, nothing after them |
| VIS-111 | Member settings, the reviewer with another model |
| VIS-112 | Conversation with the team at work: its row unfolded, four others folded |
| VIS-113 | The builder's page with old beside new, after "Maximize view" |
| VIS-114 | No login for a test |
| VIS-115 | After a restart of the app |
| VIS-116 | Conversation after the package was removed |
| VIS-117 | Delete question |
| VIS-118 | Main page in Chinese |
| VIS-119 | A single agent as builder: no members line |
| VIS-120 | While dragging |
| VIS-121 | He asked to learn from his feedback: what the builder saw in earlier chats |
| VIS-122 | Main page on a large screen, 1920 × 1080 |
| VIS-123 | Main page where there is no room side by side, 780 × 900 |
| VIS-124 | After a click on the first sentence for creating |
| VIS-125 | A team in the field, with its sentences |
| VIS-126 | Conversation, just started |
| VIS-127 | Conversation with the team, finished |
| VIS-128 | Conversation, stopped |
| VIS-129 | Narrow window, conversation |
| VIS-130 | Conversation in Chinese |
| VIS-131 | The builder's page "what I found", after "Maximize view" |
| VIS-132 | His own words, and a sentence added below them |
| VIS-133 | Another tab chosen: Builder stays in sight |
| VIS-134 | Narrow window: an agent in the field |
| VIS-135 | Conversation with the right side collapsed |
| VIS-136 | The other sentences for improving, in Chinese |
| VIS-137 | The other sentences for improving, after "More" |
| VIS-138 | Low window, 1280 × 600 |
| VIS-139 | As narrow as a phone, 390 × 844 |
| VIS-140 | The size of his window, nothing in the field |
| VIS-141 | The size of his window, an agent in the field |
| VIS-142 | The size of his window, right side closed |
| VIS-143 | A lower window, 1580 × 720, an agent in the field |
| VIS-144 | Large screen, 1920 × 1080, an agent in the field |
| VIS-145 | His latest window, 1512 × 862, right side closed, nothing in the field |
| VIS-146 | The same window, an agent in the field, the pointer on a sentence |
| VIS-147 | The same window in Chinese, an agent in the field |
| VIS-148 | Conversation with a single agent as builder, at work: Activity at the right |
| VIS-149 | The same, finished |
| VIS-150 | "See old and new beside each other", as the link opens it |
| VIS-151 | The reviewer checks the new version: the row blue, the coordinator idle |
| VIS-152 | The reviewer's conversation |
| VIS-153 | Two conversations about the same agent, told apart by their age |
| VIS-154 | The end with an agent from a package |
| VIS-155 | Afterwards both stand in the list |
| VIS-156 | Writing while it works: the button sends |
| VIS-157 | A row under the pointer: the bin in place of the age |
| VIS-158 | "add it now" in the middle of the work |
| VIS-159 | Three opened conversations, all unfolded |

Only examples, not required: all agents and teams besides ours, all conversations, tasks, outputs and verdicts, model names, dates, the contents of Workspaces.

## Not real in the reference

- The builder is scripted. The listed agents, the meeting example and the mail example have texts of their own; any other sentence gets general ones. Each sentence has its own short answer; the page "what I found" stays the same for an agent, whatever was sent. A test takes seconds. What the reviewer answers when he writes to it is one fixed sentence.
- A single agent as builder that hands work to others would get the app's own rows for it below its row; the reference does not show this.
- No evaluation instance is started; IDs, ports and folders in the steps are invented, and importing the package downloads nothing.
- The settings of a conversation always name `prototype-workspace`, also when he chose another workspace.
- Which of several builders he chose is remembered only until the page is loaded again; the app keeps it.
- The Chinese page shows the invented agents with their English descriptions, as an app with these agents would.

## Open

- Outside this ticket, noted by the Solution Designer for the builder's skill (package `autobyteus-agents`): ask before keeping a new version also when he only wrote the agent's name (until then REQ-006 holds only with an agent in the field, DEC-061); and whether it asks with `request_user_action`.
- For the architecture phase: "working" must also cover the time in which the agents work in the evaluation instances and the builder itself waits. The page only needs the state.
