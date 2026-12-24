# UI/UX Specification: the "AutoByteus WireGuard VPN" network provider (autobyteus-vpn-945)

## Status And User Confirmation

- Status: `Main path approved; the seven changes and the phone app's first screen await approval`
- Request / ticket: `autobyteus-vpn-945`, Project Task autobyteus-945
- Requirements: `requirements-doc.md` SR-002, `product-design-request.md`, `product-design-review.md` in `/Users/normy/autobyteus_org/autobyteus-worktrees/autobyteus-945-vpn-server/tickets/in-progress/autobyteus-945-vpn-server/`
- Confirmation so far: the Solution Designer (run `solution_designer_70b3af20618c4bbab3ee426ea0b13e0b`) approved the main path on 2026-12-24 for commit `8662630c` ("the main path is approved, it is clean and simple"); his check is the approval for this ticket.
- Open choice: how the phone app connects after the scan, by itself or with one tap (see [Phone app](#phone-app-android-and-iphone)).
- Review URL: `http://127.0.0.1:3945/settings?section=extensions` (local only)

## Repository And Baseline Provenance

- Design repository: `/Users/normy/autobyteus_org/autobyteus-web-design`, branch `design/autobyteus-vpn-945`, accepted base `6d1adf32`
- Source (read only): `autobyteus-workspace-superrepo`, `autobyteus-web`, `origin/personal` `3060fe3960` (1.5.21-beta.2)
- Baseline: `ui-baseline-report.md` and the accepted designs since. The in-scope files were compared with that source revision: current, no refresh.

## Problem And Design Rationale

The owner wants his computers and phones on one private network without another product's account, server software or administrator password. "I install this extension, then I can configure very easily. That's the goal."

1. **One button starts it.** Install opens the settings by themselves; Start is the only main action. Everything has a default: the address is found, the port is 51820, the name comes from the computer.
2. **Everything is on the extension's own page**: Start, Join, the port, the devices, the address. The Nodes page and Phone Setup only show and link.
3. **One thing AutoByteus can't do is said once**: opening the port. A note says where, and disappears when a device has connected from outside. No test is promised; the first device that connects is the proof.
4. **A computer joins with one pasted code, a phone with one scan.**
5. **Optional things wait behind a link**: a cloud server, another port, a domain name, a WireGuard file. None of them is a step on the main path.
6. **Every problem names one next step.** Where there is nothing to do, it says that AutoByteus keeps trying.
7. **Nobody removes a device to repair it.** A device that missed a change shows "Old address" and "New code"; its row, name and rights stay.
8. **Stopping says who it hits.** Turn off, Remove and switching to another provider name the devices.
9. **Not set up is not an error.** Right after Install every network provider's card is grey, "Not set up".

## Scope And Experience Goal

In scope: the extension's card and page; its lines on Nodes; its tab in Phone Setup; the switch dialog; the first screen of the Android and iPhone apps after the scan; English and Chinese (the phone apps are English only); 1440 px and 390 px.

Not in scope: payment; changes to how Tailscale and "Your VPN" work (only their colour right after Install changes); the router's or a cloud provider's own pages; the command-line program behind the cloud command.

The product name is in one place, `prototype/autobyteus-vpn/productName.mjs`, because it needs the trademark owner's permission; the fallback is "AutoByteus VPN". The extension id `private-network-autobyteus` never carries the mark. No WireGuard logo anywhere. The page always ends with "WireGuard is a registered trademark of Jason A. Donenfeld." (not translated).

## Journeys And Requirements

| Journey | Steps | Pictures | Requirements |
| --- | --- | --- | --- |
| J1 Start at home | Install → settings open → Start → note: open UDP port 51820 on the router | 001, 002, 005, 070 | UC-002, REQ-001–003, AC-001 |
| J2 Start in a cloud or Docker | "On a cloud server?" → copy the command → on the server it prints a join code and an access code → paste the join code under Join here. A Docker node has the same Start | 003, 007, 008 | UC-001, REQ-011, AC-008, AC-012 |
| J3 Add a computer | Add a computer → Copy → on the other computer: Install, paste under Join → both show Connected; its nodes are under "Found on your VPN" → Control or Pair | 009, 026, 042, 043, 071 | UC-004, REQ-004, REQ-005, AC-002 |
| J4 Add a phone | Add a phone → Phone Setup shows one QR code → scan it in the WireGuard app, turn the switch on → open AutoByteus: connected | 050, 051, 053, 055, 072, 080–083 | UC-005, REQ-013, AC-007, AC-010 |
| J5 A computer without AutoByteus | Add a computer → "No AutoByteus on that computer?" → name → Save file | 011 | UC-006 |
| J6 Devices | See who is connected; Remove → confirm | 012, 013 | UC-007, REQ-006, AC-004 |
| J7 Domain name, address, port | Address → Change → Save. Or in the note: Change the port | 006, 014–017 | UC-003, UC-011, REQ-003, REQ-014, REQ-015, AC-011 |
| J8 After a change | A row with "Old address" → New code (computer, phone) or New file → the row is normal again | 017–020, 058, 059 | UC-008, UC-011, REQ-015, AC-011 |
| J9 Something is wrong | See [Problems](#problems) | 004, 010, 018, 021–025, 027, 052, 054, 084 | UC-002, UC-008, REQ-009 |
| J10 Stop, switch, remove, leave | Switch off, Remove, switch provider, Leave this VPN | 028–034 | UC-009 |
| J11 Other providers | Unchanged, except grey "Not set up" after Install | 035 | UC-010, AC-009 |

Picture numbers are `VIS-0NN`; see the [inventory](#final-visual-reference-inventory).

## Screens And Behaviour

### Extension card

| State | Badge | Line under the description |
| --- | --- | --- |
| Not installed | Not installed (grey), Install | none |
| Not set up | **Not set up** (grey) | none for this provider; Tailscale and "Your VPN" keep their own line |
| Starting | as today | Starting… / 正在启动… |
| Running | On (green) | The VPN runs on this computer. / VPN 正在这台电脑上运行。 |
| Joined | On (green) | On the VPN of {server}. / 已加入 {server} 的 VPN。 |
| Server silent | Not ready (amber) | {server} does not answer. / {server} 没有响应。 |
| Address changed | Not ready | Devices can't find this computer. / 设备找不到这台电脑。 |
| On another network | Not ready | Devices can't reach this computer. / 设备无法连接到这台电脑。 |
| Address not found | Not ready | The VPN needs this computer's internet address. / VPN 需要这台电脑的公网地址。 |
| Port in use | Not ready | The VPN is not running. / VPN 未运行。 |
| Off | Off (grey) | Off: the VPN is stopped. / 已关闭：VPN 已停止。 (joined or not set up: Off. / 已关闭。) |
| Off, another provider on | Off | Not in use: {provider} is this node's network provider. / 未使用：{provider} 是此节点的网络提供者。 |

- After Install, and after a switch to it, the settings open by themselves when it is not set up. Only for this provider.
- Turning off: "The VPN ends for every device: {names}. When you turn it on again, no device needs a new code." / 所有设备的 VPN 都会断开：{names}。重新打开后，设备无需新的加入码。 With no device there is no question.
- Remove: "The VPN ends for every device: {names}. To use it again, you add each one again." / 所有设备的 VPN 都会结束：{names}。以后再使用时，需要重新添加每台设备。 On a joined computer: "This computer leaves the VPN of {server}. To come back, it needs a new code." / 这台电脑将离开 {server} 的 VPN。要重新加入，需要新的加入码。
- In both dialogs Cancel stands first, so the destructive button is not where the pointer was.

### Page: not set up (VIS-002, 003, 004)

- **Start the VPN on this computer**: one sentence, Start. While it works: "Starting…", no second press.
- **On a cloud server?** folds open below Start: one sentence, the command in a read-only field (click selects all), Copy → Copied. `autobyteus vpn start` is a **placeholder**; the page prints whatever command the product has (constant `COMMAND`).
  What the command must print, in this order: the join code, the access code, and "Allow UDP port 51820 in your provider's firewall." Both codes are pasted elsewhere, so each is on its own line.
- **Join a VPN you already started**: field `abvpn_…`, Join. An error stands above the field, in words, and says what to do: empty, not a code, expired, used, made here, no answer. The typed code stays.
- After joining, the page shows "Show the nodes on this VPN" (opens Nodes) and "Leave this VPN".
- The join code carries the server's public and local address, and its expiry; nothing of that is shown.

### Page: the port note (VIS-005, 006, 007, 008)

Shown until a device has connected from outside, then never again unless the port changes.

| Where the server runs | Lines, in order |
| --- | --- |
| At home or unknown | At home: forward it to this computer, {local address}. · On a cloud server: allow it in the firewall. · Already used on your router? Change the port |
| In Docker | the same, first: publish it from the container, as {port}:{port}/udp; and forward it to the computer that runs Docker |
| Known to be in a cloud | Allow it in your cloud provider's firewall. |

- **Change the port** replaces that line with a small form in the note: UDP port, Save, Cancel. Enter saves, Escape cancels. The port is 1024 to 65535, otherwise the error stands under the field.
- "A device doesn't connect?" folds open with three checks. The advice about a public IPv4 address stays (decided in the review).

### Page: devices (VIS-009 to 013, 017 to 020)

- One row per device: dot, name, state, actions. The dot is never the only sign; the state is always in words.

| State | Dot | Actions |
| --- | --- | --- |
| Connected / 已连接 | green | Remove |
| Not connected yet / 尚未连接 | grey | Remove |
| Last seen {when} / 上次在线：{when} | grey | Remove |
| Reconnecting… / 正在重新连接… | grey | Remove |
| Old address / 旧地址 (amber words) | grey | New code (a file: New file), Remove |

- **Add a computer** opens a panel in place of the two buttons: one sentence, the code (click selects all), "Works once, for 30 minutes.", Copy, Close. The panel turns into "{name} joined." when it is used. An expired code is replaced by "The code expired." and New code.
- **No AutoByteus on that computer?** replaces the panel by: name of the computer, Save file. Afterwards it says to import the file and then delete it, because whoever has it can use the VPN.
- **Add a phone** opens Phone Setup on this VPN's tab.
- **Remove** asks in the row, Cancel first. A computer is cut off; a phone is cut off **and its access to this node is revoked**, and the question says so.
- **New code** for a computer: the panel opens in that row; the owner pastes the code on that computer under Join (on a computer that gets no answer the Join field is on the page already). For a phone: Phone Setup opens with that phone's new code. **New file** saves at once.
- A new code replaces the device's old entry. Its row, name, address on the VPN and access stay. When the device connects the row is normal by itself, and nothing else has to be pressed.

### Page: address (VIS-014 to 017, 021 to 023)

- One line: "{address}, UDP port {port} Change". While the address is a bare one: "A home address can change. A domain name keeps up with it."
- **Change** opens the form: internet address or domain name, UDP port, Save, Cancel. For a bare address one line says "AutoByteus asks an outside service for this address."
- A domain name adds a checkbox "This computer keeps the domain name up to date" ("Not needed if your router does it."). Checked, it asks for the domain provider, user name and update password; "Other" also asks for the update address. The two named providers are **placeholders** for the short list that is built. The password is write-only: it is never shown again.
- Save checks the provider before it closes ("Checking…"). Refused or incomplete input stays in the form with the error above the buttons.
- **After Save**: a connected computer learns the change by itself and shows "Reconnecting…" until it is back. Every other device shows "Old address". A line under Address names them: "{names} don't know the change yet. Give each a new code above." It is gone when the last one is back.

### Problems

| Problem | What the page says | Next step |
| --- | --- | --- |
| Public address changed, no domain name (018) | This computer's internet address changed | Use a domain name; then New code in each row |
| Public address not found (023) | This computer's internet address was not found | Enter it, Save |
| This computer is on another network (024) | Take it back to the network where the port is open. | none here; Add is hidden, because a new device could not connect |
| Port in use (025) | Another program uses UDP port {port} | Try again; or Change the port, with its cost said first |
| Domain provider refused the password (021) | {domain} was not updated | Enter the password |
| Domain provider does not answer (022) | It keeps trying. | none |
| Joined computer gets no answer (027) | Check that {server} is on. This computer keeps trying. | Wait, or Join with a new code. One screen for "off", "address changed" and "removed there": a silent server can't tell them apart |
| Phone does not connect (052) | Three checks: the switch, mobile data, the port | New code |
| Phone app asks for a code (054) | "AutoByteus asks for a code?" shows Phone Setup's usual code | Scan it in AutoByteus |

While there is a problem, Add a computer and Add a phone are secondary buttons, and they are hidden when a new device could not connect.

### Nodes page (VIS-040 to 043)

- Private network card: "Provider: {name}", "Not set up yet." with "Open {name}"; set up: "On {name} · {address}." and "Visible on my VPN", which is **on by default** for this provider.
- "Found on your VPN" lists the nodes of the network with Control and Pair, as for the other providers. A join code gives no control: that needs an access code.
- 390 px: "Open {name}" stands under the text at full width.

### Phone Setup (VIS-050 to 059)

- The tab carries the provider's name and "Recommended" while this provider is on. At 390 px the tabs stand in a column and the name wraps.
- **Add**: three steps and Show QR code. With the code on screen: "Waiting for the phone…". On the VPN: steps 1 and 2 are ticked, the code is dimmed, step 3 is bold, "Waiting for AutoByteus…". Connected: "{phone} is connected to {node}."
- The code is shown once and is made new each time. Only one phone waits at a time: a new code replaces an unused one.
- **Renew** (from New code): two steps, first delete the old entry in WireGuard. Ends with "{phone} is back on your VPN." and a way back to the extension.
- On a joined computer: "To add a phone to the VPN, open Phone Setup on {server}." and today's code for a phone that is on the VPN already.
- Phone access off: as for every other way today.
- Connected phones: the line under the phone's name wraps instead of being cut.

### Switching provider (VIS-032 to 034)

- To this provider, never set up: "{node} will stop using {from}. Then start or join the VPN in the settings of {to}." Afterwards its settings open.
- Away from a running server: the dialog names the devices for which the VPN ends.
- A window that reaches the node only through the provider that would be switched off can't switch to a provider that is not set up. The dialog says why and has no confirm button.

### Phone app (Android and iPhone)

Reached after the scan, when AutoByteus is opened. The phone app can't read the WireGuard app.

| Situation | Screen |
| --- | --- |
| No node saved, the phone is on a VPN | "Looking for your computer on the VPN…", 3 seconds at most; Scan works meanwhile (080, 087) |
| Found, variant A: by itself | "Connecting to Home Mac" → "Connected to Home Mac" → the app (081, 082) |
| Found, variant B: one tap | "Home Mac is on your VPN. Connect only if this is your computer." Connect to Home Mac; Scan a code instead (083, 086) |
| Not found, or found too late | Today's first screen, "Scan the QR code on your computer" (084) |
| Nodes are saved already | A row "Found on your VPN: Home Mac, Connect" above Your nodes. **It never connects by itself here** (085) |
| No VPN on the phone | Today's screen at once, no looking |

- It looks when the app opens and when it comes back to the front, so the owner can go to WireGuard, turn the switch on and return.
- The node answers only for a phone its owner has added, recognised by that phone's own VPN key, once, within 30 minutes of making the code. Afterwards, or for any other phone, today's scan.
- **Recommendation:** build A only if the app can be sure that the answering computer is the one that added this phone. The app itself has nothing to check that with, because the scan went to another app and any network can use the same private address; unless the proof finds a way, build B. B is one tap, and it is still one scan.
- With B, step 3 in Phone Setup becomes: "Open AutoByteus on the phone and tap Connect." / 在手机上打开 AutoByteus，点按 Connect。
- The first screen's sentence now says "press Show QR code", as Phone Setup's button is called.

## Visual Language

Existing values only; nothing new in the shared style.

- The page uses the extension page look of the product: 14 px text, line height 1.5, headings 14 px semibold, content at most 600 px wide, 8 px between related lines, a 1 px `#e5e7eb` rule between parts.
- Buttons: primary `#2563eb`, secondary white with `#d1d5db`, danger `#dc2626`; radius 6 px, padding 8/16 px. Text actions `#1d4ed8`; quiet ones (Remove, Leave) `#4b5563`.
- Notes: blue `#eff6ff` / `#1e3a8a` for what to do, amber `#fffbeb` / `#78350f` for a problem, radius 8 px, padding 12/14 px. "Old address" and the line that names devices: `#92400e`.
- Panels: `#f9fafb`, radius 8 px, padding 14 px. Codes and the command: monospace 13 px.
- Card badges and dots are the product's own; "Not set up" uses the grey of "Off" without a dot.
- The phone app's screens use the app's first-launch layout: 72 px icon tile, title 22 px, buttons 56 px high.

## Responsive, Keyboard, Motion

- 390 px: one column; buttons and long names wrap; no sideways scroll. A device row keeps name and state on one line with its actions. The domain fields stand below each other (1440: provider, user, password in one row; with "Other" two by two).
- Every action is a button or a labelled field and works with the keyboard; the focus ring is 2 px `#3b82f6`. An opened form takes the focus in its first field; Cancel, Close and Escape return the focus to the button that opened it.
- Errors, problems, waiting and results are announced as alert or status text.
- Motion: the spinner and the 150 ms turn of the fold arrow only; reduced motion stops the spinner.

## Data, Contract, And Mock Boundaries

Everything under the interface is simulated in the browser (`prototype/autobyteus-vpn/autobyteusVpnWorld.mjs`). No VPN, key, router, domain provider or phone is real. All names, addresses and codes are invented (documentation address ranges, example domains, `10.94.0.0/24` for the VPN).

Simulated timing is illustrative: a phone joins 6 s after the code is shown, AutoByteus opens 6 s later, a device with a new code is back after 8 s.

Additions the design needs, to be decided in the architecture:

| Addition | For |
| --- | --- |
| Extension item: `needsSetup` | the grey "Not set up" for every network provider; opening the settings after Install (this provider) |
| Extension item: `removeWarning`, translated like `turnOffWarning` | naming the devices in the Remove dialog |
| Page message `{ openPage: 'phoneSetup' \| 'manageNodes', device? }` | Add a phone; a phone's new code; Show the nodes. These two pages only |
| Page message `{ saveFile: { fileName, content } }` | the WireGuard file; a sandboxed page can't save by itself |
| Provider: who is on the VPN, make/renew a phone's code, "phone is on the VPN" | Phone Setup's tab |
| Phone app: ask for "the node that has just added me" | the first screen after the scan |

`turnOffWarning` and the translated status lines come from autobyteus-834's design.

Placeholders to replace: the cloud command, "about 5 MB", the list of domain providers. Not promised anywhere: that the port is open, how fast a phone recovers, that every router works.

## Final Visual Reference Inventory

Folder: `visual-references/`. Desktop: `VIS-NNN-<name>-<en|zh>-<1440|390>.png`, four pictures each. Phone app: `VIS-08N-<name>.png`, 390 px, English.

Layout, words, order and colours in the pictures are binding. Computer and phone names, addresses, codes, QR contents, dates, "5 MB", the command, "Example Domains", and the other extensions' cards are illustrative.

| ID | Shows | Starting state (see `product-ticket.md`) |
| --- | --- | --- |
| VIS-001 | Not installed | none |
| VIS-002 | Installed, not set up | `installed` |
| VIS-003 | "On a cloud server?" open | `installed` |
| VIS-004 | Join: the code expired | `installed` |
| VIS-005 | Started at home, port note and its checks | `server_new` |
| VIS-006 | Change the port in the note | `server_new` |
| VIS-007 | Started on a Docker node | Docker node's window |
| VIS-008 | Started on a cloud server | `cloud` |
| VIS-009 | Add a computer: the code | `server` |
| VIS-010 | Add a computer: the code expired | `server` |
| VIS-011 | A computer without AutoByteus: the file | `server` |
| VIS-012 | Devices | `server` |
| VIS-013 | Remove a phone | `server` |
| VIS-014 | Change the address | `server` |
| VIS-015 | A domain name with "Other" provider | `server` |
| VIS-016 | A domain name in use | `server_domain` |
| VIS-017 | After changing the port | `server`, port 51900 |
| VIS-018 | Public address changed | `address_changed` |
| VIS-019 | A computer's new code | `address_changed` |
| VIS-020 | A new file | `address_changed` |
| VIS-021, 022 | Domain provider: refused, no answer | `domain_refused`, `domain_unreachable` |
| VIS-023 | Public address not found | `address_unknown` |
| VIS-024 | On another network | `away` |
| VIS-025 | Port in use | `port_in_use` |
| VIS-026, 027 | Joined; the server does not answer | `joined`, `joined_no_answer` |
| VIS-028 | Leave this VPN | `joined` |
| VIS-029, 030 | Turn off: the question; off | `server` |
| VIS-031 | Remove the extension | `server` |
| VIS-032, 033 | Switch to it; switch away from it | `standby`, `server_and_tailscale` |
| VIS-034 | Switch from another computer's window | remote window |
| VIS-035 | Tailscale right after Install: grey | Tailscale installed |
| VIS-040 | Nodes: not set up | `installed` |
| VIS-041, 042 | Nodes: the server; a joined computer | `server`, `joined` |
| VIS-043 | Nodes: Found on your VPN | `joined` |
| VIS-050–053 | Phone: steps, code, checks, on the VPN | `server_new`, `phone_waits`, `phone_code` |
| VIS-054 | Phone: the usual code as fallback | `phone_code` |
| VIS-055 | Phone: connected | `server_new` |
| VIS-056, 057 | Phone Setup on a joined computer; not on the VPN yet | `joined`, `installed` |
| VIS-058, 059 | A phone's new code; back on the VPN | `address_changed` |
| VIS-070–072 | Whole windows: Extensions, Nodes, Phone Setup | `server`, `joined`, `phone_waits` |
| VIS-080–082 | Phone app: looking, connecting, connected | `phoneVpn` = `auto` |
| VIS-083, 086 | Phone app: one tap, Android and iPhone | `one_tap` |
| VIS-084 | Phone app: not found, today's screen | `late` |
| VIS-085 | Phone app: with saved nodes | `android_several` |
| VIS-087 | Phone app: looking, iPhone | `auto` |

## Linked UI Reference Evidence

- The page: `prototype/extensions/pages/private-network-autobyteus/index.html`; its simulation: `prototype/autobyteus-vpn/`
- Nodes: `components/settings/nodes/PrivateNetworkCard.vue`, `components/nodes/ProviderSwitchDialog.vue`; Phone Setup: `components/settings/phone/VpnPhoneSetup.vue`, `PhonesPanel.vue`, `ConnectedPhones.vue`; card: `components/settings/extensions/ExtensionCard.vue`; phone app: `components/android/AndroidAppScreens.vue`
- How to start it and its states: `product-ticket.md`

## Open Decisions And Risks

- Phone app: variant A or B (above). It depends on a proof (REQ-013).
- Permission for the name. Without it only the shown name changes.
- The cloud command does not exist yet; its words and output are described above.
- What a phone shows after the server restarts is not known (REQ-009). The checks under "The phone doesn't connect?" hold for now.

## Texts

Braces are filled in at run time. The page always uses these words for refusals, never the server's.

### Texts of the extension's page

| Key | English | 中文 |
| --- | --- | --- |
| `startTitle` | Start the VPN on this computer | 在这台电脑上启动 VPN |
| `startText` | Choose one computer that stays on. While it is off or asleep, no device can connect. | 请选择一台一直开着的电脑。它关机或睡眠时，任何设备都无法连接。 |
| `start` | Start | 启动 |
| `starting` | Starting… | 正在启动… |
| `joinTitle` | Join a VPN you already started | 加入已经启动的 VPN |
| `joinText` | On the computer that runs it, choose Add a computer. Paste the code here. | 在运行 VPN 的电脑上选择“添加电脑”，然后把加入码粘贴到这里。 |
| `cloudLink` | On a cloud server? | 在云服务器上？ |
| `cloudText` | Run this on the server. It starts the VPN there and prints two codes: paste the join code below; the access code lets you control the server afterwards. | 请在服务器上运行此命令。它会在那里启动 VPN 并显示两个码：把加入码粘贴到下方；访问码用于之后控制这台服务器。 |
| `command` | Command | 命令 |
| `code` | Code | 加入码 |
| `join` | Join | 加入 |
| `joining` | Joining… | 正在加入… |
| `CODE_EMPTY` | Paste the code first. | 请先粘贴加入码。 |
| `CODE_WRONG` | That is not a code for this VPN. Copy the whole code again. | 这不是此 VPN 的加入码。请重新复制完整的加入码。 |
| `CODE_EXPIRED` | This code expired. Make a new one with Add a computer. | 此加入码已过期。请用“添加电脑”重新生成。 |
| `CODE_USED` | This code was used already. Make a new one with Add a computer. | 此加入码已被使用。请用“添加电脑”重新生成。 |
| `CODE_OWN` | This code was made here. Paste it on the other computer. | 此加入码是在这台电脑上生成的。请粘贴到另一台电脑上。 |
| `NO_ANSWER` | {server} did not answer. Check that it is on and that UDP port {port} is open there, then Join again. | {server} 没有响应。请检查它是否开机，以及那里的 UDP 端口 {port} 是否已开放，然后重新加入。 |
| `FAILED` | That did not work. Try again. | 操作没有成功。请重试。 |
| `portTitle` | Open UDP port {port} | 开放 UDP 端口 {port} |
| `portHome` | At home: in your router, forward it to this computer, {lan}. | 在家里：在路由器中把它转发到这台电脑 {lan}。 |
| `portCloud` | On a cloud server: allow it in your provider’s firewall. | 在云服务器上：在服务商的防火墙中允许它。 |
| `portOnlyCloud` | Allow it in your cloud provider’s firewall. | 请在云服务商的防火墙中允许它。 |
| `portDocker` | In Docker: publish it from the container, as {port}:{port}/udp. | 在 Docker 中：从容器发布它，写作 {port}:{port}/udp。 |
| `portHomeDocker` | At home: in your router, forward it to the computer that runs Docker. | 在家里：在路由器中把它转发到运行 Docker 的电脑。 |
| `portTaken` | Already used on your router? | 路由器上已被占用？ |
| `changePort` | Change the port | 更改端口 |
| `portProof` | The first device that connects shows that it works. | 第一台设备连接成功，就说明端口已开放。 |
| `portHelp` | A device doesn’t connect? | 设备连接不上？ |
| `help1` | Check that the rule says UDP, not TCP. | 请检查规则中是 UDP，而不是 TCP。 |
| `help2` | Try a phone on mobile data: some routers don’t let devices at home connect this way. | 请用手机的移动数据试一试：有些路由器不允许家里的设备这样连接。 |
| `help3` | Ask your internet provider for a public IPv4 address. Without one, run the VPN on a cloud server. | 请向宽带运营商要一个公网 IPv4 地址。没有的话，请在云服务器上运行 VPN。 |
| `devices` | Devices | 设备 |
| `none` | No devices yet. | 还没有设备。 |
| `connected` | Connected | 已连接 |
| `fresh` | Not connected yet | 尚未连接 |
| `away` | Last seen {when} | 上次在线：{when} |
| `oldAddress` | Old address | 旧地址 |
| `newFile` | New file | 新的文件 |
| `moving` | Reconnecting… | 正在重新连接… |
| `renewText` | Paste this code on {name}, under Join. | 请在 {name} 上的“加入”处粘贴此加入码。 |
| `renewFile` | Saved. On {name}, replace the old file in the WireGuard app with it, then delete it. | 已保存。请在 {name} 的 WireGuard 应用中用它替换旧文件，然后删除它。 |
| `toldOne` | {names} doesn’t know the change yet. Give it a new code above. | {names} 还不知道此更改。请在上方为它生成新的加入码。 |
| `toldMany` | {names} don’t know the change yet. Give each a new code above. | {names} 还不知道此更改。请在上方为每台设备生成新的加入码。 |
| `addComputer` | Add a computer | 添加电脑 |
| `addPhone` | Add a phone | 添加手机 |
| `addText` | On the other computer, install {product} and paste this code under Join. | 在另一台电脑上安装 {product}，并在“加入”处粘贴此加入码。 |
| `codeOnce` | Works once, for 30 minutes. | 只能使用一次，30 分钟内有效。 |
| `codeOver` | The code expired. | 加入码已过期。 |
| `newCode` | New code | 新的加入码 |
| `copy` | Copy | 复制 |
| `copied` | Copied | 已复制 |
| `close` | Close | 关闭 |
| `joined` | {name} joined. | {name} 已加入。 |
| `fileLink` | No AutoByteus on that computer? | 那台电脑上没有 AutoByteus？ |
| `fileText` | Save a file for the WireGuard app there. It puts that whole computer on your VPN. | 为那台电脑上的 WireGuard 应用保存一个文件。整台电脑都会加入你的 VPN。 |
| `fileName` | Name of the computer | 电脑名称 |
| `saveFile` | Save file | 保存文件 |
| `fileSaved` | Saved. Import it in the WireGuard app, then delete it: whoever has it can use your VPN. | 已保存。请在 WireGuard 应用中导入，然后删除它：拿到它的人都能使用你的 VPN。 |
| `nameFirst` | Enter a name first. | 请先输入名称。 |
| `remove` | Remove | 移除 |
| `cancel` | Cancel | 取消 |
| `removeAsk` | Remove {name}? It is cut off at once. To come back, it must be added again. | 移除 {name}？它会立即断开。要恢复使用，需要重新添加。 |
| `removePhone` | Remove {name}? It is cut off at once and can no longer open this node. To come back, it must be added again. | 移除 {name}？它会立即断开，也不能再打开此节点。要恢复使用，需要重新添加。 |
| `address` | Address | 地址 |
| `addressPort` | {address}, UDP port {port} | {address}，UDP 端口 {port} |
| `change` | Change | 更改 |
| `addressHint` | A home address can change. A domain name keeps up with it. | 家里的地址可能会变。域名可以跟上它的变化。 |
| `useDomain` | Use a domain name | 使用域名 |
| `addressField` | Internet address or domain name | 公网地址或域名 |
| `keep` | This computer keeps the domain name up to date | 由这台电脑更新域名 |
| `found` | AutoByteus asks an outside service for this address. | AutoByteus 通过外部服务查询此地址。 |
| `port` | UDP port | UDP 端口 |
| `PORT_INVALID` | Enter a port from 1024 to 65535. | 请输入 1024 到 65535 之间的端口。 |
| `provider` | Domain provider | 域名服务商 |
| `other` | Other | 其他 |
| `updateAddress` | Update address | 更新地址 |
| `user` | User name | 用户名 |
| `password` | Update password | 更新密码 |
| `keepHint` | Not needed if your router does it. | 如果路由器会更新它，则不需要。 |
| `save` | Save | 保存 |
| `saving` | Checking… | 正在检查… |
| `ADDRESS_INVALID` | Enter an address such as 203.0.113.24, or a domain name. | 请输入地址（例如 203.0.113.24）或域名。 |
| `DOMAIN_REFUSED` | The domain provider did not accept the user name or password. Check both. | 域名服务商不接受此用户名或密码。请检查两者。 |
| `FIELDS` | Fill in every field. | 请填写所有字段。 |
| `unknownTitle` | This computer’s internet address was not found | 没有找到这台电脑的公网地址 |
| `unknownText` | Enter it here. Your router or cloud provider shows it. | 请在这里输入。路由器或云服务商的页面上会显示它。 |
| `changedTitle` | This computer’s internet address changed | 这台电脑的公网地址变了 |
| `changedText` | Use a domain name, so this doesn’t happen again. Then give each device a new code. | 请使用域名，避免再次发生。然后为每台设备生成新的加入码。 |
| `awayTitle` | This computer is on another network | 这台电脑在另一个网络中 |
| `awayText` | Take it back to the network where the port is open. | 请把它带回开放了端口的网络。 |
| `portUsedTitle` | Another program uses UDP port {port} | 另一个程序占用了 UDP 端口 {port} |
| `portUsedText` | Quit that program, then try again. If you change the port instead, every device needs a new code. | 请退出该程序，然后重试。如果改用其他端口，每台设备都需要新的加入码。 |
| `tryAgain` | Try again | 重试 |
| `refusedTitle` | {domain} was not updated | {domain} 没有更新 |
| `refusedText` | The domain provider refused the password. Enter it again. | 域名服务商拒绝了密码。请重新输入。 |
| `unreachText` | The domain provider did not answer. This computer keeps trying. | 域名服务商没有响应。这台电脑会继续重试。 |
| `enterPassword` | Enter the password | 输入密码 |
| `openNodes` | Show the nodes on this VPN | 显示此 VPN 上的节点 |
| `leave` | Leave this VPN | 离开此 VPN |
| `leaveAsk` | Leave the VPN of {server}? To come back, this computer needs a new code. | 离开 {server} 的 VPN？要重新加入，这台电脑需要新的加入码。 |
| `leaveYes` | Leave | 离开 |
| `silentText` | Check that {server} is on. This computer keeps trying. | 请检查 {server} 是否开机。这台电脑会继续重试。 |
| `againText` | Did its address change, or was this computer removed there? Join with a new code. | 它的地址变了，或者这台电脑在那里被移除了？请用新的加入码加入。 |
| `off` | Turn it on to use it. | 打开后即可使用。 |

### Texts of Nodes, Phone Setup and the switch dialog

| Key | English | 中文 |
| --- | --- | --- |
| `nodes.abVpn.foundLead` | AutoByteus nodes on your VPN that are in neither list above. Control one with its access code, or pair with it. | 你的 VPN 上、且不在以上两个列表中的 AutoByteus 节点。用访问码控制它，或与它配对。 |
| `nodes.abVpn.notSetUp` | Not set up yet. | 尚未设置。 |
| `nodes.abVpn.looking` | Looking for nodes on your VPN… | 正在查找你 VPN 上的节点… |
| `nodes.abVpn.empty` | No other nodes on your VPN. | 你的 VPN 上没有其他节点。 |
| `nodes.abVpn.findableHelp` | Your other nodes on this VPN see this node and can ask to pair. Only devices you added are on it. | 此 VPN 上你的其他节点能看到此节点，并可以请求配对。只有你添加的设备在此 VPN 上。 |
| `nodes.providerSwitch.leadSetup` | {{node}} will stop using {{from}}. Then start or join the VPN in the settings of {{to}}. | {{node}} 将停止使用 {{from}}。之后请在 {{to}} 的设置中启动或加入 VPN。 |
| `nodes.providerSwitch.farAway` | This window reaches {{node}} through {{from}}, so it would be cut off before you can set up {{to}}. Switch on {{node}} itself. | 此窗口通过 {{from}} 访问 {{node}}，切换后会在你设置 {{to}} 之前断开。请直接在 {{node}} 上切换。 |
| `nodes.providerSwitch.ends` | The VPN ends for every device: {{names}}. | 所有设备的 VPN 都会断开：{{names}}。 |
| `phoneVpn.step1` | Install the WireGuard app on the phone. In it, tap + and scan this code. | 在手机上安装 WireGuard 应用。在应用中点按 +，扫描此二维码。 |
| `phoneVpn.step2` | Turn on the switch in WireGuard. Another VPN on the phone turns off. | 打开 WireGuard 中的开关。手机上的其他 VPN 会关闭。 |
| `phoneVpn.step3` | Open AutoByteus on the phone. It connects by itself. | 在手机上打开 AutoByteus。它会自动连接。 |
| `phoneVpn.notReady` | This node is not on the VPN yet. | 此节点尚未加入 VPN。 |
| `phoneVpn.open` | Open {{name}} | 打开 {{name}} |
| `phoneVpn.waiting` | Waiting for the phone… | 正在等待手机… |
| `phoneVpn.waitingApp` | The phone is on your VPN. Waiting for AutoByteus… | 手机已加入你的 VPN。正在等待 AutoByteus… |
| `phoneVpn.asksForCode` | AutoByteus asks for a code? | AutoByteus 要求扫码？ |
| `phoneVpn.onItAlready` | The phone is on the VPN already | 手机已在此 VPN 上 |
| `phoneVpn.qrAlt` | Code for the WireGuard app | 供 WireGuard 应用扫描的二维码 |
| `phoneVpn.newCode` | New code | 新的二维码 |
| `phoneVpn.trouble` | The phone doesn’t connect? | 手机连接不上？ |
| `phoneVpn.trouble1` | In WireGuard, turn the switch off and on again. | 在 WireGuard 中，把开关关闭再打开。 |
| `phoneVpn.trouble2` | Turn off Wi-Fi on the phone and try mobile data. | 关闭手机的 Wi-Fi，改用移动数据试一试。 |
| `phoneVpn.trouble3` | Check that UDP port {{port}} is open. | 请检查 UDP 端口 {{port}} 是否已开放。 |
| `phoneVpn.elsewhere` | To add a phone to the VPN, open Phone Setup on {{server}}. | 要让手机加入 VPN，请在 {{server}} 上打开“手机设置”。 |
| `phoneVpn.already` | A phone that is on the VPN already connects to {{node}} with this code. | 已在此 VPN 上的手机，用此二维码连接到 {{node}}。 |
| `phoneVpn.paired` | {{phone}} is connected to {{node}}. | {{phone}} 已连接到 {{node}}。 |
| `phoneVpn.another` | Add another phone | 添加另一部手机 |
| `phoneVpn.renew1` | In WireGuard on {{phone}}, delete the old entry. Then tap + and scan this code. | 在 {{phone}} 的 WireGuard 中删除旧条目，然后点按 +，扫描此二维码。 |
| `phoneVpn.renew2` | Turn on the switch in WireGuard. | 打开 WireGuard 中的开关。 |
| `phoneVpn.renewed` | {{phone}} is back on your VPN. | {{phone}} 已回到你的 VPN。 |
| `phoneVpn.subtitle` | Connect a phone to {{name}}, at home and away. | 把手机连接到 {{name}}，在家和外出都能用。 |
