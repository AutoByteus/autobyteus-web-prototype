# UI/UX Specification: the card of `request_user_action` and the hand

"He" is the user. "Computer" is the app in a window, "phone" the app under `/mobile`. The screens are normative; what is only
an example in them is listed under "Implementation Fidelity Boundary".

## Status And User Confirmation

- Status: `Approved`
- Request / ticket: `request-user-action-1016`, package `autobyteus-1016-request-user-action`
- Related requirements revision: SR-010 (baseline SR-007)
- Related IDs: REQ-002 to REQ-011, REQ-015, REQ-016; AC-001 to AC-009, AC-015 to AC-017; QR-001; DEC-003 to DEC-006, DEC-009 to DEC-017
- Design repository: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Reviewed at `/workspace`, `/mobile` and `/projects/project-prototype-launch` of the reference; the server is stopped, see "Linked UI Reference Evidence" to start it
- Explicit user-confirmation reference: the marks, the user, 2026-12-30 (SR-007). The card and these screens: the user,
  2026-12-30, "After you review, if it's a pass, then it's an automatic pass from my side."; the Solution Designer's pass of
  2026-12-30 on d0e4c2ab is therefore his approval (DEC-017)
- Final check date: 2026-12-30

## Repository And Baseline Provenance

- Source: autobyteus-web, pinned at 554a1c0a34
- Accepted design base: 358e1f29 (`personal`)
- UI reference: 6de5197c for the interface, approved at d0e4c2ab, integrated into `personal`
- Ticket folder: `tickets/done/request-user-action-1016/`
- Baseline report: `ui-baseline-report.md` in the design repository, with the accepted designs since

## Problem And Design Rationale

- **Problem.** An agent that needs him can only write it in its reply; he overlooks it, and its row says "idle" as for a finished agent.
- **The card is a box like the message box.** The same frame, the same round blue Send in its corner, own words written
  straight into it. He knows how to use it, and it stays calm from one question to six.
- **An amber head** with the hand and the name of the request. It is the one colour that says "you", and the same hand stands in the lists.
- **The hand alone, no words, in one place:** directly after the name. One sign to learn; age and buttons stay where they were.
- **One hand per waiting agent on the way to it:** on its own row, or on a row folded over it, never on both (DEC-011).
- **Rejected:** a plain card without colour (the user: "it doesn't have any style at all"); a warm note with tiles, heavy with six
  questions and with a new black button; a card without a frame that asks one question at a time, which hides the others and
  is easy to overlook; "Needs you" in words on the rows.

## Scope And Experience Goal

- User: whoever talks with agents, on a computer or a phone.
- Goal: he notices that an agent needs him and answers with little effort, in the chat where it asked.
- In scope: the card for the three actions with all its states, his answer in the chat, the closed line, the hand in every run list,
  on a Task's page, on the closed list's strip and on the phone's way back.
- Non-goals: applications' own chats, system notifications, a page that lists all open requests.

## Related Requirements And Acceptance Criteria

| ID | UI/UX obligation | Covered by |
| --- | --- | --- |
| REQ-002, REQ-003; AC-001 to AC-003, AC-015 | A card per action, in the chat where the agent asked | UIS-001 to UIS-004 |
| REQ-004; DEC-009, DEC-017 | Send says what is missing; only optional questions send "No answer" | TR-004, TR-005 |
| REQ-005, REQ-006; AC-005 | His answer is his message, also when he writes in the message box | UIS-005, TR-006, TR-010 |
| REQ-007; AC-006 | What he filled in stays | TR-007 to TR-009 |
| REQ-008, REQ-009; AC-007; DEC-013 | One open request; afterwards a small gray line | UIS-005, TR-011, TR-012 |
| REQ-010, REQ-011; AC-008, AC-009; DEC-010 to DEC-012, DEC-015 | The hand | UIS-006 to UIS-009, TR-015 to TR-017 |
| REQ-015; AC-004 | The phone does all of it | VIS-101 to VIS-116 |
| REQ-016; AC-016; DEC-016 | An agent on another node | "Two cases without a screen", A |
| AC-017 | Send while the agent still works | "Two cases without a screen", B |
| QR-001 | Keyboard and screen reader | "Accessibility And Keyboard Behavior" |

## Visual Language

- **Product language to keep:** the message box (frame, radius, shadow, blue focus, round Send), the app's grays, Heroicons, blue for
  the main action. The chat is light only; so is the card.
