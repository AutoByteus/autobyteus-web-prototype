# Product Ticket: switch-model-settings-820

## Identity And Scope

- Ticket / request ID: `switch-model-settings-820` (package `autobyteus-820-settings-after-switch`, autobyteus-820)
- Title: The Switch model form offers what Settings offers; Settings shows the run's model after a switch
- Status: `Completed` (round 2 approved in the founder's name by the Solution Designer under DEC-007, 2026-12-13; spec `ui-ux-spec.md`, final references `visual-references/` VIS-001..VIS-016)
- Related requirements revision: `requirements-doc.md` SR-001 (Approved 2026-12-13), `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-820-settings-after-switch/tickets/in-progress/autobyteus-820-settings-after-switch/`
- Related IDs: UC-003, UC-005, UC-006; REQ-003, REQ-004, REQ-005, REQ-007; AC-004, AC-006, AC-007, AC-008; DEC-004
- Requested by: the Solution Designer (run `solution_designer_9832f6cf84fb4d118ecee634dc303d00`), for the founder, 2026-12-13
- Critical journey / decisions:
  1. The failed turn's "Switch model" form offers Settings' Model row (runtime, then model) and that model's settings rows, with Settings' look (desktop and phone).
  2. A run's Settings (desktop Agent Configuration, phone Configure) shows the new runtime, model and settings after a switch, also while open, also with unsaved edits.
  3. The lock line of a running run beside the current values.
- Kept: only models that can run now (83 RI-1); the suggestion first and preselected; "Switch and continue" and "Cancel"; the switch outcomes' texts; a running run's model is locked.
- Non-goals: a Settings redesign; autobyteus-815, 771, 777.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- Design ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/switch-model-settings-820` / `design/switch-model-settings-820`
- Source repository and selected frontend: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only)
- Pinned source revision: `origin/personal@631ac539d6` for the refreshed surfaces
- Accepted design base: `cf2251e8406a4f02c963aacdd818d0b516d95889`; then `personal` after the baseline refresh is integrated
- Baseline: refresh `run-settings-baseline-refresh-820` (see that ticket for why)
- Runtime isolation: dev server port 3820, owned by this ticket
- Integration target and result: `personal`, Completed: design commit a76ad830 was pushed to `origin/personal` as a fast-forward from c35a122c (`origin/personal` had not advanced), and the canonical checkout was fast-forwarded to it. The served build that was checked is this revision. This integration record follows as the next commit on `personal`.
- Cleanup result: Completed. The dev server (pid 97975, port 3820) was stopped. The worktree `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/switch-model-settings-820` and the branch `design/switch-model-settings-820` were removed after this record was pushed.
- Ticket folder: `tickets/done/switch-model-settings-820/`

## Data answers from the Solution Designer (2026-12-13; DEC-006, REQ-010, requirements commit c246e2ae7b, E12)

- A person's "Switch and continue" records source `settings` (same as a Settings Save); the web shows no source line for it. No new source kind. My choice: no new wording (nothing a person needs; the conversation's "Agent runtime changed" row carries the history).
- An automatic usage-limit switch records `model_router` with `choiceReason` and `taskKind` "runtime switch" (or `agent_history` / `node_fallback`). It shows "Model Router · runtime switch" and the reason, never "View decision" (REQ-010).
- Standalone run / root Team member: no source line, as today.

## Outcome And Handoff

- Baseline: `run-settings-baseline-refresh-820` accepted and integrated (personal `c35a122c`), merged into this branch.
- Review URL (closed): http://192.168.2.158:3820/workspace and /mobile (dev server pid 97975, port 3820, LAN; stopped at finalization). To run it again, see `ui-reference-runbook.md` → switch-model-settings-820.
- Round 1 feedback (founder, via the Solution Designer, 2026-12-13): the form card was as wide as the chat with its buttons far at the right ("make the card fit its content size"); then "Cancel on the left and Switch and continue on the right". Kept: the label "Switch and continue" (not "Save"; the Solution Designer's recommendation) and DEC-004 (unsaved edits stay, note and Refresh).
- Round 2 (262c1cb8): approved in the founder's name by the Solution Designer under DEC-007 (requirements commit 04349b48cc), 2026-12-13. The approval checked DC-08 and the consistency of DC-01..DC-07 with REQ-003/004/005/007/010, DEC-004 and DEC-006.
- Final check (2026-12-13, headless Chrome through `/workspace` and `/mobile`): UXJ-001..UXJ-004 clicked through; final references VIS-001..VIS-016 captured from the approved build (desktop 1440×900, phone 412×915).
- Final artifacts: `ui-ux-spec.md`, `visual-references/`, `design-review-notes.md`, `review-round-1/`, `review-round-2/`; runbook section `ui-reference-runbook.md` → switch-model-settings-820.
- Next expected action: none in this team; Design Completed sent to the Solution Designer.
