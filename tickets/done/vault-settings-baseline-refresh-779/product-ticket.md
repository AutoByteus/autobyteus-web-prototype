# Product Ticket — vault-settings-baseline-refresh-779

## Identity And Scope

- Ticket / request ID: `vault-settings-baseline-refresh-779` (baseline ticket for the design ticket `vault-settings-779`, Project Task autobyteus-779).
- Title: Scoped baseline refresh of three Settings surfaces to `84956db129`.
- Status: `Completed` (accepted by the Product UI/UX Designer 2026-12-19)
- Why (git and file check, 2026-12-19): the design repository's copies differ from the source in UI code.
  - Settings → Agent Runtimes: `AgentRuntimeRow.vue`, `AgentRuntimesManager.vue`, `agentRuntimesPresentation.ts`, `useAgentRuntimes.ts`, `types/agentRuntimes.ts` and both message files. New in the source: the node installs runtimes itself, "Use previous version", skipped versions, "API key set / not set" (DeepSeek Harness), "Computers tab" wording (commits `0aa8dca914`, `cd982944b9`, `e180c02607`, `d5566977b4`).
  - Settings → API Keys: `QwenSetupForm.vue`, `CustomProviderDetailsCard.vue`, `CustomProviderEditor.vue`, `useProviderApiKeySectionRuntime.ts`, `llmProviderConfig.ts`.
  - Settings → Server Settings → Basics: `ServerSettingsEndpointCards.vue`; the web-search card itself is identical.
- In scope: those three surfaces, desktop and 390 px width, en and zh-CN.
- Non-goals: every other surface, and the failed-turn card (its visible structure and texts already match the source).

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/vault-settings-baseline-refresh-779`, `design/vault-settings-baseline-refresh-779`
- Accepted design base: `f23bac8dfd79dbdc8d02092c071937b899f3fd40` (`origin/personal`, 2026-12-19)
- Source (read only): `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-779-vault-provider-discussion/autobyteus-web` at `84956db1298a24ed1e60ea487146ec0e62cc8645` (the last commit that touches `autobyteus-web` on its HEAD `90da83f64f`, which is `origin/personal`)
- Baseline report: `ui-baseline-report.md` (new section expected at the top)
- Dev port: 4779
- Product acceptance (2026-12-19): accepted. Checked: the copied interface files are byte-identical to the source (own `cmp` run); the adapted ones are the five message/store files the report names; provider, model, endpoint and version data is invented (`prototype/provider-keys/providerKeysWorld.mjs`, read in full); the three screens looked at in the browser at 1440 px. The Bootstrapper's 106 comparisons were not repeated.
- Correction made at acceptance: the report says the streaming interval starts at 500. That held only with context `electron_internal`; a plain browser window still showed 50 with its validation error, from the captured snapshots. `prototype/fixtures/{source-state-snapshots,runtime-state}.json` now hold 500 (38 lines each); rechecked in four starting states.
- Known gaps accepted: the Windows own-window sign-in line was checked in the design only; a key saved in API Keys does not reach the model pickers or Agent Runtimes.
- Integration: `Completed`, fast-forward to `personal`. Cleanup: worktree and branch removed after integration.