- **Card:** white, border `gray-200` #cccccc, radius 12 px, `shadow-sm`, 8 px above and below, as wide as the chat's text column, at most 576 px.
  While he types in one of its fields it has the message box's focus: border `blue-300`, 2 px ring `blue-500` at 20 %.
- **Head:** background #fff8e8, 16 px left and right, 12 px above and below, 48 px high for one line. Hand 20 px `amber-500`
  #f59e0b, 10 px to the name. Name 16/24 px semibold `gray-900`; a long name wraps under itself, not under the hand.
- **Lines inside:** 1 px `gray-100` #e6e6e6, across the whole card, between head and content, between questions, and between
  the choices of a single question and between files. Choices within one of several questions have no lines.
- **No line above Send** or above "Ask for changes" and "Looks good". The foot is as high as its button and 10 px below it;
  10 px to the right edge. After choices or files there are 8 px above the button, so that a picked last choice does not touch it.
  After a field the field's own space is enough.
- **Choice:** the whole row is the target. Control 18 px, 12 px to the text, text 14/20 px, 16 px left and right. Height for one line: 40 px
  for a single question, 36 px among several, 46 px on the phone. One choice: a circle, several: a square with a 5 px radius. Not
  picked: border `gray-300`, white; under the pointer the border is `blue-500` and the row `gray-25`. Picked: `blue-600`, white dot
  6 px or check, row `blue-50`.
- **Question text** (two or more questions): 14/20 px medium `gray-900`, 12 px above; "optional" or "pick one or more" on the right in 12 px
  `gray-500`; both joined by " · ". For a single question the hint stands behind the name, 14 px regular `gray-500`.
- **Field:** no frame of its own, transparent, one line that grows with the text; 14/24 px, on the phone 16/24 px. Placeholder
  `gray-400`. In a card with several questions the question he writes in has `blue-50` at 40 %.
- **Send:** round, `blue-600`, white paper plane 20 px; 36 px, on the phone 44 px. Pale is 50 % opacity (70 % under the pointer).
  A single question in own words has Send in the line of the field; then there is no foot.
- **Buttons with a word** ("Looks good", "Ask for changes", "Back", "Show", "Done"): pill, 14 px medium, 36 px high, on the phone 44 px. Main:
  `blue-600`, white. Second in the head ("Done" beside "Show"): white, border `gray-200`. Quiet ("Ask for changes", "Back"): text
  `gray-700`, `gray-100` under the pointer.
