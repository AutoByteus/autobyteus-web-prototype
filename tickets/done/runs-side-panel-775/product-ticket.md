# Product Ticket: runs-side-panel-775

## Identity And Scope

- Ticket / request ID: `runs-side-panel-775` (package `runs-side-panel-775`, Project Task autobyteus-775).
- Title: The left menu always there, runs in a second panel opened by a Runs button, no slider.
- Status: `Completed` (approved at SR-002, DEC-011 wording per SR-003)
- Related requirements revision: `SR-001` (Solution Designer, 2026-12-14), `/Users/normy/autobyteus_org/autobyteus-worktrees/runs-side-panel-775/tickets/in-progress/runs-side-panel-775/requirements-doc.md`.
- Related IDs: UC-001..UC-013, REQ-001..REQ-012, AC-001..AC-012, DEC-001..DEC-009.
- Critical journey: work in a run → open another run (one click) → open Skills (panel stays) → back to a run → close the panel → a run starts working, the Runs button shows it → reopen; the open run's row is in view.
- In scope: the desktop left side on default-layout pages: menu column, Runs button, runs panel, strip, narrow-window drawer, short-window floor.
- Non-goals: row look and arrows (648, 751), the set of menu items, the right panel, the phone, run states.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default `personal`, remote `origin`).
- Design ticket worktree: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/runs-side-panel-775`.
- Design ticket branch: `design/runs-side-panel-775`.
- Source repository and selected frontend: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only).
- Pinned source revision: `origin/personal@2102e534b9`.
- Accepted baseline revision: `c08f76ca` on `personal` (includes the run-section refresh `run-section-baseline-refresh-775`, integrated at `2433cfe1`), merged into this branch.
- Baseline report: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md`.
- Runtime isolation: dev server port 3775 on 127.0.0.1, scratch `/tmp/rsp775/`.
- Design revision, integration, cleanup: see Delivery.
- Ticket folder: `tickets/done/runs-side-panel-775/`.

## Delivery

- Approval: SR-002 (Solution Designer under the founder's standing rule), DEC-011 revised at SR-003; recorded in `ui-ux-spec.md`.
- Final check (2026-12-14): the critical journey, long list, views, Drafts / running app / updates, floors, keyboard, narrow window, zh-CN, 768 px. Two fixes in the final check, recorded in the spec:
  - The strip's spacing now tightens when the icons do not fit, instead of below a fixed 540 px height. The old rule scrolled between 541 and 649 px and fitted again at 540.
  - The rejected variant (a) seed was removed.
- Final references: `visual-references/VIS-001..VIS-019`; spec `ui-ux-spec.md`.
- Design revision: `391bddc0` on `design/runs-side-panel-775`.
- Integration: `Completed`. Pushed fast-forward to `origin/personal` (`c08f76ca..391bddc0`); canonical checkout fast-forwarded. Default-entry check on the canonical checkout (port 3801, `/workspace`): the Runs button, the panel and the strip are present, there is no slider, and Runs switches to the full-names menu.
- Ticket moved to `tickets/done/runs-side-panel-775/` in the following finalization commit.
- Cleanup: dev servers stopped (3775, 3801); ticket worktree removed; branch `design/runs-side-panel-775` deleted locally and on `origin` (it had been pushed for the round 1 review).
- Round 1 review package: `tickets/in-progress/runs-side-panel-775/review-notes.md`, interim screenshots in `review-screenshots/` (R01–R18).

## Taken Out Of The Design Project (2026-12-21)

- This ticket's left side was taken out of the design project on 2026-12-21 at the founder's request, by commit `3c515ba2` (ticket `team-member-stop-729`, round 3). The design project shows the app's current left side again: one column, menu on top, Workspaces under it, the slider between them.
- This folder, the spec and the references are kept.
- Whether 775 itself is dropped is the founder's open decision.

## Outcome And Handoff

- Next expected action: none for design; the Solution Designer links the spec into the architecture package.
