# Product Ticket: team-member-stop-729

## Identity And Scope

- Ticket / request ID: `team-member-stop-729` (package `team-member-stop-729`, autobyteus-729)
- Title: In a running Team's Settings, the stop follows the view, and a Team settings change reaches every member
- Status: `Completed` (round 1 approved 2026-12-15; round 2, the Solution Designer's UI review UIR-01..UIR-05, approved 2026-12-16 at `184c5aab`; spec `ui-ux-spec.md`, final references VIS-001..VIS-023, VIS-101..VIS-113)
- Related requirements revision: `requirements-doc.md` SR-003, `/Users/normy/autobyteus_org/autobyteus-worktrees/team-member-stop-729/tickets/in-progress/team-member-stop-729/`
- Related IDs: REQ-002, REQ-006, REQ-007, REQ-009, REQ-010, REQ-011, REQ-012, REQ-013, REQ-014; AC-008..AC-022; DEC-005..DEC-010
- Requested by: the Solution Designer (run `solution_designer_da498f6a0fcf439e979dd983bf452bb4`), for the founder, 2026-12-15
- Critical journey / decisions:
  1. "This agent" view: "Stop <member>" stops that member only; a stopped member is changed and saved alone while the Team runs; a running member's fields are locked with a note.
  2. "Team settings" view: "Stop <Team>" stops the whole Team, shown whenever the Team runs (also with every member stopped).
  3. A Team runtime / model / thinking change previews on every member; Save confirms only when a member loses its own setting or a working member will be stopped; a member that starts working after the confirmation opened refuses the save and the confirmation returns with its name.
  4. The phone gets the same "This agent | Team settings" switch.
- Kept: the composer's Stop button, the run list's Team stop, the Settings patterns of autobyteus-820 and 778.
- Non-goals: Orgs, application Teams, a release or merge.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- Design ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/team-member-stop-729` / `design/team-member-stop-729`
- Source repository and selected frontend: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only)
- Pinned source revision: `personal@f16a53a1cc` (checked against the accepted baselines below)
- Accepted design base: `origin/personal@315a48e2bfd9992729b600fec055766f11fcd094`
- Baseline: run settings `run-settings-baseline-refresh-820` (source `631ac539d6`), phone run screen `phone-run-screen-baseline-refresh-836` (source `b8485fcf1b`). No refresh needed: between those pins and `f16a53a1cc` the in-scope files differ only by accepted design changes, source refactors without a visible change, and application-owned read-only runs (out of scope).
- Runtime isolation: dev server port 3729, owned by this ticket (log `/tmp/tms729/dev.log`)
- Integration target and result: `personal`, Completed. Design commit 9328e7a5 was pushed to `origin/personal` as a fast-forward from 315a48e2 (`origin/personal` had not advanced), and the canonical checkout was fast-forwarded to it. The served build that was checked is this revision except for the ticket record. This integration record follows as the next commit on `personal`.
- Cleanup result: Completed. The dev server (pid 63221, port 3729) was stopped. The worktree `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/team-member-stop-729` (with its ignored `node_modules`) and the local branch `design/team-member-stop-729` were removed; the branch was never pushed.
- Ticket folder: `tickets/done/team-member-stop-729/`

## Outcome And Handoff

- Review URL (closed at finalization): http://192.168.2.158:3729/workspace and /mobile (LAN; tailnet http://100.127.30.107:3729/…). To run it again, see `ui-ux-spec.md` → Linked UI Reference Evidence.
- Round 1 (cb0eeb0b): approved in the founder's name by the Solution Designer (run `solution_designer_da498f6a0fcf439e979dd983bf452bb4`), 2026-12-15. He accepted decisions 1–3 (thinking level in a setting, phone Save returns to the run screen, DC-08 and DC-09 as fixes). He recorded F-2 and F-3 as follow-ups FU-729-06 and FU-729-07, and asked that the panel title stay unchanged and that the spec say so.
- Final check (2026-12-15, headless Chrome through `/workspace` 1440×900 and `/mobile` 412×915, EN and zh-CN): UXJ-001..UXJ-006 clicked through; final references captured from the approved build.
- Final artifacts: `ui-ux-spec.md`, `visual-references/`, `design-review-notes.md`, `review-round-1/`.
- Round 2 (reopened 2026-12-16): worktree `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/team-member-stop-729`, branch `design/team-member-stop-729` from `personal@02336c30`; dev server port 3730 (127.0.0.1). Changes DC-10..DC-13 and the Reset references (VIS-021..VIS-023 new; all references recaptured).
- Round 2 approved by the Solution Designer with the founder's direction, 2026-12-16 (UIR-01..UIR-05 hold; blue member "Running" and the Fast note accepted).
- Round 2 integration: `184c5aab` fast-forward on `personal` from `02336c30`; this closing commit follows it. Cleanup: the round-2 worktree, branch `design/team-member-stop-729` and its dev server (port 3730) are removed after this commit. The founder's Tailscale share (8449 → canonical checkout on 3729) is left on at his request.
- Next expected action: none in this team; final commit and paths sent to the Solution Designer.
