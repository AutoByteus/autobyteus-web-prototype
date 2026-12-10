# Product Ticket: turn-failure-error-and-continue (failed-turn card, Continue, and switching the model in place; autobyteus-83)

## Identity And Scope

- Ticket / request ID: `turn-failure-error-and-continue` (the package identifier of the surrounding workflow; Project Task `autobyteus-83`, Project `project_f34a9537-07d7-449a-b78f-16368f1aa619`)
- Title: The failed-turn card, Continue, "Switch model" and the Error status, on the desktop app and on the phone
- Status: `Baseline Needed` (2026-12-10). The run conversation of the baseline is older than the product's; a scoped refresh is with `/ui_baseline_bootstrapper` under ticket `run-conversation-baseline-refresh-83`. Design work starts when that baseline is accepted and integrated.
- Related requirements revision: `SR-002` (approved), solution design `SR-003` (server side, for context only)
- Related requirement, behavior, acceptance-criteria, and decision IDs: UC-001..UC-007, UC-009..UC-014 (UC-008's card, UC-010's Continue removal); REQ-003, REQ-004, REQ-005, REQ-007, REQ-009, REQ-010 (REQ-001/002/006/008 are server behavior the card shows); AC-001..AC-003, AC-008, AC-009, AC-012..AC-015; DEC-001, 003, 006, 007, 011, 012, 014
- Critical journey or product decision (from the brief):
  1. The failed-turn card: its texts and its place among the turn's rows, desktop and the phone's `/mobile`.
  2. Continue on the latest failed turn's card: pending state, what the user sees after (the continue notice row, the new turn), and the "already continued" refusal.
  3. Switch model in place: button or prompt on the card, the picker (runtimes and models, "Blocked until <local time>", the suggestion first, "Suggested"), the one action "Switch and continue", the empty state and the refusal states.
  4. "Error" instead of "Stopped" wherever status shows: run lists, run header, team member rows, the phone header.
  5. Whether anything belongs in the Activity / event area as well as the chat.
- In scope: the five questions above, on the desktop app and the phone's `/mobile`, in English (the product's default); the narrow viewport where layout changes.
- Non-goals (from the brief): automatic resend or automatic continue (DEC-001); Model Routing's automatic switch (REQ-008); a peer node's run and an application-owned run (DEC-014, FU-002); an input that failed before it was sent (DEC-011); native shell changes (DEC-007); the user's Job Application Team run and node 8001's data are never touched.
- Source documents (read only, not copied here): `/home/autobyteus/workspace/.codex/worktrees/turn-failure-error-and-continue/tickets/in-progress/turn-failure-error-and-continue/` → `product-design-request.md`, `requirements-doc.md`, `design-spec.md`, `investigation-notes.md`, `probes/`. The user's phone screenshot: `/home/autobyteus/data/projects/project_f34a9537-07d7-449a-b78f-16368f1aa619/tasks/project_task_bc42a83d-0bb8-4c6f-983e-6f3d589b3de0/context/ctx_d3e05372c848__13.jpg` (today's phone run screen: grey dot, "Stopped · in job application team", the user's request as the last row, no error).

## Design & Repository Context

- Design repository/root (separate from source repository): `/home/autobyteus/workspace/autobyteus-web-prototype` (default branch `personal`, remote `origin`)
- Design ticket worktree: `/home/autobyteus/workspace/autobyteus-web-prototype-worktrees/turn-failure-error-and-continue`
- Design ticket branch: `design/turn-failure-error-and-continue` (no upstream set; pushing a ticket branch is not part of policy)
- Source repository and selected frontend: `/home/autobyteus/workspace/autobyteus-workspace/autobyteus-web` (read only). The Solution Designer's own worktree (`/home/autobyteus/workspace/.codex/worktrees/turn-failure-error-and-continue`) holds the server design and is not a design source.
- Pinned source revision: the baseline's whole-frontend pin is `d74f75a51ab7dc47d42a13f33e0f943c3a230ad7`, with scoped refreshes recorded in `ui-baseline-report.md`; the phone's run screen reflects `e4f4b3e1765669cf2c411652770199234ff6c214`. The current source is `origin/personal@0d5ff8db689e60ccb7a866249f15f9736a5fa954`.
- Accepted baseline revision: `28f8921521153798bd573fd98828854edb3ebfde` (`origin/personal`, fetched 2026-12-10, includes `own-vpn-736`). This is the ticket's base.
- Baseline report: `ui-baseline-report.md` (repository root of this worktree)
- Product acceptance result and date: the existing baseline is accepted as a whole; the run conversation is not current (below), so the refresh ticket must be accepted first.
- Design revision for this ticket: the ticket-opening commit on top of `28f89215` (this record)
- Opens from the default branch after integration: not yet; after `run-conversation-baseline-refresh-83` is integrated, `personal` is merged into this branch
- Integration target and result: `personal`, pending
- Runtime isolation record (port / process / temporary state): dev server `corepack pnpm dev --port 4830` started from this worktree (log `/tmp/tfec-dev-4830.log`); state is in memory, a reload resets it. The baseline refresh ticket uses its own port. Disposable browser helper (not part of the repository, not committed): `/tmp/tfec/cdp.mjs`, which drives the Chrome that already runs on `127.0.0.1:9222` over CDP, opens its own tab, and closes it again; it never touches another tab. The browser tool's `open_tab` did not complete on 2026-12-10 (see the note below).
- Cleanup result or blocker: pending (stop port 4830 and remove the worktree and branch after integration)
- Ticket folder: `tickets/in-progress/turn-failure-error-and-continue/`

