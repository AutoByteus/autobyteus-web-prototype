# UI/UX Specification: Agent Builder

## Status

- Status: `Ready for User Review`. The page is settled; the user's final approval is still to come
- Request / ticket: autobyteus-927, design ticket `evaluations-927`, package `agent-evaluation-place-927`
- Requirements: SR-076 (DEC-048, DEC-050 to DEC-055). The arrow of DEC-055 is refused by the user on the page and not in the design
- Review URL: `http://127.0.0.1:3927/agent-builder`
- User confirmation: `Pending`. So far his words on single points, through the Solution Designer: the New chat page with this title (SR-025), no install button (SR-026), plain questions (SR-027), one button for the panel (SR-028), a team is set up like a team (SR-029), "by" and the builder's name (SR-030), one short sentence each for Create and Improve (SR-033). From himself: this text flat, readable (not grey) and at the top of the page, title and field in the middle as before, an info button on the right, then a larger, more stylish font and a diagram drawn in code; of that: "This is great", now without the info button, always there, good at every window size, and Improve says that he may leave it to the agent; that page is accepted (SR-037). New since then, on his wish: ideas to click, and a tab that shows the progress and the results (SR-038); then the app's own tabs at the right with one additional tab, and more ideas for improving, first of all learning from his feedback (SR-039, SR-040). The ideas as cards with a picture and two to five words he did not like: "It looks like a button the user can click, instead of like questions or ideas"; now they are whole sentences (SR-041). They stood in the tab at the right; he wants them "at the bottom of the main area, the main chat area, like earlier": below the message field (SR-042). Of the question above the list in the tab: "The UI in this area is so strange. Just remove the 'Which agent or team should get better?'. That text."; it is removed. On 2026-12-30: the sentences are to be more noticeable, "for example, color, etc."; the link "Your agents and teams" in a narrow window goes, "there was already … a collapse button on the top right corner"; and the height is to be shared out better: "at the bottom, there are a lot of empty space … in the upper area, it looks like … content has squeezed". Of the page that answered this he saw way A of the sentences and said nothing against it. Of its top: "It makes your eye looks not so clean … if the font itself becomes a little bit more recognizable, the font has more styles, I think maybe we don't need the pictures … We can make it as a completely white background" (SR-073). The font of Create and Improve he left to us: way A. Then of the sentences: "a little bit lower … a little bit too highlighted … not in blue"; of a serif font for them: "Any other, like, not so weird fonts? Make the fonts like normal fonts"; of the underline: "normally people use underline to represent that it's a link"; of a small arrow in front: "it's even worse. Anyway, remove that arrow and when I click it, you just highlight it. That's it … just follow industry"
- Last check in the browser: 2026-12-30, English and Chinese, from 390 x 844 to 2560 x 1300. The builder's answers to the sentences for improving, to other words and to none were read in both languages
- Source: `autobyteus-web` at `origin/personal` `8a5a843427`. Design repository `autobyteus-web-design`, base `0c0a91d7`, `personal` `cc9e01d7` merged on 2026-12-28, branch `design/evaluations-927`

## In short

One menu item, **Agent Builder**. It is New chat's page with another title: the same message field, and beside it the app's tabs with one more, **Builder**. There stand all agents and teams the user has. Below the field stand sentences to click, for somebody who does not know what to ask for. He drags one into the field to have it evaluated and improved, or writes what a new one should do. After sending, it is an ordinary conversation of the app; the same tab then shows the steps of the work and the results. The builder works to the end by itself and asks, in plain text, only what the user must decide.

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
| D4 | One tab more in the app's own right side: **Builder**, first and open from the start, on the main page and in the conversations. All other tabs stay | "You can have just one additional tab, but you also don't lose the functionality from the other tabs" (DEC-031) |
| D4a | On the main page it is the list of all agents and teams, always. The one in the field is marked, another click or drop replaces it | He sees what he can improve (DEC-022), and changing his mind needs no extra link |
| D5 | The chosen agent stands in the field as an item with ×. Then sending needs no text | Fastest way to a result (REQ-004) |
| D6 | The app's own button opens and closes the right side. There is no second panel and no second button | REQ-018 |
| D7 | A team as builder is set up as in New chat, with the app's own line and drawer for the members | The user knows it from there (REQ-024) |
| D8 | The conversation is the app's own view of an agent or a team, with the tab Builder | The builder can change without an app release (DEC-019) |
| D8a | In a conversation the tab Builder shows the steps of the work and its results, both named by the builder | He sees where the work stands and finds the results without reading the conversation. The app knows no step by name (DEC-030) |
| D9 | The conversations stand under the menu item, one row each, with the app's dots | Visible from every page (REQ-014) |
| D10 | Without a builder, one sentence with two links stands in place of the field | The page installs nothing (DEC-025) |

