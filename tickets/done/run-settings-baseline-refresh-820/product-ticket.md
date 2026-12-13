# Product Ticket: run-settings-baseline-refresh-820 (baseline refresh for autobyteus-820)

## Identity And Scope

- Ticket / request ID: `run-settings-baseline-refresh-820` (baseline ticket for the design ticket `switch-model-settings-820`, package `autobyteus-820-settings-after-switch`, autobyteus-820)
- Title: Scoped baseline refresh of a run's Settings, the failed-turn card's Switch model form and the model menu
- Status: `Completed` (baseline accepted 2026-12-13; integration below)
- Mode: baseline refresh (Bootstrapper), scoped, requested by the Product UI/UX Designer
- Why (git check 2026-12-13, design base `cf2251e8` against source `631ac539d6`): the in-scope UI files differ in UI, not only in simulation.
  - `components/run-settings/ExistingRunSettings.vue` (266 differing lines): the source shows one subject card (`RunSubjectCard.vue`, missing in the design), the "This agent | Team settings" switch (autobyteus-366), the subject header's group line ("In software engineering team"), badges and stop icon for a copy, the delegated copy's lock line ("Stop this copy to change its model; its next message resumes it on the new model."), the copies hint and the runtime-change hint. The design still shows the older layout (delegated copies as collapsed member rows, short lock line "Stop this copy to change its model.").
  - `components/chat/ChatModelMenu.vue` (63 lines): the runtime label (`runtimeLabel` / `agentRuntimeName` vs the design's short label), the model-list refresh in the menu.
  - `components/run-settings/RunSettingsCard.vue`, `RunSubjectHeader.vue`, `ChatThinkingControl.vue`: smaller differences (runtime label, details slot).
  - `components/conversation/TurnFailureSwitchPicker.vue`, `segments/TurnFailureSegment.vue`, the source's `TurnFailureButton.vue`: mostly the design's simulation, plus later source fixes (autobyteus-83 CR-005: a refused switch keeps the form open).
  - `components/mobile/views/MobileRunSettings.vue`: the displayed status (`displayedRunStatus`, Error after a failed turn); its stores are stand-ins.
- In scope: a run's Settings (desktop Agent Configuration panel and the phone's Configure screen) for a standalone agent, a root Team member and a delegated Team copy's member, each running and stopped, with the "This agent | Team settings" switch and its lock lines; the failed-turn card with its Switch model form (every state: reading, the list with the suggestion, nothing to pick, refused, switching); the model menu (`ChatModelMenu`) and thinking control (`ChatThinkingControl`) as Settings and the form use them; en and zh-CN.
- Non-goals: every other surface keeps its pin; no future-state work.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/run-settings-baseline-refresh-820` / `design/run-settings-baseline-refresh-820`
- Accepted design base: `cf2251e8406a4f02c963aacdd818d0b516d95889` (`origin/personal`, fetched 2026-12-13)
- Selected source: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` at `origin/personal@631ac539d6` (read only; the Software Engineering ticket's base)
- Established report: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md`
- Runtime isolation: the Bootstrapper's own choice, recorded in its report (port 4820 suggested; the design ticket uses 3820)
- After acceptance: commit, integrate into `personal`, then merge `personal` into `design/switch-model-settings-820`.

## Outcome And Handoff

- Handoff outcome of the request: `Baseline Needed` -> `/ui_baseline_bootstrapper`.

## Bootstrapper result and acceptance (2026-12-13)

- Result: `Completed`, scoped Refresh of a run's Settings (desktop and phone), the failed-turn card with its Switch model form, and the model menu and thinking control; source `origin/personal@631ac539d605f14134c66cd90d0b150687379dfc`. Report: `ui-baseline-report.md` first section; runbook and `prototype-scenarios.md` new sections; evidence `evidence/run-settings-baseline-refresh-820/` (RS-01..RS-20, TF-01..TF-07).
- Accepted by the Product UI/UX Designer, 2026-12-13. What I checked:
  - **Copied files:** `cmp` against `git show 631ac539d6:autobyteus-web/<file>` for 17 of the 43 copied files (RunSubjectCard, RunSubjectHeader, RunMembersSection, useRunMemberFacts, TurnFailureSwitchPicker, TurnFailureButton, TurnFailureSegment, ChatModelMenu, ChatModelList, ChatThinkingControl, MobileSettingRowShell, MobileModelSettingRows, MobileRuntimeModelRows, runSettings en, turnFailure zh-CN, nodeReadingCatalog, useModelConfigEditing): all identical.
  - **Data boundary:** the fixture changes (`fixtures.mjs`, `turnFailureFixture.ts`, `turnFailureSimulation.ts`, `delegatedCopyTasksFixture.ts`) add states only (running copies, saved runtime, refusal outcomes); every model, run and message is the design's invented world.
  - **Screens:** I opened the failed-turn card and its Switch model form (desktop 1440×900 and phone 412×915), a running Team copy's member Settings (subject header, "This agent | Team settings", "Team default", the lock line) and the phone Settings screen (Runtime, Model, Thinking, Reasoning Effort, Fast mode). They match the founder's screenshots of the product. My captures are added to the evidence as `tf02-…`, `tf07-…`, `rs09-…-designer-check-…`; they stand in for the TF images the Bootstrapper lost in the restart.
- Recorded gaps, accepted (outside this design's scope): the source harness cannot open a running root Team (covered by identical code); the phone run list and run screen and the desktop left tree stay at their pins; the load-and-look of New chat's model menu, provider settings and app Configure is left to the Bootstrapper's addendum, if any.

## Integration (2026-12-13)

- Committed `5f97e816`; `personal` had advanced to `4c1c4174` (windows-first-run-792, refused-app-look-816), merged cleanly as `cfbfa948` (overlaps: `plugins/00.prototype-state.client.ts`, `prototype/source-observation/fixtures.mjs`, `utils/apolloClient.ts`, auto-merged). Rechecked after the merge: the switch form and a running Team copy member's Settings, unchanged.
- Pushed to `origin/personal` as a fast-forward; the canonical checkout fast-forwarded. `personal` = `origin/personal` = `cfbfa948`, plus this record.
- Integration: `Completed`. The Bootstrapper's addendum (follow-ups done, nothing found; report Status and 26 baseline-only images in `evidence/run-settings-baseline-refresh-820/baseline-only/`) committed after it. Cleanup: worktree and branch removed after that commit.
