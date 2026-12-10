# Product Ticket: turn-failure-error-and-continue (failed-turn card, Continue, and switching the model in place; autobyteus-83)

## Identity And Scope

- Ticket / request ID: `turn-failure-error-and-continue` (the package identifier of the surrounding workflow; Project Task `autobyteus-83`, Project `project_f34a9537-07d7-449a-b78f-16368f1aa619`)
- Title: The failed-turn card, Continue, "Switch model" and the Error status, on the desktop app and on the phone
- Status: `In Progress` (2026-12-10). The ticket was `Baseline Needed` for a short time: the baseline's run conversation is older than the product's, and a scoped refresh was requested (`run-conversation-baseline-refresh-83`). The user withdrew that refresh ("drop the baseline update, it is taking too long; this ticket is a very small UI improvement; work on it directly on the existing accepted baseline"), relayed by `/ui_baseline_bootstrapper`. The design now proceeds on the accepted baseline `28f89215` and records the source drift as a known gap (section below).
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
- Product acceptance result and date: the existing baseline `28f89215` stays the accepted baseline. Its run conversation is not current with the source (known gap, below); the user decided on 2026-12-10 to design on it anyway.
- Design revision for this ticket: the ticket-opening commit on top of `28f89215` (this record)
- Opens from the default branch after integration: not yet. No baseline ticket is pending; the base stays `28f89215` unless `personal` advances before integration (then it is merged into this branch).
- Integration target and result: `personal`, pending
- Runtime isolation record (port / process / temporary state): dev server `corepack pnpm dev --port 4830` started from this worktree (log `/tmp/tfec-dev-4830.log`); state is in memory, a reload resets it. Disposable browser helper (not part of the repository, not committed): `/tmp/tfec/cdp.mjs`, which drives the Chrome that already runs on `127.0.0.1:9222` over CDP, opens its own tab, and closes it again; it never touches another tab. The browser tool's `open_tab` did not complete on 2026-12-10 (see the note below).
- Cleanup result or blocker: pending (stop port 4830 and remove the worktree and branch after integration)
- Ticket folder: `tickets/in-progress/turn-failure-error-and-continue/`

## Known source drift: the gap this design is made on (verified 2026-12-10; the user decided to proceed)

The baseline's run conversation is the old pin (desktop `d74f75a51a`, phone `e4f4b3e176`); the source is `origin/personal@0d5ff8db689e60ccb7a866249f15f9736a5fa954`. A scoped refresh was tried and withdrawn by the user as too slow (the Bootstrapper's estimate: 6–10 hours; the source's run stack was rebuilt, about 290 files in full). Its unverified partial port is archived outside the repository (`/tmp/tfec/archive-run-conversation-refresh-83/`, disposable) and was never accepted or integrated; the refresh ticket, its worktree and its branch are closed as withdrawn.

What differs, and what it means for this design:

| Source today | Baseline | Effect on this design |
| --- | --- | --- |
| The feed is built from `feedItems` (`services/eventMonitor/recentEventMonitorWindow.ts`); every item is its own `conv-row` through `EventMonitorLatestRow.vue` | no `EventMonitorLatestRow.vue`; older feed | none for the card: in **both**, `ErrorSegment` renders inside the assistant message of the turn (`AIMessage.vue`), so the card's place in the turn is the same |
| Each platform notice is its own labelled row (icon where an avatar goes, label as speaker line, muted body; `SystemTaskNotificationSegment.vue`, autobyteus-585); `AIMessage.vue` no longer nests notices; sender `system.usage_limit` is known | notices are nested in the assistant's turn, uppercase label above plain text; sender unknown | **the continue notice row.** The design defines its text and its place (after the card, before the new turn), not a new row style: it uses the product's notice row. The UI reference shows it in the baseline's notice presentation and the spec says so; engineers follow the product's current notice row |
| "Owner of node <name>" speaker, message-not-delivered notice, new-task notices, avatars (`PersonAvatar`, `DefinitionAvatar`), pending tray, earlier-history Retry, "Jump to latest" | none of these | none; not touched. "Jump to latest" is used as an argument for Q5 (no second place for Continue) |
| Status presentation with background tasks on the status line; `RunMemberRow`, run header, phone run rows, run Settings, Agent Runtimes → Now at the current pin | old pin | status Error already exists in both (word and dot from the same shared presentation: `agentStatusDotClass`, `mobileRunStatusLabel`, identical files); the design confirms placement on the baseline's own screens and notes where the source differs |
| Left panel run section `RunSectionPanel` (known gap L01–L03 of the existing report) | "Workspaces \| Projects" tabs | status in the desktop run list is shown on the baseline's tree; the source's run section uses the same dot presentation |

