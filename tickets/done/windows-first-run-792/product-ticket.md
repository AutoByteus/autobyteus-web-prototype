# Product Ticket: windows-first-run-792

## Identity And Scope

- Ticket / request ID: `windows-first-run-792` (package autobyteus-792-windows-computer-engine, Project Task autobyteus-792)
- Title: AutoByteus for normal Windows users, running inside its own Linux: install → setup → work, later openings, failures, folders, removal
- Status: `Completed` (rounds 1 and 2 reviewed 2026-12-12; round 3 approved 2026-12-13 by the Solution Designer on the founder's delegation, DEC-009, with D-9 changed and the measured sizes applied)
- Requested by: Solution Designer run `solution_designer_203abb71c38646eba7fc166f1d02fb3c` (Software Engineering Team), on the founder's word, 2026-12-12
- Request: `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-792-windows-computer-engine/tickets/in-progress/autobyteus-792-windows-computer-engine/product-design-brief.md`
- Related requirements: `requirements-doc.md` (same folder), status Draft; DEC-001 (normal Windows users, clicks only), DEC-002 (AutoByteus runs inside the Linux the Computer Engine brings; the Windows app is its window)
- Critical journey: double-click AutoByteus Setup → the app opens → Set up → Windows' permission prompt (Yes) → Restart now → after sign-in the app opens by itself and continues → download → start → the normal AutoByteus window.
- In scope: the Windows app's own screen before AutoByteus answers (setup, later openings, failures), the installer and uninstaller pages AutoByteus ships, and how they meet Windows' own surfaces. Round 3 removes Settings → This PC: folders are 808's Shared folders, AutoByteus itself is the Your AutoByteus row (version, disk, drive, Restart, remove note).
- Non-goals: production behavior; Windows', macOS' and Ubuntu's own UI (drawn only to walk the journeys); the Mac and Linux start screens (unchanged).
- Round 3 (founder via the Solution Designer, 2026-12-13): build on shared-folders-808; remove This PC; remove the "A" badge; name the drive with a choice before step 2; use the facts from the founder's Windows PC (about 420 MB in about 11 seconds; about 4 seconds to start; Windows stops it when unused).
- Round 2 (founder, 2026-12-12: "create a UI for all the systems so I can see the whole business"): the comparison page `/computers`, simulated Mac and Linux desktops, and the Computer Engine card in Settings → Extensions on each system (Mac: autobyteus-770 as merged; Linux: autobyteus-800 as proposed; Windows: built in, D-7).

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `AutoByteus/autobyteus-web-prototype`)
- Design ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/windows-first-run-792` / `design/windows-first-run-792`
- Source repository and selected frontend: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only), checked at `origin/personal@a8d348cd22`
- Accepted design base: `0d707a69` (`origin/personal` merged 2026-12-13 before integration: shared-folders-808, the DEC-006 step-1 correction 18ba3737, refused-app-look-816; the last merge touched only the Applications page); first base `55340628`
- Baseline check: the surfaces this design touches are `app.vue` (the start overlays), `components/server/ServerLoading.vue`, `pages/settings.vue` and the workspace folder picker. The design copy of `ServerLoading.vue` lacks the source's port-conflict section (autobyteus-7xx); the Windows app no longer shows that screen in this design, and the Mac screen is not changed, so it does not block. No refresh requested.
- Runtime isolation: dev server `127.0.0.1:3792` (this ticket's, detached, PID in `/tmp/w792/dev.pid`, log `/tmp/w792/dev.log`); state in localStorage `autobyteus.prototype.windowsPc` (the PC: drives, setup, version) and `autobyteus.prototype.hostComputer` (reset by choosing a computer again on `/computers` or `/windows`); review aids under `/tmp/w792/` (disposable, not committed)
- Integration target and result: `personal`, Completed 2026-12-13: ticket result `53fdf20e` pushed as a fast-forward to `origin/personal` and the canonical checkout fast-forwarded. The approved journey was opened from the canonical checkout (`/windows` → home PC → setup on D: → Computer Engine → Your AutoByteus → Restart; `/windows-first-start`) with no page errors. This integration record follows.
- Cleanup: the ticket dev server stopped (the computer restarted 2026-12-13 06:13 UTC); worktree `windows-first-run-792` and branch `design/windows-first-run-792` removed after this record; temporary review aids under `/tmp/w792/` deleted
- Ticket folder: `tickets/done/windows-first-run-792/`

## Delivery

- Review notes: `design-review-notes.md` (this folder); interim screens: `review-round-1/`, `review-round-2/`, `review-round-3/`
- Runnable entry points: `http://127.0.0.1:3792/windows-first-start` (the 808 reference page), `http://127.0.0.1:3792/computers` (Mac, Linux and Windows side by side) and `http://127.0.0.1:3792/windows` → pick a PC → the simulated Windows desktop; the app window is the product's normal entry (`/`) as the Windows app
- UI/UX specification: `ui-ux-spec.md` (this folder), final references `visual-references/VIS-001…019`; it supersedes the Windows space line and badge of shared-folders-808 (note added to that spec)

## Outcome And Handoff

- Round 1 sent to the founder 2026-12-12.
- Round 2 sent to the founder 2026-12-12.
- Round 3 sent to the founder 2026-12-13 (through the Solution Designer).
- Approved 2026-12-13 (Solution Designer, DEC-009): D-8 and D-10 as designed; D-9 changed to "Restart restarts only Your AutoByteus" and applied; F-4 measured sizes applied (about 10 GB on disk, about 2.7 GB download, ready about 9 s after start). Final check and VIS-001…019 taken after both changes.
- Result `Design Completed` to the Solution Designer run `solution_designer_203abb71c38646eba7fc166f1d02fb3c`.
