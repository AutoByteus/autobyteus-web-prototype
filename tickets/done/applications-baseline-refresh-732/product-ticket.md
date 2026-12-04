# Product Ticket: applications-baseline-refresh-732 (baseline refresh for autobyteus-732)

## Identity And Scope

- Ticket / request ID: `applications-baseline-refresh-732` (baseline ticket for the design ticket `application-full-mode-exit-732`, package `application-full-mode-exit-732`, autobyteus-732)
- Title: Scoped baseline refresh of the Applications surfaces and the left navigation
- Status: `Completed` (baseline accepted by the Product UI/UX Designer, 2026-12-04; integration below)
- Mode: baseline refresh (Bootstrapper), scoped, requested by the Product UI/UX Designer
- Why (git check, 2026-12-04): the Applications surfaces of the design repository reflect `d74f75a51a` (WEB-BASELINE-REFRESH-013, load-and-look MTX-017/018). Between `d74f75a51a` and `origin/personal@0ce9abfd1c` the source changed the UI files of the surfaces the design ticket will change. Compared file by file (design repo vs `git show 0ce9abfd1c:autobyteus-web/<file>`):
  - differ: `components/applications/{ApplicationIframeHost,ApplicationLaunchSetupPanel,ApplicationShell,ApplicationSurface}.vue`, `components/applications/setup/{ApplicationAgentLaunchProfileEditor,ApplicationExecutionResourceSlotEditor,ApplicationTeamLaunchProfileEditor,ApplicationTeamMemberOverrideItem,ApplicationWorkspaceRootSelector}.vue`, `components/AppLeftPanel.vue`, `components/layout/LeftSidebarStrip.vue`, `composables/useShellPrimaryNavigation.ts`, `stores/applicationStore.ts`, the `applications.ts` catalogs (en, zh-CN);
  - missing: `components/applications/setup/{ApplicationConfigurationFieldInput,ApplicationConfigurationSection}.vue` (the application's own settings section, autobyteus-37/39);
  - identical: `ApplicationCard.vue`, `ApplicationImmersiveControlPanel.vue`, `pages/applications/index.vue`, `pages/applications/[id].vue`, `layouts/default.vue`, `stores/appLayoutStore.ts`, `stores/applicationHostStore.ts`.
  - Source commits in the range include: application configuration vault and web section (autobyteus-37), page isolation, setup header by kind, standalone config (autobyteus-39), an installed application's card has Open (autobyteus-46), the left panel's Runs | Workspaces | Projects views (autobyteus-385).
- In scope: the Applications list (`/applications`), an application's page (`/applications/:id`: setup, agents/teams, the application's settings, entering), full mode (the application's page with the host controls: Details, Configure, Reload, Exit), and the left navigation (docked panel, collapsed strip, narrow drawer) as far as it shows on these routes; en and zh-CN.
- Non-goals: every other surface keeps its pin; Settings → Applications (install/remove) is not in scope; no future-state work.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/applications-baseline-refresh-732` / `design/applications-baseline-refresh-732`
- Accepted design base: `69f0ad18cdfb22ae332ce7c1b6ef3715abcb69a5` (`origin/personal`, fetched 2026-12-04)
- Selected source: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` at `origin/personal@0ce9abfd1cc66d21e7a6daf675b8eed66a8f373a` (read only)
- Established report: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md`
- Runtime isolation: the Bootstrapper's own choice, recorded in its report (port 4733 suggested; the design ticket uses 4732)
- After acceptance: commit, integrate into `personal`, then merge `personal` into `design/application-full-mode-exit-732`.

## Bootstrapper result and acceptance (2026-12-04)

- Result: `Completed`, scoped Refresh of the Applications list, an application's page (every setup kind, the application's own settings), full mode, and the left navigation on these routes; source `origin/personal@0ce9abfd1c` (`origin/personal` later `e46b225c78`, no file of these surfaces in that range). Report: `ui-baseline-report.md` first section; runbook section `applications-baseline-refresh-732`; evidence `evidence/applications-baseline-refresh-732/` (62 states, 59 identical in text, structure and route; pixels within antialiasing).
- Accepted. Checked: the copied UI files are byte-identical to `0ce9abfd1c` (my own re-run of `cmp` against `git show 0ce9abfd1c:` for the 32 `autobyteus-web` files of the audit: all identical); the data boundary (`prototype/applications/applicationsWorld.mjs`: invented applications Atlas Notebook, Tide Planner, Signal Desk, invented agents, settings and values; the earlier fixture name "Brief Studio", a real package name, was replaced; no Lead Radar / Proofline content); the running baseline on :4733 (Applications list, Signal Desk's setup page with the setup grid, full mode with the synthetic page and the round host-controls icon) beside the reproduction screenshots of the source.
- Recorded gap, accepted (not in this design's scope): the docked left panel's run section (L01–L03) stays at its earlier pin (`WorkspaceAgentRunsTreePanel` with "Workspaces | Projects"; the source has `RunSectionPanel` with "Workspaces ⋯"). That panel is shared with every run screen, and the open designs `workspace-tree-vs-chooser` and `flat-run-list-648` change it. The design ticket adds its running row to the primary navigation (identical to the source), so no separate run-section refresh is requested now. Also outside scope: the phone runtime hides Integrations (`useShellPrimaryNavigation.ts`), Settings → Applications.

## Integration record

- Integration: `Completed`. `design/applications-baseline-refresh-732` (`9ccb0ca6`) pushed to `origin/personal` as a fast-forward from `69f0ad18`; the canonical checkout fast-forwarded to the same revision; this record and the move to `tickets/done/` follow the same push. `/applications` opens from the default branch's normal entry.
- Next: `personal` merged into `design/application-full-mode-exit-732`.
- Cleanup: the review server (port 4733) stopped; worktree removed and branch deleted after this record.

## Outcome And Handoff

- Handoff outcome of the request: `Baseline Needed` -> `/ui_baseline_bootstrapper` (sent 2026-12-04); returned `Completed`, accepted.
