# UI/UX Specification: `request_user_action`: links, a description and the recommended answer in the form, the finished call, his answer

"He" is the user. "Computer" is the app in a window, "phone" the app under `/mobile`. The screens are normative; what is only an
example in them is listed under "Implementation Fidelity Boundary".

## Status And User Confirmation

- Status: `Completed`
- Request / ticket: `closed-request-card-1047`, package `autobyteus-1047-closed-request-card`
- Related requirements revision: SR-029 (Draft)
- Related IDs: REQ-001 to REQ-007, REQ-009; AC-001 to AC-008, AC-010; UC-001 to UC-009; DEC-001 to DEC-004, DEC-006 to DEC-010; REQ-014, AC-014, UC-011, DEC-015
- Changes the approved specification of `request-user-action-1016`; see "What Changes In The Earlier Specification"
- Explicit user-confirmation reference: 2026-12-31, the Solution Designer's pass of d348c35e, which the user made his own approval: "after you finish reviewing the UI, the logic and the cleanliness of the UI, if it's a pass from you, it's automatically a pass from me".
  His direction, 2026-12-30: "it should return to the original … just like how it was
  rendered normally. And the user's answer was rendered as a user's answer normally"
- Parts: A, the finished call and his answer, passed the Solution Designer's review on 2026-12-31 (dce3a857). B, links and a description in the form,
  was tried in the running page and passed (26d3a3a0). C, two requests in a row, passed (2db41cb2).
  D, the recommended answer, passed as a mark (36b4e7f3); already picked or filled in, passed (d348c35e)
- Final check date: 2026-12-31

## Repository And Baseline Provenance

- Design repository: `/Users/normy/autobyteus_org/autobyteus-web-design`, branch `design/closed-request-card-1047`
- Accepted design base: 3085d597 (`personal`)
- Source: autobyteus-web; the phone's details screen and the Activity items pinned at 8121047481
- Ticket folder: `tickets/done/closed-request-card-1047/`
- Baseline report: `ui-baseline-report.md` in the design repository, with the accepted designs since

## Problem And Design Rationale

- **Problem.** After he answers, the agent's call shrinks to a small gray line, and the agent's question stands under his own name.
- **The form is there only while he has to answer.** After that the call is what it always was: a call of the agent, one line, like Bash or read_file.
- **The card's gray text is what was asked,** cut like a command or a path. It is there to recognise the call, not to read it.
- **Opening the card shows the request in full,** written out for reading, on the phone too. So the chat stays short.
- **His message holds only his words.** Several answers keep the numbers of their questions; the opened request has the same numbers.
- **Links stand in the review form, as rows like the files** (his words: "we should also be review links right?"). What he gives back is the
  same, so the form is the same: one list, one verdict. A link row has a globe and an arrow out of a box, because it leaves the app; a
  file row has its page and a chevron, because it stays.
- **Links come before files:** a running page is what he judges best.
- **An address that opens only on the agent's computer is not a dead tap.** Where it does not open the row is no link, and says where it does.
- **No mark on a link he has opened.** He has just been there, "opened" does not mean "checked", and file rows have none.
- **The description stands directly under the name,** so he reads it before he opens or does anything. It is white, not amber: the amber head stays one line, the sign "you".
- **Two requests in a row are a normal case.** Only the last one is a form, so there is one thing to answer and it stands at the end of the chat. The one before it is a plain card like any other: it
  was asked, and it is no longer waiting. A label such as "not answered" would ask him to do something about it, and there is nothing he can do there; the agent asks again if it still needs the answer.
- **The recommended answer is marked with a word, "(recommended)", after the answer.** It reads as part of the line, and a screen reader says it with the choice. It has no colour: blue means
  picked, and almost every question has one, so coloured labels would fill the form.
- **The recommended answer is already picked, or already stands in the field** (his words: "it should pre-select for me ... it should pre-fill for me ... to save ... some work"). Agreeing takes only Send. In the field it is ordinary text, because that is what will be sent; the
  same mark after it says whose words they are, so choices and fields speak one language and the form needs no further row or box.
