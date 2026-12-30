# UI/UX Specification: a finished `request_user_action` and his answer

"He" is the user. "Computer" is the app in a window, "phone" the app under `/mobile`. The screens are normative; what is only an
example in them is listed under "Implementation Fidelity Boundary".

## Status And User Confirmation

- Status: `Awaiting User Review`
- Request / ticket: `closed-request-card-1047`, package `autobyteus-1047-closed-request-card`
- Related requirements revision: SR-002 (Draft)
- Related IDs: REQ-001 to REQ-004; AC-001 to AC-006; UC-001 to UC-006; DEC-001 to DEC-004, DEC-006
- Changes the approved specification of `request-user-action-1016`; see "What Changes In The Earlier Specification"
- Explicit user-confirmation reference: pending. His direction, 2026-12-30: "it should return to the original … just like how it was
  rendered normally. And the user's answer was rendered as a user's answer normally"
- Final check date: pending

## Repository And Baseline Provenance

- Design repository: `/Users/normy/autobyteus_org/autobyteus-web-design`, branch `design/closed-request-card-1047`
- Accepted design base: 3085d597 (`personal`)
- Source: autobyteus-web; the phone's details screen and the Activity items pinned at 8121047481
- Ticket folder: `tickets/in-progress/closed-request-card-1047/`
- Baseline report: `ui-baseline-report.md` in the design repository, with the accepted designs since

## Problem And Design Rationale

- **Problem.** After he answers, the agent's call shrinks to a small gray line, and the agent's question stands under his own name.
- **The form is there only while he has to answer.** After that the call is what it always was: a call of the agent, one line, like Bash or read_file.
- **The card's gray text is what was asked,** cut like a command or a path. It is there to recognise the call, not to read it.
- **Opening the card shows the request in full,** written out for reading, on the phone too. So the chat stays short.
- **His message holds only his words.** Several answers keep the numbers of their questions; the opened request has the same numbers.
- **Rejected:** the questions written out inside the card (the user: a normal card); a question under "You" in gray (it is not his); a check
  or a hand of its own for this tool (one card for all tools).

## Scope And Experience Goal

- Goal: he sees whose words are whose, and finds what was asked with one tap.
- In scope: the finished call, his answer, what a card opens.
- Non-goals: the open form, the hands, the other tools' cards apart from their tap on the phone, the details screen's own look.

## Related Requirements And Acceptance Criteria

| ID | UI/UX obligation | Covered by |
| --- | --- | --- |
| REQ-001, DEC-006; AC-001 | The finished call is the ordinary card | UIS-001, TR-001 to TR-003 |
| REQ-002; AC-002 | Under "You" only what he gave | UIS-002 |
| REQ-003; AC-003 | Numbers hold when he leaves a question out | UIS-002; differs beside a message of his own, see "Differences From The Draft Requirements" |
| REQ-004; AC-004 | A tap on any card opens its details on the phone; Back keeps his place | UIS-003, TR-004 to TR-006 |
| UC-004 | A click on the computer shows the call in Activity | UIS-004, TR-007, TR-008 |
| UC-005 | The phone's Activity list | UIS-005 |
| AC-005 | A reopened chat looks as it did live | UIS-001, UIS-002 |

## Visual Language

- **Card:** the app's tool call card, unchanged: same border, height, check, name, dot, gray text, arrow. A failed call is the app's failed card. No hand, no text of its own.
- **Gray text on the card,** in the card's existing styles, one line, cut at the end with "…":

| Request | Text | Style |
| --- | --- | --- |
| One question | the question | plain, as the card's other text summaries |
| Several questions | "1. first question 2. second question …" | same |
| Files | the files' names, joined with ", " (always a comma) | monospace, as file names on other cards |
| An act | the agent's words for it | plain |
| Failed call without a readable request | none | |

- **Its tooltip** has the whole text, for files the full paths.
- **His message:** his ordinary message text, 16/24 px `gray-900` on the computer, the phone's message size on the phone. One answer is a
  plain paragraph. Several are lines with "1." before them: numbers in equal-width figures, 8 px to the text, a long answer wraps under
  itself and not under its number, 4 px between answers. 12 px between the answers and his own words.
- **"No answer"** looks like the other answers.
- **The request written out** (details on the phone, Activity on the computer): 14 px, line height 1.625, `gray-900` (on the phone `slate-900`). Several questions have their number, 8 px,
  then the text; 12 px between questions. Choices are a list with bullets, `gray-600`, 4 px under the question, 2 px apart. Files: 13 px
  monospace, one per line, folder and name, the full path as tooltip. An act: its words. Everything wraps; nothing is cut.

### New Or Changed Components