- **"Please answer":** 12 px medium `red-600`. **Delivery notice:** 14 px `amber-800` with a warning triangle `amber-500`.
- **Closed line:** 12/20 px `gray-500`, the hand 16 px `gray-400`, no box; on the computer an arrow at its end and `gray-800` under the pointer.
- **His message:** what was asked in `gray-500`, his answer under it as his normal text; 8 px between two answers.
- **Hand on a row:** 14 px `amber-500`, 4 px behind the name (or behind the group's count). A long name is shortened before the
  hand; the hand never is. **Badge** on the strip and on the phone's way back: 16 px amber circle, white hand 12 px, 2 px white ring.

### New Or Changed Components

| Component | Purpose | Variants and states | UI reference location |
| --- | --- | --- | --- |
| Request card | The open request | questions, files, other; empty, picked, missing, sending, not delivered | `components/conversation/segments/userRequest/RequestCard.vue`, `composables/useUserRequestCard.ts` |
| Send button | Send in the card | ready, pale, sending | `components/conversation/segments/userRequest/RequestSendButton.vue` |
| Delivery notice | The answer did not arrive | not sent, unknown | `components/conversation/segments/UserRequestNotice.vue` |
| Closed line | A request that is over | computer (opens the activity), phone (plain text) | `components/conversation/segments/UserRequestSegment.vue` |
| His answer | What he gave back | one or more answers, with or without his own words | `components/conversation/UserMessage.vue` |
| Hand, badge | An agent here needs him | row; badge | `components/workspace/common/WaitingMark.vue`, `WaitingBadge.vue`, `composables/useWaitingForYou.ts` |

## Journey Inventory

| ID | Starting state | Goal | Completion | IDs |
| --- | --- | --- | --- | --- |
| UXJ-001 | An agent asked questions | Answer them | His message is in the chat, the agent goes on | REQ-002 to REQ-005 |
| UXJ-002 | An agent wants files checked | Look at them, say fine or what to change | same | REQ-003, AC-003 |
| UXJ-003 | An agent needs an act of his | Do it, say Done | same | REQ-003, AC-002 |
| UXJ-004 | A card is open | Write something else | His message carries what he had filled in | REQ-006, AC-005 |
| UXJ-005 | He is anywhere else in the app | Find the agent that waits | Its chat is open at the card | REQ-010, AC-008 |

## Journey Details

- **UXJ-001 Questions.** The name of a single question is the question itself; several are "Answer 6 questions". He picks or writes and presses
  Send. Until every required question is answered Send is pale; pressing it marks what is missing. While it is sent the choices are pale
  and Send turns. Then the card becomes the gray line, his message stands under it, and the agent works. (VIS-001 to VIS-008, 013, 014, 016, 017; phone 103 to 108, 113, 114)
- **UXJ-002 Files.** "Review 1 file" with a row for each file. A row opens the file where the app shows files: beside the chat on the
  computer, as a page with a way back on the phone; the card stays open. "Looks good" sends that. "Ask for changes" opens a field in
  the card, with "Back" and Send. (VIS-009, 010, 020, 028; phone 109, 110, 116)
- **UXJ-003 An act.** The head alone: the agent's words and the buttons. With a computer of the agent "Show" is the main button and
  opens its screen beside the chat, on the phone as a page with a way back; "Done" sends that it is done. Without one "Done" is the main button. (VIS-011, 012, 015, 019; phone 111, 112, 115)
- **UXJ-004 A message instead.** He writes in the message box under the card. One message goes out: the questions he answered so far with their
  answers, then his words. The card closes. (VIS-018)
- **UXJ-005 Finding it.** He follows the hands: a folded row has one; unfolded, the row under it has it. When the list is closed the strip has the badge; on the phone the way back has it while another agent waits. The chat opens with the top of the card in view. (VIS-021 to VIS-027; phone 101, 102)

## Screen And Surface Specification

| ID | Surface | Entry | Purpose and main action | Visual ID |
| --- | --- | --- | --- | --- |
| UIS-001 | Card, one question | the agent's chat | Pick or write; Send | VIS-001 to 004, 103 to 106 |
| UIS-002 | Card, two to ten questions | same | Answer all in one card; Send | VIS-005 to 008, 107, 108 |
| UIS-003 | Card, files | same | Open files; "Looks good" or "Ask for changes" | VIS-009, 010, 028, 109, 110 |
| UIS-004 | Card, other | same | "Show", "Done" | VIS-011, 012, 111, 112 |
| UIS-005 | Closed line and his message | same | Read what was asked and answered | VIS-016 to 018, 029, 114 |
| UIS-006 | Run lists on the computer: Workspaces, Runs, Projects | left panel | The hand leads to the agent | VIS-021 to 025 |
| UIS-007 | Strip of the closed list | left edge | The badge says that an agent in the list waits | VIS-026 |
| UIS-008 | A Task's worker, on the board and on the Task's page | `/projects/…` | The hand behind the worker's name | VIS-027 |
| UIS-009 | Phone: list and way back | `/mobile` | same as UIS-006 and 007 | VIS-101 to 116 |

**Where the hand stands.** On a run's own row while its agent waits; on a run's row that is folded over a waiting agent (its Team, its Org, the agent that
delegated to it); on an agent's, Team's or Org's group, on a folder and on a Project only while folded. Never on the list's
heading. The hand joins the row; nothing else on the row moves. A run that waits is always in the list, also beyond the list's limit.

**The card's place in the chat.** It stands where the call is, under the agent's words. When the chat opens and the card is taller than the
window, its head is at the top, not its end (VIS-005, VIS-107).

## Interaction And State Transitions

| ID | From | Trigger | Feedback and result |
| --- | --- | --- | --- |
| TR-001 | Choice not picked | Click, Space, Enter | It is picked. One choice: the other one is no longer picked. "Please answer" goes. |
| TR-002 | Choice picked, required question with one choice | Click or Space again | Nothing changes; it stays picked. He changes it by picking another. |
| TR-003 | Choice picked, optional question or several choices | Click or Space again | It is taken away. The second click of one double click does nothing in any question, so a double click never undoes itself. |
| TR-004 | A required answer is missing | Send | Nothing is sent. Every missing question says "Please answer" and the first one has the focus; Send stays pale. The words go when that question is answered. |
| TR-005 | Nothing answered, all questions optional | Send, full blue | Sends "No answer". |
| TR-006 | Everything needed is there | Send, "Looks good", "Done" | Choices and fields are locked and Send turns, "Sending…"; then TR-011. His message already stands under the card while it is being sent, as every message of his does today, and goes again if it did not arrive. |
| TR-007 | Sending | No connection to the node | All answers stay, "Not sent: not connected to the node. Try again.", Send works. |
| TR-008 | Sending | The connection breaks on the way | All answers stay, "The connection was lost while sending. If your answer does not appear in the chat, send it again." |
| TR-019 | Sending | The node refuses the answer, for example because the agent can no longer be written to | As TR-007: all answers stay and Send works. The text is the node's own reason. |
| TR-009 | Half filled | He goes to another chat or page | Everything is there when he comes back; not after the app was closed. |
| TR-010 | Card open | He sends a message from the message box | One message: what he had filled in, then his words. The card closes. The text of an open "Ask for changes" goes along; after "Back" it does not (DEC-014). |
| TR-011 | Open | The message is on its way to the agent | The card becomes the closed line, his message stands under it, the hands go. Sending from one device closes it on all. |
| TR-012 | Open | The agent asks again | The new card is open; the earlier one is a closed line. |
| TR-013 | Files | "Ask for changes" | The field opens under the files with the focus in it; the two buttons become "Back" and Send. An empty field with Send says "Please answer". |
| TR-014 | Files, field open | "Back" | The two buttons are back, the focus on "Ask for changes". What he typed is there when he opens the field again, but is not sent. |
| TR-015 | A row is folded over a waiting agent | He unfolds it | Its hand goes; the row below has it. |
| TR-016 | Agent waits | He stops the agent | Card and hand stay; his answer starts the agent again (DEC-010). |
| TR-017 | Agent waits | He archives or deletes the run, closes its Task, removes the member | The hands go. |
| TR-018 | Closed line, computer | Click, Enter, Space | The tab Activity opens at this call (VIS-029). On the phone the line is plain text. |

## Two Cases Without A Screen

- **A. An agent on another node** (REQ-016, DEC-016). Its chat on this node has the same open card while neither a message of his nor another
  request follows it. "Show" is left out, because that computer is not here; "Done" is then the main button, so the card looks as in
  VIS-012. Files, Send and the message box work as everywhere. There is no hand for it on this node (FU-001).
- **B. Send while the agent still works** (AC-017). The card and the hand go at once on the device he used. His message waits like any other
  message he sends to a working agent, with the look such a message has today; on his other devices the card closes when the agent reads it. Nothing is new to see.

## State Behavior

| State | Presentation | Way on | Visual ID |
| --- | --- | --- | --- |
| Nothing filled in | Send pale; full blue when every question is optional | answer, or write in the message box | VIS-001, 005, 007 |
| Partly filled in | Send pale until no required answer is missing | | VIS-008 |
| Missing after Send | "Please answer": one question, left of Send, or under the field when he answers in his own words; several, in place of the hint on the right | answer it | VIS-002, 006, 104 |
| Sending | locked, choices at 60 %, Send turns; a button with a word reads "Sending…"; his message already stands under the card | | VIS-013, for the card itself; it does not show the message |
| Not delivered | the notice left of Send; under the head for "other", where it may take two lines | Send again | VIS-014, 015, 113 |
| Refused by the node | same place, look and behavior as "Not sent", with the node's own reason as the text; the answers stay | Send again, or write in the message box | as VIS-014, 113 |
| Closed | gray line | | VIS-016, 029, 114 |
| File or computer is gone | The app's own message of that view, as today; the card stays | answer all the same | — |
| The call was refused | The tool call's line as today; no card, no hand | | — |
| Long content | Questions, choices, names and answers wrap and break; a file name is cut at its end with its path as tooltip | | VIS-001 |

## Content, Labels, Validation, And Feedback

- Voice: few, plain words. AutoByteus's words are in the app's language; what the agent writes is shown as it wrote it.

| Use | English | Chinese |
| --- | --- | --- |
| Name, several questions | Answer {n} questions | 回答 {n} 个问题 |
| Name, files | Review 1 file / Review {n} files | 审阅 {n} 个文件 |
| Hints | optional / pick one or more | 可选 / 可多选 |
| Placeholder; changes | Your answer; What should change? | 你的回答；需要改什么？ |
| Send (tooltip); while sending | Send; Sending… | 发送；正在发送… |
| Files | Looks good; Ask for changes; Back | 没问题；需要修改；返回 |
| Other | Show (tooltip "Show the agent’s computer"); Done | 查看（"查看智能体的电脑"）；完成 |
| Nothing answered | No answer | 未回答 |
| Missing | Please answer | 请回答 |
| Not sent | Not sent: not connected to the node. Try again. | 未发送：未连接到节点。请重试。 |
| Refused by the node | the node's own reason | the node's own reason |
| Connection lost | The connection was lost while sending. If your answer does not appear in the chat, send it again. | 发送时与节点的连接中断。如果对话中没有出现你的回答，请重新发送。 |
| Closed, questions | Asked 1 question / Asked {n} questions | 问了 {n} 个问题 |
| Closed, files | Asked for a review of 1 file / … {n} files | 请你审阅 {n} 个文件 |
| Closed, other | Asked: {name} | 请你：{name} |
| Hand and badge (tooltip, screen reader) | Needs you | 需要你 |
| Open a file (screen reader) | Open {name} | 打开 {name} |
| Between several picked choices | ", " | "、" |

- **His message** has, for each question he answered, the question and under it the answer; for files "Review 1 file" and under it "Looks good" or his text; for
  other the action and under it "Done"; for no answer the name of the card and under it "No answer". Unanswered questions are left out.
  Picked choices are in the agent's order.
- **Validation:** a required question needs a picked choice or a text that is not only spaces; the text of "Ask for changes" the same. Checked on Send only. Message: "Please answer".

## Responsive And Platform Behavior

| Context | Layout | Interaction |
| --- | --- | --- |
| Computer | Card at most 576 px wide | Enter and Shift+Enter as below; files and Show open beside the chat |
| Narrow list or chat | In the head of "other" the buttons go under the name when less than 192 px is left for the name (VIS-111) | same |
| Phone (`/mobile`) | Card as wide as the chat; targets 44 px and more; fields 16 px, so that the phone does not zoom | Enter is a new line, as in its message box; files and Show are pages with a way back; the field he types in stays above the keyboard |

## Accessibility And Keyboard Behavior

- The card is a section named by its title. Choices are a `radiogroup` with `radio`, or a `group` with `checkbox`, named by their question; `aria-required` on
  required ones, `aria-invalid` and a description "Please answer" on missing ones. Fields are named by their question. The delivery notice is an `alert`.
- The hand is an image without meaning plus the hidden text "Needs you"; the strip's button and the phone's way back say it in their own name.
- **Tab** goes to each question once: to the picked choice, or the first one. Checkboxes are one stop each.
- **Arrow keys** in a question with one choice pick the next or the previous choice.
- **Space** picks, and takes away where TR-003 allows it.
- **Enter** on a choice that is not picked picks it. On a picked choice it goes on as in a field: to the next question, and from the last one it sends.
- **Enter** in a field goes on in the same way; **Shift+Enter** is a new line. While a word is being composed (Chinese input) Enter belongs to the input.
- After a Send with something missing the focus is on the first missing question.
- Focus is a 2 px `blue-500` ring; inside the row for choices and files.
- Contrast on white: names and answers 17:1, "Please answer" 4.8:1, delivery notice 7:1, white on Send 5.2:1. The app's existing `gray-500` (hints,
  closed line, 4.0:1) and `gray-400` (placeholder, 2.9:1) are kept as in the rest of the chat. The amber hand is about 2:1; its meaning is also in its text.

