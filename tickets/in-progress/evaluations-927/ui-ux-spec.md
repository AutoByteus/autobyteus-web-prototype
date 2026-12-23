# UI/UX Specification: Evaluations

## Status And User Confirmation

- Status: `Ready for User Review`
- Request / ticket: autobyteus-927, `evaluations-927`; requirements revision SR-001 (draft)
- Review URL: `http://127.0.0.1:3927/evaluations`
- User confirmation: not yet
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
| D4 An amber dot on the menu item while an evaluation needs an answer | It runs 10 to 40 minutes and the user has left the page. Without a sign it would wait unseen |
| D5 The empty page starts with three questions one can click | A newcomer understands "Does it check its facts?" sooner than any explanation. A click opens New evaluation with that question |
| D6 "Evaluated by" is one quiet line with Change | Most people keep the ready-made evaluator, so its picker, model and thinking stay closed |
| D7 Start is always active and says what is missing on click | A grey button explains nothing. This is how the Project form works |
| D8 A missing Computer Engine replaces the form; a missing key appears when an agent is chosen | Without the engine nothing can start. A key depends on which agent is tested |
| D9 The result page is one page: verdict, why, test runs, checks, not tested | The key fact is on top; request, output and evidence open on click |
| D10 A version is named by the day it was tested ("The version of Dec 19") | Agents have no version numbers and need no Git |
| D11 "Evaluated by" appears on a result only when it was not the ready-made evaluator | Otherwise it says the same on every page |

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
| UC-010 | "All agents and teams" menu and search |
| UC-011 | Delete |
| REQ-004, AC-004 | Not visible, except "Your own chats and files are not touched" on the empty page |

## Pages

| ID | Page | Route | Main action | Pictures |
| --- | --- | --- | --- | --- |
| UIS-001 | Evaluations (list) | `/evaluations` | New evaluation | VIS-001 to VIS-006, VIS-070, VIS-071 |
| UIS-002 | New evaluation, Evaluate again | `/evaluations/new` | Start evaluation | VIS-010 to VIS-024, VIS-060 to VIS-062, VIS-072, VIS-074 |
| UIS-003 | One evaluation | `/evaluations/<id>` | reading; Answer while it waits | VIS-030 to VIS-050, VIS-073, VIS-075 |

### UIS-001 List

- Menu: **Evaluations**, below Projects, icon `heroicons:clipboard-document-check`. Amber dot at the right while at least one evaluation needs an answer; on the collapsed menu it sits on the icon. The item is not on the phone.
- Header as Projects: title, "Find out how good your agents and agent teams are.", blue **New evaluation**.
- Search (name or question) and a menu with every agent or team that has an evaluation, first "All agents and teams". The menu is hidden while there is only one.
- A row: avatar, name, question (one line, cut with …), state or verdict, when. The whole row opens the evaluation. Newest start first; a running one does not jump.
- When: "Today, 7:11 AM", "Yesterday", "Dec 19", with the year when it is not this year.
- An evaluation of a deleted agent stays, under its old name.

### UIS-002 New evaluation

- **Agent or team**: the app's "what to run" menu as a form field. Agents and teams only, no Agent Orgs. After a choice the cursor moves to the question.
- **What do you want to know?**: one text box of three lines, with the voice button.
- **Evaluated by** Evaluator · model · **Change**. Change opens the same menu (the ready-made Evaluator first, "Ready-made, for any agent or team"), then Model and Thinking as elsewhere, and for a team "All 2 members use these settings · Customize members". The agent that is being evaluated is not offered: nobody judges itself. The model starts as in New chat.
- Foot: "Takes 10 to 40 minutes. Test runs are billed to your API key." Cancel, **Start evaluation**. After Start the evaluation's own page opens; Back leads to the list.
- **Evaluate again** is the same form: the agent is fixed, the question is filled in and can be changed, and **Compare with** offers the versions tested before, newest first, and "Nothing". The version of the evaluation the user came from is preselected.

### UIS-003 One evaluation

Top: back link, avatar, name, question. At the right: **Stop** while it works; otherwise **Evaluate again** and **Delete**.

1. The first card holds the key fact, then "when · Open conversation".
2. **Test runs**: one row for each, with its request. Opened: the output, formatted, with the file name when it is a file. Longer than 320 px: "Show all". Compared: two outputs next to each other, each headed "Version of …"; below 1024 px one above the other.
3. **What was checked**: criterion, then a mark with its word: Met, Partly, Not met. Compared: one column for each version. Opened: the evidence, and a link "Test run 2" that opens that run and moves there.
4. **Not tested**: a short list. Left out when empty.

## States

