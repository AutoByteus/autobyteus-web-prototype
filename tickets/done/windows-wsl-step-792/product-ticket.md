# Product Ticket: windows-wsl-step-792

## Identity And Scope

- Ticket / request ID: `windows-wsl-step-792` (package autobyteus-792-windows-computer-engine, Project Task autobyteus-792)
- Title: Windows first start, step 1: say "Turn on WSL (Windows Subsystem for Linux)"
- Status: `Completed` (the founder approved the wording before the change: DEC-006, "yes i like the texts")
- Requested by: Solution Designer run `solution_designer_203abb71c38646eba7fc166f1d02fb3c`, 2026-12-13, Result Correction on the founder's request ("please send message to product team to fix update ui")
- Request basis: DEC-006 in `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-792-windows-computer-engine/tickets/in-progress/autobyteus-792-windows-computer-engine/requirements-doc.md`; the founder approved the wording ("yes i like the texts")
- Surface: `pages/windows-first-start.vue` (shared-folders-808, UIS-007, flow 5.11), step 1
- In scope: the step's title and its line in en and zh-CN; VIS-037 (and VIS-038, VIS-039, which show the same title); the 808 spec's correction record
- Non-goals: the rest of the Windows first start (unchanged); failure cases, drive choice and Windows paths (a later brief after the real Windows test)

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/windows-wsl-step-792` / `design/windows-wsl-step-792`
- Source repository: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only; not needed for a copy change)
- Accepted design base: `cf2251e8` (`origin/personal`, fetched 2026-12-13)
- Baseline: unchanged; the screen is the approved shared-folders-808 design
- Runtime isolation: dev server `127.0.0.1:3793` (PID in `/tmp/wsl792-dev.pid`, log `/tmp/wsl792-dev.log`); review aids under `/tmp/wsl792/` (disposable, not committed); state: localStorage `autobyteus.prototype.windowsFirstStart` = '' and `autobyteus.localization.preference-mode` = `en` | `zh-CN`
- Integration target and result: `personal`, Completed: `da2b8e8d` pushed as a fast-forward to `origin/personal` and the canonical checkout fast-forwarded to it; this record and the ticket move follow the same way. `/windows-first-start` on that revision shows the new step 1 (checked at `127.0.0.1:3793`, the worktree at the same revision).
- Cleanup: dev server on 3793 stopped, worktree and branch `design/windows-wsl-step-792` removed after this record

## Delivery

- Changed copy: `localization/messages/en/sharedFolders.ts` and `localization/messages/zh-CN/sharedFolders.ts`, keys `windowsFirstStart.step.linux` and `windowsFirstStart.linux.permission`
- Spec: `tickets/done/shared-folders-808/ui-ux-spec.md` (correction record; VIS-037…039 retaken; VIS-065, VIS-066 added)
- Checked in the browser at `http://127.0.0.1:3793/windows-first-start`, en and zh-CN: step 1 before the prompt, Windows' prompt, Yes → restart, Restart now → download. No page errors; the longer line wraps to two lines and nothing else moves.

## Outcome And Handoff

- Design Completed (copy correction) 2026-12-13; result sent to the Solution Designer run `solution_designer_203abb71c38646eba7fc166f1d02fb3c`.
