# Product Ticket: application-link-confirmation-749

## Identity And Scope

- Ticket / request ID: `application-link-confirmation-749` (package `application-header-and-links-749`, autobyteus-749 part 2, Project `project_a1377344-25db-482a-97cc-ecfdb0fb495a`). Part 1 (the header) is `tickets/done/application-header-and-links-749/`, integrated at `personal@40ba3040`.
- Title: The link confirmation box for an entered application, and taking "Don't ask again" back in Configure
- Status: `Completed` (2026-12-07): approved by the founder after round 1 on the condition of the Solution Designer's consistency check, which passed ("consistent", on `d09248d0`); integrated into `personal`
- Requested by: Solution Designer run `solution_designer_eab38551f6ef4b548aa875a6e1f2d958` ("Product Design Request 2", 2026-12-07), after the founder's decision: "If many apps already do it like this … then let's do it. … it's like already industry practices."
- Related IDs: REQ-006, REQ-007, AC-006, DEC-003 (and REQ-004's rules the box sits under)
- Decision question: what AutoByteus shows when an entered application asks to open a web link (address with the site emphasized, Open default/Enter, Cancel/Esc, "Don't ask again for <app>"), and where the user takes it back ("Ask before opening links" in the application's Configure).
- Critical journey: enter Signal Desk → click a link in its page → the box → Cancel / Open → tick "Don't ask again" → later links open at once → ⋯ → Configure → Links → Ask before opening on → the box again.
- Non-goals: when the box appears (engineering: on a link request from the application); apps built with the current SDK (never ask); the phone (no Applications); the header (part 1).

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Design ticket worktree: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/application-link-confirmation-749`
- Design ticket branch: `design/application-link-confirmation-749`
- Accepted design base: `origin/personal@40ba3040` (749 part 1 integrated)
- Source repository and selected frontend: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only); entered-app surfaces pinned at `origin/personal@032c69e8e1` (part 1). No bootstrap needed: the surfaces this ticket touches (entered application, Configure side panel, the product's confirmation dialog) are the accepted 732/749 design.
- Baseline report: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md`
- Runtime isolation record: dev server port 4759 (this ticket), started detached, log `/tmp/alc749/dev.log`; disposable capture script `/tmp/alc749/shot.mjs` (not committed). Tailscale is stopped on this computer: no Serve entry made; LAN address `http://192.168.2.158:4759`.
- Ticket folder: `tickets/done/application-link-confirmation-749/`
- Requirements package (read only): `/Users/normy/autobyteus_org/autobyteus-worktrees/application-header-and-links-749/tickets/in-progress/application-header-and-links-749/`

## Delivery

- Runnable UI reference entry point: `http://127.0.0.1:4759/applications` (LAN `http://192.168.2.158:4759/applications`)
- Interim review screenshots (not normative): `review/`
- UI/UX specification: `ui-ux-spec.md`; runbook: `ui-reference-runbook.md`; change log: `design-change-log.md` (DC-749-13…15)
- Final visual references: `visual-references/` (VIS-021…VIS-030, captured 2026-12-07 after approval, reduced motion)

## Outcome And Handoff

- Round 1 (2026-12-07). Checked in the browser before review through `/applications` → Signal Desk → Enter: the box from a new-tab link and from a plain link; focus on Open; Esc cancels, nothing opens, focus back in the application's page; Enter opens once (one new tab); "Don't ask again" + Open, then the next link opens at once without the box; ⋯ → Configure → Links shows "Ask before opening" off; switching it on brings the box back; 390 px; zh-CN; long address wraps inside the box. No page errors.
- Founder (2026-12-07): "Basically for any clickable links, right?" Answered: every `http`/`https` link outside the application (new-tab or plain, and SDK link calls from buttons); not the app's own pages, not after "Don't ask again", not other schemes (`mailto:` does nothing, REQ-004) or AutoByteus's own address, never for apps built with today's SDK. Flagged `mailto:` as a requirement question.
- Founder approval (2026-12-07): "approved", then "you will ask the solution designer to check for consistency, if consistent its automatically approve".
- Final check (2026-12-07) through Signal Desk → Enter: box with focus on Open; Esc: nothing opens, focus in the page; Enter: one tab; "Don't ask again" + Enter: next link opens with no box (3 tabs in all); Configure → Links off; switch on → the box again; with the ⋯ menu open a link request shows no box; application page shows the Links card; Atlas Notebook has none; 390 px; zh-CN box and Configure. No page errors. Captured VIS-021…030 (pointer moved to a neutral spot after every click).
- Solution Designer's consistency check (2026-12-07, on `7608ec0d`): "not yet consistent", two fixes: (1) desktop Full screen: Esc is Chromium's there too (A-02), so one Esc leaves Full screen and cancels the box, as in the browser; (2) the Links section for every application (a package can't tell whether the app can open links). Settled on his side: http/https only (`mailto:` stays as REQ-004); trust storage is engineering's.
- Fixes (DC-749-16): spec State Behavior, Data boundaries, Fidelity boundary, rationale; the Links section has no condition; the box's Full screen cancel now returns focus to the page after the host's own Full screen focus return. Checked through Signal Desk → Enter → ⋯ → Full screen → link → leaving the screen's full screen, in the browser and `electron_internal` contexts: box gone, nothing opened, focus in the page; Atlas Notebook's page shows the Links section. Existing references VIS-021…030 are unchanged by these fixes (they show Signal Desk).
- Solution Designer (2026-12-07): "consistent" (checked `d09248d0`: the Full screen row, the today's-SDK row, the premise removed). The founder's conditional approval is final.
- Integration: fast-forward of `personal` from `40ba3040`; the integrated revision, the default-entry-point check and cleanup are reported in the handoff to the Solution Designer.
