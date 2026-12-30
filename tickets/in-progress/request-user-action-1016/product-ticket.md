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

- Card: one quiet white card with the app's gray border; the amber hand in its left margin is its only accent. It takes the
  place of the tool call's own line while open. One question is its own heading; from two on "Answer 2 questions".
- Closed: one small gray line without a box: "Asked 1 question", "Asked for a review of 2 files", "Asked: Sign in to
  LinkedIn". On the computer a click opens the activity; on the phone it is plain text.
- Questions: the question in medium weight, its field or choices close under it, a clearly larger space to the next. A picked
  choice has a blue tint and a check mark and keeps its size. Choices with a long one among them stand one under the other in
  full width. "optional" stands at the end of the question's line; "Please answer" comes in the same place, kept free, so
  nothing moves; with one question it stands beside Send, so the heading keeps the whole line.
- Review: the files as plain links, then "Looks good" and "Ask for changes". The second opens the field with Send and Back;
  what he typed stays, and is sent only while the field is open.
- `other`: the name and the buttons on one line, the card only as wide as they need; a long name (or the phone) puts the buttons
  below. With a computer Show is the main button and Done the second; without one Done is the main one.
- His message: the question in gray, the answer under it; a message from the box ends with his own words.
- Mark: the row of the agent that asked says "Needs you" (需要你) at its end in the place of the age; the title gives way, the
  words never. A row above it has the hand after its name only while it is folded and so hides that agent. No hand beside the
  words, neither in rows nor in the headings nor on a Task. On a waiting row the red stop square comes on hover and keyboard
  focus only. The list's heading, the strip and the phone's back button carry the hand while another agent waits.

## Simulation

- State and script: `prototype/user-requests/`. Ten agents wait at the start; each answers after a few seconds; the logo
  agent asks a second time. Tabs of one browser follow each other. A new tab with no other tab open starts again.
- Seeds for pictures (localStorage): `autobyteus.design.userRequest.next` = `not_sent` | `unknown` | `slow`;
  `autobyteus.design.userRequest.only` = example keys, comma separated.

## Checked In The Browser

1440 px and 390 px, English and Chinese; a tablet width; a window shortened as by the phone's keyboard. All cards and states,
the message box with a half-filled form, both delivery failures, Show and files with the way back, marks down to a delegated
Team's member, stop, archive, reload, two tabs, keyboard only, long texts. Revision 2 looked at again in full
(all three views of the list, folded and unfolded; the narrowest list; a stopped agent; screen-reader text of missing answers).
Not checked: a real phone.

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
