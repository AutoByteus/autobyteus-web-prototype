# UI/UX Specification: Agent Builder

- Status: `Awaiting User Review`. Complete design; not approved. Requirements revision SR-014: the builder is the Agent Package Creator Team from our GitHub package
- Request / ticket: autobyteus-927, `evaluations-927`
- Review URL: `http://127.0.0.1:3927/agent-builder`; other devices in the tailnet: `https://normys-macbook-pro.tail0347f8.ts.net:8454/agent-builder`
- Last check in the browser: 2026-12-23, English and Chinese, 1440 x 900 and 900 x 700
- Source `autobyteus-web` at `origin/personal` `8a5a843427`; design base `0c0a91d7`; branch `design/evaluations-927`

The pictures show the state for review. The final references are taken after the approval.

## In short

One menu item, **Agent Builder**. It opens ready to talk, like New chat. The user says what a new agent or team should do, or clicks one he has. Everything after that is one conversation: the builder creates, evaluates, shows the verdict, improves, and asks before it changes anything. Evaluations run in two computers. The builder creates them itself, with its own tools; the user only signs in there, once.

## Decisions

| Decision | Why |
| --- | --- |
| D1 The opening page is New chat's page: name, "Create, evaluate and improve your agents and teams", composer. Below: "Evaluate or improve one you have", three names and More | Nothing new to learn. Creating and evaluating are both visible without a form or tabs |
| D2 A click on an agent opens its conversation at once: "Shall I evaluate it, or improve it?" with two equal buttons. A sentence about what bothers him, or a question about the agent, works too | One click starts. Nothing is evaluated and nothing costs money before he answers (AC-003) |
| D3 Each agent or team has one conversation. Clicking it again continues there | What was tried is in one place (REQ-014) |
| D4 The pieces of work are rows under the menu item. Dot: amber needs your answer, blue working, ring waits for the computers, grey done or stopped | Visible from every page, one click apart. In the place the newest four, then Earlier; elsewhere only those that are not finished |
| D5 An evaluation is one card from running to verdict: verdict word, why, tasks to open, not tested, model | The key fact first, and one block for one thing |
| D6 A task opens in place, old and new side by side | Comparing needs no other page |
| D7 The builder asks in its text, with buttons for the usual answers. Typing always works | A click where it is enough |
| D8 "Keep the new version" is the only point where an existing agent changes. The builder says so before it evaluates | REQ-006 |
| D9 The page has one builder. Beside the agent or team to work on, only its model can be chosen, in the composer. The page calls it Agent Builder. Behind it works the Agent Package Creator Team from the package `autobyteus-agents`, an agent like any other: under Agent Teams, in New chat and behind @ it is found as today, under its own name | REQ-015, REQ-019, DEC-011 |
| D10 The builder creates the two computers itself, with the app's `create_computer` tool, and its work looks like any other work in a conversation. What only the user can do (sign in, install the Computer Engine) it asks for as a request, and his next message answers it. The page has no setup steps and no Create button | One agent does the work; nothing new to learn (SR-011) |
| D11 Once the two computers exist, they have one fixed, quiet place at the top right of every Agent Builder page. It only shows: state, accounts, Screen | He sees what they do and gets to a screen from every page (REQ-018). Before they exist there is nothing to show |
| D12 Stop is the send button while the builder works, as in every chat. Then one button: Go on | No new control |
| D13 Delete is a small bin on the row, shown on hover and on the open row, with a confirmation | As the drafts of New chat |

Verdict words: Good, Mixed, Poor; compared: Better, No difference, Worse; either: Unclear.

## Pages

| ID | What | Route | Pictures |
| --- | --- | --- | --- |
| UIS-001 | Opening page | `/agent-builder` | VIS-001, 002, 070, 080 |
| UIS-007 | Opening page without the builder's package | `/agent-builder` | VIS-003 to 006, 071, 083 |
| UIS-002 | One piece of work | `/agent-builder/<id>` | VIS-010 to 031, 060 to 067, 073, 081 |
| UIS-003 | Rows under the menu item | everywhere | VIS-002, 032 |
| UIS-004 | Creating the computers and the request | in UIS-002 | VIS-040, 041, 043, 044, 048 to 050, 057, 074, 081 |
| UIS-005 | The computers' fixed place | top right of UIS-001 and UIS-002 | VIS-051 to 053, 056 |
| UIS-006 | The computers' screens: the app's own Computers tab, beside the conversation | right panel | VIS-042, 047, 055, 082 |

## Journeys

