# UI/UX Specification: Agent Builder (early version of round 3)

- Status: `Early version for a check of the direction`. Not approved. Requirements revision SR-004
- Request / ticket: autobyteus-927, `evaluations-927`
- Review URL: `http://127.0.0.1:3927/agent-builder`; other devices in the tailnet: `https://normys-macbook-pro.tail0347f8.ts.net:8454/agent-builder`
- Last check in the browser: 2026-12-23
- Source `autobyteus-web` at `origin/personal` `8a5a843427`; design base `0c0a91d7`; branch `design/evaluations-927`

Rounds 1 and 2 (a list, a form and result pages) are replaced. Round 2 stays on the branch `design/evaluations-927-round-2`, commit `1a87a6e5`.

## In short

One menu item, **Agent Builder**. It opens ready to talk, like New chat. The user says what a new agent or team should do, or clicks one he has. Everything after that is one conversation: the builder asks, creates, tests, shows the verdict, improves, and asks before it changes anything.

## Names (DEC-010, for the user)

| | Proposal | Alternative |
| --- | --- | --- |
| Menu item | **Agent Builder** | Workshop |
| The agent | **Agent Builder** | Agent Coach |

One name for both, because opening the place is talking to that agent. "Builder" stands in the menu beside "Agents" and says what happens there. It names testing less well. "Workshop" covers all three, but one has to learn what it is.

## Decisions

| Decision | Why |
| --- | --- |
| D1 The opening page is New chat's page: name, one question, composer. Below, in the same size: "Evaluate or improve one you have", with three names and More | Nothing new to learn. Both starts are visible without a form or tabs, and who wants to know how good an agent is sees that this is the place |
| D2 A click on an agent opens its conversation at once, and the builder asks "Do you want to know how good it is, or should something be better?" Two equal buttons: "Find out how good it is", "Make something better". Writing what bothers him, or a question such as "Does it check its facts?", works too | Evaluating and improving are equal answers. One click less than click and send (AC-003 describes click and send). Nothing is tested and nothing costs money before he answers |
| D3 Each agent or team has one conversation. Clicking it again continues there | What was tried and kept is in one place, "test it again" has something to compare with (REQ-011), and no two rows carry the same name |
| D4 The pieces of work are rows under the menu item, as kept chats are under Chat and running applications under Applications. A dot gives the state: amber needs your answer, blue working, a ring waits for a computer, grey done or stopped | Visible from every page, one click apart, no page of its own. Inside the place the newest four, then Earlier; elsewhere in the app only those that are not finished |
| D5 A test is one card that goes from running to its verdict. Order: verdict word, why, the test runs to open, not tested, model | The key fact is first, and the conversation does not fill with two blocks for one thing |
| D6 A test run opens in place. Old and new stand side by side | Comparing needs no other page |
| D7 What the builder needs is asked in its text, with buttons for the usual answers. Typing always works too | A click where it is enough, words where they are needed |
| D8 "Keep the new version" / "Keep the old one" is the only point where an existing agent changes. The builder says so before the test | REQ-006 |
| D9 No list of what was checked, as round 2 had | The why and the outputs carry it, and REQ-008 does not ask for it |
| D10 Who does the work is the small arrow beside the name, and the model is in the composer, as in New chat | Possible, but quiet |
| D11 Stop is the send button while the builder works, as in every chat | No new control |

Verdict words are those of round 2: Good, Mixed, Poor; compared: Better, No difference, Worse; either: Unclear.

## The two computers (SR-007, early version; the rest of this file follows with the full version)

