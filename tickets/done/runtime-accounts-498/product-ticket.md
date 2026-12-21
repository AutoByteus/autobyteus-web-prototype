# Product Ticket — runtime-accounts-498

## Identity And Scope

- Ticket / request ID: `runtime-accounts-498` (Project Task autobyteus-498; package `runtime-accounts-498`, SR-003)
- Title: Several accounts per runtime, with a manual switch, in Settings → Agent Runtimes
- Mode: Product Experience Design (existing surface: Settings → Agent Runtimes, Account cell; the failed-turn card)
- Status: `Completed` (approved by the Solution Designer, 2026-12-21)
- Requested by: Solution Designer (run `solution_designer_42db1c23a3f14128a67a190e941600f6`), for the founder, 2026-12-21
- Approval: the Solution Designer checks the design against the requirements and approves it (founder's standing rule)
- Inputs: `/Users/normy/autobyteus_org/autobyteus-worktrees/runtime-accounts-498/tickets/in-progress/runtime-accounts-498/`
  (`product-design-request.md`, `requirements-doc.md`, `design-spec.md`, `investigation-notes.md`)
- In scope: UC-001 to UC-010, REQ-001 to REQ-011 as they show on the page; en and zh-CN; desktop and 390 px

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/runtime-accounts-498`, `design/runtime-accounts-498`
- Accepted design base: `44d4652f3d6ea0dea658189d3c614a6f0b84f5fb` (`origin/personal`, 2026-12-21)
- Source (read only): `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` at `37759a4616`
- Baseline: Settings → Agent Runtimes at `37759a4616` (scoped refresh `agent-runtimes-baseline-refresh-498`, accepted and
  integrated 2026-12-21, `personal` @ `fd31e984`; this ticket is based on it). The failed-turn card's usage-limit state
  matches the source in structure and text (its router line keeps its pin; outside this change).
- Dev port: 4598 (process started by this ticket only)

## History

- 2026-12-21: opened; worktree created; scoped baseline refresh requested, accepted and integrated; ticket moved to `fd31e984`.
- 2026-12-21: design built in the reference (account list, sign-in step, switch note, card naming); every state walked at
  1440 and 390 px in en and zh-CN; visual review fixes (narrow Remove placement, zh sentence join, shorter label error,
  focus in the remove confirmation); `ui-ux-spec.md` and VIS-001–VIS-026 written; sent for review.
- 2026-12-21: approved by the Solution Designer at `b6a6b11b` (answers: relayed node keeps today's row; Default fixed;
  status-only window without Add and sign-in steps). Spec finalized; ticket moved to `tickets/done/`; integrated into `personal`.
