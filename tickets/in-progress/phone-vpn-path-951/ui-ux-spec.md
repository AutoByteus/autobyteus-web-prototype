# UI/UX Specification: connecting a phone over AutoByteus VPN

## Status And User Confirmation

- Status: `Ready for Review` (round 2, with the Solution Designer first; nothing here is approved yet)
- Request / ticket: `phone-vpn-path-951` (autobyteus-951)
- Related requirements revision: SR-003
- Related IDs: UC-001 to UC-008, REQ-001 to REQ-008, AC-001 to AC-008, AC-010, DEC-001 to DEC-005
- Review URL: <http://127.0.0.1:3951/review-951>
- User confirmation: given in advance by the user, on the condition that the Solution Designer's review passes (DEC-005). That review of round 2 is open.

## Repository And Baseline Provenance

- Source: `autobyteus-workspace-superrepo` `5e77d09f71` (Settings › Extensions, Nodes › Phone Setup, the Android and iPhone apps) and the extension `private-network-autobyteus` 1.0.0
- Design repository: `/Users/normy/autobyteus_org/autobyteus-web-design`, branch `design/phone-vpn-path-951`, base `fd9a40a1`
- Ticket folder: `tickets/in-progress/phone-vpn-path-951/`

## Problem And Design Rationale

- Problem: a phone needs two codes for two apps. They stood on one page and looked alike.
- Decisions: each code has one home and carries the name of its app. The page notices the phone and offers one next step. The step count ("Step 1 of 2") says that a second code is coming.
- Alternatives considered:
  - The extension's page jumps to Phone Setup by itself. Rejected: the 5-minute code would run while the owner still holds the phone in WireGuard, and a page that changes by itself loses the reader.
  - AutoByteus's code on the extension's page too. Rejected: DEC-004, each code has one home.
  - A blocking port check before the code. Rejected: DEC-003, nothing can test the port from outside.

## Surfaces

| ID | Surface | Entry | Pictures (`review-pictures/`) |
| --- | --- | --- | --- |
| UIS-001 | The extension's page, Add a phone | Settings › Extensions › AutoByteus VPN › Add a phone; Phone Setup › Add a phone | `computer/01`–`08`, `12`, `40`, `41` |
| UIS-002 | The extension's page, New code for a phone | the phone's row, after a change of address or port; Phone Setup › New code | `computer/09`–`11`, `33` |
| UIS-003 | Phone Setup, the AutoByteus VPN tab | Nodes › Phone Setup; "Next: connect AutoByteus"; the row's "Connect AutoByteus" | `computer/20`–`36` |
| UIS-004 | Phone app: a WireGuard code was scanned | Scan | `phone/60`, `61`, `64` |
| UIS-005 | Phone app: the computer offers itself | start of the app, coming back to it, after UIS-004 | `phone/62`, `63`, `67` |
| UIS-006 | Phone app: Can't reach | the last computer or a scanned one doesn't answer | `phone/65`, `66`, `68`–`71` |
| UIS-007 | Phone app: two connections of one computer | the list | `phone/72` |

## UIS-001 Add a phone (extension's page)

The panel takes the place of the buttons Add a computer and Add a phone, as Add a computer does. The blue port note at the top is hidden while a phone panel is open.

