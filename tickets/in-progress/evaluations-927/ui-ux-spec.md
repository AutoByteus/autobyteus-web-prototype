# UI/UX Specification: Evaluations

## Status And User Confirmation

- Status: `Ready for User Review`
- Request / ticket: autobyteus-927, `evaluations-927`; requirements revision SR-002; review round 2
- Review URL: `http://127.0.0.1:3927/evaluations`
- User confirmation: not yet. The Solution Designer reviewed round 1 (`145a426a`) and asked for eight corrections; all are in this version
- Last check in the browser: 2026-12-23

## Repository And Baseline Provenance

- Source: `autobyteus-workspace-superrepo`, `autobyteus-web`, `origin/personal` `8a5a843427`
- Design repository: `/Users/normy/autobyteus_org/autobyteus-web-design`, base `0c0a91d7`, branch `design/evaluations-927`
- Baseline: the accepted product reference (Projects, Chat, Settings) at that base; no refresh was needed

## The Design In Short

A main menu place, **Evaluations**, where the user asks one question about one agent or team and gets an answer in words.

| Decision | Why |
| --- | --- |
| D1 The list is rows in one card, not Projects' cards | The user scans for a verdict and a date. Rows put both in one column; Projects' cards would scatter them. Everything else (frame, header, New button, search) is Projects' |
| D2 Verdict words. On its own: **Good, Mixed, Poor**. Compared: **Better, No difference, Worse**. Either: **Unclear** | Words, never a number (REQ-005). "Unclear" is needed because an evaluator can end without a verdict; without it, it would have to guess |
| D3 Only a verdict or "Needs your answer" is a coloured pill; the other states are plain words | One look at the list finds what matters. "Needs your answer" is the strongest, because the evaluation stands still until then |
| D4 An amber dot on the menu item while an evaluation needs an answer | It can take an hour or more and the user has left the page. Without a sign it would wait unseen |
| D5 The empty page starts with three questions one can click | A newcomer understands "Does it check its facts?" sooner than any explanation. A click opens New evaluation with that question |
| D6 "Evaluated by" is one quiet line with Change | Most people keep the ready-made evaluator, so its picker, model and thinking stay closed |
| D7 Start is always active and says what is missing on click | A grey button explains nothing. This is how the Project form works |
| D8 A missing Computer Engine replaces the form; a missing key appears when an agent is chosen | Without the engine nothing can start. A key depends on which agent is tested |
| D9 The result page is one page: verdict, why, test runs, checks, not tested | The key fact is on top; request, output and evidence open on click |
| D10 A version is named by the day it was tested ("The version of Dec 19"), or by the names in the user's question ("main") | Agents have no version numbers and need no Git; who works with branches uses their names |
| D11 "Evaluated by" appears on a result only when it was not the ready-made evaluator | Otherwise it says the same on every page |
| D12 The evaluator's conversation is a page of its evaluation, with "Back to the evaluation" on top | Its run is in no list, so this is its only way in and out. The menu stays on Evaluations |
| D13 The model stands once, small, beside "Test runs" | Needed to judge a result, but not the answer |

## Requirements Covered

| ID | Where |
| --- | --- |
| UC-001, REQ-001, REQ-009, AC-001 | List, empty page |
| UC-002, REQ-002, AC-002 | New evaluation |
| UC-003, REQ-003, AC-003 | "Evaluated by". **Unproven:** an own agent or team as evaluator has not been tried with real runs. If the trial fails, the line stays without Change |
| UC-004, UC-005, UC-007, REQ-006, AC-006 | One evaluation: running, needs an answer, stopped, could not run |
| UC-006, REQ-005, AC-005 | One evaluation: done |
| UC-008, REQ-008, AC-008 | Not possible yet |
| UC-009, REQ-007, AC-007 | Evaluate again, compared result |
| UC-010 | Search by name or question |
| UC-011 | Delete |
| UC-013, AC-010 | New evaluation with both names in the question; compared result with these names |
| REQ-010, AC-011 | "Not available in test runs: …" under the chosen agent; "Not tested" on the result |
| REQ-011, AC-010 | The model beside "Test runs" |
| REQ-012, AC-012 | The evaluator's conversation; Workspaces, Agents and New chat without evaluators |
| REQ-004, AC-004 | Not visible, except "Your own chats and files are not touched" on the empty page |

## Pages

