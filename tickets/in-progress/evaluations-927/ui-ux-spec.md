# UI/UX Specification: Agent Builder

- Status: `Awaiting User Review`. Complete design; not approved. Requirements revision SR-008
- Request / ticket: autobyteus-927, `evaluations-927`
- Review URL: `http://127.0.0.1:3927/agent-builder`; other devices in the tailnet: `https://normys-macbook-pro.tail0347f8.ts.net:8454/agent-builder`
- Last check in the browser: 2026-12-23, English and Chinese, 1440 x 900 and 900 x 700
- Source `autobyteus-web` at `origin/personal` `8a5a843427`; design base `0c0a91d7`; branch `design/evaluations-927`

The pictures show the state for review. The final references are taken after the approval.

## In short

One menu item, **Agent Builder**. It opens ready to talk, like New chat. The user says what a new agent or team should do, or clicks one he has. Everything after that is one conversation: the builder creates, evaluates, shows the verdict, improves, and asks before it changes anything. Evaluations run in two computers that the user sets up once.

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
| D9 The builder is one fixed agent. Only its model can be chosen, in the composer. It is not under Agents, in New chat or behind @ | REQ-015 |
| D10 What an evaluation needs is a short list of steps in the conversation, one button at a time, ticked by itself. No Settings page, no form, no "I am done" | The user is led; the evaluation starts by itself after the last step |
| D11 The two computers have one fixed, quiet place at the top right of every Agent Builder page, with the same steps | He can prepare them before he needs them, and sees what they do (REQ-018) |
| D12 Stop is the send button while the builder works, as in every chat. Then one button: Go on | No new control |
| D13 Delete is a small bin on the row, shown on hover and on the open row, with a confirmation | As the drafts of New chat |

Verdict words: Good, Mixed, Poor; compared: Better, No difference, Worse; either: Unclear.

## Pages

| ID | What | Route | Pictures |
| --- | --- | --- | --- |
| UIS-001 | Opening page | `/agent-builder` | VIS-001, 002, 070, 080 |
| UIS-002 | One piece of work | `/agent-builder/<id>` | VIS-010 to 031, 060 to 067, 073, 081 |
| UIS-003 | Rows under the menu item | everywhere | VIS-002, 032 |
| UIS-004 | The steps before an evaluation | in UIS-002 and UIS-005 | VIS-040 to 042, 048, 049, 054, 057, 074 |
| UIS-005 | The computers' fixed place | top right of UIS-001 and UIS-002 | VIS-050 to 053, 056 |
| UIS-006 | A computer's screen, large | over the page | VIS-043 to 045, 047, 055 |

## Journeys

1. **From a new agent to an evaluated one** (empty start). Type "I want an agent that turns my meeting notes into a list of who does what", answer the question. The card Meeting Tasks appears, with Chat with it and Open (VIS-010, 011). Evaluate it, set up the computers (journey 2), then Mixed with the reason, Yes, improve it, Better, open the second task, old beside new, Keep the new version (VIS-012 to 016).
2. **The first evaluation** (empty start). Create, then Sign in: the old version's computer opens large on the sign-in page, then the new version's by itself. It closes, the steps become one line, and the evaluation starts (VIS-040 to 045). In the reference any email address works.
3. **Improve an existing one.** Click an agent, Improve it, say what bothers you, old and new are compared, keep one of the two (VIS-020 to 022).
4. **Several at once** (`at_work`). A new agent needs an answer, Documentation Writer is being compared, Product Review Team waits for the computers and starts by itself (VIS-002, 030, 031). Meanwhile agents can be created and new versions written.
5. **Evaluate again.** "I changed Customer Replies, evaluate it again": it is compared with the version evaluated last time (VIS-066).

## The two computers

