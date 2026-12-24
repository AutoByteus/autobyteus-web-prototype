# UI/UX Specification: Agent Builder

## Status

- Status: `Ready for User Review`. The page is settled; the user's final approval is still to come
- Request / ticket: autobyteus-927, design ticket `evaluations-927`, package `agent-evaluation-place-927`
- Requirements: SR-038
- Review URL: `http://127.0.0.1:3927/agent-builder`
- User confirmation: `Pending`. So far his words on single points, through the Solution Designer: the New chat page with this title (SR-025), no install button (SR-026), plain questions (SR-027), one button for the panel (SR-028), a team is set up like a team (SR-029), "by" and the builder's name (SR-030), one short sentence each for Create and Improve (SR-033). From himself: this text flat, readable (not grey) and at the top of the page, title and field in the middle as before, an info button on the right, then a larger, more stylish font and a diagram drawn in code; of that: "This is great", now without the info button, always there, good at every window size, and Improve says that he may leave it to the agent; that page is accepted (SR-037). New since then, on his wish: examples to click, and a tab that shows the progress and the results (SR-038)
- Last check in the browser: 2026-12-24, English and Chinese, from 780 x 900 to 1920 x 1080
- Source: `autobyteus-web` at `origin/personal` `8a5a843427`. Design repository `autobyteus-web-design`, base `0c0a91d7`, branch `design/evaluations-927`

## In short

One menu item, **Agent Builder**. It is New chat's page with another title: the same message field, and beside it all agents and teams the user has. He drags one into the field to have it evaluated and improved, or writes what a new one should do. After sending, it is an ordinary conversation of the app. The builder works to the end by itself and asks, in plain text, only what the user must decide.

The builder is not part of the app. It is the agent or team with the category `agent-builder`, today the Agent Package Creator Team from the package `autobyteus-agents`. The page knows an agent, an order and a state, and nothing about how evaluating works.

## Decisions

| | Decision | Why |
| --- | --- | --- |
| D1 | The middle is New chat's page: message field, model, approval, workspace, files | Nothing new to learn (DEC-004) |
| D2 | Below the title, in small text: "by" and the builder's name, always | He sees who does the work (DEC-026) |
| D2a | Create and Improve, one short sentence each, as a small diagram each, on a pale blue ground at the top of the page, apart from title and field. Always there, also without a builder | Without them a user asks why there is a second chat; but "nobody wants to read so many words" (DEC-027). As cards above the field they looked like buttons; in grey below a title at the top they were hard to read, and the title had left its place; plain dark text did not catch the eye; an info button to hide them is not needed |
| D2b | Three examples to click below the field, only while it is empty | He sees at once what one can ask for, without reading an explanation |
| D3 | An arrow at the title only when there are several builders | With one there is nothing to choose (REQ-015) |
| D4 | All agents and teams stand in a panel at the right. Dragging and clicking do the same | He sees what he can improve (DEC-022) |
| D5 | The chosen agent stands in the field as an item with ×. Then sending needs no text | Fastest way to a result (REQ-004) |
| D6 | One button opens and closes the panel, always at the same spot. Closed, only this button is left | "It's basically just one panel" (REQ-018) |
| D7 | A team as builder is set up as in New chat, with the app's own line and drawer for the members | The user knows it from there (REQ-024) |
| D8 | The conversation is the app's own view of an agent or a team, with one tab added | The builder can change without an app release (DEC-019) |
| D8a | The added tab is Progress: the steps of the work and its results, both named by the builder. Open from the start | He sees where the work stands and finds the results without reading the conversation. The app knows no step by name |
| D9 | The conversations stand under the menu item, one row each, with the app's dots | Visible from every page (REQ-014) |
| D10 | Without a builder, one sentence with two links stands in place of the field | The page installs nothing (DEC-025) |

Tried and dropped, on the user's word: a list of evaluations with result pages; a page with two boxes; cards for progress and verdict; answer buttons; two computers with a sign-in; a button that installs the package; two paragraphs that explain creating and improving; two cards for them, which looked clickable; an own state "needs you".

## Surfaces

