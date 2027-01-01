# Product Ticket: phone-run-screen-baseline-refresh-836-2 (baseline refresh for autobyteus-836, second part)

## Identity And Scope

- Ticket / request ID: `phone-run-screen-baseline-refresh-836-2` (baseline ticket for the design ticket `phone-fold-composer-836`, package `phone-fold-composer-836`, autobyteus-836)
- Title: Scoped baseline refresh of the phone's run screen to `ab1bd81e79`
- Status: `Completed`
- Mode: baseline refresh (Bootstrapper), scoped
- Why: the Solution Designer asked for it on 2027-01-01 (`product-design-request-2.md`: "Refresh the run screen first"). Git check, design `63fa11ca` against the source: the visible differences are
  - the message box: 44 px microphone and Send, paddings, the microphone's place (autobyteus-848), files dropped on the text;
  - agents' request cards (`components/conversation/userAction/`, autobyteus-1047 as built) in place of the design's own ones;
  - the delegation launch card under a tool card (autobyteus-771), tool, error and failed-turn cards, the markdown renderer;
  - the feed (touch handling, keeping the reader's place, going to an open request);
  - the run screen's header (waiting mark, the details of a call).
- In scope: `/mobile`'s run screen at phone width, en and zh-CN.
- Non-goals: every other surface keeps its pin; no future-state work.
- Withdrawn by the founder on 2027-01-01, so back to the source here: December's setting rows (UC-006) and the keyboard setting on every `/mobile` screen. The fold itself stays.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/phone-run-screen-baseline-refresh-836-2` / `design/phone-run-screen-baseline-refresh-836-2`
- Accepted design base: `63fa11ca` (`origin/personal`, fetched 2027-01-01)
- Selected source: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` at `origin/personal@ab1bd81e79` (read only, through git)
- Established report: `ui-baseline-report.md` at the repository root
- After acceptance: commit, integrate into `personal`, then the design ticket's branch starts from it.

## Acceptance And Integration

- 2027-01-01: candidate returned by `/ui_baseline_bootstrapper`; accepted. Checked: run-screen files byte-identical to `ab1bd81e79` apart from the fold and the repository's earlier accepted designs; sample data invented; `origin/personal@f0201224` merged; the merged result opened at 390 px in en and zh-CN (chat, delegation card, sign-in request, questions, failed turn) without page errors; the viewport setting and the setting rows of December are back to the source.
- Noted product behaviors, copied as they are and out of scope: a failed answer's notice is squeezed beside a review card's two buttons; the last line is covered when the box grows.
- Integrated into `personal` by fast-forward; worktree and branch removed afterwards.
