# Product Ticket: windows-one-download-792

## Identity And Scope

- Ticket / request ID: `windows-one-download-792` (a result correction of `windows-first-run-792`; package autobyteus-792-windows-computer-engine, Project Task autobyteus-792)
- Title: Windows first start as one download; Your AutoByteus sees every Shared folder
- Status: `Completed`
- Requested by: Solution Designer run `solution_designer_203abb71c38646eba7fc166f1d02fb3c`, 2026-12-13. Decided under the founder's delegation (DEC-009), following DEC-014 (AutoByteus runs directly in its own Linux; that Linux and AutoByteus are one download) and DEC-012 (Windows 11 only).
- Request: the Solution Designer's message of 2026-12-13; `design-spec.md` B.12 and `requirements-doc.md` in `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-792-windows-computer-engine/tickets/in-progress/autobyteus-792-windows-computer-engine/`
- Change:
  1. The first-start steps become: Turn on WSL (unchanged); Download your AutoByteus ("{done} of 2.3 GB · about {n} min left"); Set up on {drive}: ("About 30 seconds"); Start your AutoByteus (unchanged). The 420 MB Linux download is gone. The space line and the drive rule are unchanged (about 10 GB).
  2. Your AutoByteus's ⋯ menu loses Edit folders. Its note says it sees every folder in Shared folders. Restart and the remove footnote stay.
- Non-goals: new screens; Windows paths for Shared folders (the later brief; noted: `D:\Tax 2025` appears to AutoByteus as `/mnt/d/Tax 2025`, and the UI shows the Windows path).

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- Design ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/windows-one-download-792` / `design/windows-one-download-792`
- Accepted design base: `c35a122c` (`origin/personal`, fetched 2026-12-13; local `personal` equal)
- Baseline: the accepted design `windows-first-run-792` (`tickets/done/windows-first-run-792/ui-ux-spec.md`) and shared-folders-808
- Runtime isolation: dev server `127.0.0.1:3793` (this ticket's, PID in `/tmp/w792dl/dev.pid`, log `/tmp/w792dl/dev.log`); review aids under `/tmp/w792dl/` (disposable)
- Integration target and result: `personal`, Completed. Ticket commit `1d5a78d5`, merged with `origin/personal` `bb5492ab` (switch-model-settings-820, no shared files) as `32c982a5`, pushed fast-forward; canonical checkout fast-forwarded to `32c982a5`. Checked from the canonical checkout (127.0.0.1:3794): first start steps, home_off journey to the Computer Engine page, the Your AutoByteus menu; no page errors. This record follows as the next commit on `personal`.
- Cleanup: both dev servers (3793, 3794) stopped; worktree removed, branch `design/windows-one-download-792` deleted, `/tmp/w792dl` deleted after this record.
- Ticket folder: `tickets/done/windows-one-download-792/`

## Delivery

- Specification: the correction record in `tickets/done/windows-first-run-792/ui-ux-spec.md` (Status section and the affected sections); notes in its `design-review-notes.md`.
- References retaken there: VIS-001…007, 009, 015…018; new VIS-004b (setting up on D:). VIS-008 and VIS-010…014, 019 are unchanged.
- Final check (127.0.0.1:3793, no page errors): `/windows-first-start` steps; home_off journey (download "0.8 of 2.3 GB · about 3 min left", then "Set up on D: · About 30 seconds", then the Computer Engine page and the menu); c_only "Set up on C:"; no_space "Set up" with the alert; Chinese steps and menu; `/computers`.
- Simulation: the set-up step runs 5 s in the reference although it reads "About 30 seconds".

## Outcome And Handoff

- Design Completed; reported to the Solution Designer.
