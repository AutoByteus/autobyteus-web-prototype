# Product Ticket: windows-engine-card-792

## Identity And Scope

- Ticket / request ID: `windows-engine-card-792` (a result correction of `windows-first-run-792`; package autobyteus-792-windows-computer-engine, Project Task autobyteus-792)
- Title: The Computer Engine on Windows reads as the Linux engine inside Your AutoByteus
- Status: `Completed`
- Requested by: Solution Designer run `solution_designer_203abb71c38646eba7fc166f1d02fb3c`, 2026-12-13, by message (no Task), under the founder's delegation (DEC-009), following DEC-014.
- Change: on Windows, the Computer Engine card description, "How it works" and "What it brought to this PC" read as on Linux. They no longer say the engine runs AutoByteus itself, your data or WSL, and no longer list Ubuntu for WSL. WSL and the Linux belong to the app's setup (first start; the Your AutoByteus row's note).
- Non-goals: other screens; the Mac and Linux cards (unchanged).

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- Design ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/windows-engine-card-792` / `design/windows-engine-card-792`
- Accepted design base: `fe1f899f` (`origin/personal`, fetched 2026-12-13; local `personal` equal)
- Baseline: the accepted design `windows-first-run-792` with correction windows-one-download-792
- Runtime isolation: dev server `127.0.0.1:3795` (this ticket's); review aids under `/tmp/w792ec/` (disposable)
- Ticket folder: `tickets/done/windows-engine-card-792/` (opened and closed in the same ticket branch)

## Delivery

- Changed: `prototype/nodes/private-network-world.mjs` (`windowsDescription`, en and zh-CN), `prototype/extensions/pages/computer-engine-windows/index.html`, a comment in `plugins/00.prototype-state.client.ts`.
- Specification: the correction record and UIS-W5 in `tickets/done/windows-first-run-792/ui-ux-spec.md`; notes in its `design-review-notes.md`.
- References retaken there: VIS-008, 009, 010, 018, 019 (now all from the home_on journey); new VIS-020 (the engine page on Windows).
- Final check (127.0.0.1:3795, no page errors): home_on journey, from the installer through the first start to the Computer Engine card; the card description; the extension page; the Your AutoByteus menu and Restart dialog, in English and Chinese.

## Outcome And Handoff

- Integration: `personal`, Completed. Ticket commit `db00c3b9` pushed fast-forward from base `fe1f899f`; canonical checkout fast-forwarded to `db00c3b9`. Checked from the canonical checkout (127.0.0.1:3796): the home_on journey to the Computer Engine card, the Windows description, the engine page, the menu and the Restart dialog; no page errors. This record follows as the next commit on `personal`.
- Cleanup: dev servers 3795 and 3796 stopped; worktree removed, branch `design/windows-engine-card-792` deleted, `/tmp/w792ec` deleted after this record.
- Design Completed; reported to the Solution Designer.
