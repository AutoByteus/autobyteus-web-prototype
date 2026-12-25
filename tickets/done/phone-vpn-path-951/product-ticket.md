# Product Ticket: phone-vpn-path-951 (connecting a phone over AutoByteus VPN)

## Identity And Scope

- Ticket / request ID: `phone-vpn-path-951` (Project Task autobyteus-951)
- Requester: Solution Designer, run `solution_designer_70b3af20618c4bbab3ee426ea0b13e0b`
- Status: `Completed`
- Mode: Product Experience UI/UX Design (evolves the accepted Extensions, Phone Setup and phone app screens)
- Inputs: `product-design-request.md`, `requirements-doc.md` (SR-003), `investigation-notes.md` in the source worktree's `tickets/in-progress/autobyteus-951-phone-vpn-path/`
- In scope: UC-001 to UC-008: the VPN extension's page from "Add a phone" on, Phone Setup's VPN tab, the first screens and messages of the Android and iPhone apps. English and Chinese (phone apps English); 1440 px and 390 px.
- Not in scope: WireGuard inside the phone app (DEC-001), opening the router by itself, the other tabs of Phone Setup.

## Design And Repository Context

- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design` (default branch `personal`, remote `origin`)
- Ticket worktree / branch (removed after integration): `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/phone-vpn-path-951` / `design/phone-vpn-path-951`
- Accepted design base: `fd9a40a1` (`origin/personal`)
- Source (read only): `autobyteus-workspace-superrepo`, `origin/personal` `5e77d09f71`; the shipped extension 1.0.0 in `autobyteus-extensions`
- Baseline check: the in-scope components were compared with that source. They look the same; the shipped name "AutoByteus VPN" is taken over here. No refresh needed.
- Runtime: dev server on `127.0.0.1:3951` from this worktree. State lives in local storage; "Start again" on the review page resets it.
- Data: every name, address and code is invented (documentation address ranges).

## Review

- Review address: `/review-951` on the dev server (it ran on port 3951 of this computer during the review)
- The page is a review aid outside the product: the computer on the left, a stand-in for the phone on the right. The phone's camera sees the code that the computer shows at that moment, so a wrong scan is possible. Home screen, app store, WireGuard and Tailscale are plain stand-ins; only AutoByteus's screens are the design.
- Links: `?start=nothing | old | old-new-app | setup-first | setup-none | closed | port-changed | mixed`, `&phone=iphone`, `&lang=zh`.
- The product by itself: `/settings?section=extensions&extension=private-network-autobyteus`, `/nodes?nodeTab=phoneSetup`, `/android`, `/ios` with these local-storage keys (all `autobyteus.prototype.…`): `scenario` = `nodes_user`, `context` = `electron_internal`, and

| Key | Values new here |
| --- | --- |
| `abVpn` | `phone_on_vpn` (a second phone on the VPN, AutoByteus on it not connected), `new_code_unpaired` (address changed, AutoByteus never connected on that phone), `phones_mixed` (Pixel 8 with the old address, Galaxy S24 switched off, a new phone waiting for AutoByteus) |
| `phonePairing` | `vpn_first` (Phone access off, no phone), `vpn_old_phone` (a phone paired through Tailscale), `vpn_mixed` (the paired phones of `phones_mixed`), `android_way_tailscale` / `_vpn` / `_lan` / `_other` (a computer that can't be reached, by its address), `android_two_ways` |
| `phoneVpn` | `found` (on the VPN, the computer offers itself), `late` (on the VPN, nobody offers), none (not on the VPN) |
| `scannedCode` = `wireguard` | the next scan in the phone app sees the WireGuard code |
| `wireguardApp` = `missing` | WireGuard is not installed (Android) |
| `nobodyScans` = `on` | Phone Setup's code stays until it expires |

- What triggers what without the stand-in: a phone is on the VPN 6 s after its code is shown and AutoByteus on it connects 6 s later (`server_new`, `server`); it never connects with `phone_waits`; with `phone_code` only Phone Setup's code connects it, 8 s after it is shown; a phone with a new code is back after 8 s.
- Pictures of every state: `visual-references/`; the pictures of the review rounds are in the history (`453cd235`, folder `review-pictures/`).

## Decisions

- D1 "Add a phone" opens in place on the extension's page with its code at once: "Step 1 of 2", the caption "Scan with WireGuard" under the code.
- D2 When the phone is on the VPN, the code goes and one blue button stands there: "Next: connect AutoByteus". It opens Phone Setup's VPN tab with "Step 2 of 2", "Scan with AutoByteus" and the code. The page does not jump by itself, because AutoByteus's code lasts only 5 minutes.
- D3 If the owner taps Connect on the phone instead, both pages say "Pixel 9 is connected to Home Mac." by themselves.
- D4 Phone Setup's VPN tab says one true sentence and has the one button that helps now. With phones in different states: waits for AutoByteus, needs a new code, switch off, all connected. The code is the main button only for a phone that waits; with all connected it is Add another phone.
- D5 The port warning stands above the code, amber, while no device has come in from outside. "How to open it" unfolds in place, with Change the port; a changed port makes a new code.
- D6 A phone that never came is not in the list. Two phones never have the same name: "Pixel 9 (2)".
- D7 The phone app names the app for a WireGuard code, opens it, and looks again when the owner comes back.
- D8 "Can't reach" names only what the saved address needs. If the last computer can't be reached but has just added this phone to its VPN, the app offers it with one tap.
- D9 A link that opens the extension's settings brings that card into view.
- D10 Step 1 and Step 2 have one order: step, title, warning, code left, lines right, status, help, Close last.
- D11 Phone access stands beside the title with room, else under it, left-aligned.

## Review Log

- Round 1 sent 2026-12-25. The Solution Designer walked it: every start reaches its end. Two wording changes made: "One more code to scan" also names Next; Step 2's first line helps a phone without the app, and the small line there keeps only "Works once, for 5 minutes."
- Round 2, 2026-12-25: the Solution Designer reviewed logic and cleanness before the user and asked for seven changes. All made: Add another phone as the main button when all are connected; New code opens that phone's code; the order of mixed states with a new start; one layout for both steps; no small line in Step 2; "No app yet?" small and grey; Phone access aligned left when it goes under the title. Also fixed: at 390 px the subtitle and the code card were wider than their space. All starts walked again on Android and iPhone.
- Approved 2026-12-25: by the user in advance, on the condition of the Solution Designer's review (DEC-005); that review of round 2 (`453cd235`) passed. The user has not seen round 2 himself.
- After the review the Solution Designer added one state to the specification (UIS-003: the extension is still 1.0.0), without a new round or picture. It is not in the runnable reference. No other sentence or state changed after `453cd235`.
- Final check 2026-12-25: the path was clicked from the product's normal start (Settings › Extensions › AutoByteus VPN › Show settings › Add a phone › Next › Phone Setup › code › connected), without the review page; all ten journeys walked again; final pictures taken new.

## Integration And Cleanup

- Integration: `Completed` 2026-12-25. `personal` fast-forwarded from `fd9a40a1` to `0d1d6e9f` on `origin` and in the canonical checkout; the default branch had not moved, so nothing had to be merged into the ticket.
- Default-entry check at `0d1d6e9f`: the path opens from Settings › Extensions and ends with "Pixel 9 is connected to Home Mac.", without the review page.
- Cleanup: `Completed`. Dev server on 3951 stopped; worktree and branch removed.
- `/review-951` and the stand-in for a phone stay in the reference, for whoever builds this. Nothing in the product links to them.
