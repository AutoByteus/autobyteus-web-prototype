# Product Ticket — agent-runtimes-baseline-refresh-498

## Identity And Scope

- Ticket / request ID: `agent-runtimes-baseline-refresh-498` (baseline ticket for the design ticket `runtime-accounts-498`, Project Task autobyteus-498).
- Title: Scoped baseline refresh of Settings → Agent Runtimes to `37759a4616`.
- Status: `Completed` (accepted by the Product UI/UX Designer 2026-12-21)
- Why (git and file check, 2026-12-21): the Agent Runtimes files of the design repository differ from the source in UI code.
  Commits since the pin `84956db129` that touch the page: `552ad1183f` (installed update channel, manual switch
  instructions), `3a078f9e85` (one-click channel switch on the desktop, remote command), `deafd36340` and `da871dfc91`
  (Key Vault: the Sign-in / API key choice as built, "couldn't save" line), `7772becce3` (shared styles moved to
  `components/settings/styles/`), `5544672581`.
  Files: `AgentRuntimeRow.vue`, `AgentRuntimesManager.vue`, `agentRuntimesPresentation.ts`, `useAgentRuntimes.ts`,
  `types/agentRuntimes.ts`, both `agentRuntimesSettings.ts` message files.
- In scope: Settings → Agent Runtimes only, desktop and 390 px width, en and zh-CN. Compare only the states these files affect.
- Non-goals: every other surface. The failed-turn card's usage-limit state matches the source in structure and text;
  its router line differs in data plumbing only and stays at its pin.
- Accepted design kept: the Key Vault design (vault-settings-779) on this page; the source has since built it, so the source wins where they differ.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/agent-runtimes-baseline-refresh-498`, `design/agent-runtimes-baseline-refresh-498`
- Accepted design base: `44d4652f3d6ea0dea658189d3c614a6f0b84f5fb` (`origin/personal`, 2026-12-21)
- Source (read only): `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` at `37759a4616` (`origin/personal`)
- Baseline report: `ui-baseline-report.md` (new section expected at the top)
- Dev port: 4498
- Product acceptance (2026-12-21): accepted. Checked: the eleven Agent Runtimes interface files (row, manager, presentation,
  composable, types, styles, both message files, query, mutations, `types/keyVault.ts`) are byte-identical to `37759a4616`
  (own `cmp` run); the 16 other Settings files change only their import path to `components/settings/styles/`; the new
  simulation (`prototype/vault/vaultRuntimeAuth.ts`, `services/keyVaultApi.ts`, channel fixtures in
  `node-settings-fixtures.mjs`) holds only invented values (`synthetic-grok`, versions, labels); the page looked at in the
  browser at 1440 px (default and `runtimes_channel_update`). The Bootstrapper's 94 comparisons were not repeated.
- Visible changes accepted (source wins over the Key Vault design): provider names from the node (Anthropic, OpenAI, xAI,
  Google AI Studio); "Couldn't save" under the choice; DeepSeek "No DeepSeek key in use"; remote note wording.
- Known gaps accepted: the shell, the Key Vault page and the Computers tab were not compared; the ~40 ms saving state was not captured.
- Integration: see the commit on `personal`. Cleanup: worktree and branch removed after integration.