1. The first time an evaluation is wanted, the builder says in one sentence why it needs two computers. Below stand the steps, one button at a time: **Computer Engine** (only when it is not there; installs from here), **Create the two computers**, **Sign in to Claude in both**. Done steps are ticked and wait for the user when he leaves (VIS-040, VIS-041, VIS-049).
2. **Sign in** opens the computer's screen large, on the sign-in page, ready for input: no Connect, View only or Control. After the first computer it goes on to the second by itself (VIS-042 to VIS-044). Then it closes, the steps become one line, and the evaluation starts.
3. With an API key: "Use my API key instead"; then nothing asks for a sign-in. Without one: "Use an API key instead" opens the Key Vault.
4. During an evaluation, old and new stand side by side with the agent's own steps in each. **Screen** opens that computer large, to look at (VIS-045, VIS-047). The view does not depend on the screen, which can stay empty.
5. The two computers do one evaluation at a time. The next one says whom it waits for and starts by itself (VIS-046).
6. A sign-in that expired: only that computer is asked for (VIS-048).
7. The computers have one fixed, quiet place: a small button at the top right of the opening page and of every conversation. It says **Set up computers**, **Creating computers**, **Computers ready**, **Computers at work** (blue dot) or **Sign in again** (amber dot). It opens the same steps, so the user can prepare them before he needs them (VIS-050, VIS-053). Once prepared it lists the two computers: ready and signed in as whom, or whose evaluation runs there, and **Screen** (VIS-051, VIS-052).
8. Without all this the user can still keep a new version ("Keep it without a comparison"), or the old one.

**Unproven:** a computer uses its own sign-in only after autobyteus-924. The provider's sign-in page and the computers' screens are stand-ins.

Start: (none) is now an empty start; `autobyteus.prototype.builder` = `at_work` shows three pieces of work at once, `signed_out` an expired sign-in.

## Pages

| ID | What | Route | Pictures |
| --- | --- | --- | --- |
| UIS-001 | Opening page | `/agent-builder` | VIS-001, VIS-002 |
| UIS-002 | One piece of work | `/agent-builder/<id>` | VIS-010 to VIS-031 |
| UIS-003 | Rows under the menu item | everywhere | VIS-002, VIS-032 |

## Journeys

1. **From a new agent to a tested one** (`first_time`): type "I want an agent that turns my meeting notes into a list of who does what" → answer the question → the card Meeting Tasks, with Chat with it and Open → Test it → Mixed, with the reason → Yes, improve it → Better → open "A copied chat between two people", old beside new → Keep the new version. Pictures VIS-010 to VIS-016.
2. **Evaluate or improve an existing one** (`first_time`): click Documentation Writer. Evaluate: Find out how good it is → Mixed, with the reason and the offer to improve it (VIS-025). Improve: Make something better → "Its release notes are too long" → old and new are tested → Better → open the first task → keep one of the two. Pictures VIS-020 to VIS-024.
3. **Three at once** (default start): New agent needs an answer, Documentation Writer and Product Review Team are being tested. Click between the rows. Then click Fact Finder and write something: its test waits, because two comparisons use all four computers, and starts by itself. Pictures VIS-002, VIS-030 to VIS-032.

Times are shortened: a test takes seconds here, and an hour or more in reality, which the builder says before it starts.

## Requirements in this version

| Shown | Not yet |
| --- | --- |
| UC-001 to UC-007, UC-010; REQ-001 to REQ-006, REQ-008, REQ-009, REQ-013 | UC-008 and REQ-012 (Computer Engine, key or tools missing), UC-009's restart, UC-011's delete, the phone |

**Unproven:** another agent or team in the builder's place (UC-013). The arrow is there and works in the reference, but nobody has tried it with real runs.

## Not real in the reference

- The conversation is scripted. The meeting example of the composer and journey 1, the mail example ("answers customer mails") and the listed agents have their own tasks and outputs. Any other sentence works, with general outputs.
- Every agent, task, output, verdict and model name is invented.
- A picture shows the early version, not a final reference.

## Run it

`pnpm dev --port 3927`, then `/agent-builder`. Starting state: localStorage `autobyteus.prototype.builder` = (none) for three at once, or `first_time`. Reset: remove `autobyteus.prototype.builderWorld`, reload. In Chinese the new texts are still English.