- **It is his answer only after Send.** What he did not touch is the agent's proposal: a chat message does not send it, and a replaced form does not leave it in the message box.
- **What he typed is never lost, and never sent by itself.** Words typed in a form that is replaced go into the message box: he sees them, and sends or deletes them.
- **Rejected for the recommendation:** the app's blue "Recommended" pill (six of them are noise); gray hint text in the field (looks empty); a button with the answer under the field (one more tap, one more row for each question); selecting the whole text when he enters the field (one key would erase it).
- **Rejected:** a form of its own for a website with a blue "Open" button (two or three links would give two or three blue buttons beside "Looks good"); the
  questions written out inside the card (the user: a normal card); a question under "You" in gray (it is not his); a check
  or a hand of its own for this tool (one card for all tools).

## Scope And Experience Goal

- Goal: he sees whose words are whose, finds what was asked with one tap, and can judge a running page from the form.
- In scope: the finished call, his answer, what a card opens; links in the review form; a description for a review and for an act; the recommended answer of a question.
- Non-goals: the rest of the form for questions, the hands, the other tools' cards apart from their tap on the phone, the details screen's own look.

## Related Requirements And Acceptance Criteria

| ID | UI/UX obligation | Covered by |
| --- | --- | --- |
| REQ-001, DEC-006; AC-001 | The finished call is the ordinary card | UIS-001, TR-001 to TR-003 |
| REQ-002; AC-002 | Under "You" only what he gave | UIS-002 |
| REQ-003; AC-003 | Numbers hold when he leaves a question out | UIS-002; differs beside a message of his own, see "Differences From The Draft Requirements" |
| REQ-004; AC-004 | A tap on any card opens its details on the phone; Back keeps his place | UIS-003, TR-004 to TR-006 |
| UC-004 | A click on the computer shows the call in Activity | UIS-004, TR-007, TR-008 |
| UC-005 | The phone's Activity list | UIS-005 |
| REQ-005; AC-007 | Links and files in one review | UIS-006, TR-009 to TR-011 |
| REQ-006; AC-007 | Afterwards as every request | "Gray text", "The request written out" |
| REQ-007; AC-008 | An address that opens only on the agent's computer | UIS-006, TR-012 |
| REQ-009; AC-010 | A description under the name | UIS-006, UIS-007 |
| REQ-014; AC-014 | The answer the agent recommends | UIS-008, TR-014 to TR-020 |
| AC-005 | A reopened chat looks as it did live | UIS-001, UIS-002 |

## Visual Language

- **Card:** the app's tool call card, unchanged: same border, height, check, name, dot, gray text, arrow. A failed call is the app's failed card. No hand, no text of its own.
- **Gray text on the card,** in the card's existing styles, one line, cut at the end with "…":

| Request | Text | Style |
| --- | --- | --- |
| One question | the question | plain, as the card's other text summaries |
| Several questions | "1. first question 2. second question …" | same |
| A review of files | the files' names, joined with ", " (always a comma) | monospace, as file names on other cards |
| A review with links | the addresses, then the files' names, joined with ", " | plain |
| An act | the agent's words for it | plain |
| Failed call without a readable request | none | |

- An address is shown as a browser shows it: without `http://` or `https://`, and without the `/` of a bare host. The description is not in the gray text.
- **Its tooltip** has the whole text; for a review the full addresses and paths, one per line.
- **His message:** his ordinary message text, 16/24 px `gray-900` on the computer, the phone's message size on the phone. One answer is a
  plain paragraph. Several are lines with "1." before them: numbers in equal-width figures, 8 px to the text, a long answer wraps under
  itself and not under its number, 4 px between answers. 12 px between the answers and his own words.
