# Product Ticket: autobyteus-vpn-945 (the "AutoByteus WireGuard VPN" network provider)

## Identity And Scope

- Ticket / request ID: `autobyteus-vpn-945` (Project Task autobyteus-945)
- Requester: Solution Designer, run `solution_designer_70b3af20618c4bbab3ee426ea0b13e0b`
- Status: `Completed`
- Mode: Product Experience UI/UX Design (evolves the accepted Extensions, Nodes and Phone Setup baseline)
- Inputs: `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-945-vpn-server/tickets/in-progress/autobyteus-945-vpn-server/{product-design-request.md,requirements-doc.md,investigation-notes.md}` (SR-002) and `product-design-review.md` there (first review, 2026-12-24)
- In scope: UC-001 to UC-011: install, Start (this computer, a Docker node, a cloud server), the port, adding a computer, a phone and a computer without AutoByteus, devices, the address and a domain name, problems, stopping, switching and removing. English and Chinese; 1440 px and 390 px. The first screen of the Android and iPhone apps after the scan (REQ-013; these apps are English only).
- Not in scope: payment; other providers, except that every network provider looks neutral ("Not set up") right after Install.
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

- Review URL: closed; start the UI reference as the README says and open `/settings?section=extensions` (Network providers, at the bottom).
- Main walk: Install → Start → Add a computer → in another window (Nodes → linux-box → Open) install, paste the code, Join → the first window lists it. Add a phone → one QR code; the simulated phone joins after 6 s and AutoByteus is connected 6 s later.
- Change walk: with a computer connected, Change the port: it says Reconnecting…, then Connected. Turn the VPN off on that computer and change the port again: it shows Old address; New code, paste it there under Join, and it is back under its name.
- Phone app: `/android` and `/ios`.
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
- After joining with `abvpn_EXAMPLE-CLOUD`, Nodes lists Cloud server; Control accepts this made-up access code: `abps_eyJub2RlSWQiOiJzcnZfY2wwdWRTM3J2M3JBYlBuN1dxOE12NVRuMkJjN0h5NExwOUdzIiwiYWRkcmVzcyI6IjEwLjk0LjAuMToyOTY5NSIsInNldHVwQ29kZSI6Iks3UU0tWDJQRC1SOVQxIiwiZXhwaXJlc0F0IjoiMjAyNy0xMi0zMVQwMDowMDowMC4wMDBaIn0`
- `autobyteus.prototype.phonePairing` = `no_phones` shows Phone Setup with no phone, `vpn_phone` with the phone Pixel 9 that came over this VPN.
- Phone app: `autobyteus.prototype.phoneVpn` = `found` (one tap), `late` (nobody answers); with `autobyteus.prototype.phonePairing` = `android_first_launch`, or `android_several` for a phone with saved nodes.
- A Docker node: its own window, `autobyteus.prototype.context` = `electron_external` and `autobyteus.prototype.windowEntry` = `remote-docker`.

## Decisions

D1–D7, D9 and D10 were approved on 2026-12-24. D8 was replaced; D11–D16 answer the review's seven points and were approved the same day.

- D1 Start, Join, devices and the address are on the extension's own page, which opens by itself after Install and after a switch.
- D2 "Add a phone" opens Phone Setup on this VPN's tab with one QR code. Three steps, one scan. "AutoByteus asks for a code?" (after the phone is on the VPN) shows Phone Setup's existing code; it is the fallback and never on screen with the first code.
- D3 The port is shown once, as a note until a device has connected from outside. No test is promised: the first device that connects shows that it works.
- D4 Optional things wait behind a link: the domain name under Address → Change, the WireGuard file under "No AutoByteus on that computer?".
- D5 No separate Stop: the extension's switch stops the VPN. Turning off, removing and switching to another provider all say that the VPN ends for every device and name the devices.
- D6 A joined computer that gets no answer has one screen for "server off", "address changed" and "removed there", because a silent server can't tell them apart.
- D7 Switching a remote node to this provider from a window that reaches it over the old network is refused: the window would be cut off before Start or Join.
- D8 (replaced by D12) On a node in Docker only Join is offered.
- D9 Nodes on this VPN are visible to each other by default.
- D10 Shared parts changed: a network provider's settings open by themselves when it needs setting up; Phone Setup's VPN tab carries the provider's name and "Recommended" when that provider is on, and wraps at phone width.

- D11 The UDP port can be changed under Address and, from the note and the port-in-use problem, in a small form on the spot.
- D12 Start is offered on a Docker node too; the note says to publish the port from the container.
- D13 "On a cloud server?" under Start shows one command to copy (placeholder). It prints a join code and an access code.
- D14 A device that missed a change shows "Old address" and gets "New code" (a file: "New file"); nobody removes it. Connected computers learn a change by themselves. A line under Address names the others.
- D15 Right after Install every network provider is grey, "Not set up".
- D16 Phone app: it looks for the computer for 3 seconds at most, then asks for one tap, "Connect to Home Mac" (DEC-010: the app can't check whose computer answers). It never connects by itself; with saved nodes it offers a row.

## Review Log

| Date | Revision | Result |
| --- | --- | --- |
| 2026-12-24 | `8662630c` | Main path approved by the Solution Designer; seven changes and the phone app's first screen asked for |
| 2026-12-24 | the commit that adds `ui-ux-spec.md` | Approved by the Solution Designer (`772bdf6d`), with two last changes that need no further review |
| 2026-12-24 | the commit after it | One tap is the phone app's only way; the port-in-use text leaves out new codes while there is no device |

## Final Check

Looked at every picture (52 states, English and Chinese, 1440 and 390 px; 8 phone app screens). Walked: start, port change with a computer connected and with it off, new code, joining with the cloud code and controlling that server, the phone from scan to connected, the phone app with one tap and with saved nodes. No picture was cut or wider than the window.

## Outcome And Handoff

- Specification: `ui-ux-spec.md`; pictures: `visual-references/` (216).
- Integration: `87ccf2c7` fast-forwarded into `personal` (local and `origin`) on 2026-12-24; opened from the normal entry after it: Install, Start and Add a phone work.
- Cleanup: worktree and branch removed, dev server on 3945 stopped.
- Handoff: to the Solution Designer, with the merge commit and the specification's path.
