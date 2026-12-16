# Product Ticket

## Identity And Scope

- Ticket / request ID: `voice-input-providers-853` (engineering package `voice-input-transcription-853`, task autobyteus-853)
- Title: Voice Input's settings page with transcription providers
- Status: `Completed`
- Related requirements revision: SR-004 (engineering package commit `f23948b88b`)
- IDs: UC-001, UC-003, UC-004, UC-005, UC-009, UC-012, UC-013, UC-014; REQ-002, REQ-004, REQ-005, REQ-011, REQ-012, REQ-018, REQ-019; AC-002, AC-005, AC-006, AC-007, AC-010, AC-011, AC-018
- Critical journey: the Mac allows other computers; the Docker node uses it by address and key.
- In scope: Voice Input's page (every state, en and zh-CN); card description; Remove text; the card, panel and note rules around the page.
- Non-goals: phone app, composer layout, desktop recording, presets, implementation, release.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Design ticket worktree: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/voice-input-providers-853`
- Design ticket branch: `design/voice-input-providers-853`
- Source: `AutoByteus/autobyteus-workspace` `autobyteus-web`; page from `AutoByteus/autobyteus-extensions` `voice-input`
- Pinned source revision: `253308e508` (touched UI files unchanged since `b54f904a43`)
- Accepted baseline revision: `a0e25b9d` (`origin/personal`)
- Baseline report: `ui-baseline-report.md` (repository root); no refresh needed for this surface
- Design revision for this ticket: `eaeb08f82fd6441e47a536b890cd4d0e9535e441`
- Opens from the default branch after integration: `Completed` — cold start of the same revision (Vite cache cleared), Settings → Extensions → Voice Input's settings render, no page errors. The older dev server on `127.0.0.1:3729` from the canonical checkout (not this ticket's) renders blank from a dependency cache older than this ticket; left running
- Integration target and result: `origin/personal`, `Completed` — fast-forward `a0e25b9d` → `eaeb08f8`; canonical checkout fast-forwarded
- Runtime isolation record: dev server `127.0.0.1:3853` from this worktree, stopped; scratch `/tmp/voice853/`, removed
- Cleanup result or blocker: `Completed` — server stopped, ticket worktree, branch and scratch removed (after this record)
- Ticket folder: `tickets/done/voice-input-providers-853/`

## Delivery

- UI/UX specification: `ui-ux-spec.md` (`Approved`)
- Runnable UI reference entry point: `/settings?section=extensions` in a checkout of `personal` (start and seeds in the specification)
- Visual-reference directory: `visual-references/` (33 images, VIS-001 to VIS-030)
- Checked in the browser (2026-12-16, headless Chrome, 1440 and 390 px, en and zh-CN): every starting state; download to ready; sharing on, key show and copy, new key, turn off; server save, client and server refusals, key change/remove/undo, another address; retry and check again; language; off and on; Remove dialog; the two-window journey including a wrong key and sharing turned off; the microphone Test; the earlier `voice_*` starting states. After the SR-004 alignment, again, plus: the card with settings closed during a download and after a save; typed input kept across list reads. No page errors.
- User-confirmation reference: Solution Designer run `solution_designer_e7ba4b3261bd4ae495334644d4fb1eb3`, 2026-12-16: "Consistent … it is approved. You can finalize it." (under the founder's standing word)
- Mocked boundaries and known limitations: the specification's "Data, Contract, And Mock Boundaries"; review is on this computer unless a tailnet share is asked for

## Outcome And Handoff

- Completed behavior and evidence: approved design; reference aligned with SR-004 (status reason codes, this computer chosen again, saved key and origin, card polling)
- Remaining product decisions: none. Recorded risk for engineering: its card rule can leave a finished "loading" line (specification, TR-014 and Open Decisions And Risks)
- Next expected action: engineering integrates the result before architecture review and the founder's design review
- Handoff outcome from `get_handoff_rules`: no rule matches a completed design (the only rule is for baseline work)
- Return context when no matching rule applies: result sent to the delegating Solution Designer run `solution_designer_e7ba4b3261bd4ae495334644d4fb1eb3`