- **"No answer"** looks like the other answers.
- **The request written out** (details on the phone, Activity on the computer): 14 px, line height 1.625, `gray-900` (on the phone `slate-900`). Several questions have their number, 8 px,
  then the text; 12 px between questions. Choices are a list with bullets, `gray-600`, 4 px under the question, 2 px apart. Files: 13 px
  monospace, one per line, folder and name, the full path as tooltip. An act: its words. Everything wraps; nothing is cut.
  A review begins with its description, 8 px above the list; then the links, whole and with `http://`, as links in `blue-600`, underlined under the pointer; then the files. A link that does not open here is plain text
  with the sentence "This address opens only on …" in `gray-600` under it. An act has its description 8 px under its words, in `gray-600`.
- **Link row in the form:** the file row's measures (14/20 px, 16 px left and right, 10 px above and below, 12 px on the phone, `gray-25` and blue text under the pointer, focus ring inside). In front
  the globe, 20 px, `blue-600`; at the end the arrow out of a box, 16 px, `gray-400`. The address in `gray-900`, at most two lines, then "…". It breaks after `/`, `?` and `&`, and inside a word only
  when a part alone is too long. The whole address is the tooltip.
- **Link row that does not open here:** no arrow, no answer to the pointer, the globe `gray-400`; 2 px under the address the sentence, 14/20 px `gray-600`.
- **Order and lines:** description, links, files; 1 px `gray-100` between all of them, as between files.
- **Description in the form:** white, 14/20 px `gray-900`, 16 px left and right, 12 px above and below, line breaks kept, plain text without links. 300 characters are seven lines on the phone.
- **The mark:** "(recommended)", 12 px `gray-600`, one space after the answer, never broken inside; when the line is full it goes to the next line. The answer itself looks like every other. On a choice the mark stays whether it is picked or not.
- **In a field:** the recommended answer in the field's ordinary text (`gray-900`, all of it visible), the mark directly after its end. The mark is not part of the text: the cursor does not reach it, and it goes with the first change.
- **The end of such a field,** in the line of its last words, always has the same room, so nothing in the form moves:
  - *text in it, and he is in the field:* a small cross, 16 px `gray-500`, in 24 px (phone: 44 px to touch, and at least 6 px from Send). It empties the field, so he can write something else at once.
  - *text in it, and he is elsewhere:* nothing.
  - *empty:* "Use recommended", 12 px medium `blue-600`, on the phone 44 px high to touch.
- **In the request written out:** the mark after the choice, or the recommended answer in `gray-600` 4 px under its question with the mark. Not in the card's gray text, not under "You".
- **An act with a description:** the buttons leave the head and stand under the description on the right, 10 px from the edge and the end: "Show", then "Done", with their colours as before. Under them, when needed, the delivery notice.

### New Or Changed Components

| Component | Change | UI reference location |
| --- | --- | --- |
| Finished request | The ordinary card instead of the gray line | `components/conversation/segments/UserRequestSegment.vue` |
| Summary of a call | Knows this tool; the card and the phone's Activity rows share it | `utils/toolDisplaySummary.ts`, `utils/userRequests/askedRequest.ts` |
| His answer | Only his words, numbered when several | `components/conversation/UserMessage.vue` |
| Request written out | New | `components/conversation/segments/userRequest/AskedRequest.vue` |
| Recommended mark | New | `components/conversation/segments/userRequest/RecommendedMark.vue` |
| Request form | Links, description, recommended answer | `components/conversation/segments/userRequest/RequestCard.vue`, `composables/useUserRequestCard.ts` |
| Address | Breaks after its separators | `components/conversation/segments/userRequest/AddressText.vue` |
| Where an address opens | New | `composables/useAddressReach.ts` |
| Card on the phone | A tap opens the details | `components/conversation/ToolCallIndicator.vue`, `components/mobile/MobilePairedShell.vue`, `composables/mobile/useMobileNavigation.ts` |
| Details on the phone | The request written out under "Call" | `components/mobile/views/MobileActivityDetail.vue` |
| Activity on the computer | The request written out; the clicked call is always in view | `components/progress/ToolActivityItem.vue`, `components/progress/ActivityFeed.vue` |

## Journey Inventory

