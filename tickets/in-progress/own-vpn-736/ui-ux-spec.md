# UI/UX Specification: Your VPN network provider (own-vpn-736)

## Status And User Confirmation

- Status: `Approved`
- Request / ticket: `own-vpn-736`, Project Task autobyteus-736 ("the WireGuard network provider: Use my own VPN"); the brief's "WireGuard" provider is "Your VPN" (`private-network-own-vpn`).
- Related requirements revision ID: none yet. 736's `requirements-doc.md` is written from this design by the Solution Designer.
- Related IDs: 736 investigation notes (decided direction, WireGuard/OpenVPN proofs, evidence 01–08); autobyteus-737 DEC-737-11 (switching on the node, a remote node keeps a way in), AC-017 (a peer whose provider is off is unavailable), REQ-014 (provider found by role), REQ-016 (paired-over label), FU-737-03 (`#network-providers` anchor, Task 745); Solution Designer checks C1–C9.
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- Review URL: `http://127.0.0.1:4736/nodes?nodeTab=manage` (desktop app context)
- Explicit user-confirmation reference: the founder told the Solution Designer on 2026-12-07 that the Solution Designer's validation is his approval ("you are validate okay after you're validate okay then you will implement"). The founder asked for that validation in this ticket's review. The Solution Designer (run `solution_designer_b2b085ced16d45479c46350d19ae49a2`) validated the design as approved with C9 fixed (message of 2026-12-07); C9 is fixed in this revision.
- Final check date: 2026-12-07

## Repository And Baseline Provenance

- Source repository: `/Users/normy/autobyteus_org/autobyteus-workspace-superrepo` (`autobyteus-web`)
- Selected frontend application or product surface: AutoByteus desktop web UI: Settings → Extensions, and Nodes → Manage Nodes
- Pinned source commit or revision: `032c69e8e15c3040e8160600bb4aa118b148a30b` (Extensions and Manage Nodes)
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`, branch `design/own-vpn-736` from `personal@37c2d57a`
- UI reference revision or commit: the final ticket commit on `personal` (recorded in `product-ticket.md`, Integration)
- Ticket folder: `tickets/done/own-vpn-736/` (in progress at `tickets/in-progress/own-vpn-736/`)
- Baseline report path: `/Users/normy/autobyteus_org/autobyteus-web-design/ui-baseline-report.md` (refresh `extensions-nodes-baseline-refresh-736`, accepted 2026-12-07)

## Problem And Design Rationale

- User problem and intent: Alex already runs a VPN (WireGuard, OpenVPN) between his computers. He wants his AutoByteus nodes to find and reach each other over it, without Tailscale, and to see honestly what it takes: install, choose the VPN, make the node visible, then control his own nodes with their access codes or pair with other people's nodes.
- Key UX decisions and why:
  1. **Install where the other providers are.** "Your VPN" is a card in Extensions → Network providers. Nothing is downloaded, so install is one short step. It installs **Off** when another provider is on, because one provider is on per node (`EXTENSION_ROLE_TAKEN`).
  2. **"Use this network" lives on the Nodes page's Private network card.** The card shows the VPN found (address and range), and the button is the confirmation. There is no second confirm: the address and range are on screen, and the choice is reversible (Stop using).
  3. **"Visible on my VPN" is the card's own visibility switch, relabeled.** This keeps one place for visibility per provider.
  4. **Found on your VPN offers both Control and Pair on every row.** A VPN carries no owner identity, so the UI never guesses whose node it is. Control needs the node's access code; Pair needs its owner's Accept.
  5. **Switching providers is one dialog,** reached from the card's "Switch to …" link and from the Extensions switch. It lists what changes: nodes paired over the old provider, controlled nodes this computer reaches over Tailscale, and a remote window that may lose its node. The switch runs on the node in one step (DEC-737-11). With several VPNs connected, the dialog asks which one (C9) so a remote node is never left without a network.
  6. **Honest states for the hard cases.** The card and pages state each hard case plainly: no VPN; VPN app disconnected; range unknown; range too large to search; several VPNs; a different VPN than the one chosen; Docker nodes; ports other than the defaults. No hidden magic: the node uses the chosen VPN again by itself only when the same range comes back.
- Alternatives considered and rejected:
  - A separate confirm step after "Use this network": redundant, since the range is already shown and Stop using undoes it.
  - Use offered on the extension page too: it would duplicate the Nodes card. The extension page shows facts and Stop using.
  - A separate "Visible on my VPN" section: one visibility control per provider is simpler.
  - Letting the user type a range when it is unknown: adds input most people can't answer. The node accepts connections from private addresses routed through that VPN instead (Solution Designer's backend rule).
  - Leaving the VPN choice to the card after a switch with several VPNs: strands a remote node (C9).

## Scope And Experience Goal

- User or actor: Alex, owner of several AutoByteus nodes on his own VPN; Sam, someone else with a node on the same VPN.
- Context: desktop app, this computer's own node (embedded window) or another node's window; en and zh-CN; 1440 px and 390 px.
- Goal: use the VPN this computer is already on as the node's private network, find other AutoByteus nodes there, and work with them safely.
- Observable success: the card reads "On Your VPN · 10.77.0.2."; found nodes are controlled by access code or paired by Accept; the access code carries the VPN address; switching between Tailscale and Your VPN says what changes and keeps a remote node reachable.
- In-scope surfaces and journeys: Extensions → Network providers (Your VPN card, its page, its switch); Nodes → Manage Nodes (Private network card, Found on your VPN, Asking to pair, Controlled nodes, Paired nodes rows, Create access code); the provider switch dialog.
- Non-goals: the phone over the VPN; a provider that runs WireGuard itself; importing VPN configuration files; searching ranges wider than /24; finding nodes on ports other than 29695 and 8000; Your VPN on Docker nodes.

## Related Requirements And Acceptance Criteria

| Behavior / Requirement / AC ID | UI/UX Obligation | Covered Journey / Surface / State |
| --- | --- | --- |
| 736 direction (investigation) | Use the VPN this computer is on; AutoByteus never connects it; nothing downloaded | UXJ-001, UIS-001, UIS-003 |
| 736 open question 1 | Use this network shows address and range; the button is the confirmation | UXJ-002, VIS-005 |
| 736 open question 2 | Visible on my VPN is the card's switch | UXJ-002, VIS-010 |
| 736 open question 3 / DEC-737-11 | Switch dialog lists paired-over nodes, controlled nodes, remote window; one step on the node | UXJ-005, VIS-033–044 |
| REQ-014 (737) | Provider found by role; card names it | UIS-002 |
| REQ-016 (737), C4 | "Paired over Your VPN" on VPN pairs; listed in switch-back dialog | VIS-015, VIS-043, VIS-044 |
| AC-017 (737), C5 | Peer whose provider is off: hollow not-reachable dot, "{provider} is not on" | VIS-036, VIS-044 |
| C1 | Range unknown: says so; Use works; Found can't search | VIS-022, VIS-023 |
| C2 | Empty Found list names other ports | VIS-028 |
| C3 | Docker node: Your VPN not available here | VIS-031 |
| C6 | Choice stored by range; a different VPN is offered, never used silently | VIS-026, VIS-027 |
| C7 | Several VPNs: one line each; "Also connected" | VIS-024, VIS-025, VIS-048 |
| C9 | Several VPNs at switch: choose inside the dialog | VIS-040, VIS-041, VIS-049 |
| C8 | `#network-providers` anchor: no design change (FU-737-03) | — |

