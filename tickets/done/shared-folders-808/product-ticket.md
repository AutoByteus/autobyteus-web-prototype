# Product Ticket: shared-folders-808

## Identity And Scope

- Ticket / request ID: `shared-folders-808` (package `autobyteus-808-share-any-folder`, Project Task autobyteus-808)
- Title: The Computer Engine card's Shared folders and Computers (Mac and Linux), and the Windows first start, per the settled flow (SR-008)
- Status: `Completed` (approved 2026-12-12 at `0ef290c6`; final artifacts committed and integrated)
- Mode: Product Experience Design
- Requested by: Solution Designer run `solution_designer_203abb71c38646eba7fc166f1d02fb3c` (Software Engineering Team), 2026-12-12
- Request: `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-808-share-any-folder/tickets/in-progress/autobyteus-808-share-any-folder/product-design-brief.md`
- Authority for the screens: `shared-folders-flow.md` (same folder, settled 2026-12-12, SR-008, with the founder's Windows addition to part 5 item 11); IDs in `requirements-doc.md` (SR-008); the founder approves the requirements with the mock
- Critical journeys: Settings → Extensions → Computer Engine → New shared folder → `~/AutoByteus-Shared/<name>` opens in Finder → "Tell your agent: “Use my folder Invoices.”"; Add a folder you already have → (computers running) Waiting… → Restart now / Later; New computer → first download → its screen opens; Windows first start → Your AutoByteus
- In scope: the Computer Engine card's Shared folders and Computers, the engine's Update/Remove questions and update steps, its "How it works" text, the Computers tab link, the Windows first-start screen and the "Your AutoByteus" row; OS windows drawn as stand-ins only
- Non-goals: production behavior; agents' conversation text (flow part 4, no new UI); Windows folder paths and the rest of autobyteus-792's first run (its own design ticket `windows-first-run-792`)

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `AutoByteus/autobyteus-web-prototype`)
- Design ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/shared-folders-808` / `design/shared-folders-808`
- Source repository and selected frontend: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only), checked at `origin/personal@a8d348cd22`
- Accepted design base: `55340628` (`origin/personal`, fetched 2026-12-12; local `personal` equal)
- Baseline check (2026-12-12): Settings (`pages/settings.vue`) matches the source apart from the 732 layout line (no visible effect here). The Computers tab is absent from the design repository (it still has the older `vnc` tab): scoped refresh requested, baseline ticket `computers-baseline-refresh-808`. The Computer Engine card in Settings → Extensions is also absent; this design does not touch it.
- Runtime isolation: dev server `127.0.0.1:3808` (this ticket's, detached, PID in `/tmp/sf808/dev.pid`, log `/tmp/sf808/dev.log`), shared to the founder's devices at `https://normys-macbook-pro.tail0347f8.ts.net:8451` (Tailscale Serve, tailnet only; my entry only; before-state `/tmp/sf808/serve-before.json`); starting states in localStorage (see the review notes); review aids under `/tmp/sf808/` (disposable, not committed)
- Integration target and result: `personal`, Completed: `767d689b` pushed as a fast-forward to `origin/personal`, the canonical checkout fast-forwarded to the same revision; the approved reference reached from the default branch through Settings → Extensions → Computer Engine (and `/review-808`). Frozen design reference: `0ef290c6`.
- Cleanup: dev server on :3808 stopped, Tailscale Serve entry :8451 turned off, review aids in `/tmp/sf808/` deleted, worktree and branch `design/shared-folders-808` removed after this record
- Ticket folder: `tickets/done/shared-folders-808/`

## Delivery

- Review notes: `design-review-notes.md` (this folder)
- Runnable entry point: `/review-808` (design-only start page: one tap per starting state), then real clicks
- UI/UX specification: `ui-ux-spec.md` (this folder), final references in `visual-references/` (VIS-001…VIS-064)

## Outcome And Handoff

