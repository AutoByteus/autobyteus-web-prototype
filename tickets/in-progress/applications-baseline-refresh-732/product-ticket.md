# Product Ticket: applications-baseline-refresh-732 (baseline refresh for autobyteus-732)

## Identity And Scope

- Ticket / request ID: `applications-baseline-refresh-732` (baseline ticket for the design ticket `application-full-mode-exit-732`, package `application-full-mode-exit-732`, autobyteus-732)
- Title: Scoped baseline refresh of the Applications surfaces and the left navigation
- Status: `Baseline Needed`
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

## Outcome And Handoff

- Next expected action: the Bootstrapper returns `Completed` or `Blocked`; the Product UI/UX Designer reviews and accepts.
- Handoff outcome: `Baseline Needed` -> `/ui_baseline_bootstrapper`