| Component | Change | UI reference location |
| --- | --- | --- |
| Finished request | The ordinary card instead of the gray line | `components/conversation/segments/UserRequestSegment.vue` |
| Summary of a call | Knows this tool; the card and the phone's Activity rows share it | `utils/toolDisplaySummary.ts`, `utils/userRequests/askedRequest.ts` |
| His answer | Only his words, numbered when several | `components/conversation/UserMessage.vue` |
| Request written out | New | `components/conversation/segments/userRequest/AskedRequest.vue` |
| Card on the phone | A tap opens the details | `components/conversation/ToolCallIndicator.vue`, `components/mobile/MobilePairedShell.vue`, `composables/mobile/useMobileNavigation.ts` |
| Details on the phone | The request written out under "Call" | `components/mobile/views/MobileActivityDetail.vue` |
| Activity on the computer | The request written out; the clicked call is always in view | `components/progress/ToolActivityItem.vue`, `components/progress/ActivityFeed.vue` |

## Journey Inventory

| ID | Starting state | Goal | Completion | IDs |
| --- | --- | --- | --- | --- |
| UXJ-001 | He answered a request | Go on in the chat | A normal card and his normal message | REQ-001 to REQ-003 |
| UXJ-002 | He reads "4. Yes" later | See what question 4 was | The request is open, with the same numbers | REQ-004, UC-004 |

## Journey Details

- **UXJ-001.** He presses Send. The form becomes the card, his message stands under it, the agent goes on. (VIS-002, 103)
- **UXJ-002.** On the phone he taps the card; the details cover the chat; he reads; the arrow or the system's Back brings him to the same
  place in the chat. On the computer he clicks the card; Activity beside the chat shows the call, so questions and answers stand side by side. (VIS-108, VIS-002)

## Screen And Surface Specification

| ID | Surface | Entry | Purpose and main action | Visual ID |
| --- | --- | --- | --- | --- |
| UIS-001 | Card of a finished request | the agent's chat | Recognise the call; open it | VIS-001 to 003, 101 to 106, 114 |
| UIS-002 | His answer | the agent's chat | Read what he gave | same |
| UIS-003 | A call's details on the phone | a tap on a card, or on a row of Activity | Read the request | VIS-107 to 112, 115 |
| UIS-004 | The call in Activity on the computer | a click on the card | Read the request beside the chat | VIS-001 to 003 |
| UIS-005 | Activity list on the phone | the chat's menu | The rows of this tool show what was asked, two lines at most, as the other tools' rows do | VIS-113 |

**Details on the phone, for this tool.** Status, as today. Under "Call" the request written out. "Arguments" starts closed, because it says the
same in the agent's notation; a tap opens it. "Result" as today. A failed call without a readable request has no "Call"; "Arguments"
and "Error" are open, as for any failed call.

**In Activity on the computer, for this tool.** The request written out stands above "Arguments" and "Result", which start closed as today.

**His message, by what he gave**

| He gave | Under "You" |
| --- | --- |
| One question answered | the answer |
| Several questions, Send | a line for each question with its number; "No answer" for one he left out |
| Nothing, all questions optional, Send | one "No answer", without a number |
| A message from the message box while part of the form is filled in | the answers he gave, each with its question's number; then his words. Questions he left out are not listed |
| A message from the message box, nothing filled in | his words |
| Files | "Looks good", or what should change |
| An act | "Done" |

## Interaction And State Transitions

| ID | From | Trigger | Feedback and result |
| --- | --- | --- | --- |
| TR-001 | Form open | His answer is on its way to the agent (Send, "Looks good", "Done") | The form becomes the card in the same place; his message stands under it. |
| TR-002 | Form open | He sends a message from the message box | The same. |
| TR-003 | Form open | The agent asks again | The earlier request becomes the card; the new one is the open form. |
| TR-004 | Chat on the phone | Tap on a card, any tool | That call's details open over the chat. |
| TR-005 | Details opened from a card | The arrow, or the system's Back | The chat, at the same place. A quick second tap on the card does not need a second Back. |
| TR-006 | Details, the page is reloaded | Back | The chat. |
| TR-007 | Chat on the computer | Click, Enter or Space on a card | Activity opens at this call, highlighted and open, as today. |
| TR-008 | Another tab than Activity is open | The same | The same: the call is in view at once. A call taller than the panel starts at its top. Today the panel then starts at its first call. |

## State Behavior

| State | Presentation | Visual ID |
| --- | --- | --- |
| Open | the form, unchanged | as in `request-user-action-1016` |
| Answered, or closed in another way | the ordinary card | VIS-101, 102, 105 |
| Failed | the ordinary failed card | VIS-101, 111 |
| Details while a call still runs | status "Running", as today | — |
| The call is no longer kept | the details say so, as today | — |
| An answer from before this change | shown without the question (AC-005) | — |
| Long content | the card cuts; the details and his message wrap | VIS-108, 101 |

## Content, Labels, Validation, And Feedback

- **No new words.** "No answer" / 未回答, "Looks good" / 没问题 and "Done" / 完成 exist.
- **Words that go:** "Asked 1 question", "Asked {n} questions", "Asked for a review of …", "Asked: {name}" and their Chinese.
- Between several picked choices: ", " / "、", as before.