| ID | Starting state | Goal | Completion | IDs |
| --- | --- | --- | --- | --- |
| UXJ-001 | He answered a request | Go on in the chat | A normal card and his normal message | REQ-001 to REQ-003 |
| UXJ-002 | He reads "4. Yes" later | See what question 4 was | The request is open, with the same numbers | REQ-004, UC-004 |
| UXJ-003 | An agent asks for a review with a link | Try the page, say whether it is good | His verdict is in the chat | REQ-005, REQ-007 |
| UXJ-004 | An agent asks for an act and says how | Do it as described | "Done" is in the chat | REQ-009 |
| UXJ-005 | An agent asks twice in a row | Answer what is open, lose nothing | The second is answered; the first can be read, and is asked again if needed | TR-003, TR-013 |
| UXJ-006 | An agent asks and has a view | Agree with one press, or answer otherwise | His answer is in the chat, without the mark | REQ-014 |

## Journey Details

- **UXJ-001.** He presses Send. The form becomes the card, his message stands under it, the agent goes on. (VIS-002, 103)
- **UXJ-002.** On the phone he taps the card; the details cover the chat; he reads; the arrow or the system's Back brings him to the same
  place in the chat. On the computer he clicks the card; Activity beside the chat shows the call, so questions and answers stand side by side. (VIS-108, VIS-002)
- **UXJ-003.** "Review 1 link". He reads the description, taps the address; the page opens in the phone's browser, on the computer in his browser. He comes back to the app; the form is as he left it, also words he
  had begun. "Looks good" sends that; "Ask for changes" opens the field. Then the form is the card with the address. (VIS-116, 119, 120)
- **UXJ-004.** "Sign in to LinkedIn", under it "Use the account of the company …", under that "Show" and "Done". (VIS-123)
- **UXJ-005.** He is writing in "Answer 2 questions". The agent asks again: a card stands there now, under it "Review 1 file"; his words are in the message box. He answers the review. (VIS-129, 130)
- **UXJ-006.** "Plan Mia's birthday party", six questions. The day, the room, the theme and the budget are already there. He writes the number of guests, which only he knows, picks the garden instead of the room, writes "Pirates" as the theme, and presses Send. Under "You" stand the answers, without the mark. (VIS-134, 135)

## Screen And Surface Specification

| ID | Surface | Entry | Purpose and main action | Visual ID |
| --- | --- | --- | --- | --- |
| UIS-001 | Card of a finished request | the agent's chat | Recognise the call; open it | VIS-001 to 003, 101 to 106, 114 |
| UIS-002 | His answer | the agent's chat | Read what he gave | same |
| UIS-003 | A call's details on the phone | a tap on a card, or on a row of Activity | Read the request | VIS-107 to 112, 115 |
| UIS-004 | The call in Activity on the computer | a click on the card | Read the request beside the chat | VIS-001 to 003 |
| UIS-005 | Activity list on the phone | the chat's menu | The rows of this tool show what was asked, two lines at most, as the other tools' rows do | VIS-113 |
| UIS-006 | Form of a review | the agent's chat | Open links and files; "Looks good" or "Ask for changes" | VIS-004, 006, 116 to 119, 126 |
| UIS-007 | Form of an act with a description | the agent's chat | "Show", "Done" | VIS-005, 123, 125 |
| UIS-008 | Form of questions with recommended answers | the agent's chat | See what the agent advises; send it as it is, or change it | VIS-009 to 011, 131 to 135, 137 |

**When an address opens only on the agent's computer.** Its host is `localhost`, a name that ends in `.localhost`, `127.…`, `0.0.0.0` or `[::1]`. It opens only in the app's own window on that computer. Everywhere
else the row says where it opens: on the phone, in the window of another node, and in the chat of an agent that another node runs. The name is that of the node the agent runs on, as the
app calls it there. "Looks good" and "Ask for changes" stay: he may have tried the page at that computer. Each link of one request is judged for itself. In the opened card the same holds.

**Details on the phone, for this tool.** Status, as today. Under "Call" the request written out. "Arguments" starts closed, because it says the
same in the agent's notation; a tap opens it. "Result" as today. A failed call without a readable request has no "Call"; "Arguments"
and "Error" are open, as for any failed call.

