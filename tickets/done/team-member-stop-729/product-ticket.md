# Product Ticket: team-member-stop-729

## Identity And Scope

- Ticket / request ID: `team-member-stop-729` (package `team-member-stop-729`, autobyteus-729)
- Title: In a running Team's Settings, the stop follows the view, and a Team settings change reaches every member
- Status: `Completed` (approved: round 1 on 2026-12-15, round 2 on 2026-12-16 at `184c5aab`, rounds 3 and 4 on 2026-12-21 at `bdd06083`; spec `ui-ux-spec.md`, references VIS-001..VIS-026, VIS-101..VIS-107, VIS-109..VIS-114)
- Related requirements revision: `requirements-doc.md` SR-010 (rounds 1 and 2: SR-003), `/Users/normy/autobyteus_org/autobyteus-worktrees/team-member-stop-729/tickets/in-progress/team-member-stop-729/`
- Related IDs: REQ-002, REQ-006, REQ-007, REQ-009, REQ-010, REQ-011, REQ-012, REQ-013, REQ-014; AC-008..AC-022; DEC-005..DEC-010
- Requested by: the Solution Designer (run `solution_designer_da498f6a0fcf439e979dd983bf452bb4`), for the founder, 2026-12-15
- Critical journey / decisions:
  1. "This agent" view: "Stop <member>" stops that member only; a stopped member is changed and saved alone while the Team runs; a running member's fields are locked with a note.
  2. "Team settings" view: "Stop <Team>" stops the whole Team, shown whenever the Team runs (also with every member stopped). While it runs, its settings are locked (round 4).
  3. A stopped Team's runtime / model / thinking change previews on every member; Save asks first only when a member loses its own setting, and stops nobody. If the Team starts again before Save, the edit stays, the fields lock and Save is off.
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
- Round 3 (reopened 2026-12-21, founder's request through the Solution Designer): put the old desktop left side back.
  - Worktree `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/team-member-stop-729`, branch `design/team-member-stop-729` from `personal@44d4652f`.
  - Restore commit: `3c515ba2`. It undoes the left side of 775 (`2433cfe1..f4ac9961`) as a new commit. The result was compared with the app at source `personal@37759a4616`.
  - Kept on purpose from 775: its sample data in `plugins/00.prototype-state.client.ts` and `prototype/run-section/runSectionWorld.mjs`. It is run data, not the left side, and later tickets build on it.
  - Checked in the browser at 1440x900: `/workspace`, a Team's Settings and `/skills` show the one column; the slider drags both ways and keeps its place after a reload; collapse shows the icon strip and the strip opens the column again. Also a 760 px window (icon strip) and Chinese.
  - VIS-001..VIS-023 retaken under the same names. The phone references are unchanged.
  - Preview: this worktree on 127.0.0.1:3729, shared at https://normys-macbook-pro.tail0347f8.ts.net:8449.
  - Other references that still show the 775 left side (not retaken): `model-routing-telemetry-314` VIS-021..VIS-024; `vault-settings-779` VIS-060, VIS-061, VIS-062, VIS-076; and 775's own. Two baseline evidence captures also show it (`d17b-talk-to-router-design` of 314, `windows-open-its-screen-design-only` of 779). The round 1 captures in this ticket's `review-round-1/` show it too; they are history.
- Round 4 (2026-12-21, `product-design-request-r4.md`, DEC-017): stop the Team to change its settings.
  - Same worktree and branch, on top of round 3. Changes DC-14 (the rule), DC-15 (an opened locked member row says why) and DC-16 (the Save bar names the members it changes).
  - Pictures retaken: VIS-007..VIS-013, VIS-015..VIS-018, VIS-105..VIS-107, VIS-109..VIS-113. New: VIS-024, VIS-025, VIS-114. Withdrawn: VIS-108. The member pictures (VIS-001..VIS-006, VIS-014, VIS-019..VIS-023, VIS-101..VIS-104) show nothing that changed.
  - Checked in the browser: a started Team, a Team copy and one member; confirm, cancel, Escape, save without a question, a Team that starts again, a failed stop; desktop and phone; English and Chinese.
  - Findings where the same thing follows two rules: `design-review-notes.md`, R4-1..R4-10.
- Round 4 correction (2026-12-21, the Solution Designer's `ui-review-sd-round-4.md`): UIR-06 the Team's badge (DC-17), UIR-07 the phone's Thinking label (DC-18), UIR-08 only members changed (DC-19).
  - Pictures retaken: VIS-007, VIS-015, VIS-024, VIS-025, VIS-105..VIS-107, VIS-109..VIS-114. New: VIS-026. The other round 4 pictures were taken again too and are pixel for pixel the same.
  - Sample data: a stopped member has no running background task left, so the run tree agrees with the badge.
  - Checked in the browser: a Team with a working member, a Team where nobody works, stop, failed stop, start again (Team changed, member changed, both), a Team copy, the phone and Chinese.
- Wording from the founder (2026-12-21): the confirming button of "Change all members?" says "Save" / 保存 (DC-20). Pictures retaken: VIS-009, VIS-010, VIS-016, VIS-107, VIS-113. This is not yet his approval of the design.
- Approval of rounds 3 and 4: The founder approved the screens on 2026-12-21, after the "Save" wording: "The rest of UI are okay", told by the Solution Designer (run `solution_designer_da498f6a0fcf439e979dd983bf452bb4`). This covers rounds 3 and 4 at `bdd06083`.
- Ticket 775 (`runs-side-panel-775`): this integration takes its left side out of the design project's screens (commit `3c515ba2`). Its folder, spec, references and branch `design/runs-side-panel-775` are unchanged. Whether 775 is dropped is the founder's open decision.
- Rounds 3 and 4 integration (2026-12-21): `personal` was fast-forwarded from `44d4652f` to `d5894996` and pushed to `origin/personal`; this closing commit follows it (this record, and a field written twice in the sample status data removed; no visible change).
- Preview: 127.0.0.1:3729 now runs from the canonical checkout, shared at https://normys-macbook-pro.tail0347f8.ts.net:8449. The worktree and the local branch `design/team-member-stop-729` (never pushed) are removed after this commit.
- Next expected action: none for design.