| ID | Page | Route | Main action | Pictures |
| --- | --- | --- | --- | --- |
| UIS-001 | Evaluations (list) | `/evaluations` | New evaluation | VIS-001 to VIS-006, VIS-070, VIS-071 |
| UIS-002 | New evaluation, Evaluate again | `/evaluations/new` | Start evaluation | VIS-010 to VIS-024, VIS-060 to VIS-062, VIS-072, VIS-074, VIS-076 |
| UIS-003 | One evaluation | `/evaluations/<id>` | reading; Answer while it waits | VIS-030 to VIS-033, VIS-040 to VIS-053, VIS-073, VIS-075, VIS-077 |
| UIS-004 | The evaluator's conversation | `/evaluations/<id>/conversation` | write; Back to the evaluation | VIS-034, VIS-054, VIS-055, VIS-078 |

### UIS-001 List

- Menu: **Evaluations**, below Projects, icon `heroicons:clipboard-document-check`. Amber dot at the right while at least one evaluation needs an answer; on the collapsed menu it sits on the icon. The item is not on the phone.
- Header as Projects: title, "Find out how good your agents and agent teams are.", blue **New evaluation**.
- One search field as on Projects, for name and question.
- A row: avatar, name, question (one line, cut with …), state or verdict, when. The whole row opens the evaluation. Newest start first; a running one does not jump.
- When: "Today, 7:11 AM", "Yesterday", "Dec 19", with the year when it is not this year.
- An evaluation of a deleted agent stays, under its old name.

### UIS-002 New evaluation

- **Agent or team**: the app's "what to run" menu as a form field. Agents and teams only, no Agent Orgs. After a choice the cursor moves to the question.
- **Missing tools**: when the chosen agent, or a member of the team, has tools that do not exist in a computer, one grey line under the field: "Not available in test runs: browser, image tools". It informs only; Start works. It names kinds of tools, each once. What could not be tested because of it is under "Not tested" on the result. When a key is missing too, the key message comes first.
- **What do you want to know?**: one text box of three lines, with the voice button. To compare two versions that were never tested, the user names both here: "Is the branch short-reviews better than main?". The form has no field for it.
- **Evaluated by** Evaluator · model · **Change**. Change opens the same menu (the ready-made Evaluator first, "Ready-made, for any agent or team"), then Model and Thinking as elsewhere, and for a team "All 2 members use these settings · Customize members". The agent that is being evaluated is not offered: nobody judges itself. The model starts as in New chat.
- Foot: "Can take an hour or more. Test runs are billed to your API key." (two separate texts; not shown while a key is missing) Cancel, **Start evaluation**. After Start the evaluation's own page opens; Back leads to the list.
- **Evaluate again** is the same form: the agent is fixed, the question is filled in and can be changed, and **Compare with** offers the versions tested before, newest first, and "Nothing". The version of the evaluation the user came from is preselected. From an evaluation with named versions there is no Compare with: the question names both already.

### UIS-003 One evaluation

Top: back link, avatar, name, question. At the right: **Stop** while it works; otherwise **Evaluate again** and **Delete**.

1. The first card holds the key fact, then "when · Open conversation".
2. **Test runs**: one row for each, with its request. Opened: the output, formatted, with the file name when it is a file. Longer than 320 px: "Show all". Compared: two outputs next to each other, each headed "Version of …" or with its name; below 1024 px one above the other. Beside the heading the model the runs used, in small grey text; when a team's members used different ones, "2 models", with the names on hover and in each opened run.
3. **What was checked**: criterion, then a mark with its word: Met, Partly, Not met. Compared: one column for each version, headed with its day or name; a long name takes two lines there, then …, with the full name on hover. Opened: the evidence, and a link "Test run 2" that opens that run and moves there.
4. **Not tested**: a short list. Left out when empty.

### UIS-004 The evaluator's conversation

- The app's normal run view (conversation, input, side panel) inside Evaluations, with one bar above it: **← Back to the evaluation**. Answer and "Open conversation" lead here; one click leads back.
- The menu item Evaluations stays selected. The run view has no "+" (a new chat with the evaluator).
- Evaluators' runs are never in Workspaces, whoever evaluates and also while the conversation is open.
- The status in the head follows the evaluation: Running, Idle while it waits for an answer, Offline afterwards.

## States

