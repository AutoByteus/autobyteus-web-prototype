# Product Ticket

## Identity And Scope

- Ticket / request ID: `voice-input-providers-853` (engineering package `voice-input-transcription-853`, task autobyteus-853)
- Title: Voice Input's settings page with transcription providers
- Status: `Awaiting User Review` (revision 3: the founder's direction, one provider setting)
- Related requirements revision: SR-006; data contract at `181f3e1c17`
- IDs: UC-001, UC-003, UC-004, UC-005, UC-009, UC-012, UC-013, UC-014; REQ-002, REQ-004, REQ-005, REQ-011, REQ-012, REQ-018, REQ-019; AC-002, AC-005, AC-006, AC-007, AC-010, AC-011, AC-018
- Critical journey: the Mac allows other computers; the Docker node uses it by address and key.
- In scope: Voice Input's page (every state, en and zh-CN); card description; Remove text; the card, panel and note rules around the page.
- Non-goals: phone app, composer layout, desktop recording, presets, implementation, release.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Design ticket worktree: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/voice-input-providers-853` (recreated for revision 3)
- Design ticket branch: `design/voice-input-providers-853` (reopened for revision 3 on `d4cbe723`)
- Source: `AutoByteus/autobyteus-workspace` `autobyteus-web`; page from `AutoByteus/autobyteus-extensions` `voice-input`
- Pinned source revision: `253308e508` (touched UI files unchanged since `b54f904a43`)
- Accepted baseline revision: `a0e25b9d`; revision 3 is based on `d4cbe723` (`origin/personal`, revision 2)
- Baseline report: `ui-baseline-report.md` (repository root); no refresh needed for this surface
- Design revision for this ticket: revision 1 `eaeb08f82fd6441e47a536b890cd4d0e9535e441`; revision 2 `4a890602`; revision 3 is the head of the ticket branch
- Opens from the default branch after integration: revision 2 `Completed`; revision 3 pending
- Integration target and result: `origin/personal`; revision 2 `Completed` (`d4cbe723`), revision 3 pending
- Runtime isolation record: this worktree's checks on `127.0.0.1:3854` (stopped after checking); scratch `/tmp/voice853r3/`; the review share `127.0.0.1:3853` from the detached checkout `autobyteus-web-design-worktrees/voice-input-review` (Serve entry 8450)
- Cleanup result or blocker: pending
- Ticket folder: `tickets/in-progress/voice-input-providers-853/`

## Delivery

- UI/UX specification: `ui-ux-spec.md` (revision 3, `Ready for User Review`)
- Runnable UI reference entry point: `/settings?section=extensions` in a checkout of `personal` (start and seeds in the specification)
- Visual-reference directory: `review-captures/` until revision 3 is approved
- Checked in the browser (2026-12-16, headless Chrome, 1440 and 390 px, en and zh-CN): every starting state; download to ready; sharing on, key show and copy, new key, turn off; server save, client and server refusals, key change/remove/undo, another address; retry and check again; language; off and on; Remove dialog; the two-window journey including a wrong key and sharing turned off; the microphone Test; the earlier `voice_*` starting states. After the SR-004 alignment, again, plus: the card with settings closed during a download and after a save; typed input kept across list reads. No page errors.
- User-confirmation reference: Solution Designer run `solution_designer_e7ba4b3261bd4ae495334644d4fb1eb3`, 2026-12-16: "Consistent … it is approved. You can finalize it." (under the founder's standing word). Revision 2, same run, 2026-12-16: "Consistent … so it is approved."
- Revision 2 checked (2026-12-16): every starting state en and zh-CN, settings open and closed (pill, card line and page word agree); download and loading over time; docker and linux-box windows; server stopped with Try again and off/on; sharing, key, server form, refusals, language. No page errors. Also fixed: the linux-box window of revision 1's reference answered as docker.
- Revision 3 checked (2026-12-16): every starting state; choose, download, share, switch provider and back, save with a refused and a right key; docker and linux-box windows; off and on for each provider; Try again; en and zh-CN; 390 px without sideways scrolling. No page errors.
- Mocked boundaries and known limitations: the specification's "Data, Contract, And Mock Boundaries"; review is on this computer unless a tailnet share is asked for

## Outcome And Handoff

- Completed behavior and evidence: revision 3 built and checked (specification, "Changes From Revision 2"); awaiting approval
- Remaining product decisions: none
- Next expected action: the Solution Designer checks revision 3; on "consistent", finalize and integrate
- Handoff outcome from `get_handoff_rules`: no rule matches a review request
- Return context when no matching rule applies: revision 3 is sent to the delegating Solution Designer run `solution_designer_e7ba4b3261bd4ae495334644d4fb1eb3`