**In Activity on the computer, for this tool.** The request written out stands above "Arguments" and "Result", which start closed as today.

**His message, by what he gave**

| He gave | Under "You" |
| --- | --- |
| One question answered | the answer |
| Several questions, Send | a line for each question with its number, also for a recommendation he left as it was; "No answer" for one he left out |
| Nothing, all questions optional, Send | one "No answer", without a number |
| A message from the message box while part of the form is filled in | the answers he gave, each with its question's number; then his words. Questions he left out, and recommendations he did not touch, are not listed |
| A message from the message box, nothing filled in | his words |
| A review of files, links or both | "Looks good", or what should change, once for all of it |
| An act | "Done" |

## Interaction And State Transitions

| ID | From | Trigger | Feedback and result |
| --- | --- | --- | --- |
| TR-001 | Form open | His answer is on its way to the agent (Send, "Looks good", "Done") | The form becomes the card in the same place; his message stands under it. |
| TR-002 | Form open | He sends a message from the message box | The same. |
| TR-003 | Form open | The agent asks again | The earlier request becomes the card where the form stood; the new form stands under it. See "Two requests in a row". |
| TR-013 | No form open | The agent makes two or more requests at the same moment | All but the last are cards from the start; the last is the form. No form appears and shrinks. |
| TR-004 | Chat on the phone | Tap on a card, any tool | That call's details open over the chat. |
| TR-005 | Details opened from a card | The arrow, or the system's Back | The chat, at the same place. A quick second tap on the card does not need a second Back. |
| TR-006 | Details, the page is reloaded | Back | The chat. |
| TR-007 | Chat on the computer | Click, Enter or Space on a card | Activity opens at this call, highlighted and open, as today. |
| TR-008 | Another tab than Activity is open | The same | The same: the call is in view at once. A call taller than the panel starts at its top. Today the panel then starts at its first call. |
| TR-009 | Review open | Click, tap or Enter on a link | The page opens in the browser, as a link in the chat does. Nothing in the form changes. |
| TR-010 | Page open | He comes back | The form is as he left it, with the field and his words in it. |
| TR-011 | Review open | "Looks good"; "Ask for changes", then Send | As for files today. |
| TR-012 | Link that does not open here | Click or tap | Nothing; it is text, not a link. |
| TR-014 | Form opens | A question has a recommended answer | That choice is picked, or the answer stands in the field. Send is ready as soon as every question that needs an answer has one; so with a recommendation in each, at once. |
| TR-015 | Recommended choice picked | He picks another | One pick: the other is picked instead. Several picks: it is added, and a press on the recommended one takes it away. |
| TR-016 | Recommended answer in the field | He writes in it | It is his text now, and the mark goes. |
| TR-017 | Field with a recommended answer, or his own words instead | The cross, or he deletes the text | The field is empty, the cursor and the phone's keyboard stay in it, "Use recommended" stands at its end. Left empty, an optional question is "No answer"; another one asks for an answer, as before. |
| TR-018 | The field is empty | "Use recommended" | The recommended answer stands there again, with its mark. On the phone the keyboard does not open for it. The second press of a double press on the cross does nothing. |
| TR-019 | Form open, recommendations he did not touch | He sends a chat message, or a later request replaces the form | They are not sent, do not stand under "You" and do not go into the message box; for the agent these questions have no answer. What he picked, wrote or changed himself counts as before. |
| TR-020 | Chat open | A form appears | For half a second it takes no click or tap, because its Send can be ready at once. |

- "Did not touch" means: he neither picked nor wrote anything in that question. When he picks another choice and then the recommended one again, it is his answer.
- A question without `recommended` starts empty, without a cross, as before. A recommended answer that is none of the choices is refused by the tool; if one is ever stored, it is not shown.

### Two Requests In A Row

An agent has one open request at most; a new one replaces it. All of this holds on the phone and on the computer.

