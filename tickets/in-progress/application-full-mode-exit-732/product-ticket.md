# Product Ticket: application-full-mode-exit-732

## Identity And Scope

- Ticket / request ID: `application-full-mode-exit-732` (package `application-full-mode-exit-732`, autobyteus-732, Project `project_a1377344-25db-482a-97cc-ecfdb0fb495a`)
- Title: Application full mode: leave, keep running, enter again, Stop; a simple application page
- Status: `Baseline Needed` (waiting for `applications-baseline-refresh-732`)
- Requested by: Solution Designer run `solution_designer_eab38551f6ef4b548aa875a6e1f2d958`, for the founder ("lets first work on the UI design" → "product team"), 2026-12-04
- Related requirements revision: SR-001 (`requirements-doc.md`, Ready for Approval)
- Related IDs: REQ-001…REQ-010, AC-001…AC-008, SCN-001…SCN-007, BEH-001…BEH-010, DEC-002, DEC-003, DEC-004, DEC-012 (founder), DEC-005…DEC-011 (decided by the Solution Designer)
- Critical journey: Applications → an app's page → Enter → full mode → back to AutoByteus (app keeps running) → see it running (navigation, card) → enter again in one click, page as left → Stop (confirm) → not running.
- Decisions the design must settle with the founder: the always-visible way back in full mode (DEC-003); how running is shown and re-entered; page kept alive vs reopened (DEC-002); Stop and its confirmation (DEC-004); the simplified application page and Configure (DEC-012); plain wording en/zh; states running, not running, starting, backend failed, setup incomplete, narrow window.
- Feasibility (from the Solution Designer; never shown as proven): leaving keeps the backend running (proven); running mark from the node (feasible); page kept alive (unproven in Electron); Stop that holds (feasible by code reading, unproven).
- In scope: the host shell only: Applications list, application page, full mode bar/menu, Configure, left navigation running entry, Stop confirmation.
- Non-goals: the applications themselves (Lead Radar, Proofline) and the Application SDK contract; auto-start after restart; the phone (Applications are not offered there); Settings → Applications; no release.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Design ticket worktree: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/application-full-mode-exit-732`
- Design ticket branch: `design/application-full-mode-exit-732`
- Source repository and selected frontend: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only)
- Pinned source revision: `origin/personal@0ce9abfd1cc66d21e7a6daf675b8eed66a8f373a` for the Applications surfaces (after the refresh)
- Accepted baseline revision: pending (`applications-baseline-refresh-732`); opened from `69f0ad18`
- Baseline report: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md`
- Runtime isolation record: dev server port 4732 (this ticket); review share via Tailscale Serve on a free port when needed
- Ticket folder: `tickets/in-progress/application-full-mode-exit-732/`
- Requirements package (read only): `/Users/normy/autobyteus_org/autobyteus-worktrees/application-full-mode-exit-732/tickets/in-progress/application-full-mode-exit-732/`

## Delivery

- UI/UX specification: pending
- Runnable UI reference entry point: pending
- Visual-reference directory: `visual-references/` (after approval)

## Outcome And Handoff

- Next expected action: accept the Applications baseline refresh, merge `personal`, then design.