| ID | What | Where | Pictures |
| --- | --- | --- | --- |
| UIS-101 | Main page | `/agent-builder` | VIS-101 to 105, 109, 110, 118 to 120, 122 to 125 |
| UIS-102 | Member settings (the app's drawer) | on UIS-101 | VIS-111 |
| UIS-103 | Main page without a builder | `/agent-builder` | VIS-106 |
| UIS-104 | Agent Packages with the address filled in | `/settings?section=agent-packages&source=<address>` | VIS-107 |
| UIS-105 | Conversation | `/agent-builder/<id>` | VIS-108, 112 to 116, 121, 126 to 131 |
| UIS-106 | Rows in the left menu | every page | all; the delete question: VIS-117 |

## Main page

Title and field stand together in the middle, as in New chat; what one can do here stands apart from them at the top. Title and field meet a little above half the height (1 to 1.3): an agent in the field, or a long text, makes the field longer downwards, and nothing above it moves. In a low window (from 600 px) all of it fits, with the examples; below that the page scrolls.

**Title.** "Agent Builder" where New chat has its agent's name, in the same type. Below it `text-sm`, grey: "by Agent Package Creator Team". The name comes from the agent or team with the category and is never a fixed text.

- One builder: a plain line. No arrow, nothing to click.
- Several: a grey arrow at the title opens a menu with each builder's picture, name and description; the chosen one has a check mark. Ours is first and is chosen at first; after that the page keeps his last choice, as it does with runtime and model (REQ-015). The line names the chosen one. Choosing another one clears the settings of single members.
- None: no such line.

**Info: Create and Improve.** Two small scenes side by side at the top of the page, each with its word and its sentence below:

- **Create** "Describe your task and get an agent or agent team." Drawing: a speech bubble, an arrow, a blue robot with two pale ones behind it.
- **Improve** "Drag and drop an agent or agent team. Say what bothers you, or let it decide." Drawing: a grey robot with the mouse pointer on it, an arrow, the same robot in blue with a green arrow up.
- The drawings are SVG in the code (`BuilderInfoDrawing.vue`), 216 px wide, hidden from screen readers; the sentences say the same.
- Font: Bricolage Grotesque, only here. The word 24 px bold in `gray-900`, the sentence 16 px medium in `gray-700`, lines 22 px. The Latin part is a file in the app (`assets/fonts/`, 41 KB, nothing is loaded from the network); its Open Font License is in `public/THIRD_PARTY_NOTICES/`. Chinese uses the system's font in the same sizes.
- Ground: pale blue (`#e3eeff`) at the top edge with a fine grid of dots, fading into the white page within 320 px. The info is always there; there is no button to hide it. No box, border or shadow around a scene, no change under the pointer: it is a picture, not a button, and a click does nothing.
- Sizes follow the width of the page itself, without menu and panel:

  | Page | Layout |
  | --- | --- |
  | from 960 px, window at least 860 px high | side by side, at most 832 px; drawing 248 px, word 28 px, sentence 17 px |
  | 577 to 959 px | side by side, at most 720 px; drawing 216 px, word 24 px, sentence 16 px |
  | 433 to 576 px | side by side; drawing 176 px, word 22 px, sentence 15 px |
  | up to 432 px | one below the other, the drawing (120 px) left of its words; word 20 px, sentence 15 px |
  | window up to 700 px high | 20 px from the top instead of 36; drawing at most 152 px, word 20 px, sentence 15 px |

- Title and field stand in their usual place. Only where the window is too low for both do they stand a little lower, 32 px below the info.
- Nothing more is said here: nothing about agents, tests, versions or comments.
- It stays when an agent is in the field, and without a builder.

**Message field.** New chat's field, unchanged, with the cursor in it.

- Hint while it is empty: "What is your task?". The info at the top tells him what to do, the field asks for it.
- With an agent or team in it: its picture, name and × above the text, and the hint "What should be better?". Only one fits; another one replaces it.
- The send button is active when there is text or an agent.
- What is sent for an agent is a fixed order, and below it his own text, if any: "Documentation Writer: evaluate this agent, and improve it where you find a reason." With a text of his own, "This comes first:" stands between them; else "Test how well it works. Change nothing." would contradict the order. It is the first message of the conversation, readable for him. Without an agent, only his text is sent.
- The model used here last is chosen again next time. The first time it is the one New chat would take.

**Members.** Only with a team as builder, 10 px below the field: "All 2 members use these settings · Customize members"; after a change "1 of 2 customized · Edit · Reset". It opens the app's Member settings drawer at the right. All of it is `RunMembersLine` and `RunMemberSettingsDrawer`, as in New chat. A single agent as builder has no such line.

**Examples.** Three small round buttons in one row, centred, 20 px below the members line (or below the field, when there is no such line). They are the last thing on the page: when they go, nothing else moves.

| In the field | Button | Text that a click writes into the field |
| --- | --- | --- |
| nothing | Video producer | Create a video producer that plans, writes and edits short product videos. |
| | Research team | Create a team that researches a topic, checks the facts and writes a report. |
| | Email assistant | Create an assistant that sorts my email and drafts the answers. |
| an agent or a team | Learn from past mistakes | Find the mistakes it made in the past, and improve it so that it does not make them again. |
| an agent | Shorter answers | Make its answers shorter without losing anything important. |
| a team | Better teamwork | Look at how the members hand over work to each other, and improve it. |
| an agent or a team | Only test it | Test how well it works and tell me. Change nothing. |

- A click only writes the text; the cursor stands at its end. Nothing is sent. He can change the text first.
- They are there only while the text is empty; when he deletes it, they come back. Without a builder there are none.
- 13 px, `gray-600`, white with a thin grey border, 8 px apart; darker under the pointer. They may look clickable, unlike the info at the top. Where one row has no room (window narrower than 780 px), they wrap.

**Panel.** Two tabs, Agents and Agent Teams, with a search. It lists all agents and teams of the node by name: own ones, those of packages, and the builder too. The app's Daily Assistant is left out.

- A row: picture, name, description, each cut off at one line. Pointing at a cut row shows the whole text beside the list.
- Click or drop puts it into the field. While he drags, the field gets a blue border, stronger above the place where he can drop; anywhere left of the panel counts. The chosen row is highlighted.
- Search looks in the open tab, in names and descriptions. No match there, but in the other tab: "Show 1 under Agent Teams". Nowhere: "No match".
- The button is at the top right, at the same spot open and closed. Open or closed, width and the last tab are remembered.
- 336 px wide; dragging its edge changes that, from 264 px up, and the page always keeps 500 px.
- While the member settings are open, the panel makes way. Afterwards it is as he left it, open or closed.

**Narrow window** (less than 764 px for this page, menu not counted). The panel starts closed. The same button opens it over the page, with the rest dimmed. A click beside it, Escape, the button or choosing an agent closes it. While he drags out of it, it makes way for the field. The phone is out of scope: there the menu item is absent.

## No builder on this node

Title and info stand as always, without the "by" line. In place of the field: "Agent Builder needs the AutoByteus agent package. Add it in Settings." The first link opens the package on GitHub in the browser. The second opens Agent Packages in Settings, where the address already stands in the field with the cursor in it; he imports it himself. Then the page has its field, without a restart. There is no panel until then.

If the package is removed later, his conversations stay readable, and the same sentence stands where he would write (VIS-116).

Until the agents and teams were read, the page does not say that something is missing.

## Conversation

The app's own view, of a team or of an agent, whichever the builder is: header, messages, command steps, message field, tabs at the right. One tab is added: Progress. With a team he writes to its coordinator, and the tab Team shows what the members write to each other. ＋ in the header leads to the main page of the Agent Builder.

- **What belongs to the builder, not to the app:** every sentence, the files it writes, and how it tests. The texts in the reference show the wished tone and length; they are examples. They live in the package.
- **Improving begins with a look back** (REQ-025): one short sentence on what it saw in his earlier chats with this agent, for a team also in how the members handed over work: "In your last four chats you asked it twice to shorten the notes." Below it a link, "See what I found", to a short page that it publishes at the same time, before it changes or tests anything: what the agent did well, the two or three mistakes with the chats where they were seen, what it would change (VIS-131). Without earlier chats it says so, publishes no such page and starts with tests (VIS-121).
- **Questions** are the last sentence of its message, in plain text: "Do you want to keep the new version?" He answers in the field. No buttons, no own state.
- **A result:** the verdict in words first, then a short why, what was not tested, the model, and a link to the page with the outputs. The link opens the file as the app opens any file; enlarged, old and new stand side by side (VIS-113).
- **Test copies** appear only as ordinary command steps: `start_test_copy` and `stop_test_copy` (working names) with the name of the version, "old" or "new"; what is said to a copy is an ordinary command.
- **An existing agent** changes only after his yes. The builder says so before it compares.
- **A new agent** is evaluated and improved first, then added. "Add it now" gives it to him earlier.
- **Stop** is the app's stop in the message field. "Go on" continues.
- **No login** for the runtime: the builder says what is missing, where to set it up, and what he can do without it (VIS-114).
- **After a restart** of the app the dot is grey and the unfinished steps are marked as stopped. Any message goes on from there (VIS-115).

### Tab Progress

The first tab, open whenever he opens a conversation of the Agent Builder. The app's other tabs stand behind it, unchanged. Conversations outside the Agent Builder do not have it.

**Steps.** One line each, one below the other, joined by a thin line. The builder writes them, in the language of the conversation, two to five words: "Look at your earlier chats", "Write a new version", "Check the new version", "Test old and new", "Your decision".

| Step | Sign | Text |
| --- | --- | --- |
| done | green circle with a check mark, the app's own | `gray-700` |
| running | the app's blue circle, turning | dark, medium |
| not finished, but nothing runs: a question to him, stopped, after a restart | blue ring with a dot, still | dark, medium |
| not yet | grey ring | `gray-500` |

**Results.** Below the steps, under the word "Results", the files the builder has published, each with a short name from the builder: "What I found", "Old and new", "Test results". The newest is last: "What I found" is there early, after the first step, and he can read it while the work goes on. No word "Results" while there is none.

- A click opens the file as the app opens any file, enlarged at once, since old and new stand side by side in it. × or Escape leads back to Progress.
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

- The list may change on the way: a step is added when the builder writes another version, or left out when it is not needed ("Only test it" has no new version and no decision).
- When he asks for something more after the end, a new list takes the place of the old one. The results stay.
- Nothing else is here: no percent, no times, no explaining text, nothing about test copies.
- Narrow window: the app shows its tabs as icons at the edge, there Progress is the first and the marked one (`heroicons:clipboard-document-check`). It does not open by itself, since it would cover the conversation. A click opens it over the page (VIS-129).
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
| UXJ-101 | **Improve one he has.** Drag or click Documentation Writer, send without text. The builder says what it saw in earlier chats. The agent is evaluated, a new version is written, the reviewer checks it, old and new are compared. Answer "Yes" | nothing yet, or `at_work` with this conversation ready at the question | "Done. Documentation Writer works like this from your next chat on." |
| UXJ-102 | **Create one.** Write "I want an agent that turns my meeting notes into tasks", answer the question. It is created, evaluated, improved and added | nothing yet | "Meeting Tasks is ready. You find it under Agents." |
| UXJ-103 | **Another model for the reviewer.** Customize members, agent_package_reviewer, Model, Done, send. The conversation's settings show each member with its own | any | Both members run with their own model |
| UXJ-104 | **Several at once.** Two conversations work while a third asks; he moves between them in the menu | `at_work` | Each has its own dot and its own result |
| UXJ-105 | **Another builder.** Arrow, House Style Builder, send | `builderPackage` = `two` | The conversation is with this agent; no members line |
| UXJ-106 | **First time without the package.** Add it in Settings, Import Package, back to Agent Builder | `builderPackage` = `missing` | The field is there |
| UXJ-108 | **With an example.** Learn from past mistakes, or Only test it, with Documentation Writer in the field; send. Follow the steps in Progress, open a result, Escape | nothing yet | Improved, or only tested: "Test results" |
| UXJ-107 | **Stop and go on; after a restart; without a login** | `at_work`, `restarted`, `could_not_run` | The work goes on after his message |

## Words

- Exact texts: `localization/messages/en/agentBuilder.ts` and `zh-CN/agentBuilder.ts`. In Chinese the name Agent Builder stays; "by" is "由 … 负责".
- As little text as possible. Create and Improve say what one can do here, in one sentence each.
- In Chinese the tab is "进度", its results "成果". Steps and names of results are the builder's, not the app's.
- Members stand with the names the app shows for every team today, such as `agent_package_creator`. Better names would be a change for all teams, not for this page.

## Look, keyboard, motion

- Everything comes from the app: `ChatComposer`, model menu, `RunMembersLine`, the drawer, `StatusDot`, dialog, run view. New are the title with its line and menu, the info with its drawings and font, the examples, the panel, the tab Progress and the sentence without a builder (`components/builder/`). Sizes and colours there are taken from New chat and the app's right panel.
- Menu icon: `heroicons:wrench-screwdriver`, after Agent Orgs.
- Keyboard: examples and results are buttons, reached with Tab after the members line and after the tabs. Arrow keys change the tab and move in the builder menu; Enter on a row chooses it, and the focus goes to the field. Escape closes the menu, the panel over the page, the drawer and the dialog; the focus returns.
- Icon buttons have a name for screen readers; chosen rows and tabs say so.
- Motion: only the app's own, and none when the user wants less.

## Requirements

| Requirements | Where |
| --- | --- |
| UC-001, REQ-001, REQ-015, AC-001, AC-011, DEC-026, DEC-027 | Main page: title, info, field, model |
| UC-002, REQ-004, REQ-022, AC-003 | Field and panel; UXJ-101 |
| UC-003, REQ-003, REQ-005, AC-002 | UXJ-102 |
| UC-004, UC-005, UC-015, REQ-008, REQ-013, REQ-017, AC-006 | Conversation: a result, test copies |
| UC-006, REQ-006, AC-005 | Conversation: his yes; UXJ-101 |
| REQ-025, AC-020 | Conversation: the look back; UXJ-101. How the builder finds it is its own work |
| UC-007, REQ-009, REQ-014, AC-007 | Rows; UXJ-104 |
| UC-008, REQ-012, AC-010 | Conversation: no login |
| UC-009, UC-011, REQ-010, AC-008 | Rows; after a restart; stop; delete |
| UC-016, REQ-020, AC-015 | No builder on this node; UXJ-106 |
| REQ-026, AC-021 | Examples; UXJ-108 |
| REQ-027, AC-022, DEC-030 | Tab Progress; UXJ-101, 107, 108 |
| REQ-016, DEC-028, DEC-029, AC-023 | Conversation: test copies are two command steps; the rest is the app's inside |
| REQ-018 | Panel: one button |
| REQ-021, AC-016 | The page reads the builder's name and kind; old conversations stay readable |
| REQ-024, AC-019 | Members; UXJ-103 |
| REQ-002, 007, 011, 019, 023, UC-010, UC-014 and their criteria | The builder's work or the app's inside; nothing of their own to see on the page |

## Pictures

In `visual-references/`. Window 1440 x 900; 109, 110 and 129: 870 x 738. They show the current state and are taken again for the final approval only where something changes. VIS-001 to VIS-083 showed earlier designs and are deleted.

| ID | Shows |
| --- | --- |
| VIS-101 | Main page |
| VIS-102 | An agent in the field |
| VIS-103 | Tab Agent Teams |
| VIS-104 | Panel closed |
| VIS-105 | Several builders, menu open |
| VIS-106 | No builder on this node |
| VIS-107 | Agent Packages with the address filled in |
| VIS-108 | Conversation with the team at "Do you want to keep the new version?", with both results in the tab Progress |
| VIS-109 | Narrow window, panel open |
| VIS-110 | Narrow window, an agent in the field |
| VIS-111 | Member settings, the reviewer with another model |
| VIS-112 | Conversation while the builder works; a step runs, "What I found" is there |
| VIS-113 | The builder's page with old beside new, opened from Results |
| VIS-114 | No login for a test |
| VIS-115 | After a restart of the app |
| VIS-116 | Conversation after the package was removed |
| VIS-117 | Delete question |
| VIS-118 | Main page in Chinese |
| VIS-119 | A single agent as builder: no members line |
| VIS-120 | While dragging |
| VIS-121 | Improving begins: what the builder saw in earlier chats |
| VIS-122 | Main page on a large screen, 1920 × 1080 |
| VIS-123 | Main page where there is no room side by side, 780 × 900 |
| VIS-124 | After a click on the example Video producer |
| VIS-125 | A team in the field, with its examples |
| VIS-126 | Progress, just started |
| VIS-127 | Progress, finished |
| VIS-128 | Progress, stopped |
| VIS-129 | Narrow window, Progress open |
| VIS-130 | Conversation in Chinese |
| VIS-131 | The builder's page "What I found", opened from Results |

Only examples, not required: all agents and teams besides ours, all conversations, tasks, outputs and verdicts, model names, dates, the contents of Workspaces.

## Not real in the reference

- The builder is scripted. The listed agents, the meeting example and the mail example have texts of their own; any other sentence gets general ones. A test takes seconds.
- The steps are scripted with the conversation, too. The app needs a way for the builder to write them; there is none today.
- No test copy is started, and importing the package downloads nothing.
- The settings of a conversation always name `prototype-workspace`, also when he chose another workspace.
- Which of several builders he chose is remembered only until the page is loaded again; the app keeps it.
- The Chinese page shows the invented agents with their English descriptions, as an app with these agents would.

## Open

- The user's final approval.
- For the architecture phase: "working" must also cover the time in which the agents work in the test copies and the builder itself waits. The page only needs the state.
