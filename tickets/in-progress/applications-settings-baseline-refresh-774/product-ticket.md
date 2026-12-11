# Product Ticket: applications-settings-baseline-refresh-774 (baseline refresh for autobyteus-774)

## Identity And Scope

- Ticket / request ID: `applications-settings-baseline-refresh-774` (baseline ticket for the design ticket `applications-page-774`, package autobyteus-774)
- Title: Scoped baseline refresh of Settings → Applications
- Status: `Baseline Needed` (refresh requested from the Bootstrapper, 2026-12-11)
- Mode: baseline refresh (Bootstrapper), scoped, requested by the Product UI/UX Designer
- Why (git check, 2026-12-11): the design repository has no Settings → Applications section of the current product. It still has the older "Application Packages" section (`components/settings/ApplicationPackagesManager.vue`, Settings navigation entry `application-packages`). In the source at `origin/personal@f527ea0a18` the section is "Applications" (`components/settings/ApplicationsManager.vue`, `components/settings/applications/{ApplicationListingCard,ApplicationSelfInstallPanel,ApplicationRemoveDialog}.vue`, `stores/applicationListingStore.ts`, `stores/applicationPackagesStore.ts`, catalogs `localization/messages/{en,zh-CN}/applicationsSettings.ts`), all missing or different in the design repository. `pages/settings.vue` also differs (navigation: Profile entry, "Applications" in place of "Application Packages").
  - Identical or internal-only differences (no refresh needed): `pages/applications/index.vue` (identical), `components/applications/ApplicationCard.vue`, `ApplicationRunningChip.vue` (store names only, from the accepted 732 design layer), `components/settings/ApplicationsFeatureToggleCard.vue` (identical), `components/skills/SkillsList.vue`, `SkillSourcesModal.vue` (store loading only).
- In scope: Settings → Applications in every state the source has (owner and not-owner window, listing loading / unreachable / not verified / empty, each listing card state, install it yourself from a folder and a file with its warning and Replace, the installed-yourself rows with Reload and Remove, the Remove dialog, Applications turned off), the Settings navigation as it shows there, and Server Settings → Basics's Applications card; en and zh-CN.
- Non-goals: every other surface keeps its pin; no future-state work.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/applications-settings-baseline-refresh-774` / `design/applications-settings-baseline-refresh-774`
- Accepted design base: `31b6126ccd56e24714ac80621cfa009e31462fe4` (`origin/personal`, fetched 2026-12-11)
- Selected source: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` at `origin/personal@f527ea0a18` (read only; no file of this scope changed between `f527ea0a18` and today's `origin/personal`)
- Established report: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md`
- Runtime isolation: the Bootstrapper's own choice, recorded in its report (port 4775 suggested; the design ticket uses 4774)
- After acceptance: commit, integrate into `personal`, then merge `personal` into `design/applications-page-774`.

## Outcome And Handoff

- Handoff outcome: `Baseline Needed` -> `/ui_baseline_bootstrapper` (2026-12-11)