## Motion And Transitions

- Colour changes in the app's 150 ms. Send turns while sending, and stands still when he asked for less motion. Card and hand appear and go without a motion of their own.

## Data, Contract, And Mock Boundaries

| Data | UI needs | In the reference | In the product |
| --- | --- | --- | --- |
| Open requests | which run waits, with which request | `prototype/user-requests/userRequestsWorld.ts` in this browser | the node (REQ-011, REQ-012) |
| The way up from a waiting run | the runs, Teams, Orgs, folder and Project over it | written into each example | the node |
| Sending | arrived, not sent, refused with a reason, unknown | a pause, without his message under the card and without a refusal; seeds in localStorage | the way of any message he sends |
| The agent's next turn | | a short script per example | the agent |
| The structure of his answer | question and answer apart, to show them in gray and black | kept with the message | the architecture's decision; the look is required (VIS-016 to VIS-018) |

## Final Visual Reference Inventory

All in `visual-references/`. Each exists in English and Chinese: `VIS-…-<width>-en.png` and `-zh.png`. Computer 1440×900 (lists: the
panel alone, from a taller window); phone 390×844 at double density (VIS-102 taller).

| ID | Shows |
| --- | --- |
| VIS-001-one-question | One question with choices, empty |
| VIS-002-please-answer | Send with nothing picked |
| VIS-003-last-choice-picked | The last choice picked, above Send |
| VIS-004-own-words | One question in his own words |
| VIS-005-six-questions | Six questions, three of them optional |
| VIS-006-six-questions-missing | Two answered, one missing after Send |
| VIS-007-only-optional | Nothing answered, Send full blue |
| VIS-008-pick-one-or-more | Several choices, two picked |
| VIS-009-files, VIS-010-ask-for-changes, VIS-028-three-files | Review of files; the field for changes; three files |
| VIS-011-other-with-show, VIS-012-other-done | An act with and without the agent's computer |
| VIS-013-sending, VIS-014-not-sent, VIS-015-connection-lost | Delivery |
| VIS-016-answered, VIS-017-no-answer, VIS-018-message-instead | Closed line and his message, in three ways |
| VIS-019-show-computer, VIS-020-file-open, VIS-029-activity | What Show, a file and the closed line open |
| VIS-021, VIS-022 `list-workspaces-folded`, `-unfolded` | The hand in the view Workspaces |
| VIS-023, VIS-024 `list-runs-folded`, `-unfolded` | The hand in the view Runs |
| VIS-025-list-projects | The hand in the view Projects |
| VIS-026-strip | The badge on the closed list's strip |
| VIS-027-task | The hand on a Task's worker, and on folded folders |
| VIS-101-list, VIS-102-list-unfolded | Phone: the list as it opens, and unfolded |
| VIS-103 to VIS-108 | Phone: one question, missing, last picked, own words, six, only optional; the badge on the way back |
| VIS-109 to VIS-112 | Phone: files, changes, other with Show and without |
| VIS-113-not-sent, VIS-114-answered | Phone: not delivered; closed line and his message |
| VIS-115-show-computer, VIS-116-file-open | Phone: what Show and a file open |

