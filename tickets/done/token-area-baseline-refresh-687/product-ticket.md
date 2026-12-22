# Product Ticket — token-area-baseline-refresh-687

## Identity And Scope

- Ticket / request ID: `token-area-baseline-refresh-687` (baseline ticket for the design ticket `token-area-687`, Project Task autobyteus-687, package `token-area-per-provider`).
- Title: Scoped baseline refresh of the token, key and limit surfaces to `origin/personal` `c13b29eb61` (first asked for `37759a4616`, then `4f85e08da4`).
- Status: `Completed` (accepted by the Product UI/UX Designer 2026-12-22)
- Why (git and file check, 2026-12-21): the design repository's copies differ from the source at `37759a4616` in UI code on every surface the design ticket changes. Engineering shipped the Key Vault (autobyteus-779) and the automatic-switch notice (autobyteus-771) on 2026-12-20, after the design repository's last refresh.
  - Settings → Key Vault: all of `components/settings/vault/*` differ (source adds loading, retry and "checking" states for the page, Sharing and Others; the "choice removed" text; store moved to `stores/keyVaultStore.ts`).
  - Conversation, failed-turn card: `TurnFailureSegment.vue`, `TurnFailureRouterLine.vue` (different structure of the router line), `TurnFailureSwitchPicker.vue`, `turnFailure.ts` messages; the source has the automatic-switch notice (`segments/runtimeSwitchNotice.ts`, `SystemTaskNotificationSegment.vue`, `turnFailure.switchNotice.*`) that the design repository lacks.
  - Settings → Model Routing: `ModelRoutingManager.vue` (switch and "not configured" logic, Decisions filters), `ModelRoutingDecisions.vue`, `ModelRoutingSetup.vue`, `ModelRoutingStatusStrip.vue`, `modelRoutingPresentation.ts`, `AgentRuntimesNowSection.vue` (legend condition); `ModelRoutingRequestRow.vue` is new in the source. `AvailableAgentRuntimeRow.vue` is identical.
  - Token tab: `TokenUsageMeterPanel.vue` (runtime shown by its name, usage reports hidden at 0), `tokenUsageFormatting.ts` (numbers in the app language), `TeamTokenUsageSummary.vue`.
  - Settings → Token Statistics: `TokenUsageStatistics.vue`, `token-usage/*` and `token-usage/analytics/*` (runtime names, usage reports hidden at 0, controls).
  - Shared: `components/settings/styles/settingsStyles.ts` moved and grew.
  - Added 2026-12-21 (the Solution Designer put the Agent Runtimes key line in scope): Settings → Agent Runtimes, `AgentRuntimeRow.vue` (102 lines differ), `AgentRuntimesManager.vue`, `agentRuntimesPresentation.ts`, `useAgentRuntimes.ts`, messages.
- Scope decision 2026-12-22: Agent Runtimes is dropped again. It was refreshed to `37759a4616` by `agent-runtimes-baseline-refresh-498`, and the approved `runtime-account-choice-888` and `runtime-accounts-redesign-498` now define the page. Its DeepSeek Harness key line, with the reasons for having no key, is still there.
- Scope decision 2026-12-22, later: the user told the Bootstrapper to use the latest app version, and autobyteus-498 shipped in it. Agent Runtimes is in scope again, at the app's version, with the DeepSeek Harness key line; the failed-turn card is the app's own. The app wins over `runtime-accounts-redesign-498` where they differ (this replaces the two decisions around this line).
- Failed-turn card (replaced): the account line, the signed-out state and "Open Agent Runtimes" (`runtime-accounts-redesign-498`) are accepted design-only parts and stay, on top of the source's card.
- In scope: six surfaces (Key Vault, failed-turn card and switch notice, Model Routing, Token tab, Token Statistics, Agent Runtimes) and what they need to render, desktop and 390 px width, en and zh-CN.
- Non-goals: every other surface.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/token-area-baseline-refresh-687`, `design/token-area-baseline-refresh-687`
- Accepted design base: `3c327d02979dc18a8d489e728a86470f076d5a40` (`origin/personal`, merged 2026-12-22 in `2c672507`; opened from `44d4652f`)
- Source (read only): `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` at `c13b29eb617d9d84b4ce1055cae7c0ab52afbe7f` (`origin/personal`, 2026-12-22, version 1.5.20-beta.8). Moved from `37759a4616` and `4f85e08da4`: `git diff` is empty for Key Vault, Model Routing, Token tab and Token Statistics; the failed-turn card and Agent Runtimes changed with autobyteus-498. The checkout on disk was at `13c0022855` when this was written, without 498: read the files from the pinned commit
- Baseline report: `ui-baseline-report.md` (new section expected at the top)
- Dev port: 4687 (design ticket will use 4688)
- Product acceptance (2026-12-22): accepted. Checked: every component of the six surfaces is identical to the pin (own comparison with `git show`); the example data is invented (searched the new and changed fixtures for real names, addresses, keys and paths); the six surfaces looked at in the browser at 1440 px, the failed-turn card also in zh-CN. The Bootstrapper's 1,835 comparisons were not repeated.
- Accepted gaps: the Token tab with an Org member open was checked in the copy only (same component as an agent's); a page error from chat to Settings that was there before; type errors.
- App text to report to Engineering: zh-CN "LLM" is translated as 法学硕士 ("Master of Laws") in `settings.generated.ts`, `ProviderAPIKeyManager.llm_models` and `TokenUsageStatistics.llm_model`. The second is a heading of Token Statistics and is corrected in the design ticket.
- Integration: `Completed`, fast-forward to `personal`. Cleanup: worktree and branch removed after integration.