Rule for the final package: every screenshot of the baseline's conversation outside the changed area is **illustrative of the baseline, not normative for the source's current rows**; `ui-ux-spec.md` states this next to the references, and the changed area (the card, the picker, Error status, the continue notice's text) is normative. A narrower refresh can be requested later (for example only the notice rows and the status line); the Bootstrapper offered it.

## Review decisions and requirement impact (user review, 2026-12-10)

Round 1–3 were reviewed live by the user in the UI reference. What he decided or asked, and what the design does:

| ID | The user's words (summary) | Design response | Requirement impact |
| --- | --- | --- | --- |
| RI-1 | The picker should not show "Blocked until …" for now; keep it as clean as the Settings area; he may revisit it later if it proves useful | The picker lists only the models that can run now; a blocked model, the failed model, and a runtime with none left are not listed; no blocked text anywhere in the picker. The card still says when the limit resets (REQ-003). The shared model menu has no blocked-row code. | **Requirement Impact, to route to the Solution Designer.** Changes REQ-009 ("a model that cannot run now is shown blocked, with its reset time when known, and cannot be picked"), UC-013 ("Blocked until <local time>"), AC-012's alternate outcome ("the failed model is shown blocked and cannot be picked"), DEC-012 ("blocked ones disabled with their reset"), the requirements' UI section (normative details) and brief item 3. The user is the approval authority for this UI decision; the requirements still read the old way until the Solution Designer integrates it. REQ-010 (suggestion), UC-014 (empty text) and the card's reset line are unchanged. |
| RI-2 | The picker looked very different from Settings; use the Settings UI | The picker is Settings' own Model row (label, the product's `ChatModelMenu`, runtimes then their models, search, check mark) with one addition: a "Suggested" section listed first and preselected. Narrow places (the chat column, the phone) open a runtime's models in place, as the product's menu already does. | None. It follows the brief ("the run Settings model choices ... where they fit"). Engineers: reuse `ChatModelMenu` with a filtered catalog and a suggested option; no new chooser. |
| RI-3 | Why not the real runtime and model names; keep them consistent with Settings | Runtime names come from the product's label functions (`runtimeKindToLabel`: Codex App Server, Claude Agent SDK, AutoByteus; `runtimeShortLabel`: Codex, Claude SDK, AutoByteus); model names and ids are the baseline catalog's own fixtures (GPT-5.6 Sol, Claude Sonnet 4.5, Prototype Model, …). The real product shows the node's real models. | None. The spec marks the model names illustrative. |
| RI-4 | (found while checking Settings) | The run's Settings panel badge said "Stopped" for a failed run; it reads **Error** (red) while the latest turn failed, live or stopped (`RunSubjectHeader`, `ExistingRunSettings`). | None; it is REQ-004 on one more surface. Add this surface to the Error census. |
| Q-1 | Why "Switch model", not "Switch runtime"? | Open (the user decides). The Solution Designer recommends "Switch model": the picker is the product's Model menu where each option is a runtime and a model together, the card's guidance already says "Switch the model", and "Agent runtime changed" stays the result row's label. The approved text is "Switch model" (REQ-009, accessible name "Switch model and continue"); what is picked is a runtime and a model together. Recommendation: keep "Switch model" (Settings' own row is "Model"). The user decides. | If he chooses "Switch runtime": REQ-003, REQ-009, UC-013, the accessible names and the brief change; a one-line change in the UI reference. |
| Q-3 | Where does the "Continued after an error" notice row come from? He says the system already shows a "runtime switched" notification after a switch; I should have asked the Solution Designer | **Answered by the Solution Designer (2026-12-10), written in their design-spec.md, sections `continue-notice.ts` and "What the chat shows after Continue".** The row is part of their design; only its label, sender and fold were unspecified. Continue on the same runtime: ONE notice row, label "Continued after an error", sender `system.failed_turn_continue`, visible text exactly the first part of what the agent reads ("Your previous turn stopped with an error: <runtime's message>" then "Continue that task where you left off, and check what you already did before repeating an action that cannot be undone."); the second part, after one blank line and the fixed line "The request of that turn (the task in progress, not a new request):", is folded under "Show the request" and left out when there is no request trace. Switch and continue: TWO rows in order: the runtime-switch marker (label "Agent runtime changed", text "Agent runtime changed from <Runtime> (<model>) to <Runtime> (<model>)." or "Model changed from <model> to <model>."; the same row a Settings switch shows), then the continue notice; the hand-over has no row of its own. Both come from the server and are stored, so they show after a reload and on the phone. The UI reference now matches this exactly (the placeholder id `system.turn_failure` is gone). A notice-only message shows an information icon in place of the agent's avatar (as the product's notice rows do). | None for the design. Their text is normative once the user approves. |
| Q-2 | What does Continue do; is the card an error or a notification | Explained to the user: it is the chat's error row evolved into a stored card (not a pop-up); Continue starts one new turn of the same run with a platform notice, never re-sending the user's message. | None. |

Finding for the Solution Designer (not a user decision): the continue notice quotes the failed turn's request for the agent. In the chat, the row shows its first paragraph and keeps the quoted request behind "Show the request", split at the stable line `The request of that turn:`. Engineers need that marker line, or a separate field, in the notice text.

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
- Next expected action: design the five questions on the accepted baseline, check them in the browser (desktop 1440×900 and the phone's 390×844), and send the user a review URL; then spec, final screenshots, integration and the result to the Solution Designer.
- Handoff outcome from `get_handoff_rules`: none pending. `Baseline Needed` (refresh) was sent to `/ui_baseline_bootstrapper` and came back `Blocked` because the user withdrew it; no candidate exists.
- Matched recipient address, when a rule applies: `/ui_baseline_bootstrapper` (closed)
- Return context when no matching rule applies: the final design result returns to the Solution Designer (run `solution_designer_f34c30ad69d840f2950e309c06314f31`), who asked for it; no handoff rule applies to that, so the result goes back to the calling agent.

## Notes

- Browser tool, 2026-12-10: `open_tab` of the browser MCP did not return (its Playwright driver started but held no connection to Chrome on 9222; the first request of a cold Nuxt dev server also reloads while Vite optimizes dependencies, which may have stalled it). A direct CDP session to the same Chrome works and is what this ticket uses for looking at the UI reference.
