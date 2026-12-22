# Product Ticket — token-area-baseline-refresh-687

## Identity And Scope

- Ticket / request ID: `token-area-baseline-refresh-687` (baseline ticket for the design ticket `token-area-687`, Project Task autobyteus-687, package `token-area-per-provider`).
- Title: Scoped baseline refresh of the token, key and limit surfaces to `origin/personal` `4f85e08da4` (first asked for `37759a4616`).
- Status: `Baseline Needed`
- Why (git and file check, 2026-12-21): the design repository's copies differ from the source at `37759a4616` in UI code on every surface the design ticket changes. Engineering shipped the Key Vault (autobyteus-779) and the automatic-switch notice (autobyteus-771) on 2026-12-20, after the design repository's last refresh.
  - Settings → Key Vault: all of `components/settings/vault/*` differ (source adds loading, retry and "checking" states for the page, Sharing and Others; the "choice removed" text; store moved to `stores/keyVaultStore.ts`).
  - Conversation, failed-turn card: `TurnFailureSegment.vue`, `TurnFailureRouterLine.vue` (different structure of the router line), `TurnFailureSwitchPicker.vue`, `turnFailure.ts` messages; the source has the automatic-switch notice (`segments/runtimeSwitchNotice.ts`, `SystemTaskNotificationSegment.vue`, `turnFailure.switchNotice.*`) that the design repository lacks.
  - Settings → Model Routing: `ModelRoutingManager.vue` (switch and "not configured" logic, Decisions filters), `ModelRoutingDecisions.vue`, `ModelRoutingSetup.vue`, `ModelRoutingStatusStrip.vue`, `modelRoutingPresentation.ts`, `AgentRuntimesNowSection.vue` (legend condition); `ModelRoutingRequestRow.vue` is new in the source. `AvailableAgentRuntimeRow.vue` is identical.
  - Token tab: `TokenUsageMeterPanel.vue` (runtime shown by its name, usage reports hidden at 0), `tokenUsageFormatting.ts` (numbers in the app language), `TeamTokenUsageSummary.vue`.
  - Settings → Token Statistics: `TokenUsageStatistics.vue`, `token-usage/*` and `token-usage/analytics/*` (runtime names, usage reports hidden at 0, controls).
  - Shared: `components/settings/styles/settingsStyles.ts` moved and grew.
  - Added 2026-12-21 (the Solution Designer put the Agent Runtimes key line in scope): Settings → Agent Runtimes, `AgentRuntimeRow.vue` (102 lines differ), `AgentRuntimesManager.vue`, `agentRuntimesPresentation.ts`, `useAgentRuntimes.ts`, messages.
- Scope decision 2026-12-22: Agent Runtimes is dropped again. It was refreshed to `37759a4616` by `agent-runtimes-baseline-refresh-498`, and the approved `runtime-account-choice-888` and `runtime-accounts-redesign-498` now define the page. Its DeepSeek Harness key line, with the reasons for having no key, is still there.
- Failed-turn card: the account line, the signed-out state and "Open Agent Runtimes" (`runtime-accounts-redesign-498`) are accepted design-only parts and stay, on top of the source's card.
- In scope: the first five surfaces (Key Vault, failed-turn card and switch notice, Model Routing, Token tab, Token Statistics) and what they need to render, desktop and 390 px width, en and zh-CN.
- Non-goals: every other surface.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/token-area-baseline-refresh-687`, `design/token-area-baseline-refresh-687`
- Accepted design base: `3c327d02979dc18a8d489e728a86470f076d5a40` (`origin/personal`, merged 2026-12-22 in `2c672507`; opened from `44d4652f`)
- Source (read only): `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` at `4f85e08da475de3d765b5894724c8c153cf6488f` (`origin/personal`, 2026-12-22, version 1.5.20-beta.7). Moved from `37759a4616`: `git diff` between the two is empty for the components and messages of the five surfaces
- Baseline report: `ui-baseline-report.md` (new section expected at the top)
- Dev port: 4687 (design ticket will use 4688)
- Product acceptance: pending
- Integration: pending. Cleanup: pending.
