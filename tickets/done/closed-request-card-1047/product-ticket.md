# Product Ticket

## Identity And Scope

- Ticket / request ID: closed-request-card-1047
- Package: `autobyteus-1047-closed-request-card`, requirements SR-029
- Title: A finished `request_user_action` is an ordinary tool call card, and under "You" is only his answer; a review can have links, a review and an act a description
- Status: `Completed`
- Requested by: the Solution Designer, with the user's words
- In scope: the finished call in the chat, his answer in the chat, what a card opens; links in the form of a review; a description for a review and an act; on the computer and the phone
- Non-goals: the form for questions, the hands in the lists, the other tools' cards apart from their tap on the phone, the details screen's own look

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Design ticket worktree: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/closed-request-card-1047`
- Design ticket branch: `design/closed-request-card-1047`
- Source: autobyteus-web, pinned at `8121047481` for the phone's Activity details and the computer's Activity items; the rest as in the accepted baseline
- Accepted base: `3085d597` (`personal`), with the baseline correction `phone-activity-details-baseline-correction-1047`
- Runtime: dev server on port 4047, started from this worktree, owned by this ticket; its state lives in the browser tab

## Artifacts

- Specification: `ui-ux-spec.md`
- Screens: `visual-references/`
- Baseline report: `ui-baseline-report.md` in the design repository

## User Review

- Review address: `/workspace` and `/mobile` on port 4047, example "Write the spring newsletter"
- The user's direction, through the Solution Designer, 2026-12-30: the finished call is a normal call card, his answer a normal message; the
  form exists only while he has to answer
- Revision 1 (dce3a857): passed the Solution Designer's review, 2026-12-31, all four differences accepted
- Revision 2, added by the user, 2026-12-31: links beside files in one review (first asked as an action of its own, changed the same day), and an optional description
- Revision 2 (26d3a3a0): tried by the Solution Designer in the running page, passed
- Revision 3, asked by the user, 2026-12-31: two requests in a row, neither answered, as examples to try; the look stays. What he typed in a replaced form goes into the message box
- Revision 3 (2db41cb2): passed the Solution Designer's review, 2026-12-31
- Revision 4, asked by the user, 2026-12-31: "every question … should give recommended answers": a mark at the choice, or a button under the field
- Revision 5, by the user after trying it, 2026-12-31: "it should pre-select for me ... it should pre-fill for me": already picked or filled in; his answer only after Send
- Confirmation: 2026-12-31, the pass of d348c35e by the Solution Designer, to whom the user gave the approval: "if it's a pass from you, it's automatically a pass from me, then you don't need me anymore"

## Checks (in the browser, English and Chinese, 390, 1180 and 1440 px)

- One, four and six questions, one left out, all left out, files, "Looks good", what to change, "Done", a message instead of an answer, a
  message beside half a form, a failed call
- Every card on the phone opens its details; Back keeps the place in the chat, also with the system's Back; a reload on the details leads back to the chat
- A Team member's chat, a running call, the largest phone text, a card by keyboard on the computer
- Revision 2: a link opens the page and the form keeps his words; by keyboard; `localhost` on the phone, in the app and in another node's window; two links and a file; 300 characters; not delivered; the largest text; each request opened afterwards
- Revision 3: both examples, frame by frame: no form appears and shrinks, the chat stays where he reads, also in a low window and further up; words, choices, both boxes in use, an answer on its way, answer by form and by box; the first card opened
- Revision 4: long choices, several picks, one and six questions, taken, changed, emptied, own words, by keyboard, the largest text, the opened card, his message without the mark, a replaced form
- Revision 5: Send alone, changed, emptied, taken back, double press, a chat message beside the form, a replaced form, several picks, the largest text; the half second for every form that appears
- Final check, 2026-12-31: from the phone's list and the computer's Workspaces: choices, a field, a link, an act, two requests in a row; each answered, its card opened, and Back
- Not checked: a real phone; a screen reader by ear

## Integration And Cleanup

- Integration target and result: `personal`; `Completed`, fast-forward to 037af279 on 2026-12-31, remote and canonical checkout at the same revision. Opened from the normal entry points on that revision: works
- Cleanup: `Pending` on purpose: the user tries the page on port 4047, which runs from this ticket's worktree. Afterwards: stop that server, remove the worktree and the branch