## Linked UI Reference Evidence

- Start: `pnpm install`, `pnpm dev --port 4016`; then `/workspace` and `/mobile`. Eleven agents wait at the start; a new tab with no other tab open starts again.
- Ticket record: `product-ticket.md`.
- Delivery failures: `localStorage['autobyteus.design.userRequest.next']` = `not_sent`, `unknown` or `slow` holds for the next answer.
- Not checked: a real phone with its keyboard (a shortened window stood in for it); a screen reader by ear (names and roles were read from the page).

## Implementation Fidelity Boundary

- **Exact:** everything above about look, words, order, keys and states, and the hand's places.
- **Illustrative:** the examples' names, questions, files, ages and answers, the picture of the computer, the agents' status, and which rows happen to be in a list.
- **Not part of this design:** everything around the card and the hand (header, tabs, activity, message box, lists) is today's app, also where it has English
  words in the Chinese screens ("TEAMS", "Context Files", "You").
- **Not prescribed:** the reference's files, stores and seeds.

## Out Of Scope

- Hands for agents on another node (FU-001); a request's details in the phone's activity (FU-003); applications' own tools of this name.

## Open Decisions And Risks

- None.

## Final Consistency Check

- User confirmation is recorded: `Yes`
- Repository, source pin and reference revision recorded: `Yes`
- Ticket record, folder and artifacts agree: `Yes`
- Every in-scope journey specified: `Yes`
- Every surface and state has a visual reference: `Yes`, except those said to have none
- Every section covers the scope: `Yes`
- Values come from the product or the approved change: `Yes`
- Reference, screens and this text agree: `Yes`
- Visuals without placeholders, clipping or overlap: `Yes`
- Illustrative details are named: `Yes`
- Mocked boundaries are explicit: `Yes`
- Paths agree: `Yes`
