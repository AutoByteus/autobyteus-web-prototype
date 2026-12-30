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

- Card: white, amber border, amber hand and the request's name. It takes the place of the tool call's own line while open;
  afterwards it is that line, quiet: gray hand, the name, the questions or file names. The same for every reason.
- Questions: choices as buttons with a circle (one) or a box (several); own words in a field that grows. "optional" and
  "pick one or more" in gray behind the question. Send marks what is missing and goes to the first.
- Review: the files, one field "What should change?", one button: "Looks good", or "Send" once he writes.
- `other`: Done, and Show before it when a computer is named.
- His message: the question in gray, the answer under it; a message from the box ends with his own words.
- Mark: the row of the agent that asked says "Needs you" (需要你) with the hand, at its end in the place of the age; the
  title gives way, the words never. The rows above it have the hand alone, after the name. In a list narrower than 290 px
  the words stand without the hand. The status dot stays. The same words replace the status in the chat's heading, on a
  Task and on the phone. The strip and the phone's back button carry a small badge when another agent waits.

## Simulation

- State and script: `prototype/user-requests/`. Nine agents wait at the start; each answers after a few seconds; the logo
  agent asks a second time. Tabs of one browser follow each other. A new tab with no other tab open starts again.
- Seeds for pictures (localStorage): `autobyteus.design.userRequest.next` = `not_sent` | `unknown` | `slow`;
  `autobyteus.design.userRequest.only` = example keys, comma separated.

## Checked In The Browser

1440 px and 390 px, English and Chinese; a tablet width; a window shortened as by the phone's keyboard. All cards and states,
the message box with a half-filled form, both delivery failures, Show and files with the way back, marks down to a delegated
Team's member, stop, archive, reload, two tabs, keyboard only, long texts. Not checked: a real phone.

## Review

- 2026-12-30, Solution Designer: every screen looked at. Correction: a choice's red border goes at once when it is answered
  (done). Decided: nothing answered sends "No answer"; a stopped agent keeps card and mark; a hand on every row above; the
  hand on the list's heading. Recorded in SR-003.
- Open: the founder tries it, and looks at the hands on every row above. Specification and final screens only after his word.
- 2026-12-30, the founder, through the Solution Designer (revision 1): the waiting agent's own row says it in words, not only
  with the hand. Done: "Needs you" on that row, and the same words everywhere instead of "Waiting for you".