- 2026-12-12: baseline refresh sent to `/ui_baseline_bootstrapper` (`computers-baseline-refresh-808`).
- 2026-12-12, founder feedback (before any review round):
  - Placement: "I think the extension should allow user to just put a certain folder there right". The list moves into Settings → Extensions → Computer Engine card (AutoByteus's own panel in its settings area). The baseline refresh scope was extended to the Computer Engine card.
  - Access: "… it's not only read … depends on the user … both okay" and "this is the functionality we want … after I installed it and I started … a user should give the user the capability to put the folder there … can be both the read and write". This is a requirement change (REQ-003, non-goal "write access", AC-004, DEC-001). Classified `Requirement Impact` and sent to the Solution Designer (`solution_designer_203abb71c38646eba7fc166f1d02fb3c`) with these words. The read/write choice waits for the revised requirements.
- 2026-12-12, revised requirements SR-002 received from the Solution Designer (UC-011, REQ-003, REQ-014, AC-014…AC-016, DEC-012…DEC-015).
  - Built: per-folder access menu "Can read" (default) / "Can read and change", each with its own line. "Can read and change" is greyed out with "Computers may only read folders where programs or settings live." where REQ-014 refuses it. Outside `~/AutoByteus Shared`, while a computer runs, the row shows the pending line "From the Computer Engine's next start". After a change, a note says running computers keep their access (DEC-013); the Remove dialog adds the same when computers run.
  - Waiting: the Computer Engine card baseline, to move the panel into it (DEC-015).
- 2026-12-12, baseline `computers-baseline-refresh-808` accepted and integrated (`personal` @ `d2e42d21`), merged into this branch. The list moved into the Computer Engine card's settings area (before-page slot, `SharedFoldersPanel.vue`); `?extension=computer-engine` opens the card and scrolls to it; the Computers tab has a "Shared folders" link (desktop app only). The temporary Settings section was removed.
- Design change pending review: the engine page's "How it works" said "It sees only the folders computers may share (/Users, /Volumes and /private, read-only)". That stops being true with 808. The mock now says "Each computer sees only its own workspace and the shared folders it is given." The real text lives in `autobyteus-extensions` `computer-engine/ui/index.html`.
- 2026-12-12, SR-003 received (AutoByteus Shared always shared, other folders need an engine restart with Restart now / Later, agents only use listed folders, up to 20 other folders), then the Solution Designer paused the design until his settled flow document arrives. Placement in the Computer Engine card stands.
- State at pause:
  - The read/write access menu (SR-002) is built.
  - The SR-003 changes are not built.
  - My captures of the Computers tab link did not run: the run tree's labels differ from the baseline runbook. To finish on resume.
  - The dev server on :3808 is stopped. Restart it with `corepack pnpm dev --port 3808 --host 127.0.0.1` in this worktree.
- 2026-12-12, resumed on the settled flow (SR-008) and the founder's Windows addition. Built round 1: AutoByteus-Shared first (always shared, its folders listed from disk, menus say how to stop sharing), other folders (up to 10) with Waiting for the Computer Engine to restart and Restart now / Later, the Computers list (yours / agents'), New computer with kinds, folders and first download, Open (the Computers tab's screen viewer), Edit, Delete, Keep, Close, the engine's Update and Remove questions and update steps, "How it works", the Windows first start and Your AutoByteus. Review notes rewritten. Computers tab link checked (it lands on the card).
- 2026-12-12, round 2 from the Solution Designer's answers and the founder's changes: download sizes and the new-release download (Books), the engine status line, the engine page's size report fix; one access per entry (DEC-024); AutoByteus-Shared as one row, its folders not listed (DEC-025); agents' computers Open and Close only, Keep removed (DEC-026); Open goes to the conversation view's Computers tab, which has This conversation and Yours, the overlay removed, the bottom link renamed "Manage computers and shared folders" (DEC-027); one Add folder button, the picker's own New Folder, New shared folder removed (DEC-028). Checked at 1440 and 390 px, in Chinese, and on the Windows row.
- 2026-12-12, DEC-029 (SR-014): access labels "Read" (default) / "Read, write" everywhere, with short lines; no write-only. The access select is narrower to match.
- 2026-12-12, flow 5.1 and 5.3 updated: one list without headings on the card and in the Computers tab (agents' computers named after their agent, tagged Temporary; running first, then stopped, by name); a stopped computer in the tab is a full-size black "off" screen with Stopped and Start, turning on in place.
- 2026-12-12, the Solution Designer's consistency review (at 2787abbf): Windows Restart now / Update restart Your AutoByteus with a reconnecting screen and Later says when it applies; Add folder says Adding…; listed-inside leftovers removed; Open on a starting computer goes to the tab; a kept computer opens in the last conversation; "kept" wording replaced with "computers you made"; {{max}} in the running-limit notes; "Folders computers can use."; catalog description and sizes; review page and notes refreshed.
- 2026-12-12, DEC-030: the second kind is "With AutoByteus" (zh 带 AutoByteus) in New computer, the rows, Your AutoByteus' line and the first-download text; the zh catalog description now matches the English one (for you and your agents; about 1.2 / 2.3 GB). The founder's final check is pending (the Solution Designer confirmed the mock consistent at 4ff8982e).
- 2026-12-12, DEC-031 (SR-016): a computer made With AutoByteus is paired and controlled: Switch to it in its ⋯ (bar with Switch back, empty Agents view), and Books under Controlled nodes with the "computer" label (the design's "sandbox" label renamed as in the product).
- 2026-12-12, DEC-031 revised (SD): not in place but its own window: "Open its AutoByteus" (打开它的 AutoByteus) opens it as the Nodes page's Open does, starting a stopped computer first; the bar and Switch back are removed; the empty Agents view is in that window; the Nodes row of a stopped computer says Stopped and its Open starts it first.
- 2026-12-12, approved: the Solution Designer verified `0ef290c6` and approved the mock under the founder's delegation ("The founder delegated the approval to my validation"; "Verified 0ef290c6, and the mock is approved … consistent with the flow (SR-016) across the card, the Computers tab, the Nodes page, states, messages and en/zh-CN (160 each)."). `0ef290c6` is frozen as the reference for the build; later changes go through the Solution Designer first.
- 2026-12-12, final check: the approved journeys were captured from the product's normal entry points as VIS-001…VIS-064 (1440 and 390 px, en and zh-CN). `ui-ux-spec.md` was written. `personal` had advanced (lead-radar-chat-phone-789, phone screens only, no file of this design), so it was merged into the ticket branch, then the branch was integrated into `personal`.
