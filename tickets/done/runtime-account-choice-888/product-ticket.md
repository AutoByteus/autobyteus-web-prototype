# Product Ticket — runtime-account-choice-888

- Title: the Account cell on Settings → Agent Runtimes says only whether a runtime is signed in (DC-05; first: the choice between sign-in and API key, with a question)
- Mode: Product Experience Design. Status: `Completed`
- Requested by: Solution Designer (`solution_designer_d2fc1b76505e43e0b75ed6187d108c97`) for the founder, Project Task autobyteus-888, 2026-12-21; approved by him on 2026-12-21 at `292c4c57`, under the founder's standing rule
- In scope: the Account cell. Non-goals: the other columns, the Key Vault, how a running conversation moves to the other account

## Repository

- Design repository `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`)
- Worktree `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/runtime-account-choice-888`, branch `design/runtime-account-choice-888`, base `4b73aa7c`
- Source (read only): `autobyteus-workspace-superrepo/autobyteus-web`; page baseline `37759a4616` (`tickets/done/agent-runtimes-baseline-refresh-498/`), no settings file changed up to `673baca1f7`
- Runtime: dev server on 127.0.0.1:4888, started by this ticket (log `/tmp/rac888/dev.log`)
- Integration: `Completed`, into `personal` as a fast-forward push
- Cleanup: dev server stopped, worktree and branch removed after the merged page was opened

## Delivery

- `ui-ux-spec.md`, `visual-references/` (VIS-001 to VIS-013)
- Seed added: `autobyteus.prototype.runtimeAccounts=off` (the page without 498's part)

## History

- 2026-12-21: opened; built; every state looked at (1440 and 390 px, en and zh-CN); a "not signed in" line was taken out of the question because the node does not know it while the API key is chosen; sent for review.
- 2026-12-21: approved without corrections; ticket moved to `tickets/done/` and integrated into `personal`.
- 2026-12-21: DC-01, the founder's wording correction, approved as described by the Solution Designer: "Use API key" and "Use sign-in" without "instead"; texts, spec and VIS-001 to VIS-019 (all but VIS-010, which has no action) updated.
- 2026-12-21: DC-02, the founder's second correction from the preview: "{provider} API key: {label}" with "Billed to API" at its right on the same row, DeepSeek Harness too; "API key" in the related texts; Account column wider to hold it. All references taken again, VIS-020 to VIS-022 added. Approved by the Solution Designer at `e0d2b76c` without corrections and integrated into `personal`.
- 2026-12-21: DC-03, the founder's third correction ("Be straightforward"): the question says "Agents will use your OpenAI API key “Work”, not your subscription.", warns "Every use will be billed to your API key." and ends "Conversations you already started don't change."; back to sign-in without a warning. VIS-002, 003, 005, 006, 012, 014 and 015 taken again. Approved by the Solution Designer at `23b622e8` and integrated into `personal`.
- 2026-12-21: DC-04, the founder's decision that a change also applies to conversations already started: the last line of both questions is "This also applies to conversations you already started."; E-1 and the note on 498 in the spec follow. VIS-002, 003, 005, 006, 012, 014 and 015 taken again. Approved in advance by the Solution Designer; integrated into `personal`.
- 2026-12-21: E-1 in the spec now says when a started conversation changes over (the Solution Designer's answer: the same rule as 498). The page is unchanged.
- 2026-12-21: DC-05, the founder's decision to remove the feature ("let's completely remove that feature"): the choice, its question, the key and billing lines of the four runtimes and their simulation are out; the four rows show only the sign-in state, DeepSeek Harness has the app's own key line again, now from the node's `key`. Spec rewritten, all references replaced. The founder's words are the approval; integrated into `personal`.