- **At the same moment (TR-013).** A new request first stands as the card, and becomes the form when no other request of that agent has followed for half a second. A chat that is opened later shows its form at once.
- **While a form is open (TR-003).** Both change in one step, without a motion:
  - *Place.* The card stands with its top where the form's top was; a form that began above the window leaves its card at the window's top. The new form follows. Only when its end is not in view does the chat move
    up, just far enough, and never so far that its name leaves the window.
  - *He reads further up* and the form is not in view: nothing moves. The app's round arrow "to the end" appears, as for any new message, and the hand stays.
  - *A press meant for the first form* does not answer the second: for half a second the new form takes no click or tap. The focus does not go into its fields or buttons; when he was in the first form,
    it goes to the new form as a whole, so Tab leads into it and keys he still types do nothing. The phone's keyboard closes. When he was in the message box, he stays there.
- **What he had filled in, in the first form**
  - *His own words* go into the message box, one line for each field, before anything he had written there; the cursor stays where he writes. Nothing is sent. "Ask for changes" counts when its field is open.
  - *Picked choices, and recommendations he did not touch,* go away. One tap gives a choice again, and the agent recommends again when it asks again.
- **His answer,** by the form or by the message box, belongs to the second request only. The first card stays as it is; opening it shows what was asked.
- **His answer to the first is already on its way** when the second arrives: like any message of his it closes the open request, so the second becomes a card too; the agent has his answer with its question and can ask again. If it does not arrive, the second stays open and his words go into the message box in the same way.
- **The agent asks the first again** later: that is a new request with a new, empty form.

## State Behavior

| State | Presentation | Visual ID |
| --- | --- | --- |
| Open, questions | the form, unchanged | as in `request-user-action-1016` |
| Open, no description | the form as before; an act has its buttons in the head | as in `request-user-action-1016` |
| Open, a file of the review is gone or a page does not load | the app's, or the browser's, own message; the form stays | — |
| Not delivered, act with a description | the notice under the buttons | VIS-125 |
| Answered, or closed in another way | the ordinary card | VIS-101, 102, 105 |
| Replaced by a later request, never answered | the ordinary card, nothing added | VIS-007, 008, 127, 128, 130 |
| Failed | the ordinary failed card | VIS-101, 111 |
| Details while a call still runs | status "Running", as today | — |
| The call is no longer kept | the details say so, as today | — |
| An answer from before this change | shown without the question (AC-005) | — |
| Long content | the card cuts; the details and his message wrap | VIS-108, 101 |

## Content, Labels, Validation, And Feedback

| New | English | Chinese |
| --- | --- | --- |
| Name, links | Review 1 link / Review {n} links | 审阅 1 个链接 / 审阅 {n} 个链接 |
| Name, links and files | Review 2 links and 1 file | 审阅 2 个链接和 1 个文件 |
| Name, files (as today) | Review 1 file / Review {n} files | 审阅 1 个文件 / 审阅 {n} 个文件 |
| An address that does not open here | This address opens only on {node}. | 这个地址只能在 {node} 上打开。 |
| A link, for a screen reader (exists for files) | Open {address} | 打开 {address} |
| The mark | (recommended) | (推荐) |
| Take the recommendation back into an empty field | Use recommended | 用推荐的回答 |
| The cross (tooltip, screen reader) | Clear | 清空 |

- **The rest exists.** "No answer" / 未回答, "Looks good" / 没问题 and "Done" / 完成 exist.
- **Words that go:** "Asked 1 question", "Asked {n} questions", "Asked for a review of …", "Asked: {name}" and their Chinese.
- Between several picked choices: ", " / "、", as before.

## Responsive And Platform Behavior

| Context | Behavior |
| --- | --- |
| Computer | The card opens Activity beside the chat |
| Tablet width of the phone app (1180 px) | The details open in the right pane, over the chat; the list stays |
| Phone | The details cover the screen |
| Phone, a review | Rows 44 px and more; the page opens in the phone's browser |
| Largest phone text | The card shows only a few letters of the question beside the tool's name; the request is read by opening it (VIS-114, 115) |

## Accessibility And Keyboard Behavior