Tried and dropped, on the user's word: a list of evaluations with result pages; a page with two boxes; cards for progress and verdict; answer buttons; two computers with a sign-in; a button that installs the package; two paragraphs that explain creating and improving; two cards for them, which looked clickable; an own state "needs you"; an own panel with an own button for the agents; three examples below the field; a tab named Progress; ideas as cards with a picture and a short label; the ideas in the tab Builder, in place of the list or above it; a link "Choose another one"; a link "Your agents and teams" in a narrow window; the headings "Create" and "Improve" in the tab; the two drawings, the blue ground and its dots at the top of the page. Compared as pictures and not taken: the sentences in quotation marks (restless), with thin lines between them (like a settings menu), with a line at their left (without a meaning), in the app's own font (less noticeable), in dark grey with a pale blue line below (restless). Shown and dropped for the sentences: blue in a font of their own, a serif font, blue with an underline under the pointer, a small arrow in front. For the words Create and Improve: a heavy sans-serif font, a warm red-brown, violet (too near to the blue), green (means "done" in the app).

## Surfaces

| ID | What | Where | Pictures |
| --- | --- | --- | --- |
| UIS-101 | Main page | `/agent-builder` | VIS-101 to 105, 109, 110, 118 to 120, 122 to 125, 132 to 134, 136 to 139 |
| UIS-102 | Member settings (the app's drawer) | on UIS-101 | VIS-111 |
| UIS-103 | Main page without a builder | `/agent-builder` | VIS-106 |
| UIS-104 | Agent Packages with the address filled in | `/settings?section=agent-packages&source=<address>` | VIS-107 |
| UIS-105 | Conversation | `/agent-builder/<id>` | VIS-108, 112 to 116, 121, 126 to 131, 135 |
| UIS-106 | Rows in the left menu | every page | all; the delete question: VIS-117 |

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
- The send button is active when there is text or an agent.
- What is sent for an agent is a fixed order, and below it his own text, if any: "Documentation Writer: evaluate this agent, and improve it where you find a reason." With a text of his own, "This comes first:" stands between them; else "Only test it, change nothing." would contradict the order. It is the first message of the conversation, readable for him. Without an agent, only his text is sent.
- The model used here last is chosen again next time. The first time it is the one New chat would take.

**Members.** Only with a team as builder, 10 px below the field: "All 2 members use these settings · Customize members"; after a change "1 of 2 customized · Edit · Reset". It opens the app's Member settings drawer at the right. All of it is `RunMembersLine` and `RunMemberSettingsDrawer`, as in New chat. A single agent as builder has no such line.

**Right side.** The app's own, with its button, its width and its behaviour (`WorkspaceToolShell`, `RightSideTabs`). The tabs: Builder, then those of New chat: Projects, Files, Terminal, Activity, Token, Artifacts, Computers. The tab Team is there only in a conversation.

- Open at first, with Builder in front. New chat keeps its right side closed; that does not change.
- Open or closed is one choice for the Agent Builder, its main page and its conversations, and is remembered. New chat and Workspaces keep their own.
- Each time he comes to the Agent Builder, Builder is in front, also when he left with another tab.
- **Builder stays in sight.** The row of tabs is longer than the panel and scrolls, as today. Builder stands still at its left edge; a soft shadow shows that others lie below it (VIS-133).
- While the member settings are open, they lie over the right side. Afterwards it is as he left it.
- Nowhere else in the app is there a tab Builder, and none without a builder.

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

### Tab Builder on the main page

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

The app's own view, of a team or of an agent, whichever the builder is: header, messages, command steps, message field, tabs at the right, with Builder in front. With a team he writes to its coordinator, and the tab Team shows what the members write to each other. ＋ in the header leads to the main page of the Agent Builder.

- **What belongs to the builder, not to the app:** every sentence, the files it writes, and how it tests. The texts in the reference show the wished tone and length; they are examples. They live in the package.
- **A look into earlier chats only when he asks for it** (DEC-048), for example with "Learn from the feedback I gave it in the past." or "Find where it struggled, and make it work the first time." Then the builder says in one or two short sentences what it saw in his earlier chats with this agent, for a team also in how the members handed over work: "In your last four chats you asked it twice to shorten the notes, and it needed four tries to find the list of changes." Below it a link, "See what I found", to a short page that it publishes at the same time, before it changes or tests anything (VIS-131):
  1. **Your feedback**: what he corrected or asked for again, how often, and in which chats. This comes first: with a good agent he would not have to say it again.
  2. **Where it struggled**: what needed several tries, and what worked in the end.
  3. **What I would change**: a few lines.

  Without earlier chats it says so, publishes no such page and goes on with tests (VIS-121 shows the start with earlier chats). With any other sentence, his own words or none, it neither looks there nor speaks of it: it says in one sentence what the agent does, and begins to test it or to write the new version.
- **Questions** are the last sentence of its message, in plain text: "Do you want to keep the new version?" He answers in the field. No buttons, no own state.
- **A result:** the verdict in words first, then a short why, what was not tested, the model, and a link to the page with the outputs. The link opens the file as the app opens any file; enlarged, old and new stand side by side (VIS-113).
- **Evaluation instances** appear only as ordinary steps with the names of the app's tools, `start_evaluation_instance` and `stop_evaluation_instance`. Their rows have no text beside the name, as in the app today; which version is meant stands in the commands between them ("old", "new"), with which the builder talks to an instance.
- **An existing agent** changes only after his yes. The builder says so before it compares.
- **A new agent** is evaluated and improved first, then added. "Add it now" gives it to him earlier.
- **Stop** is the app's stop in the message field. "Go on" continues.
- **No login** for the runtime: the builder says what is missing, where to set it up, and what he can do without it (VIS-114).
- **After a restart** of the app the dot is grey and the unfinished steps are marked as stopped. Any message goes on from there (VIS-115).

### Tab Builder in a conversation

The same tab, first and in front whenever he opens a conversation of the Agent Builder. The app's other tabs stand behind it, unchanged. Conversations outside the Agent Builder do not have it.

**Steps.** One line each, one below the other, joined by a thin line. The builder writes them, in the language of the conversation, two to five words: "Write a new version", "Check the new version", "Test old and new", "Your decision"; "Look at your earlier chats" comes first when he asked for that.

| Step | Sign | Text |
| --- | --- | --- |
| done | green circle with a check mark, the app's own | `gray-700` |
| running | the app's blue circle, turning | dark, medium |
| not finished, but nothing runs: a question to him, stopped, after a restart | blue ring with a dot, still | dark, medium |
| not yet | grey ring | `gray-500` |

**Results.** Below the steps, under the word "Results", the files the builder has published, each with a short name from the builder: "What I found", "Old and new", "Test results". The newest is last. "What I found" is there only when he asked for a look into earlier chats; then it comes early, after the first step, and he can read it while the work goes on. No word "Results" while there is none.

- A click opens the file as the app opens any file, enlarged at once, since old and new stand side by side in it. × or Escape leads back to Builder.
- The link in the builder's last message stays as well.

**States**

| State | What he sees | Picture |
| --- | --- | --- |
| Just started | "No steps yet", until the builder has written them | VIS-126 |
| At work | One step runs; what is published so far can be opened | VIS-112 |
| A question to him | The step waits, still; a decision is a step of its own, "Your decision" | VIS-108 |
| Finished | All steps done, results below | VIS-127 |
| Stopped | The step stands still. "Go on": it runs again. "No": steps that were not done leave the list | VIS-128 |
| After a restart | As stopped; steps and results are still there | VIS-115 |
| No login | The step that needs it stands still | VIS-114 |
| Without results | Only the steps, also at the end | VIS-128 |

- The list may change on the way: a step is added when the builder writes another version, or left out when it is not needed ("Only test it, change nothing" has no new version and no decision).
- When he asks for something more after the end, a new list takes the place of the old one. The results stay.
- Nothing else is here: no percent, no times, no explaining text, nothing about evaluation instances.
- Collapsed, or in a narrow window, the app shows its tabs as icons at the edge; there Builder is the first (`heroicons:wrench-screwdriver`, as in the menu; VIS-135). In a narrow window it does not open by itself, since it would cover the conversation. A click opens it over the page (VIS-129).
- How the builder tells the app its steps leaves no row in the conversation. The step `publish_artifacts` is the app's own; the short name is the file's description there.

## Rows in the left menu

- One row for each conversation, also with a team as builder. Its name is the agent's or team's, or else what he wrote first.
- The dot and its words for screen readers are the app's: blue working, green idle, grey offline.
- In the place: the newest five, those that work and the open one, then "Earlier" for all others. On every other page: those that work, and those with a message in the last 24 hours.
- The open conversation is highlighted instead of the menu item.
- A bin on the row, when pointing at it and on the open one, asks: "Delete this conversation? The files written for it go too. Your agents and teams stay." While it works, the button says "Stop and delete".
- These conversations are not listed in Workspaces.

## Journeys

| ID | Journey | Start (see `prototype-scenarios.md`) | End |
| --- | --- | --- | --- |
| UXJ-101 | **Improve one he has.** Drag or click Documentation Writer, send without text. The agent is evaluated, a new version is written, the reviewer checks it, old and new are compared. Answer "Yes" | `empty` | "Done. Documentation Writer works like this from your next chat on." |
| UXJ-102 | **Create one.** Write "I want an agent that turns my meeting notes into tasks", answer the question. It is created, evaluated, improved and added | `empty` | "Meeting Tasks is ready. You find it under Agents." |
| UXJ-103 | **Another model for the reviewer.** Customize members, agent_package_reviewer, Model, Done, send. The conversation's settings show each member with its own | any | Both members run with their own model |
| UXJ-104 | **Several at once.** Two conversations work while a third asks; he moves between them in the menu | `at_work` | Each has its own dot and its own result |
| UXJ-105 | **Another builder.** Arrow, House Style Builder, send | `builderPackage` = `two` | The conversation is with this agent; no members line |
| UXJ-106 | **First time without the package.** Add it in Settings, Import Package, back to Agent Builder | `builderPackage` = `missing` | The field is there |
| UXJ-108 | **With a sentence.** Documentation Writer into the field, "Learn from the feedback I gave it in the past." (or "How good is it? Only test it, change nothing."), send. Follow the steps in the tab; after the first sentence open "What I found", Escape | `empty`, or `at_work`: the conversation Documentation Writer began so and stands at the question | Improved, or only tested: "Test results" |
| UXJ-107 | **Stop and go on; after a restart; without a login** | `at_work`, `restarted`, `could_not_run` | The work goes on after his message |

## Words

- Exact texts: `localization/messages/en/agentBuilder.ts` and `zh-CN/agentBuilder.ts`. In Chinese the name Agent Builder stays; "by" is "由 … 负责".
- As little text as possible. Create and Improve say what one can do here, in one sentence each.
- The tab is "Builder" in Chinese too, like the name of the place; its results are "成果". Steps and names of results are the builder's, not the app's.
- Members stand with the names the app shows for every team today, such as `agent_package_creator`. Better names would be a change for all teams, not for this page.

## Look, keyboard, motion

- Everything comes from the app: `ChatComposer`, model menu, `RunMembersLine`, the drawer, `StatusDot`, dialog, run view. New are the title with its line and menu, the info with its font, the sentences, the tab Builder with the list and the steps, and the sentence without a builder (`components/builder/`). Changed in the app's own parts: one more tab that stays in sight (`TabList`, `RightSideTabs`, `RightSidebarStrip`), and New chat's frame can start open (`WorkspaceToolShell`). Sizes and colours are taken from New chat and the app's right side; the switch between Agents and Agent Teams is that of the Key Vault.
- Menu icon: `heroicons:wrench-screwdriver`, after Agent Orgs.
- Keyboard: sentences, rows and results are buttons. The sentences are reached with Tab after the members line; after "More" the first new one has the focus. Arrow keys change the tab, switch between Agents and Agent Teams and move in the builder menu; Enter on a row or a sentence chooses it, and the focus goes to the field. Escape closes the menu, the tabs over the page, the drawer and the dialog; the focus returns.
- Icon buttons have a name for screen readers; chosen rows and tabs say so.
- Motion: only the app's own, and none when the user wants less.

## Requirements

| Requirements | Where |
| --- | --- |
| UC-001, REQ-001, REQ-015, AC-001, AC-011, DEC-026, DEC-027 | Main page: title, info, field, model |
| UC-002, REQ-004, REQ-022, AC-003 | Field and list; UXJ-101 |
| UC-003, REQ-003, REQ-005, AC-002 | UXJ-102 |
| UC-004, UC-005, UC-015, REQ-008, REQ-013, REQ-017, AC-006 | Conversation: a result, evaluation instances |
| UC-006, REQ-006, AC-005 | Conversation: his yes; UXJ-101 |
| DEC-048 | Conversation: a look into earlier chats when he asks; UXJ-108. REQ-025, AC-020 and AC-024 are not in this ticket |
| UC-007, REQ-009, REQ-014, AC-007 | Rows; UXJ-104 |
| UC-008, REQ-012, AC-010 | Conversation: no login |
| UC-009, UC-011, REQ-010, AC-008 | Rows; after a restart; stop; delete |
| UC-016, REQ-020, AC-015 | No builder on this node; UXJ-106 |
| REQ-026, AC-021, DEC-028, DEC-051, DEC-053 to DEC-055 | Sentences; narrow window; UXJ-108 |
| REQ-027, AC-022, DEC-030 | Tab Builder in a conversation; UXJ-101, 107, 108 |
| REQ-016, DEC-028, DEC-029, AC-023 | Conversation: evaluation instances are two steps; the rest is the app's inside |
| REQ-018, DEC-031 | Right side |
| REQ-021, AC-016 | The page reads the builder's name and kind; old conversations stay readable |
| REQ-024, AC-019 | Members; UXJ-103 |
| REQ-002, 007, 011, 019, 023, UC-010, UC-014 and their criteria | The builder's work or the app's inside; nothing of their own to see on the page |

## Pictures

In `visual-references/`. Window 1440 x 900; 109, 110, 129 and 134: 870 x 738; 140 to 142: 1580 x 819, the size of his window; 122, 123, 138, 139 and 143 to 147 as they say. They show the current state and are taken again for the final approval only where something changes. VIS-001 to VIS-083 showed earlier designs and are deleted.

| ID | Shows |
| --- | --- |
| VIS-101 | Main page: sentences for creating below the field, his agents at the right |
| VIS-102 | An agent in the field: sentences for improving it, the agent marked in the list |
| VIS-103 | The list of Agent Teams |
| VIS-104 | Right side closed |
| VIS-105 | Several builders, menu open |
| VIS-106 | No builder on this node |
| VIS-107 | Agent Packages with the address filled in |
| VIS-108 | Conversation with the team at "Do you want to keep the new version?", with both results in the tab Builder |
| VIS-109 | Narrow window, the list opened over the page |
| VIS-110 | Narrow window: the sentences, nothing after them |
| VIS-111 | Member settings, the reviewer with another model |
| VIS-112 | Conversation while the builder works; a step runs |
| VIS-113 | The builder's page with old beside new, opened from Results |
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
| VIS-127 | Conversation, finished |
| VIS-128 | Conversation, stopped |
| VIS-129 | Narrow window, conversation with Builder opened |
| VIS-130 | Conversation in Chinese |
| VIS-131 | The builder's page "What I found", opened from Results |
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

Only examples, not required: all agents and teams besides ours, all conversations, tasks, outputs and verdicts, model names, dates, the contents of Workspaces.

## Not real in the reference

- The builder is scripted. The listed agents, the meeting example and the mail example have texts of their own; any other sentence gets general ones. Each sentence has its own short answer; "What I found" stays the same for an agent, whatever was sent. A test takes seconds.
- The steps are scripted with the conversation, too. The app needs a way for the builder to write them; there is none today.
- No evaluation instance is started; IDs, ports and folders in the steps are invented, and importing the package downloads nothing.
- The settings of a conversation always name `prototype-workspace`, also when he chose another workspace.
- Which of several builders he chose is remembered only until the page is loaded again; the app keeps it.
- The Chinese page shows the invented agents with their English descriptions, as an app with these agents would.

## Open

- The user's final approval.
- For the architecture phase: "working" must also cover the time in which the agents work in the evaluation instances and the builder itself waits. The page only needs the state.
