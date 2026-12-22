# Product Ticket — model-routing-baseline-refresh-314

## Identity And Scope

- Ticket / request ID: `model-routing-baseline-refresh-314` (baseline ticket for the design ticket `model-routing-telemetry-314`, Project Task autobyteus-314).
- Title: Scoped baseline refresh of Settings → Model Routing to `d3474a7b99`.
- Status: `Completed` (accepted by the Product UI/UX Designer 2026-12-16)
- Why: the design repo's Model Routing page is the approved design of `delegated-runtime-model-routing` (source pin `d74f75a51a`). The source at `d3474a7b99` has since shipped and changed it: 16 commits touch `components/settings/model-routing/` and `modelRoutingSettings.ts`; 8 of its `.vue` files and both message files differ, and `modelRouterLaunchControls.ts`, `modelRoutingNames.ts` are new (git check 2026-12-16). Shipped versions win (shared principles § 2, refresh).
- In scope: Settings → Model Routing (all four tabs, status strip, switch, Auto-approve row), desktop and narrow width, en and zh-CN.
- Non-goals: every other surface.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/model-routing-baseline-refresh-314`, `design/model-routing-baseline-refresh-314`
- Accepted design base: `e068727ad3954ee88df4646f23f31d74098ec106` (`origin/personal`, 2026-12-16)
- Source: `/Users/normy/autobyteus_org/autobyteus-worktrees/model-router-outcome-feedback/autobyteus-web` at `d3474a7b99` (= `origin/personal` base of autobyteus-314; read only)
- Baseline report: `ui-baseline-report.md` (new section expected at the top)
- Product acceptance (2026-12-16): accepted. Checked: 18 copied files byte-identical (audit `evidence/model-routing-baseline-refresh-314/copied-files-audit.txt`); `prototype/model-routing/modelRoutingWorld.mjs` invented data, no backend; Task titles come from `prototype/task-keys/taskKeysFixture.ts`, whose header records them as invented (task-keys-and-dependencies, 2026-10-11), so origin is documented; the page looked at in the browser (Decisions, Overview, Runtimes, Configuration with the blocked problem, 1440 px). Known gaps accepted: (1) ≤1 px drawing offset in the 390 px model-menu sheet, DOM and geometry identical, byte-identical ChatModelMenu.vue, not visible; (2) Talk to the router / Open run compared by route only.
- Integration: `Completed` — pushed to `personal` (fast-forward), canonical checkout fast-forwarded. Cleanup: worktree and branch removed after integration.