## Visual Language

- Existing product language to preserve: the accepted baseline's Extensions cards (title, version, state pill, description, status line, Show settings / View log / Remove), Manage Nodes sections (white rounded-2xl cards, slate text, uppercase section labels), the Remove dialog style for the switch dialog, the extension page style of the Tailscale page.
- Layout structure: unchanged regions. The Private network part of This node either is an offer row (icon, title, provider, text, help, action on the right; stacked below a 36rem card width) or the found layout (uppercase label, network line plus "Switch to …" link, visibility row). Found on your VPN is its own section after Found on your local network.
- Grid, dimensions, spacing: the baseline's: px-5 py-4 sections; buttons h-9 (primary) and h-8 (row actions); VPN offer list max-w-xl, rows px-3 py-2; dialog max-w-lg p-6.
- Typography: baseline sizes: text-sm (14 px) body with leading-6; text-base section titles; text-lg dialog title; uppercase text-xs labels; addresses in the mono font (text-xs in found rows, text-sm in offer rows).
- Color values and semantic roles: primary blue-600 (Use this network, dialog confirm); emerald-500 visible switch and reachable dot; amber-50/200/900 notices (VPN app off, different VPN on the extension page, remote window, no VPN, unknown-owner warning); slate-500 secondary text; hollow `border-2 border-slate-400 bg-white` dot for not reachable.
- Surfaces, borders, radii: rounded-2xl section cards; rounded-lg offer list and dialog choice list with divide-y; rounded-md buttons; dialog shadow-xl over black/50.
- Controls, icons: the baseline's private-network icon, switch control, refresh icon (Look again), notice icon; native radios (blue-600) in the dialog's VPN choice.
- Hover, focus, disabled, feedback: baseline hover backgrounds (slate-50 / gray-50); focus rings blue-500; disabled at 50–60% opacity; spinners in buttons while working ("Using…", "Switching…").

### New Or Changed Components

