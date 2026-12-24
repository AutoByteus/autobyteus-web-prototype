# Product Ticket: autobyteus-vpn-945 (the "AutoByteus WireGuard VPN" network provider)

## Identity And Scope

- Ticket / request ID: `autobyteus-vpn-945` (Project Task autobyteus-945)
- Requester: Solution Designer, run `solution_designer_70b3af20618c4bbab3ee426ea0b13e0b`
- Status: `Awaiting User Review`
- Mode: Product Experience UI/UX Design (evolves the accepted Extensions, Nodes and Phone Setup baseline)
- Inputs: `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-945-vpn-server/tickets/in-progress/autobyteus-945-vpn-server/{product-design-request.md,requirements-doc.md,investigation-notes.md}` (as updated 2026-12-24: one scan for the phone)
- In scope: UC-001 to UC-010 of the requirements on the desktop app: install, Start, the port, adding a computer, a phone and a computer without AutoByteus, devices, the address and a domain name, problems, stopping, switching and removing. English and Chinese; 1440 px and 390 px.
- Not in scope: the phone apps' own first screen after the scan (REQ-013); payment; other providers.
- The name lives in one place, `prototype/autobyteus-vpn/productName.mjs`, because it needs the trademark owner's permission (fallback "AutoByteus VPN").

## Design & Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Ticket worktree / branch: `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/autobyteus-vpn-945` / `design/autobyteus-vpn-945`
- Accepted design base: `6d1adf32` (`origin/personal`)
- Source (read only): `autobyteus-workspace-superrepo`, `origin/personal` `3060fe3960` (1.5.21-beta.2)
- Baseline check: the in-scope files (extensions, nodes, phone setup, their stores and text) were compared with that revision. Differences are comments, accepted design-only work of other tickets, or outside this scope: the baseline is current, no refresh.
- Runtime: dev server on `127.0.0.1:3945` from this worktree; the simulation lives in local storage (`autobyteus.prototype.abVpnWorld`), reset by clearing the site's data.
- Data: every name, address and code is invented (documentation address ranges, example domains).

## Review

- Review URL: `http://127.0.0.1:3945/settings?section=extensions` (Network providers, at the bottom). Local only: Tailscale is stopped on this computer.
- Main walk: Install → Start → Add a computer → in another window (Nodes → linux-box → Open) install, paste the code, Join → the first window lists it. Add a phone → one QR code; the simulated phone joins after 6 s and AutoByteus connects 6 s later.
- Starting states: local-storage keys `autobyteus.prototype.scenario` = `nodes_user`, `autobyteus.prototype.context` = `electron_internal`, and `autobyteus.prototype.abVpn` = one of:

| Value | State |
| --- | --- |
| (none) | Not installed |
| `installed` | Installed, not set up |
| `server_new`, `cloud` | Started at home / on a cloud server, no device yet |
| `server`, `server_domain` | Running with three devices, by address / by domain name |
| `domain_refused`, `domain_unreachable` | The domain provider refuses the password / does not answer |
| `address_unknown`, `address_changed` | The public address was not found / changed |
| `away`, `port_in_use` | In another network / the port is taken |
| `joined`, `joined_no_answer` | This computer joined / its server is silent |
| `phone_waits`, `phone_code` | The phone never connects / the phone app asks for a code |
| `standby` (with `autobyteus.prototype.extensions` = `network_joined`) | Tailscale in use, this provider installed and off |
| `server_and_tailscale` | This provider in use, Tailscale installed and off |

- Example codes to paste under Join: `abvpn_EXAMPLE-CLOUD` (joins), `abvpn_EXAMPLE-USED`, `abvpn_EXAMPLE-EXPIRED`, `abvpn_EXAMPLE-NOANSWER`. In the domain form the password `wrong` is refused.
- `autobyteus.prototype.phonePairing` = `no_phones` shows Phone Setup with no phone.

## Decisions (proposed)

- D1 Start, Join, devices and the address are on the extension's own page, which opens by itself after Install and after a switch.
- D2 "Add a phone" opens Phone Setup on this VPN's tab with one QR code. Three steps, one scan. "AutoByteus asks for a code?" (after the phone is on the VPN) shows Phone Setup's existing code; it is the fallback and never on screen with the first code.
- D3 The port is shown once, as a note until a device has connected from outside. No test is promised: the first device that connects shows that it works.
- D4 Optional things wait behind a link: the domain name under Address → Change, the WireGuard file under "No AutoByteus on that computer?".
- D5 No separate Stop: the extension's switch stops the VPN. Turning off, removing and switching to another provider all say that the VPN ends for every device and name the devices.
- D6 A joined computer that gets no answer has one screen for "server off", "address changed" and "removed there", because a silent server can't tell them apart.
- D7 Switching a remote node to this provider from a window that reaches it over the old network is refused: the window would be cut off before Start or Join.
- D8 On a node in Docker only Join is offered.
- D9 Nodes on this VPN are visible to each other by default.
- D10 Shared parts changed: a network provider's settings open by themselves when it needs setting up; Phone Setup's VPN tab carries the provider's name and "Recommended" when that provider is on, and wraps at phone width.

## Outcome And Handoff

- Next expected action: the Solution Designer checks the logic against the requirements (his check is the approval), then final references and `ui-ux-spec.md`.