1. **From a new agent to an evaluated one** (empty start). Type "I want an agent that turns my meeting notes into a list of who does what", answer the question. The card Meeting Tasks appears, with Chat with it and Open (VIS-010, 011). Evaluate it, sign in on the computers (journey 2), then Mixed with the reason, Yes, improve it, Better, open the second task, old beside new, Keep the new version (VIS-012 to 016).
2. **The first evaluation** (empty start; `managedComputers` = `none` shows the download). The builder says what it creates and how much it downloads; two `create_computer` cards run and are done. Then it asks him to sign in. Open computer on a card shows both screens in the Computers tab. On each: View only, so that it becomes Control, then Continue. He writes "Done". If a sign-in is missing, the builder names it; otherwise it starts (VIS-040 to 044).
3. **Improve an existing one.** Click an agent, Improve it, say what bothers you, old and new are compared, keep one of the two (VIS-020 to 022).
4. **Several at once** (`at_work`). A new agent needs an answer, Documentation Writer is being compared, Product Review Team waits for the computers and starts by itself (VIS-002, 030, 031). Meanwhile agents can be created and new versions written.
5. **Prepare early.** "Prepare the two computers" on the opening page: the same way, without an evaluation at the end (VIS-050).
6. **Evaluate again.** "I changed Customer Replies, evaluate it again": it is compared with the version evaluated last time (VIS-066).

## When the package is missing

Every new installation starts here (UC-016, REQ-020). It is one block where the composer stands otherwise, on the same page:

- "Agent Builder needs our agent package": where the agents come from, and that the whole package then appears under Agents and Agent Teams. One button: **Add package** (VIS-003).
- While it is added the button says "Adding package…". It goes on when he leaves the page. Then the normal opening page stands there, with the cursor in the composer.
- It fails: "The package was not added: no connection to GitHub." and **Try again** (VIS-004). For any other reason the node's own message stands there.
- **Automatic updates:** the block says that adding also turns them on for all his GitHub agent packages, with a link to the switch in Settings (recommended, DEC-017). Today the product asks for a confirmation at that switch, because an update replaces local changes. This page asks nothing more, so the block itself says what matters: an update can change what his agents do; and, only when he already has another GitHub package, that changes he made in a package are replaced, with a backup (VIS-005). The lines are absent when the switch is on already. If the switch cannot be turned on, the package still counts as added.
- "Missing" means that the builder's team is not on this node, not that the GitHub package is absent: with the package linked from a local folder the page works at once, and no switch is touched.
- He removes the package later: his conversations stay readable. The same block stands in place of the composer, and the answer buttons are gone (VIS-006).
- Until the page knows whether the team is there, it shows only the heading, so that nothing flickers.

## The two computers

- **Creating:** the builder calls the app's `create_computer` twice. Its sentence before that says what the computers are for, the download size and the time. The cards are the app's own tool cards, with Open computer when done. Stop works while they are created; Go on continues (VIS-040).
- **The request. Placeholder: form from autobyteus-54** (`request_user_action`). This page does not design it. The reference shows only the name of the action and its description in a plain block (VIS-041). It has no button, no list and no end of its own. autobyteus-54 decides its final look; this page then uses that form. What belongs to this page:
  - what the builder asks for: the accounts and the computers by name, and how he gets to a screen;
  - his next message answers it, whatever he writes. The builder then looks for itself, and starts or names what is missing: "Missing: Claude on Agent Builder - new version" (VIS-043);
  - the page's own answer buttons below it: Use my API key instead, Not now, or Keep it without a comparison and Keep the old one (VIS-048);
  - the amber dot and "Needs your answer" (REQ-014).