| Component | Purpose | Variants And States | UI Reference Location |
| --- | --- | --- | --- |
| Your VPN extension card | Install, on/off, status | Not installed, Installing, Not ready, On, Off (standby), Not available on this node (Docker) | `components/settings/extensions/ExtensionCard.vue`, `prototype/nodes/private-network-world.mjs` |
| Your VPN extension page | Facts and Stop using | standby/off, no VPN, VPN app off, different VPN, found (one or several), in use (+ Also connected) | `prototype/extensions/pages/private-network-own-vpn/index.html` |
| Private network card (Your VPN) | Offer and use the VPN, visibility, switch link | offer (one, several, range unknown, different VPN), no VPN (setup), VPN app off (not ready), in use | `components/settings/nodes/PrivateNetworkCard.vue` |
| Found on your VPN | Nodes visible on the VPN | looking, list, empty, too large, range unknown, Control form, Pair waiting | `components/settings/nodes/VpnFoundCard.vue` |
| Provider switch dialog | Switch between providers | to Your VPN, back to Tailscale, choose a VPN, no VPN (blocked), switching | `components/settings/nodes/ProviderSwitchDialog.vue` |
| Paired node row | Provider label and reachability | Paired over Your VPN; provider not on (hollow dot) | `components/settings/nodes/NodeRow.vue` |
| Create access code | VPN address line | in use only | `components/settings/nodes/NodeCodePanel.vue` |

## Journey Inventory

| Journey ID | User / Context | Starting State | Goal | Completion State | Related IDs |
| --- | --- | --- | --- | --- | --- |
| UXJ-001 | Alex, this computer's node | No provider; VPN app connected | Install Your VPN | Installed, Not ready, VPN found | 736 direction |
| UXJ-002 | Alex | Installed, VPN found | Use the VPN and be visible | "On Your VPN · 10.77.0.2.", Visible on | Q1, Q2 |
| UXJ-003 | Alex | Using Your VPN | Control his Mac mini; pair with Sam's PC | Mac mini in Controlled nodes; Sam's PC "Paired over Your VPN" | D3, C4 |
| UXJ-004 | Alex | Using Your VPN | Give another node an access code | Code carries 10.77.0.2:29695 | 736 direction |
| UXJ-005 | Alex, this node or a remote window | Tailscale on, Your VPN installed off | Switch to Your VPN (and back) | New provider on; paired-over nodes marked not on | Q3, DEC-737-11, C9, AC-017 |
| UXJ-006 | Alex | Hard cases | Understand what to do | Each state's text and action | C1–C3, C6, C7 |
| UXJ-007 | Sam asks Alex's Mac mini | Mac mini visible | Owner decides | Accept / Reject | D3 |

## Journey Details

**UXJ-001 Install.**
1. Nodes → Manage Nodes → This node → Private network shows "No network provider…" and "Install one in Extensions" (VIS-001).
2. The link opens Settings → Extensions at Network providers. The Your VPN card is Not installed, with Install (VIS-002).
3. Install shows "Installing Your VPN 1.0.0" for about 1.4 s (VIS-003).
4. The card becomes On with a Not ready pill: "Connected to a VPN at 10.77.0.2. Use it in Nodes → Private network." (VIS-004).
5. Alternates:
   - while Tailscale is on, the card installs Off: "Not in use: Tailscale is this node's network provider." (VIS-037);
   - on a Docker node, the card is "Not available on this node" with its reason, and has no Install (VIS-031).

**UXJ-002 Use and be visible.**
1. Back on Nodes, the card offers the VPN: "Provider: Your VPN", "Connected to a VPN at 10.77.0.2 (10.77.0.0/24).", the help line, and the primary **Use this network** (VIS-005).
2. Pressing it shows "Using…" with a spinner (VIS-006).
3. The card switches to the found layout, "On Your VPN · 10.77.0.2.", with **Visible on my VPN** off (VIS-007).
4. Found on your VPN appears and looks: "Looking on 10.77.0.0/24…" (VIS-008), then lists the visible nodes (VIS-009).
5. Turning the switch on shows On in green (VIS-010).
6. Alternates (UXJ-006):
   - no VPN (VIS-018);
   - VPN app off (VIS-019, VIS-020);
   - range unknown (VIS-022, VIS-023);
   - several VPNs (VIS-024, VIS-048);
   - a different VPN (VIS-026, VIS-027);
   - turned off (VIS-021).

**UXJ-003 Control and Pair.** Each found row reads "{name} at {address}" and has Control and Pair.
1. Pair sends a request. The row says the request is waiting for its owner, with Cancel (VIS-011). When Sam accepts, Sam's PC moves to Paired nodes with "Paired over Your VPN" (VIS-015).
2. Control opens the inline form:
   - the amber notice that the VPN doesn't say whose node it is;
   - the access-code field with Add and Cancel;
   - the hint "Paste the access code made on {name} (This node → Create access code). It then moves to Controlled nodes." (VIS-012).
3. Add runs the access-code steps, and the Mac mini moves to Controlled nodes (VIS-014). The found list shows what remains (VIS-013).
4. Errors are the existing access-code errors (expired, wrong node, duplicate).

**UXJ-004 Access code.** While Your VPN is in use, This node → Create access code shows "Carries this node's VPN address, 10.77.0.2:29695." above the existing panel (VIS-016).

