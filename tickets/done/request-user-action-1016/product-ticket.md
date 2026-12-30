# Product Ticket

## Identity And Scope

- Ticket / request ID: request-user-action-1016 (package `autobyteus-1016-request-user-action`, SR-010)
- Title: The request_user_action card and the "waiting for you" marks
- Status: `Completed`
- Scope: the card of the three actions and its states, his answer in the chat, the marks in every run list, the closed list's
  strip, a Task and the phone's way back; computer and phone, English and Chinese.
- Non-goals: applications' own chats, system notifications, a page that lists all open requests.

## Design & Repository Context

- Design repository: /Users/normy/autobyteus_org/autobyteus-web-design (default branch `personal`)
- Worktree: /Users/normy/autobyteus_org/autobyteus-web-design-worktrees/request-user-action-1016
- Branch: design/request-user-action-1016
- Accepted base: 358e1f29 (`personal`), with the phone Computers correction this design's Show needs
- Source pin: 554a1c0a34 (autobyteus-web)
- Runtime: `pnpm dev --port 4016`, `/workspace`, `/mobile`, `/projects`
- Integration: `Completed`. b63ca31a is on `personal`, local and `origin`; checked there from the normal entry points on both
  devices (eleven hands, a choice sent, the closed line and his message, the card with Show).
- Cleanup: the server and the forwarder on port 4016 are stopped; worktree and branch are removed after this record.

## Design

- Specification: `ui-ux-spec.md`; final screens: `visual-references/` (45 screens, each in English and Chinese).
- The card (`RequestCard.vue`, behaviour in `composables/useUserRequestCard.ts`) is direction A "Message box" of revision 4 with four
  corrections: a picked required choice stays picked and a double click never undoes itself; Enter picks and, on a picked choice,
  goes on; Send is pale only while pressing it sends nothing; no line above Send and the two buttons of a review.
- Closed: one small gray line without a box: "Asked 1 question", "Asked: Sign in to LinkedIn". On the computer a click opens
  the activity; on the phone it is plain text.
- His message: the question in gray, the answer under it; a message from the box ends with his own words.
- Mark (approved by the founder, 2026-12-30): the hand alone, directly after the name, in every list and on a Task's page; on
  the row of the agent that waits and on a row folded over one, never twice on a row. Age and stop square stay as they were. No
  hand on the list's heading; the closed list's strip and the phone's way back have one. Tooltip and screen reader: "Needs you".

## Simulation

- State and script: `prototype/user-requests/`. Eleven agents wait at the start; each answers after a few seconds; the logo
  agent asks a second time. Tabs of one browser follow each other. A new tab with no other tab open starts again.
- Seeds for pictures (localStorage): `autobyteus.design.userRequest.next` = `not_sent` | `unknown` | `slow`;
  `autobyteus.design.userRequest.only` = example keys, comma separated.

## Checked In The Browser

1440 px and 390 px, English and Chinese; a tablet width; a window shortened as by the phone's keyboard. All cards and states,
the message box with a half-filled form, both delivery failures, Show and files with the way back, marks down to a delegated
Team's member, stop, archive, reload, two tabs, keyboard only, long texts. Revision 2 looked at again in full
(all three views of the list, folded and unfolded; the narrowest list; a stopped agent; screen-reader text of missing answers).
Not checked: a real phone.
Revision 4: all three directions, each example, empty and filled, 1560/1440 px and 390 px; English and Chinese; hover, keyboard,
missing answers, sending, not sent, sent, six questions by keyboard. The pictures and the two other directions are in the history (2e34e971).
Revision 5: every final screen in both languages; one, six and optional questions, files; double clicks, Space, Enter and Shift+Enter;
the hands in all views and on the phone, English and Chinese (eleven, none on a heading); no console errors.

## Review

- 2026-12-30, Solution Designer: every screen looked at. Correction: a choice's red border goes at once when it is answered
  (done). Decided: nothing answered sends "No answer"; a stopped agent keeps card and mark; a hand on every row above; the
  hand on the list's heading. Recorded in SR-003.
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
- 2026-12-30, Solution Designer (revision 5): direction A chosen, four corrections, B, C and the review page removed, specification and
  final screens written. The user's word: "After you review, if it's a pass, then it's an automatic pass from my side."
- 2026-12-30, Solution Designer: pass on d0e4c2ab, by the user's word above also his approval. Two additions to the specification
  without a screen: the node refuses the answer; his message stands under the card while it is being sent.
