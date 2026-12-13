# Product Ticket: computers-baseline-refresh-808 (baseline refresh for autobyteus-808)

## Identity And Scope

- Ticket / request ID: `computers-baseline-refresh-808` (baseline ticket for the design ticket `shared-folders-808`, package `autobyteus-808-share-any-folder`, autobyteus-808)
- Title: Scoped baseline refresh of the workspace's Computers tab
- Status: `Completed` (baseline accepted by the Product UI/UX Designer, 2026-12-12; integration below)
- Mode: baseline refresh (Bootstrapper), scoped, requested by the Product UI/UX Designer
- Why (check 2026-12-12): the design repository has no Computers tab. Its right panel still has the older `vnc` tab (`components/workspace/tools/VncHostTile.vue`, `VncViewer.vue`); the source at `origin/personal@a8d348cd22` has the `computers` tab (`components/workspace/tools/ComputersPanel.vue`, `DesktopTile.vue`, `composables/useRunComputers.ts`, `useNodeDesktopAvailability.ts`, `useComputerFocus.ts`; autobyteus-739/770). The design ticket adds a link to this tab.
- In scope: the Computers tab of the workspace's right panel (its tab-strip entry and the panel: a computer starting, a computer ready with its desktop tile, the node desktop tile, checking, empty, the two error rows), and, by a scope extension the same day (the founder moved the Shared folders list into the Computer Engine, DEC-015), Settings → Extensions' Computer Engine card in every state with the shared card changes; en and zh-CN.
- Non-goals: every other surface keeps its pin; no future-state work.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/computers-baseline-refresh-808` / `design/computers-baseline-refresh-808`
- Accepted design base: `55340628976cf710a191a78fef531cab5841ef0e` (`origin/personal`, fetched 2026-12-12)
- Selected source: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` at `origin/personal@a8d348cd22fc932225b11786ef79da0436d18fee` (read only)
- Established report: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md`
- Runtime isolation: the Bootstrapper's own choice, recorded in its report (port 4809 suggested; the design ticket uses 3808)
- After acceptance: commit, integrate into `personal`, then merge `personal` into `design/shared-folders-808`.

## Outcome And Handoff

- Handoff outcome of the request: `Baseline Needed` -> `/ui_baseline_bootstrapper` (sent 2026-12-12).

## Bootstrapper result and acceptance (2026-12-12)

- Result: `Completed`, scoped Refresh of the Computers tab and the Computer Engine card; source `origin/personal@a8d348cd22`, the engine's page from `autobyteus-extensions@ac4ed3d`. Report: `ui-baseline-report.md` first section; runbook section `computers-baseline-refresh-808`; starting states `prototype-scenarios.md` (`autobyteus.prototype.computers`, `autobyteus.prototype.computerEngine`); evidence `evidence/computers-baseline-refresh-808/` (C01–C17, E01–E14: identical UI text, 0 px against the source).
- Accepted. What I checked:
  - **Copied files:** I re-ran `cmp` against `git show a8d348cd22:autobyteus-web/<file>` for the 25 copied files (Computers tab, phone session files, ExtensionsManager, ExtensionCard, extensionsQueries, types/extensions, extensions catalogs en/zh-CN). All identical. The engine page `prototype/extensions/pages/computer-engine/index.html` is identical to `autobyteus-extensions@ac4ed3d:computer-engine/ui/index.html` (the extension's own UI, not content).
  - **Data boundary:** `prototype/computers/computersWorld.mjs` uses invented computer IDs (`cmp_7f3a91c2d4` …) and a drawn picture. The engine's records and log lines and the `downloads.example.com` addresses are invented. No real stream, VM or download.
  - **Screens:** I looked at the Computers tab (checking) and the engine card (installed, off, stopped) beside the source captures.
- Recorded gaps, accepted (outside this design's scope):
  - the create_computer card's "Open computer" button;
  - the phone menu's "VNC Viewer" label;
  - the standalone-run Messages tab and held tab pick (565/685);
  - the left tree's load error in the `workspace_agent_*` states (use `populated`);
  - two legacy scripts that name the old tab.
