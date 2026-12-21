# Product Ticket — runtime-accounts-redesign-498

## Identity And Scope

- Ticket / request ID: `runtime-accounts-redesign-498` (second design round of `runtime-accounts-498`, Project Task autobyteus-498)
- Title: Settings → Agent Runtimes: accounts by email, the one in use obvious, sign-in from inside the app
- Mode: Product Experience Design (existing surface: Settings → Agent Runtimes; the failed-turn card's account line)
- Status: `Completed`
- Requested by: Solution Designer (run `solution_designer_42db1c23a3f14128a67a190e941600f6`), for the founder, 2026-12-21
- Approval: the founder approved the page on 4598 at `4871e442`, 2026-12-21: "right now the UI is perfect." (told by the Solution Designer).
  The logic (DC-14, DC-15) was reviewed by the Solution Designer at `7bda7163`; his changes are in `d2511c79`. The founder
  approved the page and the package, 2026-12-21: "that's it. You can send for additional review"; the Solution Designer confirmed `8e8c938d`.
- Specification: `ui-ux-spec.md`; reference images: `visual-references/` (39 states, `VIS-01` to `VIS-39`; English and Chinese; 1440, 1280, 390 px)
- Replaces from `runtime-accounts-498`: names given by the user, "Default", Rename, the copied command, "Use" buttons in a table.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/runtime-accounts-redesign-498`, `design/runtime-accounts-redesign-498`
- Accepted design base: `fd5fbcb0` (`origin/personal`, 2026-12-21)
- Baseline: the app's page at `a14b56fc00`. This base still had "Use previous version", which the app removed (884); removed here in DC-13.
- Dev port: 4598 (started by this ticket). The review server on 3729 is not this ticket's and stays as it is.

## Design Changes

- DC-01: every runtime lists its accounts in the table's Accounts column, one line each, also a single one: dot and email, nothing else. No plan
  and no usage (Model Routing shows usage). Only when two accounts share an email, each gets its organization after it ("alex@gmail.com ·
  Northwind"); where the program reports none, the email stands alone. All lines have one height, also without actions; "+ Add account" is last,
  its plus under the dots, its text under the emails.
- DC-02 (replaced by DC-11): check mark and "In use".
- DC-03: never signed in: only the Sign in button, where the email will be; "Signing in…" while its terminal is open. A window that can't
  sign in says "Not signed in" instead.
- DC-04: Sign in and Add account push a terminal down right under the runtime's row, with the vendor's login command running, the same for
  all four runtimes. One soft grey surface in the workspace terminal's type, 8 lines, then it scrolls; no text of ours around it. The address
  the program prints opens on a click. It accepts typing and pasting; Escape goes to the program. A quiet close icon cancels. The vendor's
  page opens after the terminal was seen (about 1.5 s after "Opening…"), in a small window. Signed in: it closes by itself. Failed: the
  program's last line stays, and Sign in or Add account is back in the cell; a screen reader hears that it didn't finish.
- DC-05: adding never switches.
- DC-06: Remove is a dark grey trash icon after Switch, red on light red on hover and keyboard focus, named "Remove {email}", with a confirmation
  in place. Not on the account in use, nor on the user's own sign-in of the vendor's program (removing it would sign him out in his terminal).
- DC-07 (withdrawn): no usage on this page.
- DC-08 (withdrawn): no table header. The table is back; only "Account" became "Accounts", and the columns' widths changed.
- DC-09: the cards look up the email when they are shown. The conversation keeps only an opaque key of "this line while it was this account", so
  a card never names another account: no name when that key is no longer in the list. A reset time only while that account is the one in
  use, as the node reads no other. With one account no name.
- DC-10: the signed-out card says "{runtime} is signed out" with the email like the limit card, and opens Agent Runtimes. When another account
  is in use now and isn't signed out, it says "Agents now use {email}. Continue to use it."
- DC-11: colour shows the account in use: dot and email in the green of "Up to date", amber when its sign-in ended. The others are grey, with
  Switch (or Sign in), a blue text link. No label; a screen reader hears "In use". Switch swaps the colours in place; the order stays.
- DC-12: the lines of a cell are a grid as wide as its content (dot | email | Switch or Sign in | trash), so all actions of a cell start at one
  place shortly after the longest email, not at the right edge. A line gets a light grey background on hover and keyboard focus. On narrow
  widths every action is a 44 px target, and an organization without room beside its email goes under it. At 1280 px the Updates column is
  narrower (9.5rem), so a long email fits.
- DC-13 (app parity): "Use previous version" is gone here too, with its texts and example states; the app removed it (884).
- DC-14 (logic, 2026-12-21): a line shows the account its program reports now; no sign-in moves between lines. Same account: same email
  and same organization, where none equals only none. Add with a listed account changes nothing and says so. Sign in on a line keeps what the user signed in, also a
  new or a second same account, with a note. An only account that is signed out shows just Sign in. "Couldn't check" for a sign-in that can't be
  read. Known lines keep their look while checked. No sign-in beside a change of version. A sign-in runs on the node, whatever windows do.
  Refusals of Add, Switch and Remove in the place of the note or in the question.
- DC-15 (after the review, 2026-12-21): a sign-in on a line that can't be confirmed leaves "Couldn't check" and "Check again.", not a new
  sign-in; Add still says "Try again." Sharing of conversations is checked before the terminal opens, never after. No Remove during an install,
  update or channel change. A plan is shown nowhere.
- DC-16 (2026-12-21): Codex can report an organization too (its workspace; none for a personal account). `same_email` shows it.
- DC-17 (2026-12-21, stacked rows only): when an email of the cell would be cut, "Couldn't check", "Signing in…" and "Not signed in" go under
  their email in the same 44 px. The table is unchanged (compared pixel by pixel at 1440 and 1280 px).
- DC-18 (2026-12-21): the signed-out card says "Agents now use another account. Continue to use it." when that account's email isn't known.

## Simulated Underneath

- The sign-in terminal. Claude's and Antigravity's texts are real up to the browser step; Codex's and Grok's texts and all endings are illustrative.
- The vendor's page: `public/prototype-assets/vendor-sign-in.html`, a stand-in that says so. All accounts are made up.

## Checked In The Browser (2026-12-21)

- 1440 px: one, several, same email, three, signed out; a line hovered, keyboard focus on the trash icon, after Switch, Remove's question,
  Sign in with the terminal open, a sign-in found ended by Switch.
- 1280 px: one, several, three, signed out, email unknown, a remote window that can't sign in, update channel, zh-CN.
- 390 px: one, several, same email, three (the long email is cut), signed out.
- Every case of the logic, clicked through once at 1440 px; after the review again L-1 to L-4, L-8, L-11, L-13, L-15 to L-17 and `same_email`.
- All 221 reference images looked at as contact sheets; no error in the browser console.
- Earlier: sign-in failed and started again, closed, address clicked, Escape; relayed node, node that
  installs its runtimes; zh-CN terminal at 1280 and 390 px.

## History

- 2026-12-21: opened after the founder tried the first design; built; sent for his review at `4b2a1cf5`.
- 2026-12-21: he rejected the layout. Rebuilt on the app's current table (`origin/personal` of the app at `a14b56fc00`), then changed after his
  remarks: no right-hand spot, no "In use" label, the account in use in green, no "Use previous version",
  and one plain terminal without texts or frames. Sent for his review again.
- 2026-12-21: after his next remarks: no usage and no plan, one line per account, Switch as a link and Remove as a trash icon, lined up.
- 2026-12-21: approved by the founder at `4871e442`. The logic was then reworked case by case after the Solution Designer's review (DC-14).
- 2026-12-21: the reviewed logic is in (`d2511c79`); specification and reference images written. Waiting for the founder's review.
- 2026-12-21: his last corrections are in (DC-16 to DC-18, `8e8c938d`). Approved by the founder.

## Integration

- Final check: the journeys clicked through once from the start page through Settings → Agent Runtimes: sign in, add, switch, remove.
- Integrated into `personal` as a fast-forward from `fd5fbcb0`; no merge commit. The approved revision is `8e8c938d`; the commit that closes
  this ticket follows it.
- Cleanup: pending. The page on 4598 is served from the ticket worktree and stays for the implementation to compare with, so the worktree and
  the branch stay until it is no longer needed.
