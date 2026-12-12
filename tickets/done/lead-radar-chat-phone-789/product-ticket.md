# Product Ticket: lead-radar-chat-phone-789 (AutoByteus part: the phone's Configure screen)

## Identity And Scope

- Ticket / request ID: `lead-radar-chat-phone-789` (package `autobyteus-789-lead-radar-chat-order-phone`, Project Task autobyteus-789). The same ticket ID is used in the Lead Radar design repository (`/Users/normy/autobyteus_org/lead-radar-design`) for Lead Radar's page and its chat; together they are the one mock the founder reviews.
- Title: the phone's Configure screen for every application, cleaned up (every setting kind in one row style, help text, sheets, Save)
- Status: `Completed`
- Requested by: Solution Designer run `solution_designer_56b5592895ea429e9a346b7eeef9f0d8` (Software Engineering Team), on the founder's direction, 2026-12-12
- Request: `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-789-lead-radar/tickets/in-progress/autobyteus-789-lead-radar-chat-order-phone/product-design-request.md`
- Related requirements: `requirements-doc.md` SR-001 (Draft), same folder
- Related IDs: UC-014, UC-017; REQ-013..REQ-017; AC-013, AC-015; 781 DEC-016..DEC-018 (preserved)
- Critical journey: `/mobile` → Applications → Lead Radar → ⋮ → Configure → change settings in their sheets → Save (saved / refused at the field).
- In scope: `MobileApplicationConfigure` (every application), the shared phone rows it uses (`MobileChoiceSheet`, the model's settings in `MobileRuntimeModelRows`, so phone New run follows, UC-017).
- Non-goals: the desktop Configure; keys stay show-only (781 DEC-017); the phone apps' native code.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `AutoByteus/autobyteus-web-prototype`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/lead-radar-chat-phone-789` / `design/lead-radar-chat-phone-789`
- Accepted design base: `d2e42d21` (`origin/personal`, fetched 2026-12-12; local `personal` equal)
- Source repository and selected frontend: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` at `origin/personal@a8d348cd22` (read only)
- Baseline check (2026-12-12): the phone Configure in this repository is the approved 781 design; the source shipped it (`MobileApplicationConfigure.vue`, split into `MobileApplicationSettingRow.vue`, `MobileApplicationHost.vue` …) with the same rows, the 96 px label column, the blue "Enter" hint and the pale disabled Save. The source adds choice, multi-choice and on/off settings drawn as native controls with the same input class (the founder's screenshot `evidence/founder-phone-configure-4.jpg` in the request folder shows them). `MobileRuntimeModelRows.vue` and `MobileChoiceSheet.vue` are identical to the source. The whole Configure screen is the changed area, so the source's native choice controls are not reproduced first; the "before" evidence is the founder's screenshot and the source file. No refresh requested; the shell around the screen is unchanged.
- Runtime isolation: dev server `127.0.0.1:3789` (this ticket's, detached, PID in `/tmp/lrc789-web-dev.pid`, log `/tmp/lrc789-web-dev.log`); capture aid `/tmp/lrc789/` (disposable, not committed); state in localStorage `autobyteus.prototype.phoneApps` (reset: remove it and reload).
- Integration target and result: `personal`, Completed: fast-forward to `ecff7f53` (local `personal` = `origin/personal`)
- Cleanup: Completed: dev server on 3789 stopped, Tailscale share on 8450 turned off, worktree and branch removed
- Ticket folder: `tickets/done/lead-radar-chat-phone-789/`

## Delivery

- UI/UX specification: `ui-ux-spec.md`; final references: `visual-references/`

- Runnable entry point: `/mobile` → the four-squares header button → Lead Radar → ⋮ → Configure. Starting states: `autobyteus.prototype.phoneApps` = (none), `configure_refused`, `runtime_not_ready`, `vault_unavailable`.

## Outcome And Handoff

- 2026-12-12: worktree created; round 1 built and checked at 390×844; presented to the founder. Review share `https://normys-macbook-pro.tail0347f8.ts.net:8450/mobile` (Tailscale Serve, this ticket's entry only). Review notes: Lead Radar design repo ticket folder, `review-notes.md`.
- 2026-12-12: round 2 (Lead Radar chat Stop on the send button). Founder: the Solution Designer's logic and consistency check counts as his approval; sent to the Solution Designer for that check.
- 2026-12-12: Solution Designer's logic and consistency check **Approved** (counts as the founder's approval, his words in `ui-ux-spec.md`): `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-789-lead-radar/tickets/in-progress/autobyteus-789-lead-radar-chat-order-phone/mock-consistency-check.md`.
- 2026-12-12: final check, VIS-W01..W10 captured, `ui-ux-spec.md` written. Final-check fix: New run's "Auto approve tools" label takes the shared rows' colour (slate-700). Ticket moved to `tickets/done/`.
- 2026-12-12: integrated into `personal` at `ecff7f53` (the default branch has the same revision the final check ran on); cleanup done; handed to the Solution Designer.
