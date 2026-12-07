# Product Ticket: own-vpn-736 (the "Your VPN" network provider)

## Identity And Scope

- Ticket / request ID: `own-vpn-736` (Project Task autobyteus-736, "the WireGuard network provider: Use my own VPN")
- Requester: Solution Designer, run `solution_designer_b2b085ced16d45479c46350d19ae49a2`
- Status: `Awaiting User Review` (sent 2026-12-07)
- Mode: Product Experience UI/UX Design (evolves the accepted Extensions and Manage Nodes baseline)
- Inputs: `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-736-own-vpn/tickets/in-progress/autobyteus-736-own-vpn/product-design-request.md`, `.../investigation-notes.md`
- Naming: the provider is "Your VPN" (id `private-network-own-vpn`). The brief's "WireGuard" provider is read as "Your VPN".
- In scope: installing it in Settings → Extensions → Network providers; its extension page; "Use this network" on the Nodes page's Private network card; "Visible on my VPN"; "Found on your VPN" with Control (access code) and Pair (the other owner accepts); the access code carrying the VPN address; error, empty and off states; switching from Tailscale to Your VPN and back, with its warnings. en and zh-CN; 1440 and 390 px.
- Not shown (unproven): the phone over the VPN; a provider that runs WireGuard itself; importing VPN configuration files.

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/own-vpn-736` / `design/own-vpn-736`
- Accepted design base: `37c2d57a` (`origin/personal`, includes the accepted baseline refresh `extensions-nodes-baseline-refresh-736`; still current at review)
- Source (read only): `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo/autobyteus-web` at `032c69e8e1` for Extensions and Nodes
- Runtime: dev server on `127.0.0.1:4736` from this worktree; temp output `/tmp/ov736/` (own files); world state in memory, reset by reload.

## Review

- Review URL: `http://127.0.0.1:4736/nodes?nodeTab=manage` (desktop app context). Start: Nodes → Private network card → "Install one in Extensions" → Your VPN → Install, then back to Nodes.
- Access code made on Alex's Mac mini (paste under Found on your VPN → Alex's Mac mini → Control): `abps_eyJub2RlSWQiOiJzcnZfbTRjTTFuMVZwbjBQbjdXcThNdjVUbjJCYzdIeTRMcDlHczZKIiwiYWRkcmVzcyI6IjEwLjc3LjAuMToyOTY5NSIsInNldHVwQ29kZSI6Iks3UU0tWDJQRC1SOVQxIiwiZXhwaXJlc0F0IjoiMjAyNy0wMS0zMVQwMDowMDowMC4wMDBaIn0`
- Review captures: `review-captures/` in this folder (interim, not the final `VIS-*`).
- Starting states (localStorage `autobyteus.prototype.ownVpn`, then reload): (none) = not installed, VPN connected; `used`; `vpn_off`; `no_vpn`; `nothing_found`; `large` (10.8.0.0/16); `off`; `switch` (Tailscale in use, Your VPN installed off, bob-laptop and linux-box paired over Tailscale); `mac_mini`; `mac_mini_request` (Sam's PC asks to pair). Remote window over Tailscale: add `scenario=nodes_user`, `context=electron_external`, `phonePairing=remote_tailscale`.

## Decisions Proposed (for approval)

- D1 "Use this network" shows the found address and range; pressing it is the confirmation. No second confirm.
- D2 "Visible on my VPN" is the Private network card's own switch, relabeled for Your VPN.
- D3 Found on your VPN offers Control and Pair on every row: the VPN gives no owner identity. Control needs that node's access code; Pair needs the other owner's Accept.
- D4 A second network provider installs Off ("Not in use: Tailscale is this node's network provider."). Switching is reached from the card's "Switch to …" link and from the Extensions switch; both open one dialog that lists what changes (nodes paired over the old provider, controlled nodes reached over it, a remote window that may lose the node) and switches atomically on the node.
- D5 Use is offered only on the Nodes card; the extension page shows the VPN facts and Stop using.
- D6 Found-but-unused shows "Not ready", like Tailscale not joined.
- D7 Large ranges (wider than /24) are not searched; the card says how to add nodes instead.

## Outcome And Handoff

- Next expected action: founder review and explicit approval or feedback.
- After approval: final `VIS-*` screenshots, `ui-ux-spec.md`, integrate into `personal`, report to the Solution Designer.