| State | Trigger | English | Chinese | Actions |
| --- | --- | --- | --- | --- |
| Code | Add a phone; the code is made at once | Step 1 of 2 · **Put the phone on your VPN** · under the code: Scan with WireGuard · Install the free WireGuard app on the phone. · In it, tap + and scan this code. Any name will do. · Turn on its switch. / Another VPN on the phone turns off. · Waiting for the phone… | 第 1 步，共 2 步 · **让手机加入你的 VPN** · 用 WireGuard 扫描 · 在手机上安装免费的 WireGuard 应用。 · 在应用中点按 +，扫描此二维码。名称随意。 · 打开它的开关。/ 手机上的其他 VPN 会关闭。 · 正在等待手机… | The phone doesn’t connect? / 手机连接不上？; Close / 关闭 |
| Port never reached | no device has ever come in from outside on this port | above the code, amber: UDP port {port} may still be closed: no device has come in from outside yet. | UDP 端口 {port} 可能仍未开放：还没有设备从外部连接进来。 | How to open it / 如何开放: the port instructions that exist today and Change the port, in place |
| Help open | The phone doesn’t connect? | In WireGuard, turn the switch off and on again. · Turn off Wi-Fi on the phone and try mobile data. · with the port warning: Check that the rule says UDP, not TCP. · Ask your internet provider for a public IPv4 address. Without one, run the VPN on a cloud server. (not on a cloud server) · without it: Check that UDP port {port} is still open. | 在 WireGuard 中，把开关关闭再打开。 · 关闭手机的 Wi-Fi，改用移动数据试一试。 · 请检查规则中是 UDP，而不是 TCP。 · 请向宽带运营商要一个公网 IPv4 地址。没有的话，请在云服务器上运行 VPN。 · 请检查 UDP 端口 {port} 是否仍然开放。 | New code / 新的二维码 |
| Expired | 30 minutes without a phone | The code expired. | 二维码已过期。 | New code (main), Close |
| On the VPN | the phone connected; at most 5 s later | ✓ The phone is on your VPN. | ✓ 手机已在你的 VPN 上。 | **Next: connect AutoByteus / 下一步：连接 AutoByteus** (main), Close |
| Left the VPN again | the phone's switch went off before AutoByteus was connected | The phone left your VPN. Turn on its switch in WireGuard. | 手机已离开你的 VPN。请打开 WireGuard 中的开关。 | Close; goes back to "On the VPN" by itself |
| Connected | AutoByteus on the phone is connected | ✓ {phone} is connected to {node}. | ✓ {phone} 已连接到 {node}。 | Add another phone / 添加另一部手机, Close |
| Could not make a code | the action failed | That did not work. Try again. | 操作没有成功。请重试。 | Try again, Close |