| State | What it shows | Actions |
| --- | --- | --- |
| No evaluations yet | "What would you like to know about your agents?", three questions, one sentence on what happens | a question, New evaluation |
| Nothing matches | "No evaluation matches." | Show all |
| Running, preparing | "Preparing the test runs", "Running since 7:12 AM", with the day when it is not today | Stop, Open conversation |
| Running, testing | "1 of 3 test runs done"; rows with a tick, Running, Next. A finished run can already be opened | the same |
| Running, judging | "Reading the results" | the same |
| Needs your answer | Amber border, "Needs your answer", the question itself, the run that waits says "Waiting" | **Answer** opens the evaluator's conversation; after the answer it goes on by itself. Stop |
| Done | Verdict, why | Evaluate again, Delete, Open conversation |
| Done, compared | Verdict, "compared with the version of Dec 19" (a link while that evaluation exists), why | the same |
| Done, compared, named versions | Verdict, "short-reviews, compared with main", why | the same |
| Stopped | "You stopped it after 1 of 3 test runs." Finished runs can be read; no verdict | the same |
| Could not run | The reason, and a link to where it is fixed ("Manage computers"). After a restart: "AutoByteus was restarted during the test runs." Finished runs can be read | the same |
| The agent was deleted | ⓘ beside the name: "This agent was deleted. Its evaluations stay." | Delete, Open conversation |
| Deleted or unknown evaluation | "This evaluation is not here any more" | back |

### Not possible yet (UC-008)

| Missing | What it shows | Way out |
| --- | --- | --- |
| Computer Engine not installed | "Evaluations need the Computer Engine" instead of the form | Open Extensions |
| It is off | "The Computer Engine is off" | Open Extensions |
| It is being installed | "The Computer Engine is being installed"; the form appears by itself when it is ready | Open Extensions |
| This node cannot run it (in Docker, or an unsupported computer) | "Evaluations cannot run on this node", "Extensions shows the reason." | Open Extensions |
| No API key for the chosen agent's models | Under the agent: "Test runs of … need an API key for Anthropic and OpenAI. A subscription does not work in test runs." (two separate texts) No Start button and no foot text | Open Key Vault |
| The evaluator has no model that can run | On Start: "Choose a model for the evaluator." with its settings open | choose one |

Nothing is shown until the engine's state is known, so no message flashes.

### Evaluate again (UC-009)

| Earlier version | What it shows | Start |
| --- | --- | --- |
| Changed since | only the choice | compares |
| Not changed since | "… has not changed since Dec 23, so there is nothing to compare." | evaluates without comparing |
| Cannot be read | amber: "The version of Dec 1 cannot be read any more. You can evaluate without comparing." | evaluates without comparing |
| From a stopped or failed evaluation | its own comparison, or none. No earlier version at all: "Compare with" is not shown | as chosen |

## Validation

| Field | Message, on Start | Then |
| --- | --- | --- |
| Agent or team | "Choose an agent or team." | cursor in the first wrong field; the message goes when it is right |
| Question | "Write what you want to know." | the same |

## Confirmations

- Stop: "Stop this evaluation?" "You will not get a verdict. Finished test runs stay." Cancel, Stop.
- Delete: "Delete this evaluation?" "Its test runs go too. *Name* itself is not deleted." Cancel, Delete, then the list. A running one has no Delete: stop first.

All texts in both languages: `localization/messages/{en,zh-CN}/evaluations.ts` in the design repository. They are part of this specification. What the evaluator and the agents write stays in their language.

## Journeys (each clicked through)

| ID | Steps |
| --- | --- |
| UXJ-001 First time | Evaluations → a question on the empty page → choose an agent → Start → preparing → testing → verdict |
| UXJ-002 Answer | menu dot → "Needs your answer" → Answer → write in the conversation → the dot goes → Back to the evaluation → it finishes |
| UXJ-003 Read | open a result → a check → "Test run 2" → that output |
| UXJ-004 Again | Evaluate again → Start → Better, both outputs next to each other |
| UXJ-005 Stop and delete | Stop → Stopped with what was done → Delete → list |
| UXJ-006 Set up | New evaluation → Open Extensions → Install → back: the form appears. New evaluation → Open Key Vault → save a key → back: Start is there |
| UXJ-007 Own evaluator (unproven) | Change → own team → model, members → Start |
| UXJ-008 Two branches | New evaluation → Product Review Team → "Is the branch short-reviews better than main?" → Start → Better, both outputs under their names |

## Visual Language

