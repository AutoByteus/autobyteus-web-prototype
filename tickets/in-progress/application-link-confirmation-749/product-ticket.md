# Product Ticket: application-link-confirmation-749

## Identity And Scope

- Ticket / request ID: `application-link-confirmation-749` (package `application-header-and-links-749`, autobyteus-749 part 2, Project `project_a1377344-25db-482a-97cc-ecfdb0fb495a`). Part 1 (the header) is `tickets/done/application-header-and-links-749/`, integrated at `personal@40ba3040`.
- Title: The link confirmation box for an entered application, and taking "Don't ask again" back in Configure
- Status: `Awaiting User Review` (round 1, 2026-12-07)
- Requested by: Solution Designer run `solution_designer_eab38551f6ef4b548aa875a6e1f2d958` ("Product Design Request 2", 2026-12-07), after the founder's decision: "If many apps already do it like this … then let's do it. … it's like already industry practices."
- Related IDs: REQ-006, REQ-007, AC-006, DEC-003 (and REQ-004's rules the box sits under)
- Decision question: what AutoByteus shows when an entered application asks to open a web link (address with the site emphasized, Open default/Enter, Cancel/Esc, "Don't ask again for <app>"), and where the user takes it back ("Ask before opening links" in the application's Configure).
- Critical journey: enter Signal Desk → click a link in its page → the box → Cancel / Open → tick "Don't ask again" → later links open at once → ⋯ → Configure → Links → Ask before opening on → the box again.
- Non-goals: when the box appears (engineering: on a link request from the application); apps built with the current SDK (never ask); the phone (no Applications); the header (part 1).

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Design ticket worktree: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/application-link-confirmation-749`
- Design ticket branch: `design/application-link-confirmation-749`
- Accepted design base: `origin/personal@40ba3040` (749 part 1 integrated)
- Source repository and selected frontend: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only); entered-app surfaces pinned at `origin/personal@032c69e8e1` (part 1). No bootstrap needed: the surfaces this ticket touches (entered application, Configure side panel, the product's confirmation dialog) are the accepted 732/749 design.
- Baseline report: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md`
- Runtime isolation record: dev server port 4759 (this ticket), started detached, log `/tmp/alc749/dev.log`; disposable capture script `/tmp/alc749/shot.mjs` (not committed). Tailscale is stopped on this computer: no Serve entry made; LAN address `http://192.168.2.158:4759`.
- Ticket folder: `tickets/in-progress/application-link-confirmation-749/`
- Requirements package (read only): `/Users/normy/autobyteus_org/autobyteus-worktrees/application-header-and-links-749/tickets/in-progress/application-header-and-links-749/`

## Delivery

- Runnable UI reference entry point: `http://127.0.0.1:4759/applications` (LAN `http://192.168.2.158:4759/applications`)
- Interim review screenshots (not normative): `review/`

## Outcome And Handoff

- Round 1 (2026-12-07). Checked in the browser before review through `/applications` → Signal Desk → Enter: the box from a new-tab link and from a plain link; focus on Open; Esc cancels, nothing opens, focus back in the application's page; Enter opens once (one new tab); "Don't ask again" + Open, then the next link opens at once without the box; ⋯ → Configure → Links shows "Ask before opening" off; switching it on brings the box back; 390 px; zh-CN; long address wraps inside the box. No page errors.
