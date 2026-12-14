# Product Ticket: run-section-baseline-refresh-775 (baseline refresh for autobyteus-775)

## Identity And Scope

- Ticket / request ID: `run-section-baseline-refresh-775`. Baseline ticket for the design ticket `runs-side-panel-775` (package `runs-side-panel-775`, autobyteus-775).
- Title: Scoped baseline refresh of the left panel's run section (known gap L01–L03).
- Status: `Completed` (accepted 2026-12-14)
- Mode: baseline refresh (Bootstrapper), scoped, requested by the Product UI/UX Designer.
- Why (verified gap, 2026-12-14): the baseline report records the docked left panel's run section as kept at an older pin (known gap L01–L03, section "Run section kept at its pin"). A git check of design base `82677150` against source `origin/personal@2102e534b9` confirms it:
  - Missing in the design: `components/runList/` (RunListPanel, RunListRow, RunListRowActions, RunListFold, runListSectionContracts), `components/workspace/history/` RunSectionPanel, RunSectionHeader, RunDefinitionGroups, ProjectHistorySection, AgentOrgRunMemberTree, WorkspaceDelegatedRunRow, `stores/runSectionModeStore.ts`, `composables/runHistory/orgTreeSelection.ts`, `useRouteSelectedAgentOrg.ts`.
  - Differing: AgentRunTaskRows, DelegatedStopButton, ProjectsRunsTree, TaskWorkerTaskSummary, TeamAggregateStatusDot, WorkspaceAgentOrgHistoryCollection, WorkspaceHierarchyBranches, WorkspaceHistoryWorkspaceSection, WorkspaceStableExecutionRow, WorkspaceTeamExecutionTree, workspaceHistorySectionContracts, workspaceHistoryTeamBranchStatus, `composables/runHistory/useRunHistorySectionLoad.ts`, `stores/runHistoryStore.ts`; `AppLeftPanel.vue` mounts `WorkspaceAgentRunsTreePanel` instead of `RunSectionPanel`; `LeftSidebarStrip.vue` names its run entry from `projectsTreeStore` instead of `runSectionModeStore`.
  - Equal: `utils/layout/responsiveLayoutPolicy.ts`, `composables/useLeftPanel.ts`. The rest of `AppLeftPanel.vue`, the strip and `layouts/default.vue` differ only in comments or in code that does not show on desktop.
- In scope: the docked left panel's run section on desktop: header (view name + `⋯` View menu with Runs / Workspaces / Projects), each of the three views with populated rows (agent, team, org, delegated runs nested, Draft/running/error/idle states), the folds and row actions, empty states; the strip's run entry name; en and zh-CN samples.
- Non-goals: every other surface keeps its pin; no future-state work; the phone.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`).
- Ticket worktree: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/run-section-baseline-refresh-775`.
- Branch: `design/run-section-baseline-refresh-775`.
- Accepted design base: `82677150` (`origin/personal`, fetched 2026-12-14).
- Selected source: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` at `origin/personal@2102e534b9` (read only).
- Established report: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md`.
- Runtime isolation: the Bootstrapper chooses its own port and records it (4775 suggested; the design ticket uses 3775).
- After acceptance: commit, integrate into `personal`, then merge `personal` into `design/runs-side-panel-775`.

## Outcome And Handoff

- Handoff outcome of the request: `Baseline Needed` → `/ui_baseline_bootstrapper` (sent 2026-12-14).
- Bootstrapper result: `Completed` (run `ui_baseline_bootstrapper_34ba17bd5a134e868789d9c8906113c2`). Report: the new top section of `ui-baseline-report.md`. Evidence: `evidence/run-section-baseline-refresh-775/`.

## Acceptance Review (Product UI/UX Designer, 2026-12-14)

- **Source and revision:** `autobyteus-web` at `origin/personal@2102e534b9`, explicit.
- **Copied UI code:** I re-checked all 108 files listed in `copied-files-audit.txt` with `cmp` against `git show 2102e534b9:autobyteus-web/<file>`. 107 are byte-identical. The 108th, `prototype/run-section/sourceRunHistorySectionLoad.ts`, is a design-only stand-in that the audit lists as copied; it has no source counterpart and is simulation, not UI.
- **Data origin:** `prototype/run-section/runSectionWorld.mjs` is invented. It contains the existing synthetic agents, team, org and folders, new runs `rs-*` with invented summaries and ages, and a generated SVG avatar. There is no captured response and no real content.
- **Parity:** 45 cases. UI text is identical in every case. No pixel differs by more than 40 (of 255). I looked at R03 (the View menu open) and R09 (the Runs view with every row kind) side by side: they match.
- **Reconciliation:** workspace-tree-vs-chooser has shipped in the source and is now the baseline. The 732 design bits are replaced by the source's autobyteus-732 version. flat-run-list-648 is unaffected (its own branch).
- **Known gaps:** none in scope. Closes "Run section kept at its pin" (L01–L03).
- **Result:** accepted. Integrated into `personal` (below), then merged into `design/runs-side-panel-775`.

## Integration

- Baseline commit `2433cfe1` on `design/run-section-baseline-refresh-775`, pushed to `origin/personal` as a fast-forward from `82677150`. Canonical `personal` fast-forwarded to `2433cfe1`.
- Default-entry check: from the canonical checkout (port 3801, stopped afterwards), `/workspace` shows the run section titled "Workspaces" with its View menu (`run-section-view-menu`). No page errors.
- Integration: `Completed`. Cleanup: worktree removed and branch deleted after this record. The Bootstrapper reported its servers stopped; its scripts are in `~/.cache/ui-baseline/run-section-775` (disposable).