## Why this ticket is `Baseline Needed` (verified 2026-12-10)

The design changes the run conversation: a card in the chat, the notice row after Continue, and how both sit among the turn's rows. The baseline's conversation differs from today's product in ways that change that answer, so the card would be designed on rows that no longer exist:

- **Rows.** The source's feed is built from `feedItems` (`services/eventMonitor/recentEventMonitorWindow.ts`); every item is its own `conv-row` rendered by `EventMonitorLatestRow.vue`. That component does not exist in the baseline. Looked at in the running baseline (`/chat?id=run-prototype-active`, scenario `workspace_agent_error`): the header shows the red dot and "Error", and the chat shows no error row; the rows are the older ones.
- **Platform notices.** The source shows each notice as its own labelled row (icon where an avatar goes, the label as the speaker line, a muted body; `SystemTaskNotificationSegment.vue`, autobyteus-585) and `AIMessage.vue` no longer renders them inside the assistant's turn. The baseline nests them, with an uppercase plain label, and it does not know the sender `system.usage_limit` (autobyteus-646), which is the very notice kind the continue notice follows.
- **Other drift on the same surfaces:** message rows (avatars, "Owner of node" speaker), `ToolCallIndicator`, the desktop run header and status display, team member rows, the run's Settings, the phone's run screen, activity and run rows.
- **Known gap kept as it is:** the docked left panel's run section (`RunSectionPanel`, L01–L03) is at its pin; it needs its own refresh (about 290 files, and open designs `workspace-tree-vs-chooser`, `flat-run-list-648` change the same panel). The status dot and word in run lists come from the same shared presentation (`agentStatusDotClass`, `mobileRunStatusLabel`, both identical in the baseline and the source), so Error needs no new design there; this ticket records where it shows and checks it on the phone's rows and the desktop header and member rows.

Routing: this is a verified gap (screens differ; each named above), not a version-number difference, so the fixed refresh payload went to `/ui_baseline_bootstrapper` with the scope above and without the requirements. The design resumes from the integrated `personal`.

## Delivery

- UI/UX specification: pending (`tickets/in-progress/turn-failure-error-and-continue/ui-ux-spec.md`)
- Runnable UI reference entry point: pending (desktop `/workspace`, phone `/mobile`)
- Visual-reference directory: pending (`tickets/in-progress/turn-failure-error-and-continue/visual-references/`)
- Supporting artifact paths: pending
- Checked in the browser (journeys and viewports): the existing baseline's desktop Workspace (default, error scenario) and the phone's run list were opened at 1440×900 and 390×844 on 2026-12-10 to confirm the gap; no design work yet
- User-confirmation reference: pending
- Mocked boundaries and known limitations: pending

## Outcome And Handoff

- Completed behavior and evidence: none yet
- Remaining product decisions: none raised yet
- Next expected action: the Bootstrapper returns the refresh candidate; the Product UI/UX Designer reviews and integrates it, merges `personal` into this branch, then designs the five questions and sends a review URL to the user.
- Handoff outcome from `get_handoff_rules`: Baseline Needed (refresh), sent to `/ui_baseline_bootstrapper` as the fixed payload
- Matched recipient address, when a rule applies: `/ui_baseline_bootstrapper`
- Return context when no matching rule applies: the final design result returns to the Solution Designer (run `solution_designer_f34c30ad69d840f2950e309c06314f31`), who asked for it; no handoff rule applies to that, so the result goes back to the calling agent.

## Notes

- Browser tool, 2026-12-10: `open_tab` of the browser MCP did not return (its Playwright driver started but held no connection to Chrome on 9222; the first request of a cold Nuxt dev server also reloads while Vite optimizes dependencies, which may have stalled it). A direct CDP session to the same Chrome works and is what this ticket uses for looking at the UI reference.