**UXJ-005 Switch.**
1. With Tailscale on and Your VPN installed, the card's network line has "Switch to Your VPN" (VIS-032). In Extensions, turning Your VPN's switch on opens the same dialog (VIS-038) instead of failing.
2. The dialog shows "Switch to Your VPN?" and the lead "{node} stops using Tailscale and uses your VPN at 10.77.0.2 (10.77.0.0/24).", then a bullet list (VIS-033):
   - the remote-window warning (amber), when the window reaches the node over the old network (VIS-039);
   - "Paired over Tailscale: …";
   - "This computer reaches {names} over Tailscale…", in the embedded window only;
   - "Tailscale stays installed…".
3. With several VPNs, the lead asks to choose. A radio list follows, and the confirm button stays disabled until one is chosen (VIS-040, VIS-041, VIS-049).
4. With no VPN connected, an amber notice replaces the list and the confirm button is disabled (VIS-042).
5. On confirm, the button shows "Switching…" (VIS-034). Then the card shows "On Your VPN · …" with "Switch to Tailscale" (VIS-035). Paired-over nodes show "Tailscale is not on" and the hollow dot (VIS-036).
6. Back to Tailscale: "{node} stops using Your VPN and goes back to Tailscale.", with "Paired over Your VPN: Sam's PC…" and, over the VPN, the remote-window warning (VIS-043). Afterwards Sam's PC shows "Your VPN is not on" (VIS-044).

**UXJ-007 Asking to pair.** Sam's PC appears under Asking to pair, named by its address ("…at 10.77.0.5:29695"), with Reject and Accept (VIS-030).

## Screen And Surface Specification

| Surface ID | Surface Name | Route / Entry | Purpose And Primary Action | Layout And Key Sections | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-001 | Your VPN card | `/settings?section=extensions`, Network providers | Install; on/off; status | Baseline extension card | VIS-002–004, 031, 037 |
| UIS-002 | Private network card (Your VPN) | `/nodes?nodeTab=manage`, This node | Use this network; Visible on my VPN; Switch to … | Offer row or found layout | VIS-005–007, 010, 018, 019, 021, 022, 024, 026, 032, 035 |
| UIS-003 | Your VPN page | Your VPN card → Show settings | Facts; Stop using | Extension page frame | VIS-017, 020, 025, 027, 054 |
| UIS-004 | Found on your VPN | Manage Nodes, after the found sections | Control / Pair | Section card with Look again | VIS-008, 009, 011–013, 023, 028, 029 |
| UIS-005 | Provider switch dialog | Card link or Extensions switch | Switch to … | Modal: title, lead, choice, bullet list, Cancel / confirm | VIS-033, 034, 038–043, 049, 050 |
| UIS-006 | Paired / Controlled rows | Manage Nodes lists | Provider label, dot | Baseline rows | VIS-014, 015, 036, 044 |
| UIS-007 | Create access code | This node → Create access code | VPN address line | Baseline code panel | VIS-016 |

## Interaction And State Transitions

| Transition ID | Surface / From State | User Action Or System Trigger | Immediate Feedback | Resulting State | Relevant Data Or Side Effect | Next Available Actions |
| --- | --- | --- | --- | --- | --- | --- |
| TR-001 | UIS-001 Not installed | Install | "Installing Your VPN 1.0.0" | On + Not ready (or Off if another provider is on) | Nothing downloaded | Show settings, Remove |
| TR-002 | UIS-002 offer | Use this network | "Using…" | In use, Visible off | Node accepts connections from the range (or, range unknown, from private addresses routed through that VPN); choice stored by range | Visible switch, Switch link, Create access code |
| TR-003 | UIS-002 offer (several) | Use this network on one line | That line's button spins | In use with that VPN | Others listed under "Also connected" on UIS-003 | Stop using on UIS-003 |
| TR-004 | UIS-002 in use | Visible on my VPN | Switch to On | Visible | Node answers looks with name and VPN address | — |
| TR-005 | UIS-004 row | Pair | Waiting for its owner, Cancel | Paired (on Accept) / declined (Pair again) | Pair records provider Your VPN | Unpair |
| TR-006 | UIS-004 row | Control, paste code, Add | Access-code steps | Controlled nodes | — | Open, Pair |
| TR-007 | UIS-002 in use | VPN app disconnects (system) | amber "Your VPN app is not connected…" | Not ready | — | Reconnect: same range → in use again by itself |
| TR-008 | UIS-002 vpnOff | A different VPN connects (system) | Offer: "The VPN this node used (…) is not connected. A different VPN is connected at …" | Offer | Never used silently | Use this network |
| TR-009 | UIS-002 / UIS-001 | Switch to … / turn the other provider on | Dialog loads its preview | Dialog | — | Cancel, choose VPN, confirm |
| TR-010 | UIS-005 | Confirm | "Switching…" | New provider on; old off; visibility off | One step on the node; finishes even if the window loses it | Switch back |
| TR-011 | UIS-003 | Stop using this network | "Stopping…" | Offer again; visibility off | — | Use this network |
| TR-012 | UIS-004 | Look again | Refresh icon spins | List refreshed | About 1.6 s for a /24 | — |

