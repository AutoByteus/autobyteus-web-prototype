# Product Ticket: extensions-nodes-baseline-refresh-736 (baseline refresh for autobyteus-736)

## Identity And Scope

- Ticket / request ID: `extensions-nodes-baseline-refresh-736` (baseline ticket for the design ticket `own-vpn-736`, Project Task autobyteus-736, "the WireGuard network provider: Use my own VPN")
- Title: Scoped baseline refresh of Settings → Extensions and the Nodes page's Manage Nodes tab
- Status: `Baseline Needed` (sent to the UI Baseline Bootstrapper, 2026-12-07)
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

## Outcome And Handoff

- Next expected action: the Bootstrapper returns `Completed` or `Blocked`; the Product UI/UX Designer reviews and accepts.
- Handoff outcome: `Baseline Needed` -> UI Baseline Bootstrapper
