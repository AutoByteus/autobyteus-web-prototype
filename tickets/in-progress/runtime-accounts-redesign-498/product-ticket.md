# Product Ticket — runtime-accounts-redesign-498

## Identity And Scope

- Ticket / request ID: `runtime-accounts-redesign-498` (second design round of `runtime-accounts-498`, Project Task autobyteus-498)
- Title: Settings → Agent Runtimes: accounts by email, the one in use obvious, sign-in from inside the app
- Mode: Product Experience Design (existing surface: Settings → Agent Runtimes; the failed-turn card's account line)
- Status: `In Progress`
- Requested by: Solution Designer (run `solution_designer_42db1c23a3f14128a67a190e941600f6`), for the founder, 2026-12-21
- Approval: the founder approved the page on 4598 at `4871e442`, 2026-12-21: "right now the UI is perfect." (told by the Solution Designer).
  The logic (DC-14) is reviewed by the Solution Designer; no merge before that.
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
  Northwind"), or the plan where the program reports no organization. All lines have one height, also without actions; "+ Add account" is last,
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
  a card never names another account: no name, and no reset time, when that key is no longer in the list. With one account no name.
- DC-10: the signed-out card says "{runtime} is signed out" with the email like the limit card, and opens Agent Runtimes. When agents can go on
  with the account in use, it says "Agents now use {email}. Continue to use it."
- DC-11: colour shows the account in use: dot and email in the green of "Up to date", amber when its sign-in ended. The others are grey, with
  Switch (or Sign in), a blue text link. No label; a screen reader hears "In use". Switch swaps the colours in place; the order stays.
- DC-12: the lines of a cell are a grid as wide as its content (dot | email | Switch or Sign in | trash), so all actions of a cell start at one
  place shortly after the longest email, not at the right edge. A line gets a light grey background on hover and keyboard focus. On narrow
  widths every action is a 44 px target, and an organization without room beside its email goes under it. At 1280 px the Updates column is
  narrower (9.5rem), so a long email fits.
- DC-13 (app parity): "Use previous version" is gone here too, with its texts and example states; the app removed it (884).
- DC-14 (logic, 2026-12-21): a line shows the account its program reports now; no sign-in moves between lines. Same account: email and
  organization, or email alone. Add with a listed account changes nothing and says so. Sign in on a line keeps what the user signed in, also a
  new or a second same account, with a note. An only account that is signed out shows just Sign in. "Couldn't check" for a sign-in that can't be
  read. Known lines keep their look while checked. No sign-in beside a change of version. A sign-in runs on the node, whatever windows do.
  Refusals of Add, Switch and Remove in the place of the note or in the question.

## Simulated Underneath

- The sign-in terminal. Claude's and Antigravity's texts are real up to the browser step; Codex's and Grok's texts and all endings are illustrative.
- The vendor's page: `public/prototype-assets/vendor-sign-in.html`, a stand-in that says so. All accounts, plans and usage are made up.

## Checked In The Browser (2026-12-21)

- 1440 px: one, several, same email, three, signed out; a line hovered, keyboard focus on the trash icon, after Switch, Remove's question,
  Sign in with the terminal open, a sign-in found ended by Switch.
- 1280 px: one, several, three, signed out, email unknown, a remote window that can't sign in, update channel, zh-CN.
- 390 px: one, several, same email, three (the long email is cut), signed out.
- Usage-limit card: unchanged, names the account.
- Before the last changes of the account lines: sign-in failed and started again, closed, address clicked, Escape; relayed node, node that
  installs its runtimes; zh-CN terminal at 1280 and 390 px.

## History

- 2026-12-21: opened after the founder tried the first design; built; sent for his review at `4b2a1cf5`.
- 2026-12-21: he rejected the layout. Rebuilt on the app's current table (`origin/personal` of the app at `a14b56fc00`), then changed after his
  remarks: no right-hand spot, no "In use" label, the account in use in green, no "Use previous version",
  and one plain terminal without texts or frames. Sent for his review again.
- 2026-12-21: after his next remarks: no usage and no plan, one line per account, Switch as a link and Remove as a trash icon, lined up.
- 2026-12-21: approved by the founder at `4871e442`. The logic was then reworked case by case after the Solution Designer's review (DC-14).