- The card is a button as today: Tab reaches it, Enter and Space open it.
- Numbered answers and questions are ordered lists; choices are a list under their question.
- A link row is a link, named "Open {address}"; Tab reaches it, Enter opens it. An address that does not open here is text and no stop for Tab.
- The mark is part of the choice's name: "Work without internet (recommended)". For a field it is the description, so a screen reader says the text, then "(recommended)". Tab reaches "Use recommended", not the cross: with the keyboard he selects the text and types. Enter in a field goes on to the next question.
- A form that replaces another takes the focus as a whole when he was in the other one; a screen reader then says its name.
- Text contrast as in the rest of the chat; choices and the mark in `gray-600` are above 4.5:1, on white and on the blue of a picked choice.

## Motion And Transitions

- None new. The form becomes the card, and one form replaces another, without a motion. Activity scrolls smoothly when it was open already, and stands at the call at once when the click opens it.

## Data, Contract, And Mock Boundaries

| Data | UI needs | In the reference | In the product |
| --- | --- | --- | --- |
| What was asked | the call's arguments | the example's arguments | the call's arguments, live and after a restart |
| The recommended answer | one text for each question, with choices one of them; and which questions he touched | the examples' arguments | the call's arguments |
| Where an address opens | whether this window is the app on the computer the agent runs on; that node's name | `useAddressReach.ts` | known today: the window's node, the run's node, the phone's paired node |
| What the page shows | nothing | a small invented page, `public/garden-club/` | any page |
| His answer | answers in the order of the questions, which of them he left out, his own words apart | kept with the message | the architecture's decision; the look is required |
| What the agent receives | every question named, a left-out one as "No answer" (REQ-003) | not shown | as REQ-003 |

## What Changes In The Earlier Specification (`request-user-action-1016`)

- Visual Language, "Closed line" and "His message"; component "Closed line": replaced by this text.
- UIS-005, TR-011, TR-012: the closed line is now the card. TR-018: the card opens Activity on the computer and the details on the phone; no plain text any more.
- Content: the four "Closed, …" rows go. "His message": no question, no name of the card; left-out questions as in the table above.
- VIS-016, 017, 018, 029 and 114 of that ticket no longer hold.
- "Review" (UIS-003, "Name, files", UXJ-002) now holds links too; "other" (UIS-004) with a description has its buttons under it. "Answer questions" gets the recommended answer. Everything else about the open form and the hands stays.

## Differences From The Draft Requirements

1. **REQ-001, AC-001.** The questions are not written out in the card; the card has one line and opening it shows them (DEC-006).
2. **AC-003.** When he writes in the message box and one question is filled in, the others are not listed as "No answer" under "You". He
   did not press Send on the form; lines he never wrote would stand before his own words. The numbers still hold, and the agent still receives every question.
3. **Added.** The request written out in the details and in Activity, also with its choices. "Arguments" alone is hard to read.
4. **Added.** TR-008, the clicked call in view when another tab was open.

1 to 4 were accepted on 2026-12-31. Parts B to D have no difference.

## Final Visual Reference Inventory

All in `visual-references/`, in English and Chinese: `VIS-…-<width>-en.png` and `-zh.png`. Computer 1440×900, phone 390×844 at double density.

