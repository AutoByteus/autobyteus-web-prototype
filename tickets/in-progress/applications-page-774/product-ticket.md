# Product Ticket: applications-page-774

## Identity And Scope

- Ticket / request ID: `applications-page-774` (package autobyteus-774, Project Task autobyteus-774)
- Title: The Applications page holds everything: installed, available, update, remove, install your own
- Status: `Baseline Needed` (waiting for `applications-settings-baseline-refresh-774`)
- Requested by: Solution Designer (run `solution_designer_b3ac3a3a52b141f48f2dae3c90970542`), on the founder's instruction 2026-12-11
- Related requirements revision: `requirements-doc.md` Draft, SR-001 (in the source worktree `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-774-applications-page/tickets/in-progress/autobyteus-774-applications-page/`)
- Related IDs: UC-001..UC-007, UC-010, REQ-001..REQ-005, REQ-007, REQ-009, DEC-001
- Critical journey: owner opens Applications → sees Installed and Available → Install → Open; Update; Remove (asks, data kept); install from a file or folder through a toolbar dialog; window without the owner credential; new node.
- In scope: `/applications` (owner, not owner, new node, list states, card states), the install-from-file-or-folder dialog, Remove confirmation, Settings without Applications, Server Settings → Basics without the Applications switch.
- Non-goals: the application's own page, full mode, strip running mark, phone, what the list contains.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- Design ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/applications-page-774` / `design/applications-page-774`
- Source repository and selected frontend: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only); product ticket worktree `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-774-applications-page` (read only)
- Pinned source revision: `origin/personal@f527ea0a18` for Settings → Applications (refresh pending); Applications list pinned at `0ce9abfd1c` with the accepted 732/749 design layer (its UI files equal the source except store names)
- Accepted design base: `31b6126ccd56e24714ac80621cfa009e31462fe4` (to be advanced after the baseline refresh integrates)
- Baseline report: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md`
- Runtime isolation: dev server port 4774, process started by this ticket, state in the browser's localStorage (reset by clearing `autobyteus.prototype.*`)
- Integration target and result: `personal`, Pending
- Cleanup: Pending
- Ticket folder: `tickets/in-progress/applications-page-774/`

## Delivery

- UI/UX specification: Pending
- User-confirmation reference: Pending

## Outcome And Handoff

- Next expected action: accept the baseline refresh, merge `personal`, design the page.
