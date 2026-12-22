# Product Ticket — phone-account-switch-902

## Identity And Scope

- Ticket / request ID: `phone-account-switch-902` (Task autobyteus-902)
- Title: Switch provider accounts from the phone
- Mode: Product Experience Design (existing surface: the phone page, the failed-turn card)
- Status: `Awaiting User Review`
- Related requirements revision: SR-001; UI direction SR-005 and SR-008
- Related IDs: UC-001 to 008, REQ-001 to 006, AC-001 to 007, AC-009, DEC-002
- Critical journey: a chat stopped at a limit → Accounts → switch → the same chat → Continue
- In scope: Accounts on the phone, the run list's menu with Applications and Accounts, both failed-turn cards
- Non-goals: sign-in, add, remove; usage; a proposed account; other nodes

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Design ticket worktree: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/phone-account-switch-902`
- Design ticket branch: `design/phone-account-switch-902`
- Source repository and frontend: `autobyteus-workspace-superrepo/autobyteus-web` (read only)
- Pinned source revision: `2adb47d78c`
- Accepted baseline revision: `personal` @ `3c327d02`, merged with `dd20807a` before the final check. Conflicts in the failed-turn card, the desktop page and the simulated accounts: the refreshed baseline's versions stand, this ticket's changes were put back on top
- Baseline report: `ui-baseline-report.md`. No bootstrap needed: the touched phone files differ from the source in comments and known design variants only
- Integration target and result: `personal`; `Pending`, until the Solution Designer confirms the menu
- Runtime isolation record: a copy of this worktree's production build in `/tmp/pas902/share` on `127.0.0.1:4904`, review entry on `127.0.0.1:4903`, Tailscale Serve entry `8454` (tailnet only)
- Cleanup result: `Pending`
- Ticket folder: `tickets/in-progress/phone-account-switch-902/`

## Delivery

- UI/UX specification: `ui-ux-spec.md`
- Runnable UI reference entry point: `/mobile`; review: <https://normys-macbook-pro.tail0347f8.ts.net:8454/>
- Visual-reference directory: `visual-references/` (VIS-01 to VIS-51, without VIS-08)
- Supporting: `ui-reference-runbook.md`, section phone-account-switch-902
- Checked in the browser: all seven journeys at 390 × 844; lists at 360 × 740; Largest text; tablet 1180 × 820 and 820 × 1180; Chinese; airplane mode, leaving and reloading during a switch, on the build; the menu at 390 and 360 px, Largest text, on a low screen, on the tablet, in Chinese and in the demo; the four walks of the UI direction; the demo, a chat on another node, the desktop page and both desktop cards. The page of starting states exists only in the review share
- Approval reference: the Solution Designer, 2026-12-22, for `8ddeb747`, under the user's standing rule (wording in the specification). The user hasn't said himself that he approves this version
- Data: every account, chat and number is invented for the reference; no real account was read
- Mocked boundaries and limitations: the specification's "Data, Contract, And Mock Boundaries"; not tried on a real phone by the designer

## Outcome And Handoff

- Review: the Solution Designer checked `12f4116f` on 2026-12-22 (six corrections, done in `9095bafe`). The user saw `9095bafe` and wanted Accounts global like Applications; the Solution Designer decided the UI (SR-005), built as written
- Approved by the Solution Designer on 2026-12-22 for `8ddeb747`; afterwards three rules were worded after the technical design
- The user then asked for one menu (SR-008): built as a trial for him
- Remaining product decisions: the menu
- Next expected action: the user tries it, the Solution Designer confirms
- Return context: result to the Solution Designer by run id