- **Steps**, only those that are missing: Computer Engine (Install or Turn on), Create the two computers, Sign in. A later evaluation asks for nothing, or only for what is missing again (VIS-048). Steps wait when he leaves; the computers go on being created.
- **Accounts:** the steps name only the accounts the agent's models need. An agent on two accounts lists both in each computer. The sign-ins follow each other: all of one computer, then the other (VIS-054, 055). When only another account is new, only that one is asked for (VIS-057). Each computer lists its accounts in the fixed place (VIS-056).
- **API key:** "Use my API key instead" is there when the key is in the Key Vault for every missing account; otherwise "Use an API key instead" opens the Key Vault. With keys nothing asks for a sign-in.
- **Download size:** the size in "Downloads about ... GB, once" comes from the node's server (`GET /rest/computers`, `firstDownload.autobyteus`), never from the text. Both computers use the same image, so it is one download. No size when it was downloaded before.
- **Both sign-ins at the first setup**, also for a single version: done once, and nothing new is asked at the first comparison.
- **The screen** opens large and takes his input at once: no Connect, View only or Control. During an evaluation it is only looked at. The view of old and new does not depend on it, because many agents never use the screen (VIS-030, 047).
- **One evaluation at a time.** The next one says whom it waits for (VIS-031).
- **The fixed place** says: Set up computers, Creating computers, Sign in, Sign in again, Computers ready, Computers at work, No computers here.
- **Names elsewhere:** in the Computers tab and in Settings, where they appear as any computer the user has, they are called "Agent Builder: old version" and "Agent Builder: new version" (decided 2026-12-23; not drawn).
- **Without all this** agents can still be created and improved. The user can keep a new version with "Keep it without a comparison".

## When something is missing or goes wrong

| Case | What he sees | Picture |
| --- | --- | --- |
| Computer Engine missing or off | It is the first step, with Install or Turn on. It goes on by itself | VIS-049 |
| The node can never run computers | The agent is created and usable. "I cannot evaluate it here", with See why (its Extensions page) | VIS-067 |
| No API key | Signing in is the way; the key is only the alternative | VIS-042 |
| Some tools do not exist in the computers | Said before the start and under "Not tested". If hardly anything is left, the builder asks first: "I can only evaluate how it plans a video. Shall I do that?" | VIS-065, 022 |
| A sign-in ended | Only that computer and account | VIS-048, 053 |
| The sign-in page is closed halfway | What is done stays ticked; Sign in goes on with the rest | VIS-054 |
| The provider refuses the key | "The evaluation could not run", the reason, Open Key Vault. "Nothing was changed. Shall I try again?" | VIS-061 |
| Not enough space | Same card with that reason | VIS-062 |
| The app was restarted during an evaluation | "Stopped after 1 of 2 tasks". "Shall I go on where it stopped?" Finished tasks stay | VIS-060 |
| He stops it | "Stopped after ... tasks" and Go on | VIS-063 |
| He deletes it | "Its evaluations go too. Documentation Writer itself stays." While it works: Stop and delete | VIS-064 |

## Text, layout, access

- Exact texts: `localization/messages/en/agentBuilder.ts` and `zh-CN/agentBuilder.ts`. In Chinese the names Agent Builder and Computer Engine stay. The builder itself writes in the user's language; its sentences in `prototype/builder/builderScripts.mjs` show tone and length and are not fixed texts.
- Time and cost are said once, before an evaluation: an hour or more, and which account or key it uses.
- Conversation, composer, rows, menu and dialog are the app's own components with their sizes and colours. New are the card, the steps, the computers' place and the large screen (`components/builder/`).
- Below 640 px window width, old and new stand below each other. At 900 px they are still side by side (VIS-081). The phone is out of scope.
- Every dot and icon has its meaning in words beside it or for screen readers. Escape closes the place, the screen and the dialog, and the focus returns. Blue dots do not pulse when the user wants less motion.

## Requirements

| Shown | Where |
| --- | --- |
| UC-001 to UC-007, UC-010; REQ-001 to 006, 008, 009, 013, 014, 015 | Journeys 1, 3, 4 |
| UC-008, REQ-012 | Table above |
| UC-009, REQ-010, REQ-011 | Journey 5, VIS-060; everything is kept until it is deleted |
| UC-011 | VIS-063, 064 |
| UC-014, REQ-016, REQ-018 | Journey 2 and "The two computers" |
| UC-015, REQ-017 | VIS-030, 047 |
| REQ-007 | Not a matter of the pages; the builder says where it evaluates |

**Unproven:**

- A computer uses its own sign-in only after autobyteus-924 (PRE-001).

## Not real in the reference

- The conversation is scripted. The meeting example, the mail example and the listed agents have their own tasks and outputs; any other sentence works with general outputs. An evaluation takes seconds here.
- The sign-in page and the computers' screens are stand-ins. In the plain browser window the Computer Engine counts as installed.
- Every agent, task, output, verdict, email address and model name is invented.

## Run it

`pnpm dev --port 3927`, then `/agent-builder`. Starting states and reset: `prototype-scenarios.md`, "Starting states of evaluations-927".