| State | What it shows | Actions |
| --- | --- | --- |
| No evaluations yet | "What would you like to know about your agents?", three questions, one sentence on what happens | a question, New evaluation |
| Nothing matches | "No evaluation matches." | Show all |
| Running, preparing | "Preparing the test runs", "Running since 7:12 AM" | Stop, Open conversation |
| Running, testing | "1 of 3 test runs done"; rows with a tick, Running, Next. A finished run can already be opened | the same |
| Running, judging | "Reading the results" | the same |
| Needs your answer | Amber border, "Needs your answer", the question itself, the run that waits says "Waiting" | **Answer** opens the evaluator's conversation; after the answer it goes on by itself. Stop |
| Done | Verdict, why | Evaluate again, Delete, Open conversation |
| Done, compared | Verdict, "compared with the version of Dec 19" (a link while that evaluation exists), why | the same |
| Stopped | "You stopped it after 1 of 3 test runs." Finished runs can be read; no verdict | the same |
| Could not run | The reason, and a link to where it is fixed ("Manage computers") | the same |
| The agent was deleted | ⓘ beside the name: "This agent was deleted. Its evaluations stay." | Delete, Open conversation |
| Deleted or unknown evaluation | "This evaluation is not here any more" | back |

### Not possible yet (UC-008)

| Missing | What it shows | Way out |
| --- | --- | --- |
| Computer Engine not installed | "Evaluations need the Computer Engine" instead of the form | Open Extensions |
| It is off | "The Computer Engine is off" | Open Extensions |
| It is being installed | "The Computer Engine is being installed"; the form appears by itself when it is ready | Open Extensions |
| This node cannot run it (in Docker, or an unsupported computer) | "Evaluations cannot run on this node", "Extensions shows the reason." | Open Extensions |
| No API key for the chosen agent's models | Under the agent: "Test runs of … need an API key for Anthropic and OpenAI. A subscription does not work in test runs." No Start button | Open Key Vault |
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
| UXJ-002 Answer | menu dot → "Needs your answer" → Answer → write in the conversation → the dot goes → it finishes |
| UXJ-003 Read | open a result → a check → "Test run 2" → that output |
| UXJ-004 Again | Evaluate again → Start → Better, both outputs next to each other |
| UXJ-005 Stop and delete | Stop → Stopped with what was done → Delete → list |
| UXJ-006 Set up | New evaluation → Open Extensions → Install → back: the form appears. New evaluation → Open Key Vault → save a key → back: Start is there |
| UXJ-007 Own evaluator (unproven) | Change → own team → model, members → Start |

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

## Window Sizes, Keyboard, Motion

- Works from 900 px width; long questions are cut in the list and wrap on the page. At a small height the menu scrolls, as today.
- Everything works by keyboard. Dialogs start on Cancel, close with Esc and return the focus. Opened rows tell their state to a screen reader; the first card announces changes.
- Motion: only the arrow of a row and the pulse of Running, both off with reduced motion.

## Reference And Reality

| In the reference | In the product |
| --- | --- |
| Evaluations are scripted; one takes about 45 s | An evaluator agent works 10 to 40 minutes |
| The question does not change which test runs are made | The evaluator writes its own |
| Computer Engine and keys are read from the simulated Extensions and Key Vault pages | The same checks on the real node |
| Which keys an agent needs is an example rule | From the models its members use |
| A team evaluator's conversation opens an example Team run | Its own run |
| No example ends with "Unclear"; it looks like "No difference" | Any verdict |
| Agent names, questions, outputs, verdicts, model names | Illustrative |

To build it, the page needs from an evaluation: state, planned and finished test runs with request and outputs, the open question, verdict word, why, checks with evidence and their run, what was not tested, the reason of a failure, and whether the tested copy is readable and unchanged.

## Run It

`npx nuxi dev --host 127.0.0.1 --port 3927`, then open `/evaluations`. Starting states are localStorage values; reload after setting them, and remove `autobyteus.prototype.evaluationsWorld` to start over.

| Key (`autobyteus.prototype.…`) | Values |
| --- | --- |
| `evaluations` | empty: an example of every state · `first_time`: none yet |
| `context` | `electron_internal`: the desktop window, needed for the next two |
| `computerEngine` | empty: not installed · `off` · `installed` · `other_platform`: this node cannot run it |
| `vault` | `none`: no API keys |

Chinese: Settings → Language.

## Points For The Solution Designer

1. **Rows instead of Projects' cards** (D1). The brief says "row style", but Projects shows cards.
2. **"Unclear"** and the words for a single evaluation are not in the requirements. UC-009 names only better, no difference, worse.
3. **Which model the evaluated agent runs on** is not said. Recommended: its usual one, the same for both versions; otherwise the comparison measures the model.
4. **The key text and the cost line** depend on autobyteus-924. When a subscription works in computers, both go.
5. **Agents whose tools do not exist in a computer** (integrations, for example) would get an unfair verdict. Not in the requirements and not designed. Recommended: say it under the chosen agent, at the same place as a missing key.
6. **States I added:** unchanged agent, deleted agent, deleted earlier evaluation, engine being installed.
7. **The menu dot** (D4) is my addition.
8. **Is the ready-made evaluator listed under Agents and in New chat?** Recommended: no, like the Model Router; it appears only here.
9. **Example content is invented.** The brief asks for real reports; the Product Team's rule forbids copying real content. The shapes follow the real ones.
10. **DEC-003** stays open: nothing here creates agents.

## Pictures

`visual-references/`, desktop 1440×900 unless the name says "narrow window" (900×700) or "menu collapsed" (1200×700); long pages in full height. They are review pictures and are taken again after approval if anything changes. Names, questions, outputs, dates and model names in them are illustrative; everything else is the design.