## State Behavior

| Surface / State | Trigger | Required Presentation And Copy | Available Actions | Recovery Or Exit | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-002 no VPN | No VPN interface | "No VPN found on this computer. Connect your VPN app first, such as WireGuard or OpenVPN." (quiet setup line) | — | Connect the VPN app | VIS-018 |
| UIS-002 VPN app off | Chosen VPN disconnected | amber icon and text: "Your VPN app is not connected on this computer. Turn it on: this node uses the VPN again by itself." | — | Reconnect | VIS-019 |
| UIS-002 range unknown | /32 address, no route | "Connected to a VPN at {address}. Your VPN doesn't say which addresses are on it." + help + Use | Use this network | — | VIS-022 |
| UIS-002 several VPNs | 2+ connected, none chosen | "Connected to {count} VPNs. Use the one your other AutoByteus nodes are on." + list "{address} · {range}" with Use per line | Use this network (per line) | — | VIS-024, 048 |
| UIS-002 different VPN | Chosen range gone, another connected | "The VPN this node used ({previous}) is not connected. A different VPN is connected at {address} ({range})." | Use this network | — | VIS-026 |
| UIS-002 turned off | Your VPN off, no other provider | Baseline setup-off line | Open Your VPN | Turn on | VIS-021 |
| UIS-004 empty | Nobody visible | "No other AutoByteus nodes visible on your VPN. … or that node uses a port other than 29695 or 8000: add it with its access code, or pair with it by its address." | Look again | — | VIS-028 |
| UIS-004 too large | Range wider than /24 | "Your VPN ({range}) is too large to look through. Add your own node with its access code under Controlled nodes, or pair with someone else's node by its address under Paired nodes." (no Look again) | — | — | VIS-029 |
| UIS-004 range unknown | Range not known | "Your VPN doesn't say which addresses are on it, so AutoByteus can't look through it. Add …" (no Look again) | — | — | VIS-023 |
| UIS-001 Docker | Node in a container | Pill "Not available on this node"; "This node runs in Docker and can't see this computer's VPN. Your VPN works for AutoByteus running directly on a computer." | — | — | VIS-031 |
| UIS-003 Also connected | In use, others connected | hint "Also connected: {address} ({range}). To use it instead, stop using this network, then choose it on the Nodes page." | Stop using | — | VIS-025 |
| UIS-005 no VPN | Switch to Your VPN, none connected | amber "No VPN is connected on {node}. Connect it first: switching now would leave {node} with no private network."; confirm disabled | Cancel | — | VIS-042 |
| UIS-006 provider off | Peer's provider not on | Hollow dot ("Not reachable"); amber "{provider} is not on" | Unpair | Switch back | VIS-036, 044 |

## Content, Labels, Validation, And Feedback

- Product voice: short, plain, second person; say what happens and what to do; no "WireGuard provider" naming; English status words from the extension server shown with `lang="en"` as in the baseline.
- Exact labels and texts: `localization/messages/en/ownVpn.ts` and `zh-CN/ownVpn.ts` (keys `nodes.ownVpn.*`, `nodes.providerSwitch.*`); `extensions.state.notAvailableNode`, `extensions.card.notAvailableContainer` in `extensions.ts`; extension status words `VPN_TEXT` in `prototype/nodes/private-network-world.mjs`; the extension page's texts and its zh map in its `index.html`. Main labels: "Your VPN", "Use this network", "Using…", "Visible on my VPN", "Found on your VPN", "Switch to {name}", "Switch to {to}?", "Switching…", "Stop using this network", "Paired over Your VPN", "Your VPN is not on", "network size not known".
- Empty, error and recovery messages: see State Behavior. Action failures show the node's message in red under the offer (`VPN_NOT_CONNECTED`) or in the dialog (`VPN_NOT_CHOSEN`, network errors).

### Form And Input Validation

| Field / Control | Input Type | Required | Validation Rule | Validation Trigger | Exact Message |
| --- | --- | --- | --- | --- | --- |
| Found row → Control → access code | text | yes | Existing access-code reading (format, expiry, node, duplicate) | Add | Existing access-code messages |
| Switch dialog → VPN choice | radio | yes when 2+ VPNs | One connected VPN chosen | Confirm stays disabled until chosen | — |

## Responsive And Platform Behavior

| Viewport Or Context | Range Or Condition | Layout And Navigation Changes | Interaction Changes |
| --- | --- | --- | --- |
| Card narrower than 36rem | e.g. 390 px window | Offer row stacks: action below the text; offer lines wrap the button under the address; found rows stack actions under the name | None |
| Dialog | 390 px | Full width minus 16 px margins; list and bullets wrap | None |
| Window on another node | `electron_external` | Remote-window warning in the dialog when the window reaches the node over the network being switched off | — |
| zh-CN | locale | All texts translated; extension page translated by its own map | — |

## Accessibility And Keyboard Behavior

