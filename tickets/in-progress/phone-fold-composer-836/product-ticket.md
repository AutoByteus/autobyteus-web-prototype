# Product Ticket: phone-fold-composer-836 (autobyteus-836)

## Identity And Scope

- Ticket / request ID: `phone-fold-composer-836` (package `phone-fold-composer-836`, Task autobyteus-836, Project `project_a1377344-25db-482a-97cc-ecfdb0fb495a`)
- Title: Fold the phone's message box into a bottom-right button; two fixes in passing on the same screen
- Status: `Awaiting User Review` (round 1)
- Mode: `product-experience-design`, New Request
- Requested by: Solution Designer, phone UI Software Engineering Team (run `solution_designer_529aaf7328ab4ca5a0ba571f7910cbb3`), 2026-12-14
- Requirements context: `/Users/normy/autobyteus_org/autobyteus-worktrees/phone-fold-composer-836/tickets/in-progress/phone-fold-composer-836/` (`product-design-request.md`, `requirements-doc.md` SR-001, `investigation-notes.md`); founder's screenshot `ctx_fa7ca847c451__12.jpg`
- In scope: UC-001…UC-009, DEC-003. The phone run screen's message box, its folded button, the fold and unfold taps, stop while folded, defaults; the Context Files row on a phone (UC-007); the Switch model rows (UC-006).
- Non-goals: the desktop composer; sending, attachments and stop behavior themselves; a new composer beyond folding and the two fixes.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/phone-fold-composer-836` / `design/phone-fold-composer-836`
- Accepted design base: `e4fecac7` (`personal` after the integrated baseline refresh `phone-run-screen-baseline-refresh-836`, merged into this branch 2026-12-14)
- Selected source: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` at `origin/personal@b8485fcf1b` (the Software Engineering ticket's base)
- Baseline: the phone run screen and Switch model form were at older pins (phone `f7b4d68711`, form `631ac539d6`); the git check found UI changes in the scoped files, so a scoped refresh was requested (`phone-run-screen-baseline-refresh-836`).
- Runtime isolation: dev server port 3836 (127.0.0.1), scratch `/tmp/pfc836`.

## Status History

- 2026-12-14: opened; `Baseline Needed` (scoped refresh sent to `/ui_baseline_bootstrapper`, run `ui_baseline_bootstrapper_20b55394d7304fd5a3d85138c6f93212`).
- 2026-12-14: baseline refresh accepted and integrated (`personal` @ `e4fecac7`), merged here; `In Progress`.
- 2026-12-14: round 1 sent for review (`design-review-notes.md`, `review-round-1/`); review URL `https://normys-macbook-pro.tail0347f8.ts.net:8449/mobile` (Tailscale Serve entry 8449 is this ticket's; entries 443, 8443–8448, 8451, 8452 untouched). `Awaiting User Review`.
