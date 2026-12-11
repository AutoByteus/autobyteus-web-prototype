# Product Ticket: applications-on-phone-781

## Identity And Scope

- Ticket / request ID: `applications-on-phone-781` (package autobyteus-781, Project Task autobyteus-781)
- Title: Applications on the phone: where they live, the list, an application open full screen, its states, iPad landscape
- Status: `Awaiting User Review`
- Requested by: Solution Designer run `solution_designer_69396e58d15246ac923b11754b063779` (Software Engineering Team), on the founder's word, 2026-12-11
- Request: `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-781-applications-on-phone/tickets/in-progress/autobyteus-781-applications-on-phone/product-design-request.md`
- Related requirements revision: `requirements-doc.md` SR-001 (same folder), status Ready for Approval
- Related IDs: UC-001..UC-006, REQ-001, REQ-002, REQ-005, REQ-006, AC-001, AC-002, AC-006, AC-007; DEC-003 (open: design both), DEC-004, DEC-005, DEC-006, DEC-009
- Critical journey: run list → Applications → tap an application → it opens full screen (starting it first when it is not running) → ← Applications → ← runs.
- In scope: `/mobile` run list header (the entry), the Applications screen, the application screen and its states, the outside-link question, iPad landscape.
- Non-goals: the applications' own pages; the desktop Applications page (774); installing, updating, removing, configuring, stopping, reloading from the phone; an application's agent runs on the phone (DEC-009).

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `AutoByteus/autobyteus-web-prototype`)
- Design ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/applications-on-phone-781` / `design/applications-on-phone-781`
- Source repository and selected frontend: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` (read only)
- Pinned source revision: the phone (`/mobile`) as accepted by `phone-baseline-refresh-279` (`origin/personal@f7b4d68711`) with the approved `ios-demo-mode-279` design on top.
- Baseline check (2026-12-11, `origin/personal@a5fd91882b`): the phone files changed since the pin were compared with the design copies. The run list, its header, the ⋮ menu, the connection sheet and the paired shell match the source (the source shipped the 279 design: demo, iPad panes) apart from comments and one detail: a run row shows its definition's picture when the definition has one (`DefinitionAvatar`, autobyteus-669); without a picture it draws the same initials. The run screen and its views changed more (Activity detail, Files, background tasks, composer 16 px); they are not touched by this design. Neither blocks this design; recorded as known gaps, no refresh requested.
- Accepted design base: `6e65ef26` (`origin/personal`, fetched 2026-12-11; local `personal` equal)
- Baseline report: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md` (section `phone-baseline-refresh-279`)
- Runtime isolation: dev server `127.0.0.1:3781` (this ticket's, detached, PID in `/tmp/781-dev.pid`); Tailscale Serve entry `https://normys-macbook-pro.tail0347f8.ts.net:8449` → `127.0.0.1:3781` (this ticket's; 443 and 8443–8448 are not mine, unchanged; before-state `/tmp/p781/ts/serve-before.json`); state in localStorage (`autobyteus.prototype.phoneApps`), reset by removing it and reloading
- Integration target and result: `personal`, Pending
- Cleanup: Pending
- Ticket folder: `tickets/in-progress/applications-on-phone-781/`

## Delivery

- Review notes: `design-review-notes.md` (this folder)
- UI/UX specification and final `visual-references/`: after the founder's approval
- Runnable entry point: `/mobile` → the Applications button in the header
- Checked in the browser: 390×844 and 360×780 (Largest text), iPad landscape 1180×820; every state below

## Outcome And Handoff

- Solution Designer's answers (DEC-010..DEC-012) applied 2026-12-11: no Applications-off case; kept page.
- Round 2 (DEC-013 Reload page, DEC-014 stopped on the desktop) applied 2026-12-11.
- Round 3 (UC-011 not set up; DEC-016 Configure on the phone, DEC-017 keys/folder show-only) applied 2026-12-11.
- After round 3: checked by the Solution Designer; members not on the phone; DEC-015 decided (no Stop). On hold: view-only Setup vs editable Configure, with the founder.
- Founder chose editable Configure (DEC-016 (b)); round 4 (the five changes; keys show-only per DEC-017 recommendation) applied 2026-12-11, screens in `review-round-4/`.
- Next expected action: the founder's review of round 4 and answers on DEC-003 (a/b) and DEC-017; then final approval.
