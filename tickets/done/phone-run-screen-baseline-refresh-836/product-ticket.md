# Product Ticket: phone-run-screen-baseline-refresh-836 (baseline refresh for autobyteus-836)

## Identity And Scope

- Ticket / request ID: `phone-run-screen-baseline-refresh-836` (baseline ticket for the design ticket `phone-fold-composer-836`, package `phone-fold-composer-836`, autobyteus-836)
- Title: Scoped baseline refresh of the phone run screen (conversation and message box) and the phone Switch model rows
- Status: `Completed` (baseline accepted and integrated 2026-12-14)
- Mode: baseline refresh (Bootstrapper), scoped, requested by the Product UI/UX Designer
- Why (git check 2026-12-14, design base `82677150` against source `origin/personal@b8485fcf1b`): the in-scope UI files changed since their pins (phone `f7b4d68711`; failed-turn card and Switch model form `631ac539d6`).
  - `components/workspace/agent/AgentConversationFeed.vue` (159 lines) and `AgentEventMonitor.vue` (57): the feed's earlier-history and "back to latest" control (`earlier.*` instead of the design's `browse.*`), pending messages, the user avatar, the composer area's notices (`MessageNotDeliveredNotice`), the application-owned notice.
  - `components/mobile/runScreen/MobileRunTargetView.vue` (34): the iPad split (no back arrow), the displayed status (Error after a failed turn), the recovery and not-reachable notices.
  - `components/agentInput/AgentUserInputTextArea.vue`: the stop button's "stopping" state; the phone's 16 px composer font (`--composer-font-size`).
  - `components/agentInput/ContextFilePathInputArea.vue`: icons.
  - `components/conversation/TurnFailureSwitchPicker.vue` (92) and `components/mobile/newRun/MobileRuntimeModelRows.vue` (39), `MobileChoiceSheet.vue`: the phone form now uses the shared Runtime/Model rows with the "Suggested" help.
  - `components/conversation/*` (messages, tool cards, segments, failure segment, markdown renderer) as the phone conversation shows them.
- In scope: `/mobile`'s run screen at phone width (header, conversation feed with its messages, tool cards, links, file chips, the earlier-history and back-to-latest controls, the failed turn's card with its Switch model form, the message box with its Context Files row, skill chips, text field, send / stop / stopping and voice input) and New run's Runtime and Model rows; en and zh-CN.
- Non-goals: every other surface keeps its pin; the desktop keeps its pin except where the same shared component now renders the source's version; no future-state work.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/phone-run-screen-baseline-refresh-836` / `design/phone-run-screen-baseline-refresh-836`
- Accepted design base: `826771508d75a322acc9aa68b9f9826b71337909` (`origin/personal`, fetched 2026-12-14)
- Selected source: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` at `origin/personal@b8485fcf1b` (read only; the Software Engineering ticket's base)
- Established report: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md`
- Runtime isolation: the Bootstrapper's own choice, recorded in its report (port 4836 suggested; the design ticket uses 3836)
- After acceptance: commit, integrate into `personal`, then merge `personal` into `design/phone-fold-composer-836`.

## Outcome And Handoff

- Handoff outcome of the request: `Baseline Needed` -> `/ui_baseline_bootstrapper` (sent 2026-12-14).

## Bootstrapper result and acceptance (2026-12-14)

- Result: `Completed`, scoped Refresh; source `origin/personal@b8485fcf1bd67ed3160addd48419ec5e629d9bc2`. Report: `ui-baseline-report.md` first section; evidence `evidence/phone-run-screen-baseline-refresh-836/` (PR-01…PR-10, `copied-files-audit.txt`).
- Accepted by the Product UI/UX Designer, 2026-12-14. What I checked:
  - **Copied files:** `cmp` against `git show b8485fcf1b:autobyteus-web/<file>` for AgentConversationFeed, AgentUserInputTextArea, ContextFilePathInputArea, TurnFailureSwitchPicker, TurnFailureSegment, MobileRuntimeModelRows, MobileRunTargetView and `phone-conversation.css`: all identical; the audit lists 85 identical copies and the hand merges.
  - **Data boundary:** the new fixtures (`prototype/mobile-runs/earlierHistoryFixture.ts`, `phoneRunSimulation.ts`, `services/agentStreaming/earlierHistory.ts` stand-in) hold invented turns and scripted outcomes only; no copied content.
  - **Screens:** at 412×915 (touch, Chrome for Testing) I opened the failed run's card and its Switch model form (Runtime, Model with "Suggested", Thinking, Reasoning Effort, Fast mode, Cancel / Switch and continue) and the long Daily Assistant conversation with the message box ("Context Files (0) (drag, paste, or upload) +", the placeholder and the send button). They match the founder's phone screenshot of the product (his is at a larger Text size).
- Recorded gaps, accepted: voice input is not offered by the phone source; the application-owned notice is not passed to the phone run screen; the run list and other phone views keep their pins; desktop shared components were load-checked only.

## Integration (2026-12-14)

- Committed `6924574e`; `personal` had advanced to `f4ac9961` (runs-side-panel-775 and run-section-baseline-refresh-775), merged as `d59e3d79`. Conflicts: `ui-baseline-report.md` (both added a first section: this refresh's section first, then 775's) and `localization/messages/{en,zh-CN}/workspace.ts` (both added keys: both kept). Rechecked after the merge: the phone failed-turn Switch model form and the long conversation are pixel-identical to the pre-merge captures; the desktop workspace loads without page errors.
- Pushed to `origin/personal` as a fast-forward; the canonical checkout fast-forwarded. Integration: `Completed`. Ticket moved to `tickets/done/`. Cleanup: worktree and branch removed after this record.
