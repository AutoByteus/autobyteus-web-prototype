# Product Ticket: extensions-nodes-baseline-refresh-736 (baseline refresh for autobyteus-736)

## Identity And Scope

- Ticket / request ID: `extensions-nodes-baseline-refresh-736` (baseline ticket for the design ticket `own-vpn-736`, Project Task autobyteus-736, "the WireGuard network provider: Use my own VPN")
- Title: Scoped baseline refresh of Settings → Extensions and the Nodes page's Manage Nodes tab
- Status: `Completed` (baseline accepted by the Product UI/UX Designer, 2026-12-07 12:05 CET)
- Mode: baseline refresh (Bootstrapper), scoped, requested by the Product UI/UX Designer
- Why (git check, 2026-12-07): the design repository's Settings → Extensions and Manage Nodes reflect `origin/personal@b768c503f9` plus the approved designs `extensions-ui-516` and `private-network-661`. The source has since implemented those designs and autobyteus-737 (merge `64ba10aa8e`: extensions named by provider, a "Network providers" group, the Private network card listing installed providers only). Files that differ between `origin/personal@032c69e8e1` and the design repository include `components/settings/ExtensionsManager.vue`, `components/settings/extensions/ExtensionCard.vue`, `components/settings/NodeManager.vue`, `components/settings/nodes/{PrivateNetworkCard,ThisNodeCard,LocalNetworkFoundCard,NodeRow}.vue`, and the catalogs `extensions.ts`, `nodesPage.ts` (en, zh-CN). The design ticket changes exactly these surfaces, so it needs the current source as its base.
- In scope: `/settings?section=extensions` (every extension card state, the Network providers group, extension pages reached from the cards) and `/nodes` Manage Nodes (This node card with the Private network card, found nodes on the private and local network, controlled nodes, paired nodes, Add a node / access codes, pairing prompts), en and zh-CN.
- Non-goals: every other surface keeps its pin; no future-state work.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/extensions-nodes-baseline-refresh-736` / `design/extensions-nodes-baseline-refresh-736`
- Accepted design base: `b8408807d1c30e16132cace5280529225a68bd65` (`origin/personal`, fetched 2026-12-07)
- Selected source: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` at `origin/personal@032c69e8e15c3040e8160600bb4aa118b148a30b` (read only)
- Established report: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md`
- Runtime isolation: the Bootstrapper's own choice, recorded in its report (port 4737 suggested; the design ticket uses 4736)
- After acceptance: commit, integrate into `personal`, then create the design ticket `own-vpn-736` from `personal`.

## Resumption (2026-12-07, 10:35 CET)

- The first Product Team run (coordinator `product_ui_ux_designer_c28f9fb2…`) stopped at about 07:30 CET during this refresh; its Task was closed. The Solution Designer (run `solution_designer_b2b085ced16d45479c46350d19ae49a2`) re-delegated the request to a new Product Team run, which resumes this ticket instead of starting over.
- State found: the Bootstrapper's uncommitted refresh work in this worktree (51 tracked files changed, 5 deletions staged, about 20 new files under `components/settings/…`, `stores/…`, `services/extensions/`, `localization/…`); `ui-baseline-report.md` not yet updated; its dev server still on `127.0.0.1:4737` (pid 18035, started 07:26 from this worktree). Nothing was reset or discarded.
- Source pin still current for the scope: the source `origin/personal` advanced to `127bc64358`, but no file under `autobyteus-web/{components/settings,localization,stores,pages}` changed since `032c69e8e1` (git check 10:33 CET).
- Design base advanced: `origin/personal` is `ff58c087` (ticket 749, applications only; no file overlaps this refresh). It is merged into this branch at integration, per the base-advancement rule.
- The Refresh request was sent again to the UI Baseline Bootstrapper, asking it to continue from the uncommitted work.

## Acceptance (2026-12-07, 12:05 CET)

- Bootstrapper result `Completed` (run `ui_baseline_bootstrapper_d54a3bd5…`): report top entry in `ui-baseline-report.md`; evidence `evidence/extensions-nodes-baseline-refresh-736/` (E01–E50, N01–N63, 12 source pairs, `comparison-results.txt`, `copied-files-audit.txt`).
- Checked by the Product UI/UX Designer: source pin explicit (`032c69e8e1`; later source revisions `127bc64358`, `d93be6519b` touch no in-scope file); 69 copied files byte-identical (audit); the extensions' own pages byte-identical to `autobyteus-extensions@7df8b5c` (UI copy, not content); 229/236 steps identical, the other 7 explained (out-of-scope Settings navigation, illustrative access code and input level, Unpair timing); source pairs N01, E20 looked at side by side (match; the source side's left-panel error is the disposable harness, outside the scope and masked).
- Data boundary: every account, machine, address, node ID, version, log line and transcript is invented (report, "Mock data origin"); no real tailnet, package or user data; the world is in memory and resets on reload.
- Known gaps kept at their pin and out of scope: Settings navigation ("Profile", "Applications"), Phone Setup, Docker/NFS Guide copy, composer voice controls.
- Accepted. Integrated into `personal` (see Integration below).

## Outcome And Handoff

- Next expected action: none for this ticket; the design ticket `own-vpn-736` starts from the integrated `personal`.
- Handoff outcome: baseline accepted (internal); no external handoff.

## Integration (2026-12-07)

- Accepted baseline committed `a48ec21f`; `origin/personal@ff58c087` (ticket 749) merged in `560e1d93`. One conflict in `plugins/00.prototype-state.client.ts` (`sourceLoadedStores`): kept this refresh's list (`privateNetworkNodes`, `thisNodeAccess`, `voiceInput`; old `privateNetwork` gone) plus 749's `applicationLinks`.
- After the merge: `/nodes?nodeTab=manage`, `/settings?section=extensions` and `/applications` load with no page error (headless Chrome, 1440×900, port 4736).
- Pushed to `origin/personal` as a fast-forward and the canonical checkout fast-forwarded; ticket moved to `tickets/done/`. Worktree and branch removed after integration.