## Responsive And Platform Behavior

| Context | Behavior |
| --- | --- |
| Computer | The card opens Activity beside the chat |
| Tablet width of the phone app (1180 px) | The details open in the right pane, over the chat; the list stays |
| Phone | The details cover the screen |
| Largest phone text | The card shows only a few letters of the question beside the tool's name; the request is read by opening it (VIS-114, 115) |

## Accessibility And Keyboard Behavior

- The card is a button as today: Tab reaches it, Enter and Space open it.
- Numbered answers and questions are ordered lists; choices are a list under their question.
- Text contrast as in the rest of the chat; choices in `gray-600` on white are above 4.5:1.

## Motion And Transitions

- None new. The form becomes the card without a motion. Activity scrolls smoothly when it was open already, and stands at the call at once when the click opens it.

## Data, Contract, And Mock Boundaries

| Data | UI needs | In the reference | In the product |
| --- | --- | --- | --- |
| What was asked | the call's arguments | the example's arguments | the call's arguments, live and after a restart |
| His answer | answers in the order of the questions, which of them he left out, his own words apart | kept with the message | the architecture's decision; the look is required |
| What the agent receives | every question named, a left-out one as "No answer" (REQ-003) | not shown | as REQ-003 |

## What Changes In The Earlier Specification (`request-user-action-1016`)

- Visual Language, "Closed line" and "His message"; component "Closed line": replaced by this text.
- UIS-005, TR-011, TR-012: the closed line is now the card. TR-018: the card opens Activity on the computer and the details on the phone; no plain text any more.
- Content: the four "Closed, …" rows go. "His message": no question, no name of the card; left-out questions as in the table above.
- VIS-016, 017, 018, 029 and 114 of that ticket no longer hold.
- Everything about the open form and the hands stays.

## Differences From The Draft Requirements

1. **REQ-001, AC-001.** The questions are not written out in the card; the card has one line and opening it shows them (DEC-006).
2. **AC-003.** When he writes in the message box and one question is filled in, the others are not listed as "No answer" under "You". He
   did not press Send on the form; lines he never wrote would stand before his own words. The numbers still hold, and the agent still receives every question.
3. **Added.** The request written out in the details and in Activity, also with its choices. "Arguments" alone is hard to read.
4. **Added.** TR-008, the clicked call in view when another tab was open.

## Final Visual Reference Inventory

All in `visual-references/`, in English and Chinese: `VIS-…-<width>-en.png` and `-zh.png`. Computer 1440×900, phone 390×844 at double density.

| ID | Shows |
| --- | --- |
| VIS-001-several-questions | Computer: four questions, one left out; the call open in Activity |
| VIS-002-six-questions | Computer: just answered; six long questions beside the numbered answers |
| VIS-003-files-act-message | Computer: files with a change, "Looks good", "Done", a message instead |
| VIS-101-chat-questions | Phone: other tools' cards, a failed request, one question, four questions |
| VIS-102-chat-files-act-message | Phone: files with a change, "Looks good", "Done" |
| VIS-103-six-answered | Phone: six questions just answered, the fifth left out |
| VIS-104-partly-with-message | Phone: two answers and his own words |
| VIS-105-message-instead | Phone: a message instead of an answer |
| VIS-106-no-answer | Phone: Send with nothing filled in |
| VIS-107 to VIS-110 | Phone, details: one question, six questions, files, an act |
| VIS-111-details-failed, VIS-112-details-other-tool | Phone, details: a failed request; Bash |
| VIS-113-activity-list | Phone: the Activity list |
| VIS-114-largest-text, VIS-115-details-largest-text | Phone: chat and details with the largest text |

## Linked UI Reference Evidence

- Start: `pnpm install`, `pnpm dev --port 4047`; then `/workspace` or `/mobile`, example "Write the spring newsletter". Directly on the phone:
  `/mobile?row=agent:mx-rua-newsletter&screen=run`. A new tab with no other tab open starts again.
- Ticket record: `product-ticket.md`.
- Not checked: a real phone; a screen reader by ear.

## Implementation Fidelity Boundary

- **Exact:** everything above about look, words, order, keys and states.
- **Illustrative:** the examples' names, questions, files, ages, answers and results.
- **Not part of this design:** everything around the card and his message is today's app, also where it has English words in the Chinese
  screens ("You", "Success", "Context Files", "Activity").
- **Not prescribed:** the reference's files, stores and address parameters.

## Out Of Scope

- The open form, the hands, the details screen's own look, the summaries of other tools.

## Open Decisions And Risks

- The Solution Designer's agreement to difference 2, and the user's confirmation.

## Final Consistency Check

- User confirmation is recorded: `No`, pending
- Every in-scope journey, surface and state is specified: `Yes`
- Reference, screens and this text agree: `Yes`
- Illustrative details and mocked boundaries are named: `Yes`