- **The screens** are reached as in every chat: Open computer on the tool card, Screen in the card of an evaluation, or the place at the top right. All of them open the app's Computers tab, with View only, Control and Maximize as today. There is no sign-in sequence of its own, and the second screen does not open by itself.
- **Accounts:** the builder names only the accounts the agent's models need. An agent on two accounts needs both in each computer (VIS-055). When only another account is new, only that one is asked for (VIS-057). The place at the top right lists the accounts of each computer (VIS-056).
- **API key:** the button is there when the Key Vault has a key for every missing account. When he asks for it without a key: "There is no API key for Claude in the Key Vault. Please add one there or sign in on the computers, then write to me." With keys nothing asks for a sign-in.
- **Download size:** it comes from the node's server (`GET /rest/computers`, `firstDownload.autobyteus`), never from the text. Both computers use the same image, so it is one download. No size when it was downloaded before.
- **Both sign-ins at the first setup**, also for a single version: done once, and nothing new is asked at the first comparison.
- **One evaluation at a time.** The next one says whom it waits for (VIS-031). Old and new are readable in the card without the screens, because many agents never use the screen (VIS-030, 047).
- **The place at the top right** is absent until the computers exist. Then it says: Computers ready, Computers at work, Sign-in missing. Who wants to prepare early asks the builder.
- **Names:** "Agent Builder - old version" and "Agent Builder - new version", in the tool cards, the place, the Computers tab and Settings (DEC-015). With a hyphen, because a kept computer's name may have letters, digits, spaces, `'` and `-`, 1 to 40 characters (`autobyteus-server-ts/src/computers/computer-kept.ts`).
- **Without all this** agents can still be created and improved. The user can keep a new version with "Keep it without a comparison".

## When something is missing or goes wrong

| Case | What he sees | Picture |
| --- | --- | --- |
| Computer Engine missing or off | A request (same placeholder): install it, or turn it on, in Settings, under Extensions, then write. Written too early: "It is not ready yet." Then the builder creates the computers | VIS-049 |
| The node can never run computers | The agent is created and usable. "I cannot evaluate it here", with See why (its Extensions page) | VIS-067 |
| No API key | No key button. Signing in is the way; the key is only the alternative | |
| Some tools do not exist in the computers | Said before the start and under "Not tested". If hardly anything is left, the builder asks first: "I can only evaluate how it plans a video. Shall I do that?" | VIS-065, 022 |
| A sign-in ended | The request names only that computer and account | VIS-048, 053 |
| He writes before every sign-in is done | The builder names what is missing. What is done stays done | VIS-043 |
| The provider refuses the key | "The evaluation could not run", the reason, Open Key Vault. "Nothing was changed. Shall I try again?" | VIS-061 |
| Not enough space | Same card with that reason | VIS-062 |
| The app was restarted during an evaluation | "Stopped after 1 of 2 tasks". "Shall I go on where it stopped?" Finished tasks stay | VIS-060 |
| He stops it | "Stopped after ... tasks" and Go on | VIS-063 |
| He deletes it | "Its evaluations go too. Documentation Writer itself stays." While it works: Stop and delete | VIS-064 |

## Text, layout, access

- Exact texts: `localization/messages/en/agentBuilder.ts` and `zh-CN/agentBuilder.ts`. In Chinese the names Agent Builder and Computer Engine stay. The builder itself writes in the user's language; its sentences in `prototype/builder/builderScripts.mjs` show tone and length and are not fixed texts.
- Time and cost are said once, before an evaluation: an hour or more, and which account or key it uses.
- Conversation, composer, rows, menu and dialog are the app's own components with their sizes and colours. The tool cards, the Computers tab and its tiles are the app's own, unchanged. New are the evaluation card, the rows, the block for the missing package and the computers' place (`components/builder/`). The request is a placeholder.
- Below 640 px window width, old and new stand below each other. At 900 px they are still side by side (VIS-081). The phone is out of scope.
- Every dot and icon has its meaning in words beside it or for screen readers. Escape closes the place and the dialog, and the focus returns. At 900 px the Computers tab opens over the page, as today (VIS-082). Blue dots do not pulse when the user wants less motion.

## Requirements

| Shown | Where |
| --- | --- |
| UC-001 to UC-007, UC-010; REQ-001 to 006, 008, 009, 013, 014, 015 | Journeys 1, 3, 4 |
| UC-008, REQ-012 | Table above |
| UC-009, REQ-010, REQ-011 | Journey 6, VIS-060; everything is kept until it is deleted |
| UC-011 | VIS-063, 064 |
| UC-016, REQ-019, REQ-020 | "When the package is missing" |
| UC-014, REQ-016, REQ-018 | Journeys 2 and 5, and "The two computers" |
| UC-015, REQ-017 | VIS-030, 047 |
| REQ-007 | Not a matter of the pages; the builder says where it evaluates |

**Unproven:**

- A computer uses its own sign-in only after autobyteus-924 (PRE-001).
- Today `create_computer` refuses a name together with `autobyteus`, so an agent cannot create a kept computer with AutoByteus inside (PRE-001).
- The request and its final form (PRE-002, autobyteus-54).
- A new version of an agent that itself comes from a GitHub package: "Keep the new version" changes a file of that package, and the next automatic update replaces it. How such a version is kept is open (U-4); automatic updates make it urgent.
- The app lists kept computers in the Computers tab only in its own window, not in a browser. The reference shows these two in both.

## Not real in the reference

- The conversation is scripted. The meeting example, the mail example and the listed agents have their own tasks and outputs; any other sentence works with general outputs. An evaluation takes seconds here.
- The sign-in page and the computers' screens are stand-ins: Continue signs in as mia@example.com, and at work the desktop stays empty. In the plain browser window the Computer Engine counts as installed.
- Adding the package downloads nothing. It puts the package, the team and the switch where the app shows them.
- Every agent, task, output, verdict, email address and model name is invented.

## Run it

`pnpm dev --port 3927`, then `/agent-builder`. Starting states and reset: `prototype-scenarios.md`, "Starting states of evaluations-927".
