# Product Ticket

## Identity And Scope

- Ticket / request ID: request-user-action-1016 (package `autobyteus-1016-request-user-action`, SR-003)
- Title: The request_user_action card and the "waiting for you" marks
- Status: `Awaiting User Review`
- Scope: the card of the three actions and its states, his answer in the chat, the marks in every run list, the closed list's
  strip, a Task and the phone's way back; computer and phone, English and Chinese.
- Non-goals: applications' own chats, system notifications, a page that lists all open requests.

## Design & Repository Context

- Design repository: /Users/normy/autobyteus_org/autobyteus-web-design (default branch `personal`)
- Worktree: /Users/normy/autobyteus_org/autobyteus-web-design-worktrees/request-user-action-1016
- Branch: design/request-user-action-1016
- Accepted base: 358e1f29 (`personal`), with the phone Computers correction this design's Show needs
- Source pin: 554a1c0a34 (autobyteus-web)
- Runtime: `pnpm dev --port 4016`, http://127.0.0.1:4016 (`/workspace`, `/mobile`, `/projects`), kept running during the review;
  on the home network http://192.168.2.158:4016 through a forwarder (`~/.cache/rua1016/lan.mjs`), stopped after the review
- Integration: Pending. Cleanup: Pending.

## Design

- The card's look is open: three directions, one to be chosen (revision 4). The former plain card is refused and gone. What it
  does is the same in all three (`composables/useUserRequestCard.ts`):
  - A "Message box" (`RequestBoxCard.vue`): one white box like the message box, an amber head with the hand and the question,
    rows with a radio or a check box, thin lines, the round Send in the corner; own words are written straight into the box.
  - B "Note" (`RequestNoteCard.vue`): a warm amber sheet, large question, white tiles with letters (one) or check boxes
    (several), files as sheets, a black Send with its word.
  - C "Conversation" (`RequestReplyCard.vue`): no frame; the question in large type, blue replies, Send comes beside the picked
    one; several questions one at a time, what he answered stays above and a click changes it.
  - In all: Send is pale until there is something to send; pressed pale it says "Please answer". A dead connection is said beside Send.
- Closed: one small gray line without a box: "Asked 1 question", "Asked: Sign in to LinkedIn". On the computer a click opens
  the activity; on the phone it is plain text.
- His message: the question in gray, the answer under it; a message from the box ends with his own words.
- Mark (approved by the founder, 2026-12-30): the hand alone, directly after the name, in every list and on a Task's page; on
  the row of the agent that waits and on a row folded over one, never twice on a row. Age and stop square stay as they were. No
  hand on the list's heading; the closed list's strip and the phone's way back have one. Tooltip and screen reader: "Needs you".

## Simulation

- State and script: `prototype/user-requests/`. Ten agents wait at the start; each answers after a few seconds; the logo
  agent asks a second time. Tabs of one browser follow each other. A new tab with no other tab open starts again.
- Seeds for pictures (localStorage): `autobyteus.design.userRequest.next` = `not_sent` | `unknown` | `slow`;
  `autobyteus.design.userRequest.only` = example keys, comma separated.

- Review page `/review-1016` (design-only; goes with the two directions not chosen, with `plugins/98.card-review.client.ts` and
  `prototype/user-requests/cardDirection.ts`): the app in one frame per direction, named `card-a|b|c`; three more examples there only.

## Checked In The Browser

1440 px and 390 px, English and Chinese; a tablet width; a window shortened as by the phone's keyboard. All cards and states,
the message box with a half-filled form, both delivery failures, Show and files with the way back, marks down to a delegated
Team's member, stop, archive, reload, two tabs, keyboard only, long texts. Revision 2 looked at again in full
(all three views of the list, folded and unfolded; the narrowest list; a stopped agent; screen-reader text of missing answers).
Not checked: a real phone.
Revision 4: all three directions, each example, empty and filled, 1560/1440 px and 390 px; English and Chinese; hover, keyboard,
missing answers, sending, not sent, sent, six questions by keyboard, Start again, the page over the home network. Pictures: `review-4/`.

## Review

- 2026-12-30, Solution Designer: every screen looked at. Correction: a choice's red border goes at once when it is answered
  (done). Decided: nothing answered sends "No answer"; a stopped agent keeps card and mark; a hand on every row above; the
  hand on the list's heading. Recorded in SR-003.
- Open: the founder tries it. Specification and final screens only after his word.
- 2026-12-30, the founder, through the Solution Designer (revision 1): the waiting agent's own row says it in words, not only
  with the hand. Done: "Needs you" on that row, and the same words everywhere instead of "Waiting for you".
- 2026-12-30, the founder, through the Solution Designer (revision 2): cleaner look and clearer logic; the design above. It
  settles the hands on the rows above. Rows lying over each other in an earlier picture were the 200 ms of the list's
  existing fold motion: measured, no overlap after it.
- 2026-12-30, Solution Designer: look and logic of f1030a6c approved. One change: the phone's closed line is plain text, no tap
  and no arrow (done). The phone activity's missing details are his follow-up FU-003. The founder looks at the design now.
- 2026-12-30, the founder, through the Solution Designer (revision 3): likes the small hands; the hand instead of "Needs you"
  everywhere, none on the list's heading (done, bc86f3d7).
- 2026-12-30, the founder, through the Solution Designer (revision 4): the card is refused ("it doesn't have any style at all",
  "pretty ugly"). Three directions side by side, A recommended. Directly to me the same day: read the design yourself so that
  layout and colour are clean. He chooses; the specification comes after that.