- The product's own: page frame `max-w-[1400px]` (list) and `max-w-[1040px]` (form, result) on slate-50; white cards, slate-200 border, 12 px corners; titles 30 px (list) and 24 px semibold; text 14 px, the question and the why 16 px; blue-600 main buttons; red outline Delete; the Projects dialog frame.
- Verdict colours: Good and Better emerald, Mixed amber, Poor and Worse red, No difference and Unclear slate. On the page the verdict is a 24 px word, in the list a pill. A word always stands beside the colour or mark.
- "Needs your answer": amber-500 with slate-900 text.
- Outputs use the app's Markdown at 14 px, so that a heading in an output is never louder than the verdict.

| New or changed component | Place in the reference |
| --- | --- |
| Pages and parts | `pages/evaluations/`, `components/evaluations/` |
| "What to run" menu as a form field, with a ready-made entry and one left out | `components/run-settings/RunTargetSwitcher.vue` |
| Menu item and dot | `composables/useShellPrimaryNavigation.ts`, `components/AppLeftPanel.vue`, `components/layout/LeftSidebarStrip.vue` |
| The conversation inside Evaluations | `pages/evaluations/[id]/conversation.vue`, `layouts/default.vue` (the bar and the run view fill the page), `components/workspace/agent/AgentWorkspaceSurface.vue` (no "+") |
| Workspaces without evaluators' runs | `stores/runHistoryReadModel.ts` |

## Window Sizes, Keyboard, Motion

- Works from 900 px width; long questions are cut in the list and wrap on the page. At a small height the menu scrolls, as today.
- Everything works by keyboard. Dialogs start on Cancel, close with Esc and return the focus. Opened rows tell their state to a screen reader; the first card announces changes.
- Motion: only the arrow of a row and the pulse of Running, both off with reduced motion.

## Reference And Reality

| In the reference | In the product |
| --- | --- |
| Evaluations are scripted; one takes about 45 s | An evaluator agent; it can take an hour or more |
| The question does not change which test runs are made. For Product Review Team, "… X better than Y" gives the named result | The evaluator writes its own and finds the versions, or asks when it cannot |
| Which tools are missing is an example rule | From the agent's own tools |
| Computer Engine and keys are read from the simulated Extensions and Key Vault pages | The same checks on the real node |
| Which keys an agent needs is an example rule | From the models its members use |
| A team evaluator's conversation opens an example Team run, which is listed in Workspaces | Its own run, not listed |
| Agent names, questions, outputs, verdicts, model names | Illustrative |

To build it, the page needs from an evaluation: state, planned and finished test runs with request, outputs and models, the names or days of the versions, the open question, verdict word, why, checks with evidence and their run, what was not tested, the reason of a failure, and whether the tested copy is readable and unchanged.

## Run It

`npx nuxi dev --host 127.0.0.1 --port 3927`, then open `/evaluations`. Starting states are localStorage values; reload after setting them, and remove `autobyteus.prototype.evaluationsWorld` to start over.

| Key (`autobyteus.prototype.…`) | Values |
| --- | --- |
| `evaluations` | empty: an example of every state · `first_time`: none yet |
| `context` | `electron_internal`: the desktop window, needed for the next two |
| `computerEngine` | empty: not installed · `off` · `installed` · `other_platform`: this node cannot run it |
| `vault` | `none`: no API keys |

Chinese: Settings → Language.

## Decided In Review, And Open

Decided by the Solution Designer after round 1: rows (D1); the verdict words with Unclear (D2); the menu dot (D4); the added states (unchanged, deleted agent, deleted earlier evaluation, engine being installed); the agent's usual model for both versions (REQ-011); the missing tools line (REQ-010); the ready-made evaluator only here (REQ-012); invented example content. The key text and the cost text are separate, so that autobyteus-924 can take them out.

Open:

1. **DEC-003** (with the user): nothing here creates agents.
2. **An own agent or team as evaluator** is unproven, see UC-003.
3. **A restart ends an evaluation**, and one can take an hour or more. The form does not warn. An app update that restarts AutoByteus should wait for it, or ask; that is outside this design.

## Pictures

`visual-references/`, desktop 1440×900 unless the name says "narrow window" (900×700) or "menu collapsed" (1200×700); long pages in full height. They are review pictures and are taken again after approval if anything changes. Names, questions, outputs, dates and model names in them are illustrative; everything else is the design.