| ID | Shows |
| --- | --- |
| VIS-001-several-questions | Computer: four questions, one left out; the call open in Activity |
| VIS-002-six-questions | Computer: just answered; six long questions beside the numbered answers |
| VIS-003-files-act-message | Computer: files with a change, "Looks good", "Done", a message instead |
| VIS-004-review-links-and-file | Computer: two links, one of them very long, and a file; a description of almost 300 characters |
| VIS-005-act-with-description | Computer: an act with a description |
| VIS-006-review-opens-only-on | Computer, window of another node: an address that does not open here |
| VIS-007-two-at-once | Computer: two requests of the same moment; the first one opened in Activity |
| VIS-008-second-replaces-first | Computer: the second came while he wrote; his words are in the message box |
| VIS-009-recommended-several | Computer: six questions, four with a recommended answer |
| VIS-010-recommended-choice | Computer: a question with long choices |
| VIS-011-recommended-pick-several | Computer: several picks, and a question without choices |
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
| VIS-116-review-one-link | Phone: one link, with a description |
| VIS-117-review-opens-only-on | Phone: a `localhost` address, without a description |
| VIS-118-review-links-and-file | Phone: two links and a file |
| VIS-119-review-ask-for-changes, VIS-120-review-link-answered | Phone: what should change; afterwards |
| VIS-121-details-links-and-file, VIS-122-details-opens-only-on | Phone, details |
| VIS-123-act-with-description, VIS-124-details-act-with-description, VIS-125-act-not-sent | Phone: an act, its details, not delivered |
| VIS-126-review-largest-text | Phone: the largest text |
| VIS-127-two-at-once | Phone: two requests of the same moment |
| VIS-128-second-answered-first-asked-again | Phone: the second is answered, the agent asks the first again |
| VIS-129-first-being-filled-in, VIS-130-second-replaces-first | Phone: he writes in the first form; the second has come |
| VIS-131-recommended-choice | Phone: a question with long choices |
| VIS-132-recommended-answer, VIS-133-recommended-answer-emptied | Phone: a question without choices; after the cross |
| VIS-134-recommended-several, VIS-135-recommended-several-changed | Phone: six questions, as the form opens; after he picked another place and wrote the guests and a theme |
| VIS-136-details-recommended | Phone: the opened card |
| VIS-137-recommended-largest-text | Phone: the largest text |

## Linked UI Reference Evidence

- Start: `pnpm install`, `pnpm dev --port 4047`; then `/workspace` or `/mobile`, example "Write the spring newsletter". Directly on the phone:
  `/mobile?row=agent:mx-rua-newsletter&screen=run`. A new tab with no other tab open starts again.
- Part B: "Make a website for the garden club" (one link), "Repair the price list on the website" (`localhost`), "Prepare the open day" (two links and a file), "Publish the job offer" (an act with a description).
  Their links open a small invented page of the reference. The addresses follow the one the reference is opened with.
- Recommended answer: with choices "Compare the offers for the new heating" (`rua-heating`), without "Write the shop page for the lamp" (`rua-lamp`), several "Plan Mia's birthday party" (`rua-party`); several picks: the writer of "Review the pricing page copy", computer.
  Without one, as before: two questions of the party.
- Two at the same moment: "Plan the trip to the botanical garden" (`rua-trip`, phone `mx-rua-trip`). The two requests come 3 seconds after the chat is opened.
- The second while the first is open: "Write a speech for the anniversary" (`rua-speech`, phone `mx-rua-speech`). The second comes 5 seconds after he begins to fill in the form, or 25 seconds after
  the chat is opened. When he answers before that, it is simply the agent's next request.
- The window of another node: Nodes, "docker", Open.
- Ticket record: `product-ticket.md`.
- Not checked: a real phone; a screen reader by ear.

## Implementation Fidelity Boundary

- **Exact:** everything above about look, words, order, keys and states.
- **Illustrative:** the examples' names, questions, files, ages, answers and results.
- **Not part of this design:** everything around the card and his message is today's app, also where it has English words in the Chinese
  screens ("You", "Success", "Context Files", "Activity").
- **Not prescribed:** the reference's files, stores and address parameters.

## Out Of Scope

- The rest of the form for questions, the hands, the details screen's own look, the summaries of other tools.

## Open Decisions And Risks

- Two calls of one turn more than half a second apart: the first is a form for that time, then TR-003 holds. The half second stays; the live check measures how far apart real calls are.
- Decided on 2026-12-31: words in a form are not kept over a reload of the page, as today. On Windows, whether `localhost` of the node's own Linux opens in the Windows browser is checked in the architecture.

## Final Consistency Check

- User confirmation is recorded: `Yes`
- Every in-scope journey, surface and state is specified: `Yes`
- Reference, screens and this text agree: `Yes`
- Illustrative details and mocked boundaries are named: `Yes`
