# Product Ticket: team-member-stop-729

## Identity And Scope

- Ticket / request ID: `team-member-stop-729` (package `team-member-stop-729`, autobyteus-729)
- Title: In a running Team's Settings, the stop follows the view, and a Team settings change reaches every member
- Status: `Awaiting User Review` (round 1; review by the Solution Designer for logic and consistency, which approves in the founder's name)
- Related requirements revision: `requirements-doc.md` SR-003, `/Users/normy/autobyteus_org/autobyteus-worktrees/team-member-stop-729/tickets/in-progress/team-member-stop-729/`
- Related IDs: REQ-002, REQ-006, REQ-007, REQ-011, REQ-013, REQ-014; AC-008..AC-022; DEC-005..DEC-010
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
- Integration target and result: `personal`, pending approval
- Cleanup result: pending
- Ticket folder: `tickets/in-progress/team-member-stop-729/`

## Outcome And Handoff

- Review URL: http://192.168.2.158:3729/workspace and /mobile (LAN); on the tailnet http://100.127.30.107:3729/…; local http://127.0.0.1:3729/…
- Review notes: `design-review-notes.md`; evidence `review-round-1/` (desktop d01..d16 at 1440×900, phone p01..p13 at 412×915).
- Next expected action: the Solution Designer's review of round 1.