- Accessibility target: the existing product's (keyboard reachable, named controls, visible focus).
- Focus: the dialog focuses Cancel on open; Esc and a click outside close it unless it is switching.
- Keyboard: all new buttons are native buttons; the VPN choice is a fieldset of native radios with a screen-reader legend ("The VPN to use"); the visibility control is the baseline `role="switch"` with `aria-checked`, labelled by "Visible on my VPN".
- Roles and live regions: the dialog has `role="alertdialog"` and `aria-modal`, labelled by its title and described by its lead; spinners sit beside `role="status"` texts; errors use `role="alert"`; dots have `role="img"` with "Reachable"/"Not reachable" labels.
- Contrast: baseline colours (slate-500 on white and darker; amber-900 on amber-50).

## Motion And Transitions

- Motion: only the baseline spinners (Using…, Switching…, Looking, Look again).
- Durations and easing: baseline.
- Reduced motion: spinners stop (`motion-reduce:animate-none`).

## Data, Contract, And Mock Boundaries

| Boundary / Data | UI Dependency | UI Reference Behavior | Production Behavior Required Or Still Unknown |
| --- | --- | --- | --- |
| VPN detection | Card, page, dialog | Seeded interfaces: address, range (or null), interface, connected | Detect VPN interfaces with their own address; range from netmask, else from routes. macOS/Windows routes being proven by the Solution Designer |
| Your VPN actions `status`, `useNetwork {address}`, `stopUsing`, `look` | UIS-002–004 | Simulated extension actions | Names and shapes are the design's; the contract is 736's design |
| Accepting connections | Use this network | Choice stored by range | Accept connections from private addresses whose route back goes through that VPN (Solution Designer's rule) |
| Look through the range | UIS-004 | Visible nodes answer; ≤ /24; about 1.6 s | Ask known ports 29695 and 8000 only |
| Provider switch `GET/POST /rest/private-network/provider-switch {to, address}` | UIS-005 | One step; `VPN_NOT_CONNECTED`, `VPN_NOT_CHOSEN`; visibility off after | DEC-737-11; endpoint shape decided in 736's design |
| Pair record `provider` without machine | UIS-006 | `private-network-own-vpn` while Your VPN is in use | C4 |
| `notAvailableReason: container` | UIS-001 | From the node's `runsInContainer` | Defined in 736's contract |
| Access code address | UIS-007 | VPN address while in use | Uses `vpnAddresses` from network facts |

## Final Visual Reference Inventory

All in `visual-references/`. Desktop references are 1440 × 900 element captures unless named 390.

| Visual ID | Journey / Surface / State | Viewport | Image Path | Requirements-Defining Visible Details | Explicitly Illustrative Fixture Content Or Permitted Variation |
| --- | --- | --- | --- | --- | --- |
| VIS-001 | UXJ-001 / UIS-002 no provider | 1440 | visual-references/VIS-001-nodes-no-provider.png | Baseline setup line and link | Node name, controllers |
| VIS-002 | UXJ-001 / UIS-001 not installed | 1440 | visual-references/VIS-002-extensions-not-installed.png | Name, version, pill, description, Install | Version number |
| VIS-003 | UXJ-001 / installing | 1440 | visual-references/VIS-003-extensions-installing.png | One install step text | Timing |
| VIS-004 | UXJ-001 / installed, Not ready | 1440 | visual-references/VIS-004-extensions-installed-not-ready.png | Not ready pill, status line | Address |
| VIS-005 | UXJ-002 / offer | 1440 | visual-references/VIS-005-card-offer.png | Provider line, found text, help, primary Use | Addresses, range |
| VIS-006 | UXJ-002 / Using… | 1440 | visual-references/VIS-006-card-using-busy.png | Spinner in button | — |
| VIS-007 | UXJ-002 / in use | 1440 | visual-references/VIS-007-card-in-use.png | "On Your VPN · {address}.", Visible label/help | Address |
| VIS-008 | UXJ-002 / looking | 1440 | visual-references/VIS-008-found-looking.png | "Looking on {range}…" | Range |
| VIS-009 | UXJ-002 / found list | 1440 | visual-references/VIS-009-found-list.png | Title, lead, rows with Control and Pair, Look again | Node names, addresses |
| VIS-010 | UXJ-002 / visible on | 1440 | visual-references/VIS-010-visible-on.png | Switch On | — |
| VIS-011 | UXJ-003 / pair waiting | 1440 | visual-references/VIS-011-pair-waiting.png | Waiting text, Cancel | — |
| VIS-012 | UXJ-003 / control form | 1440 | visual-references/VIS-012-control-code.png | Amber notice, code field, Add/Cancel, hint | Code value |
| VIS-013 | UXJ-003 / found after (empty) | 1440 | visual-references/VIS-013-found-after.png | Empty text with ports | — |
| VIS-014 | UXJ-003 / controlled | 1440 | visual-references/VIS-014-controlled-mac-mini.png | Mac mini in Controlled nodes at its VPN address | Server version |
| VIS-015 | UXJ-003 / paired over Your VPN | 1440 | visual-references/VIS-015-paired-over-your-vpn.png | "Paired over Your VPN" tag | docker row, agent counts |
| VIS-016 | UXJ-004 / access code | 1440 | visual-references/VIS-016-access-code-vpn-address.png | "Carries this node's VPN address, {address}." | Code, QR, countdown |
| VIS-017 | UIS-003 in use | 1440 | visual-references/VIS-017-extension-page-in-use.png | Facts, reach line, Stop using | Values |
| VIS-018 | UXJ-006 / no VPN | 1440 | visual-references/VIS-018-card-no-vpn.png | Quiet setup line, no action | — |
| VIS-019 | UXJ-006 / VPN app off | 1440 | visual-references/VIS-019-card-vpn-off.png | Amber icon and text | — |
| VIS-020 | UIS-003 VPN app off | 1440 | visual-references/VIS-020-extension-page-vpn-off.png | Amber alert, facts, Stop using | Values |
| VIS-021 | UXJ-006 / turned off | 1440 | visual-references/VIS-021-card-turned-off.png | Baseline setup-off line | — |
| VIS-022 | C1 / range unknown | 1440 | visual-references/VIS-022-card-range-unknown.png | Range-unknown sentence, Use | Address |
| VIS-023 | C1 / found range unknown | 1440 | visual-references/VIS-023-found-range-unknown.png | Guidance, no Look again | — |
| VIS-024 | C7 / two VPNs | 1440 | visual-references/VIS-024-card-two-vpns.png | Count line, list with Use per line | Addresses, ranges |
| VIS-025 | C7 / Also connected | 1440 | visual-references/VIS-025-extension-page-also-connected.png | Also-connected hint | Values |
| VIS-026 | C6 / different VPN | 1440 | visual-references/VIS-026-card-different-vpn.png | Previous range, new address, Use | Values |
| VIS-027 | C6 / page | 1440 | visual-references/VIS-027-extension-page-different-vpn.png | Amber alert, facts, not in use, Stop using | Values |
| VIS-028 | UIS-004 empty | 1440 | visual-references/VIS-028-found-empty.png | Empty text with ports | — |
| VIS-029 | UIS-004 too large | 1440 | visual-references/VIS-029-found-too-large.png | Guidance, no Look again | Range |
| VIS-030 | UXJ-007 / request | 1440 | visual-references/VIS-030-request-from-sam.png | Request by address, Reject/Accept | Name, address |
| VIS-031 | C3 / Docker | 1440 | visual-references/VIS-031-extensions-docker-not-available.png | Pill and reason; no Install | — |
| VIS-032 | UXJ-005 / switch link | 1440 | visual-references/VIS-032-card-tailscale-switch-link.png | "Switch to Your VPN" link | Account |
| VIS-033 | UXJ-005 / dialog | 1440 | visual-references/VIS-033-switch-dialog.png | Title, lead, bullets, buttons | Names |
| VIS-034 | UXJ-005 / switching | 1440 | visual-references/VIS-034-switch-dialog-switching.png | "Switching…" spinner | — |
| VIS-035 | UXJ-005 / after | 1440 | visual-references/VIS-035-card-after-switch.png | "On Your VPN", "Switch to Tailscale" | Address |
| VIS-036 | AC-017 / Tailscale not on | 1440 | visual-references/VIS-036-paired-tailscale-not-on.png | Hollow dot, "Tailscale is not on" | Names |
| VIS-037 | UIS-001 standby | 1440 | visual-references/VIS-037-extensions-standby.png | Off pill, standby text | — |
| VIS-038 | UIS-005 from Extensions | 1440 | visual-references/VIS-038-extensions-switch-dialog.png | Same dialog | Names |
| VIS-039 | UIS-005 remote window | 1440 | visual-references/VIS-039-switch-dialog-remote-window.png | Amber remote-window line first | Node names |
| VIS-040 | C9 / choose VPN | 1440 | visual-references/VIS-040-switch-dialog-choose-vpn.png | Choose lead, radio list, confirm disabled | Addresses |
| VIS-041 | C9 / chosen | 1440 | visual-references/VIS-041-switch-dialog-vpn-chosen.png | Selected radio, confirm enabled | — |
| VIS-042 | UIS-005 no VPN | 1440 | visual-references/VIS-042-switch-dialog-no-vpn.png | Amber notice, confirm disabled | Node name |
| VIS-043 | UXJ-005 back, remote over VPN | 1440 | visual-references/VIS-043-switch-back-dialog-remote.png | "over Your VPN" remote line, paired-over line | Names |
| VIS-044 | C4/C5 after back | 1440 | visual-references/VIS-044-paired-your-vpn-not-on.png | "Paired over Your VPN", "Your VPN is not on", hollow dot | Address |
| VIS-045 | 390 / Extensions | 390 | visual-references/VIS-045-390-extensions-installed.png | Wrapping, pill under title | — |
| VIS-046 | 390 / offer | 390 | visual-references/VIS-046-390-card-offer.png | Stacked offer, button below | — |
| VIS-047 | 390 / found | 390 | visual-references/VIS-047-390-found-list.png | Stacked rows | — |
| VIS-048 | 390 / two VPNs | 390 | visual-references/VIS-048-390-card-two-vpns.png | Lines wrap the button | — |
| VIS-049 | 390 / choose VPN | 390 | visual-references/VIS-049-390-switch-dialog-choose-vpn.png | Dialog at 390 | The grey second row is the hover state |
| VIS-050 | zh / dialog | 1440 | visual-references/VIS-050-zh-switch-dialog.png | Chinese texts | — |
| VIS-051 | zh / in use | 1440 | visual-references/VIS-051-zh-card-in-use.png | Chinese texts | — |
| VIS-052 | zh / found | 1440 | visual-references/VIS-052-zh-found-list.png | Chinese texts | — |
| VIS-053 | zh / two VPNs | 1440 | visual-references/VIS-053-zh-card-two-vpns.png | Chinese texts | — |
| VIS-054 | zh / page | 1440 | visual-references/VIS-054-zh-extension-page-two-vpns.png | Chinese page texts | Status line stays English (server words) |

## Linked UI Reference Evidence

- Runnable UI reference: the design repository at the integrated `personal` revision; `pnpm dev --port <port>`, then open `/nodes?nodeTab=manage` with the desktop context.
- Ticket record: `product-ticket.md` (decisions D1–D14, review log, integration).
- Run instructions: starting states in localStorage `autobyteus.prototype.ownVpn`: (none), `used`, `vpn_off`, `no_vpn`, `nothing_found`, `large`, `no_range`, `two_vpns`, `vpn_changed`, `off`, `switch`, `switch_two`, `switch_no_vpn`, `back`, `mac_mini`, `mac_mini_request`. Other windows:
  - Office Mac over Tailscale: `scenario=nodes_user`, `context=electron_external`, `phonePairing=remote_tailscale`;
  - Office Mac over the VPN: the same with `phonePairing=remote_vpn` (with `back`);
  - a Docker node: `scenario=nodes_user`, `context=electron_external`.

  Reload resets the world. Review access code for Alex's Mac mini: in `product-ticket.md`.
- Mocked boundaries and limitations: everything under the UI is the simulated world (`prototype/nodes/private-network-world.mjs`). Accounts, addresses, node names and codes are invented. `openNodeWindow` does nothing, so the Mac mini's own side is shown with `mac_mini` and `mac_mini_request`.

## Implementation Fidelity Boundary

- Must preserve: the surfaces, states, texts (en, zh-CN), control placement, the dialog's contents and disabled rules, the one-step switch, never using a different VPN silently, Control and Pair on every found row, and the paired-over labels and dots.
- Not prescribed: store and action names, endpoint paths, the world's timings (install 1.4 s, look 1.6 s, switch 1.8 s), and the seeded starting states.
- Allowed to vary: node names, addresses, ranges, interface names, versions, codes, counts and dates.
- Responsive: as above; container-width stacking at 36rem from the baseline.
- Design-system constraints: the baseline's Tailwind classes and components.

## Out Of Scope

- Phone access over the VPN; a provider that runs WireGuard itself; importing VPN configuration files; searching ranges wider than /24; discovery on ports other than 29695 and 8000; Your VPN on Docker nodes; VPNs that act like a local network (OpenVPN "tap", ZeroTier), which the page names as not recognised.

## Open Decisions And Risks

- The VPN range on macOS and Windows comes from routes. The Solution Designer's macOS runner proof is in progress; if it shows otherwise, the range-unknown state (VIS-022, VIS-023) covers the fallback.
- One client reaching another client through a VPN server depends on the server forwarding traffic. The empty-state text names it.
- The `#network-providers` anchor needs Task 745 (FU-737-03) in the real app.

## Final Consistency Check

- User confirmation is recorded: `Yes` (the founder's delegation to the Solution Designer's validation)
- Design repository/root, source pin, and UI reference revision are recorded: `Yes`
- Ticket record, ticket folder, and linked artifacts agree: `Yes`
- Every in-scope journey is specified: `Yes`
- Every surface and state needed to define the approved experience has an applicable final visual reference: `Yes`
- Every section covers the affected scope or is marked `Unchanged — follows baseline` or `N/A`: `Yes`
- Recorded visual, content, responsive, accessibility, and motion values come from the existing product or the approved change: `Yes`
- UI reference, screenshots, and this specification agree: `Yes`
- Final visuals are production-quality and contain no unintended placeholders, generic starter styling, clipping, overlap, or visual drift: `Yes`
- Every visible detail is requirements-defining unless an explicit illustrative or permitted-variation entry says otherwise: `Yes`
- Mocked boundaries and unresolved production behavior are explicit: `Yes`
- Design repository artifact and visual-reference paths agree with this specification: `Yes`