- Changing the port in the panel makes a new code at once, because the code holds the port; the instructions stay open.
- Devices list: a new phone appears when it first connects. Its name is "Phone" until AutoByteus on it connects, then the phone's own name. A name in use gets a number: "Phone (2)", "Pixel 9 (2)". An entry whose code was replaced or expired is dropped.
- A phone on the VPN whose AutoByteus is not connected has a blue link in its row, **Connect AutoByteus / 连接 AutoByteus**, which opens the same place as Next.
- With `add=phone` in the address (Phone Setup's button) the panel opens at once and its code is in view; the address loses `add` so that going back makes no new code. `renew={device}` does the same for UIS-002.

## UIS-002 New code for a phone

The same code card in the phone's row, without a step count. It opens from the row, or at once from Phone Setup's New code. Title: New code for {phone} / {phone} 的新二维码. Lines: In WireGuard on {phone}, delete the old entry. · Tap + and scan this code. Any name will do. · Turn on its switch. / 在 {phone} 的 WireGuard 中删除旧条目。 · 点按 +，扫描此二维码。名称随意。 · 打开它的开关。

It ends with "✓ {phone} is back on your VPN." / "✓ {phone} 已回到你的 VPN。" and Close. If AutoByteus on that phone was never connected, it ends with "The phone is on your VPN." and Next: connect AutoByteus.

## UIS-003 Phone Setup, the AutoByteus VPN tab

One sentence about the phones and the one button that helps now. With phones in different states, the first row that is true for any of them is shown, in this order:

| Order | State | English | Chinese | Actions (main first) | Picture |
| --- | --- | --- | --- | --- | --- |
| 1 | A phone waits for AutoByteus | The phone is on your VPN. Now connect AutoByteus on it. | 手机已在你的 VPN 上。现在请在手机上连接 AutoByteus。 | **Show QR code**, or **Turn on and show QR code** while Phone access is off | `21`, `25`, `31` |
| 2 | A phone has the old address or port | {phone} needs a new WireGuard code. | {phone} 需要新的 WireGuard 二维码。 | **New code / 新的二维码** → that phone's code on the extension's page (UIS-002), open and in view | `28`, `32`, `33` |
| 3 | A phone's switch is off | {phone} is not on your VPN now. Turn on the switch in WireGuard on it. (several: "Pixel 8 and Galaxy S24 are …, on them.") | {phone} 现在不在你的 VPN 上。请打开它的 WireGuard 中的开关。 | Add another phone (secondary; nothing on this computer helps the phone) | `27`, `34` |
| 4 | All connected | ✓ {phone} is connected to {node}. (several: "Pixel 9 and Pixel 8 are …") | ✓ {phone} 已连接到 {node}。 | **Add another phone / 添加另一部手机** → UIS-001; Show QR code (secondary) | `26` |
| 5 | No phone added | No phone is on your VPN yet. | 你的 VPN 上还没有手机。 | **Add a phone / 添加手机** → UIS-001 | `20` |

- State 2 names one phone at a time: the next one follows when this one is done.
- When a phone connects while this tab is open, it says so first, with that phone's name and the buttons of state 4 (`24`). Opening the tab again starts from the order above.
- The code is the main button only in state 1. A further phone is not on the VPN yet, so AutoByteus's code alone would not help it.

| Other states | English | Chinese | Actions |
| --- | --- | --- | --- |
| This computer only joined | The phone must be on your VPN. Add it on {server} first. | 手机必须先加入你的 VPN。请先在 {server} 上添加它。 | Show QR code |
| Not set up, off or not ready | as today | as today | Open AutoByteus VPN |

### The code (Step 2)

The same order as Step 1 on the extension's page, from top to bottom (`22`, `23`, `36`; expired: `35`):

1. Step 2 of 2 / 第 2 步，共 2 步 (only while a phone waits), then the title **Connect AutoByteus / 连接 AutoByteus**.
2. Left: the code card with "Scan with AutoByteus / 用 AutoByteus 扫描".
3. Right: the lines. Open AutoByteus on the phone. / 在手机上打开 AutoByteus。 — under it, small and grey: No app yet? Scan with the phone’s camera to connect in the browser. / 还没有应用？用手机相机扫描即可在浏览器中连接。 — Tap Scan and scan this code, or tap Connect if it shows {node}. / 点按 Scan，扫描此二维码；如果已显示 {node}，点按 Connect。
4. Right: the timer, as today.
5. Right: two folds. **The phone can’t reach {node}? / 手机连接不到 {node}？**: Leave the switch in WireGuard on, and don’t open Tailscale. · In AutoByteus, tap Scan again and scan this code. / 让 WireGuard 的开关保持打开，不要打开 Tailscale。 · 在 AutoByteus 中点按 Scan again，扫描此二维码。 **About this code**: its text as today.
6. Last, under both: Close.

- Expired: step and title stay; "The code expired." / "二维码已过期。" in red; New code (main), Close.
- The line "Works once, for 5 minutes." does not stand on this tab: the timer shows the time and About this code says that it is a one-time code. The other tabs keep their layout, texts and small line.
- "Next: connect AutoByteus" opens this tab with the code already there, unless Phone access is off (it is off on a new node): then the button says that it turns it on.

### Phone access beside the title

Beside the title and right-aligned while the header has at least 640 px; otherwise under the subtitle and left-aligned like the rest (`25` at 1440, 1000 and 390 px). It never runs out of the card. This header stands above all tabs; its texts do not change.

## UIS-004 to UIS-007 Phone apps (English, Android and iPhone)

| State | Condition | Text | Actions (main first) |
| --- | --- | --- | --- |
| WireGuard code, not on the VPN | a WireGuard code was scanned; the phone has no address of our VPN | **This code is for the WireGuard app** · Scan it there and turn on its switch. Then come back here. | Open WireGuard; Android without it: Install WireGuard; iPhone: Get WireGuard (its App Store page). Scan again |
| Looking | on the VPN; 3 s at most | Looking for your computer on the VPN… | Scan |
| Offer | the computer has just added this phone | **{node} is on your VPN** · Connect only if this is your computer. | Connect to {node}; Scan a code instead; Your nodes (when it has some) |
| On the VPN, no offer | after a WireGuard code | **One more code to scan** · This phone is on your VPN. On your computer, press Next, or open Nodes › Phone Setup, and scan that code. | Scan |
| Can’t reach: Tailscale address, not on our VPN | | Turn on Tailscale on this phone. | Retry, Scan again; link Open Tailscale |
| Can’t reach: Tailscale address, on our VPN, no offer | | This connection uses Tailscale, and WireGuard is on instead. On your computer, open Nodes › Phone Setup and scan its code. | Scan, Retry |
| Can’t reach: our VPN's address, VPN off | | Turn on the switch in WireGuard. | Retry, Scan again; link Open WireGuard (Android) |
| Can’t reach: our VPN's address, VPN on | | {node} didn’t answer. Check that the computer is on and awake. | Retry, Scan again |
| Can’t reach: a home network's address | | Connect this phone to the same Wi-Fi as the computer. | Retry, Scan again |
| Can’t reach: any other address | | {node} didn’t answer. Check this phone’s network, and that the computer is on and awake. | Retry, Scan again |
| Another code | not AutoByteus's, not WireGuard's | as today | Scan again |

- When the app comes to the front after WireGuard or Tailscale was opened, it looks or tries again by itself. It connects only to a computer that is saved already, or after a tap.
- If the last used computer can't be reached and the phone is on our VPN, the app asks for an offer first and shows it instead of "Can't reach".
- Two saved connections with one name show their way after the state: "Not reachable · Tailscale", "Online · VPN" (Wi-Fi, Other address).
- The app only recognises a WireGuard code; it never shows, keeps or logs what is in it.
- App 1.5.20 keeps its old texts. It reaches the end with Phone Setup's code (walk `old`).

## Journeys

| ID | Start | Path | End | Pictures (`walk/`) |
| --- | --- | --- | --- | --- |
| UXJ-001 | A phone with nothing | Add a phone → WireGuard: scan, switch on → Next → Turn on and show QR code → AutoByteus: Connect to Home Mac (or Scan) | the open app; "Pixel 9 is connected to Home Mac." | `nothing-*` |
| UXJ-002 | The WireGuard code scanned in AutoByteus | Install WireGuard → scan there, switch on → back: One more code to scan → Next, scan | the open app | `wrong-scan-*` |
| UXJ-003 | Old Tailscale connection, app 1.5.20 | WireGuard as above → AutoByteus: Can't reach → Next → Scan again | the open app | `old-*` |
| UXJ-004 | The same with the new app | WireGuard as above → AutoByteus offers Home Mac → Connect | the open app | `oldnew-*` |
| UXJ-005 | Phone on the VPN, Phone Setup opened first | Show QR code → scan | the open app | `setupfirst-*` |
| UXJ-006 | Phone Setup first, no phone on the VPN | Add a phone → the extension's page with the code | continues as UXJ-001 | `setupnone-*` |
| UXJ-007 | Port closed | the warning → How to open it → the port is opened → the page goes on by itself | as UXJ-001 | `closed-*` |
| UXJ-008 | The address changed | New code → delete the old entry, scan, switch on → back in AutoByteus | the open app, without a second code | `newcode-*` |
| UXJ-009 | The same, Phone Setup opened first | "Pixel 9 needs a new WireGuard code." → New code → the extension's page with that phone's code → scan, switch on | "Pixel 9 is back on your VPN." | `setupcode-*` |
| UXJ-010 | Three phones: one waits, one has the old address, one is off | Show QR code → Connect → "Pixel 9 is connected" → Phone Setup opened again: "Pixel 8 needs a new WireGuard code." → New code → opened again: "Galaxy S24 is not on your VPN now." | the order of UIS-003 | `mixed-*`, `computer/31`–`34` |

## Visual, Responsive, Accessibility, Motion

- Code card: 208 px wide, white, 1 px border, 12 px corners; the caption (14 px, semibold, with a 16 px icon) belongs to the card. WireGuard has a neutral shield, never its logo; AutoByteus has its own icon.
- The panel, buttons, links, amber box and folds are the ones each page already has. Lines have dots, not numbers, because the steps are counted above.
- 390 px: the lines go under the code; no horizontal scrolling.
- Focus: Add a phone moves it to the panel's title; the next step's button gets it if nothing else had it; Close and Escape return it to Add a phone. Escape in the port form closes only that form. Changes are announced (`role="status"`). The code has a text alternative.
- Motion: only the existing spinner, still with reduced motion.

## Data, Contract And Mock Boundaries

| Need of the UI | In the reference | Production |
| --- | --- | --- |
| The extension's page opens "Add a phone", or one phone's "New code", at once | the first message to the page carries `open: { panel: 'addPhone' }` or `{ panel: 'newCode', device }` | an addition to the page contract, or another way |
| The extension's page draws the code | the action returns the drawing | architecture decides who draws it; the key must not be logged |
| Per phone: on the VPN, AutoByteus connected, code still valid | asked every second | the page already learns the first two every 2 s |
| Phone access on or off when the phone asks for the offer | off: no offer | same today |
| "Phone Setup" shows a phone that connected by itself | from the devices list | same |

`/review-951`, the phone stand-in and all timings are simulation. The names of phones, computers and nodes, and all addresses, are illustrative.

## Open Questions

- Q1 (answered by the Solution Designer, 2026-12-25): both connections stay and their way is named; nothing is removed without being asked for.
- Q2 (answered): WireGuard's own published texts ask for a tunnel name after the scan on Android and iPhone. The run with the real apps will confirm it.
- Open: the Solution Designer's review of round 2 (DEC-005).
