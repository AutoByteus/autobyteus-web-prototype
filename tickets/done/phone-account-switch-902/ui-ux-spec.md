# UI/UX Specification — phone-account-switch-902

Accounts on the phone: which account each runtime of the paired node uses, and a switch by hand to another one that is already signed in on the computer. Also what the two failed-turn cards say about accounts.

## Status And User Confirmation

- Status: `Approved`
- Request / ticket: Task autobyteus-902, `phone-account-switch-902`, requirements revision SR-001, UI direction SR-005 and SR-008
- Related IDs: UC-001, 002, 004 to 008; REQ-001 to 006; AC-001 to 007, AC-009; DEC-002. UC-009, REQ-007 and AC-008 are about the node and have no screen.
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`, branch `design/phone-account-switch-902`
- Review URL, for as long as the review share is on: <https://normys-macbook-pro.tail0347f8.ts.net:8454/> (the user's own devices only). It opens a page of starting states that is not part of the design; the product's own entry is `/mobile`.
- Approval reference: the Solution Designer, 2026-12-22, for `8ddeb747`, under the user's standing rule that the Solution Designer checks a design's logic and consistency and it is then approved. In this ticket the user also said: "You should review your UI and you should design the UI because you understand the product." The user hadn't said himself that he approves that version.
- After that approval: Applications and Accounts moved into one menu at the top right of the run list, after a question of the user (SR-008). Approval of the menu: the user, 2026-12-22, after trying it on his own Android phone: "I think now the UI is great", with two corrections, a larger Accounts icon and three "A" of Text size that differ at a glance. Both are made here; the Solution Designer checks them
- Also after the approval: three rules follow the technical design (the card during a switch, how long a note stays, one missed reading). Text only, asked for by the Solution Designer
- Final check: 2026-12-22, after the merge of the refreshed baseline, all journeys in a desktop browser at phone and tablet size

## Repository And Baseline Provenance

- Source repository: `autobyteus-workspace-superrepo/autobyteus-web` (read only)
- Product surface: the phone page in the browser and in both apps; the failed-turn card (phone and window)
- Pinned source revision: `2adb47d78c`
- Design base: `personal` @ `3c327d02`; merged with `dd20807a` (baseline refreshed to source `c13b29eb61`, which has the shipped accounts of autobyteus-498) before the final check
- Ticket folder: `tickets/done/phone-account-switch-902/`
- Baseline report: `ui-baseline-report.md` with later accepted designs, mainly `tickets/done/runtime-accounts-redesign-498/`. The phone files this change touches differ from the source in comments and known design variants only. The desktop page, its texts and the failed-turn cards are the refreshed baseline's; this design adds DC-7 to DC-9 to the cards.

## The Seven Questions

1. **Where the accounts live.** On a screen of their own, **Accounts**, opened from the menu at the top right of the run list, below Applications. They belong to the computer, as applications do, so they look, open and close like Applications, and nothing about them depends on a chat.
2. **How node, provider and "every agent" are clear.** The node's name stands under the title, each runtime's name above its accounts. The question before a switch names the runtime and the account, then says: "All its agents on Embedded Node will use it."
3. **How he learns that agents stop.** The phone always asks before a switch and says how many running agents will stop, and how they go on: "3 running agents will stop. Send them a message to continue." It asks also when none runs, then without that line: he often can't see the agents, the number can be some seconds old, and one rule is easier than two.
4. **While the result is unknown.** No account of that runtime is shown as in use, and the phone says that it is checking. If the node stays away, it says that it isn't known yet whether the runtime switched. When the node answers and is no longer busy with the change, the account in use is shown, with a note.
5. **Signing in is on the computer.** One quiet line at the end of the screen: "Sign in and add accounts in AutoByteus on your computer." No button that can't work.
6. **The limit card after a switch.** As proposed: "Agents now use {email}. Continue to use it.", on the desktop too. Before a switch it is unchanged and offers no account and no way to the accounts.
7. **The signed-out card on the phone.** "Sign in again on your computer, then continue." and the button **Open Accounts**, because another account may be signed in there.

## Problem And Design Rationale

- **Problem:** he is away with only his phone, an account is at its limit or signed out, and another account is ready on the computer.
- **One place, for everything of the computer.** The user, about an earlier version: "the accounts are global, just like applications". So Accounts stands with Applications, whether or not a limit was reached (DEC-002).
- **A menu with words, not a row of icons.** The user asked whether both are better inside one menu that can hold more later. Nobody has to guess what a person in a circle means, and the computer's name gets its room back.
- **Three lines, not three dots.** Three dots usually mean more options for the current page. This menu mostly holds places to go.
- **The question before the switch** is the one thing the phone does and the desktop doesn't. On the desktop he sees his agents.
- **Truth before comfort:** colours move only when the node has answered. A lost answer is neither success nor failure.
- **Considered and left out:**
  - A row in the node's sheet and an entry in a chat's ⋮ (both in earlier versions). The sheet is about the connection, a chat's menu is for that chat, and one place is enough.
  - Two buttons in the bar, Applications and Accounts (the version before this one): two icons without a word, and at 360 px and Largest text little room for the name.
  - A link on the limit card: excluded by DEC-002.
  - Asking only when agents run: see question 3.
  - Naming the agents that stop: the node doesn't say which are at work.

## Scope And Experience Goal

- **User:** the owner of the node, on his phone or tablet.
- **Goal:** see the account in use, switch, go on working.
- **Observable success:** the chosen account is green, and Continue in the stopped chat runs on it.
- **In scope:** the four runtimes with accounts; the phone page in the browser and in both apps; both failed-turn cards.
- **Non-goals:** signing in, adding or removing accounts, usage or plan of an account, a proposed account, other nodes.

## Related Requirements And Acceptance Criteria

| ID | UI/UX Obligation | Covered By |
| --- | --- | --- |
| REQ-001, AC-001 | Accounts by email, organization only for two equal emails, account in use, sign-in state; node's name | UIS-002; VIS-02, 18 to 24, 27, 28, 37 to 41 |
| REQ-002 | Only the user's own Switch changes an account | UXJ-001, UIS-003 |
| REQ-003, AC-002 | Node, provider and effect before the switch; the desktop's words after | UIS-003; VIS-03, 05, 06, 46 |
| REQ-004, AC-003 | A refusal gives its reason, the account in use stays | UXJ-004; VIS-15, 16, 17 |
| REQ-004, AC-004 | A lost answer is neither success nor failure | UXJ-005; VIS-11 to 14 |
| REQ-005, AC-005 | From a stopped chat to the accounts and back to the same chat | UXJ-002, 003; VIS-07, 01, 02, 09, 10, 25, 26 |
| AC-006 | No Switch without another signed-in account; where to sign in | VIS-18 to 20 |
| REQ-006, AC-007 | The node's own choice, read again on every opening | Rules, "Reading the node" |
| AC-009 | 360 px, tablet, Largest text, 44 px, Back | VIS-29 to 33, 42 to 45, 47 to 50 |

## Rules

**The menu at the top right of the run list**

- Three lines, read aloud as "Menu". It holds, in this order: **Applications**, **Accounts**, a line, **Text size** as before. The run list's bar has only the computer's name and this button.
- Applications and Accounts are rows with an icon and a word. More places can join them later.
- A tap on a row closes the menu and opens the screen. Back shows the run list with the menu closed. Text size keeps the menu open, as before. A tap outside or Escape closes it.
- On a tablet with two panes the row of the screen that is open beside the list is marked. The menu button is never marked. When a chat is open, no row is marked.
- While the node can't be reached both rows stay, and their screens say so.
- In the demo the menu has only Text size: it has no real accounts, and no applications.
- The ⋮ inside a chat stays as it is. It is about that chat.

**The list**

- Runtimes in the desktop page's order: Codex App Server, Claude Agent SDK, Antigravity CLI, Grok Build. DeepSeek Harness has no accounts and isn't shown.
- A runtime that isn't installed on the node isn't shown, once a check has said so. Before that it stands there as "Checking…". If none is installed, only the closing line stands there.
- Account lines keep the node's order, also after a switch. Every meaning of a line is the desktop's (498).
- **Switch** stands only on an account that is signed in, was checked and isn't in use. The whole line is then one button.
- Never signed in (the node lists the user's own sign-in, without an email): "Not signed in" alone, in grey, because nothing has ended.
- A sign-in that runs on the computer: "Signing in…" under that email, no Switch on it.
- Where a runtime can have only one account (Antigravity away from macOS), its line is shown without Switch.

**A runtime without account lines** (one line in their place, in the desktop's words)

- The node can't read its accounts: "Couldn't check". It then lists none for any runtime.
- A relayed node: "Signed in", "Not signed in" or "Sign-in unknown", never an email, never Switch. The closing line about signing in isn't shown there, because the relay signs in.
- No sign-in needed (Codex with another provider): "–", read aloud as "Not applicable".

**The check**

- Opening the screen starts a check of every sign-in, as the desktop page does. The refresh icon turns until it is over.
- **Checked before:** every line keeps its state, its colour and its Switch during the new check, then changes only where the check found something else.
- **Not checked yet** (the node just started), usually some seconds:
  - The emails the node knows from before stand there. The one in use is dark, not green. The others say "Checking…" where Switch will stand.
  - A runtime without a known email says "Checking…".
  - Each runtime changes as soon as its own check is over. A runtime that isn't installed disappears.

**The question**

- Shown before every switch. The title names the runtime and the account. Then one short sentence a line: the node, and how many running agents will stop. None running: no second line.
- The number is the last one read. It counts every running agent of the runtime, idle ones too, because a switch stops all of them.
- Cancel, a tap outside and Escape close it, nothing changes. Back leaves the screen without a switch, as with the phone's other sheets. The question goes away when the node can no longer be reached.

**The switch**

- "Switching…" with a turning icon on the chosen line. The runtime's other Switch words are gone, the colours stay. Other runtimes can be switched meanwhile.
- Leaving the screen doesn't stop a switch. Coming back shows it still running, or its note.
- The note says from when agents use the account, in the desktop's words. Only when it applies follow: agents that could not be stopped, and for Claude Agent SDK the MCP sentence. It doesn't repeat that agents were stopped; the question said so. It stays until the next switch of that runtime, until the screen is left, or until another account comes into use, for example by a switch on the computer. A note never contradicts the list.

**A lost answer** ("lost": the connection broke, or no answer came in the time the phone waits)

- The runtime's lines all turn neutral, without Switch: "The connection was lost. Checking which account is in use…"
- The phone reads the node again. While the node says that this change still runs, nothing changes on the phone, also when the connection is back. After two missed readings (about 6 s) the whole screen says "Can't reach {node}." and that the result isn't known yet. One missed reading is enough on the first reading after opening the screen and after the app comes back from the background.
- When the node answers and the change is over:
  - the chosen account is in use: the same note as after any switch;
  - another one is in use: "The connection was lost. Agents use {active} now." It doesn't say why: the switch may never have reached the node, or was refused.
- After the app was closed, the list is simply read afresh. The same goes for a change another device started: the phone shows what the node uses now, and a Switch pressed while such a change runs is refused as busy.

**Reading the node**

- On every opening, then every 3 s while the screen is shown, so that a lost answer is settled soon. These readings check no sign-in. **Check again** (top right) starts a new check.
- A list from before is never shown as current: a first opening shows grey bars, a node that doesn't answer shows the reason and **Retry**. The phone also tries again by itself.

**The cards**

- Limit card and signed-out card, phone and window: when another account than the failed one is in use and isn't signed out, the guidance is "Agents now use {active}. Continue to use it." ("another account" when its email isn't known). As the card's account line, {active} has its organization where two accounts share the email.
- That sentence belongs to Continue. A card without the button (an older one, or a run this device can't continue) shows no guidance in this case.
- While a switch from this phone isn't finished, the card says what the node says. When the switch ends, the card is read again and keeps its text until the new reading is there.
- **Open Accounts** stands only on the phone's signed-out card, and only until another account is in use. Like Continue it stands only on a card this device can continue: the latest failed turn of a chat on the paired node, never of a chat on another node. The limit card never has it.

## Visual Language

The phone's own type, spacing and `slate` greys; the desktop page's colours for accounts. No boxes around runtimes, no icons on lines.

- **Menu button:** three lines (`heroicons:bars-3`, outline), 24 px, `slate-600`, in the 48 px place the three dots had. The rest of the bar is the product's own.
- **Menu:** the box of before (white, `slate-200` border, radius 12 px, shadow, 288 px wide). Rows at least 48 px high, 16 px side padding, icon `slate-500` centred in a slot 24 px wide, 12 px gap, text 15 px `slate-800`. Icons, solid: `squares-2x2` 20 px, `user-circle` 24 px. A circle fills less of its square than the four tiles, so it is larger to look the same size. Slot and icons grow with the text size. Pressed: `slate-100`. Marked: ground `blue-50`, text `blue-700` medium, icon `blue-600`. Then a `slate-200` line and the Text size group as before, with one change: the three "A" are 14, 20 and 28 px (before: 16, 19 and 22), fixed at every text size, same weight, centred in buttons of the same size. What the steps do to the text doesn't change.
- **Bar:** 48 px, as on Applications. ←, "Accounts" 16 px semibold, the node's name below in 12 px `slate-500`. Right: the refresh icon, 24 px in a 48 px target; it turns while checking. It is hidden while the node can't be reached.
- **Runtime:** heading 16 px semibold `slate-900`, 16 px side padding, 12 px above and below each runtime.
- **Line:** at least 44 px, 16 px side padding, 10 px above and below. Dot 8 px, 10 px gap, email 16 px, line height 24 px. Pressed: `slate-100`.
- **Switch:** 16 px medium `blue-700`, no box ("Checking…" and "Switching…" in its place: `slate-500`, normal weight), 16 px after the runtime's longest email, so all stand in one column.
- **An email wraps and is never cut**, because it tells accounts apart. The organization follows in normal weight: "alex@gmail.com · Northwind".
- **Sign-in text** ("Not signed in", "Couldn't check", "Signing in…") under the email, 14 px.
- **Note:** 14 px `slate-600`, line height 20 px, aligned with the emails, 4 px between sentences.
- **Closing line:** 14 px `slate-500` under a `slate-200` rule.

| State of a line | Dot | Email |
| --- | --- | --- |
| In use | `green-600` | `green-700`, medium |
| In use, signed out | `amber-500` | `amber-700`, medium; "Not signed in" `amber-700` |
| In use, couldn't be checked | `slate-400` | `slate-700`, medium |
| Result unknown (every line of the runtime) | `slate-400` | `slate-700` |
| In use, not checked yet | `slate-400` | `slate-700`, medium |
| Every other line; never signed in; "Checking…", "Couldn't check" or "Sign-in unknown" alone | `slate-400` | `slate-500` |
| Relayed: signed in | `green-600` | `slate-700` |
| Relayed: not signed in | `amber-500` | `amber-700` |
| No sign-in needed | none | "–" `slate-400` |

- **Question:** the phone's confirmation sheet. Backdrop `slate-950` at 40%, white, top corners 24 px, padding 20 px. Title 20 px bold `slate-950`, text 15 px `slate-600`, line height 24 px. Two equal buttons, 48 px high, radius 12 px, 12 px apart: Cancel (white, `slate-300` border) and Switch (`blue-600`, white text). From 768 px wide a 512 px card, 24 px above the bottom edge, all corners 24 px. It lies above both panes.
- **Not reachable:** centred, 96 px from the top: warning icon 32 px `slate-400`, 16 px semibold, 14 px `slate-500`, Retry 48 px high.
- **Card buttons on the phone:** share a row and are never broken inside a label. A button that doesn't fit takes the next row in full width.

### New Or Changed Components

| Component | Purpose | UI Reference Location |
| --- | --- | --- |
| Accounts screen | Bar, runtimes, closing line, not reachable | `components/mobile/accounts/MobileAccounts.vue` |
| A runtime's accounts | Lines, switching, note | `components/mobile/accounts/MobileRuntimeAccounts.vue` |
| Question | Before a switch | `components/mobile/accounts/MobileSwitchConfirm.vue` |
| The phone's menu | Applications, Accounts, Text size | `components/mobile/runList/MobileOnThisPhoneMenu.vue`, in `MobileRunList.vue` |
| Failed-turn card | Guidance, Open Accounts | `components/conversation/segments/TurnFailureSegment.vue` |
| Navigation, two panes | Screen `accounts`, opened and left like `applications` | `composables/mobile/useMobileNavigation.ts`, `components/mobile/MobilePairedShell.vue` |

## Journey Inventory

| Journey | Starting State | Goal | Completion State | IDs |
| --- | --- | --- | --- | --- |
| UXJ-001 | Run list | See the accounts and switch | The chosen one is green, with a note | UC-001, 002 |
| UXJ-002 | A chat stopped at a limit | Go on with another account | The same chat runs again | UC-004 |
| UXJ-003 | A chat stopped because the account was signed out | Go on with another account | The same chat runs again | UC-007 |
| UXJ-004 | Any switch | Learn why it was refused | The account in use is unchanged, the reason stands there | UC-005 |
| UXJ-005 | The connection drops during a switch | Know what is true | The account in use is shown | UC-005 |
| UXJ-006 | Nothing to switch to | Know where to sign in | — | UC-006, 007 |
| UXJ-007 | The computer is off or Phone access is off | Know why there is no list | The list appears when the node answers | UC-001 |

## Journey Details

**UXJ-001 See and switch.** Tap the menu at the top right (VIS-01), then **Accounts** (VIS-42): the screen (VIS-02). Right after the node started: VIS-37, then VIS-38. Tap a line with Switch: the question (VIS-03). **Switch**: "Switching…" (VIS-04), then the note (VIS-05). An agent that could not be stopped is named by number (VIS-06). Back returns to the run list.

**UXJ-002 From a limit.** The card names the account and its reset time (VIS-07). ← to the run list (VIS-01), menu › Accounts (VIS-42, 02), switch (VIS-03, 05), ←, open the chat again. The card now says "Agents now use {active}. Continue to use it." (VIS-09). **Continue** (VIS-10). If that account is at its limit too, a new card names it.

**UXJ-003 From a signed-out account.** The card says where to sign in and has **Open Accounts** (VIS-25), which opens the same plain screen. After the switch, Back returns to the chat. The card says which account agents use, and the button is gone (VIS-26).

**UXJ-004 Refused.** Signed out meanwhile, and couldn't be checked: VIS-15; the line shows it too. Busy: VIS-16. Any other failure: VIS-17. No agent was stopped.

**UXJ-005 The answer is lost.** VIS-11, then VIS-12 if the node stays away. It then settles as switched (VIS-13) or not (VIS-14). He can leave the screen and use the app meanwhile.

**UXJ-006 Nothing to switch to.** One account (VIS-18), nobody signed in (VIS-19), signed out (VIS-20, 21), not checked (VIS-24), accounts not readable (VIS-39), relayed (VIS-40), no sign-in needed (VIS-41, Codex). The closing line says where to sign in.

**UXJ-007 Not reachable.** VIS-27, VIS-28. Retry, or wait.

## Screen And Surface Specification

| Surface | Name | Route / Entry | Purpose And Primary Action | Visual ID |
| --- | --- | --- | --- | --- |
| UIS-001 | Run list and its menu | `/mobile` | Way to Applications, Accounts, Text size | VIS-01, 42 to 45, 47 to 51 |
| UIS-002 | Accounts | `/mobile?screen=accounts`; from a signed-out card with the chat's keys, as Applications | See and switch | VIS-02, 04 to 06, 11 to 24, 27 to 30, 32, 35, 37 to 41 |
| UIS-003 | Question | A line with Switch | Switch / Cancel | VIS-03, 31, 33, 34, 46 |
| UIS-005 | Limit card | The failed turn | Continue / Switch model | VIS-07, 09, 10, 36 |
| UIS-006 | Signed-out card | The failed turn | Continue / Switch model / Open Accounts | VIS-25, 26 |

## Interaction And State Transitions

| ID | From State | Trigger | Immediate Feedback | Resulting State |
| --- | --- | --- | --- | --- |
| TR-001 | Run list | Menu › Accounts | The menu closes, the screen opens | Grey bars, then the list; a check runs (TR-015) |
| TR-002 | Signed-out card | Open Accounts | Screen opens | As TR-001 |
| TR-003 | List | Tap a line with Switch | Question | TR-004 or TR-005 |
| TR-004 | Question | Switch | Question closes, "Switching…" | TR-006 to TR-008 |
| TR-005 | Question | Cancel, outside, Escape | Question closes | As before |
| TR-006 | Switching | The node switched | — | Colours change places, note |
| TR-007 | Switching | The node refused | — | Colours unchanged, reason |
| TR-008 | Switching | The answer is lost | Neutral lines, "Checking which account is in use…" | TR-009 or TR-010 |
| TR-009 | Unknown | The node answers and the change is over | — | The account in use, note |
| TR-010 | Unknown, or list | Two readings missed; one is enough on the first reading after opening the screen and after the app comes back from the background | — | Not reachable |
| TR-011 | Not reachable | Retry, or the node answers | "Checking…" on the button | List, with a note after a lost answer |
| TR-012 | List | Check again | The icon turns, lines keep their look | Lines as read now |
| TR-013 | Accounts | Back or ← | — | The run list; opened from a signed-out card: that chat |
| TR-016 | Accounts, two panes | Menu › Applications, or a chat in the list | The menu closes | That pane; the mark in the menu follows |
| TR-014 | Card, before | Another account came into use | — | "Agents now use …"; Open Accounts gone |
| TR-015 | List, not checked yet | A runtime's check ends | — | Its colours and Switch; not installed: gone |

## Content, Labels, And Feedback

New texts, in English and Chinese. Texts marked "desktop" are the desktop page's own keys (`settings.agentRuntimes.*`). Parts of these screens that are English only today stay so.

| Where | English | 中文 |
| --- | --- | --- |
| Menu button, read aloud | Menu | 菜单 |
| Rows in the menu (Applications: the desktop navigation's text) | Applications · Accounts | 应用程序 · 账号 |
| Title of the screen | Accounts | 账号 |
| Question | Switch {name} to {who}? | 将 {name} 切换到 {who}？ |
| | All its agents on {node} will use it. | 它在 {node} 上的智能体都将使用此账号。 |
| … none running | (no second line) | （无第二行） |
| … one | 1 running agent will stop. Send it a message to continue. | 1 个运行中的智能体会停止。发消息即可继续。 |
| … more | {count} running agents will stop. Send them a message to continue. | {count} 个运行中的智能体会停止。发消息即可继续。 |
| Buttons (desktop) | Cancel · Switch | 取消 · 切换 |
| Line | Switching… | 切换中… |
| Line (desktop) | Checking… · Not signed in · Couldn't check · Signing in… · Email unknown | 检查中… · 未登录 · 无法检查 · 登录中… · 邮箱未知 |
| Relayed (desktop) | Signed in · Not signed in · Sign-in unknown | 已登录 · 未登录 · 登录状态未知 |
| No sign-in needed (desktop) | – (read aloud: Not applicable) | –（朗读：不适用） |
| After a switch (desktop) | Agents use {who} from their next message. | 智能体从下一条消息起使用 {who}。 |
| … not stopped (desktop) | 1 agent could not be stopped and still uses {from}. Stop it, then continue. / {count} agents could not be stopped and still use {from}. Stop them, then continue. | 1 个智能体未能停止，仍在使用 {from}。请先停止它们，再继续。 / {count} 个智能体未能停止，仍在使用 {from}。请先停止它们，再继续。 |
| … Claude Agent SDK (desktop) | MCP servers you added in Claude Code stay with {from}. | 你在 Claude Code 中添加的 MCP 服务器仍属于 {from}。 |
| Answer lost | The connection was lost. Checking which account is in use… | 连接已中断。正在检查当前使用的账号… |
| … switched | As after a switch | 与切换后相同 |
| … another one in use | The connection was lost. Agents use {active} now. | 连接曾中断。智能体现在使用 {active}。 |
| Refused: signed out | {who} was signed out. Sign in on your computer to use it. | {who} 已退出登录。请在电脑上登录后再使用。 |
| Refused: not checked (desktop) | Couldn't check {who}. Agents still use {active}. | 无法检查 {who}。智能体仍使用 {active}。 |
| Refused: busy | {name} is busy with another account change. Try again in a moment. | {name} 正在进行另一项账号更改。请稍后重试。 |
| Any other failure (desktop) | That didn't work. Try again. | 操作未成功。请重试。 |
| Not reachable | Can't reach {node}. | 无法连接到 {node}。 |
| … switch not known | It isn't known yet whether {name} switched to {who}. You'll see it here when {node} answers. | 尚不清楚 {name} 是否已切换到 {who}。{node} 有响应后，结果会显示在这里。 |
| Phone access off | {node} is reachable, but Phone access is off. | {node} 可以连接，但手机访问已关闭。 |
| Button | Retry · Checking… | 重试 · 检查中… |
| Closing line | Sign in and add accounts in AutoByteus on your computer. | 请在电脑上的 AutoByteus 中登录和添加账号。 |
| Signed-out card, phone | Sign in again on your computer, then continue. | 请在电脑上重新登录，然后继续。 |
| | Open Accounts | 打开账号 |
| Both cards, after a switch (existing) | Agents now use {active}. Continue to use it. / Agents now use another account. Continue to use it. | 智能体现在使用 {active}。点击“继续”即可使用。 / 智能体现在使用另一个账号。点击“继续”即可使用。 |

In the note {who} reads "alex@gmail.com (Northwind)" where two accounts share the email, as on the desktop. There is no form and no validation.

## Responsive And Platform Behavior

| Context | Layout |
| --- | --- |
| 360 to 767 px | One screen at a time; nothing scrolls sideways; a long email wraps (VIS-29). The open menu at 390 and 360 px, and at Largest text: VIS-42, 43, 49. The computer's name at 360 px and Largest text: VIS-44, a long one VIS-45. The menu is 288 px wide and grows with the text; on a low screen it scrolls inside |
| Large, Largest text | Everything grows with it, also targets; the question scrolls inside when taller than 85% of the screen (VIS-30, 31) |
| Tablet, two panes | As Applications: fills the right pane beside the run list, no ← (VIS-32, 33); its row is marked in the menu (VIS-47, 50). With a chat open no row is marked (VIS-48 shows the chat). A chat that was open stays marked in the list; a tap on it returns to it |
| Tablet, one pane | As a phone; the question is a card |
| Browser tab, iOS app, Android app | The same |

## Accessibility And Keyboard Behavior

- The menu button is named "Menu" and says whether it is open. Focus starts on the first row; Escape closes the menu and returns to the button. A marked row is read as the current page.
- A line's button is named "Switch {name} to {who}"; the line in use is read as "In use: {email}". Colour is never the only sign: only other accounts have Switch, and states have words.
- The question is an alert dialog: focus starts on **Cancel** and returns to the line; Escape cancels.
- "Switching…" and notes are status messages; "Can't reach …" is an alert.
- With reduced motion the icons don't turn and the grey bars don't pulse.

## Motion And Transitions

Only the turning icon and the pulsing grey bars while loading. Screens change as on the rest of the phone.

## Design Changes

| ID | Change |
| --- | --- |
| DC-1 | New screen Accounts |
| DC-2, DC-3 | Withdrawn (a row in the node sheet, an entry in the chat menu) |
| DC-4 | A question before every switch on the phone. The desktop still asks nothing |
| DC-5 | A lost answer is settled by reading the node |
| DC-6 | Refusal "was signed out" on the phone: "Sign in on your computer to use it." |
| DC-7 | Limit card, phone and window: "Agents now use … Continue to use it." once another account is in use |
| DC-8 | Signed-out card on the phone: new sentence, Open Accounts |
| DC-9 | Both cards: no such sentence on a card without Continue |
| DC-10 | Withdrawn: the desktop page's delivered texts are part of the refreshed baseline |
| DC-11 | Phone card buttons don't break inside a label |
| DC-12 | The run list's bar: Applications and Accounts in one menu with Text size; three lines instead of three dots; read aloud as "Menu" (before: "On this phone"). The button for Applications is gone |
| DC-13 | Text size: the three "A" are 14, 20 and 28 px |

## Data, Contract, And Mock Boundaries

All accounts, runs and numbers are invented. The reference reads no real account.

| Boundary | In The Reference | In Production |
| --- | --- | --- |
| Accounts and switch | A local list shared with the reference's desktop page; a switch takes about 2 s | The node's existing list and switch |
| First check | Only with `first_check`, about 4 to 6 s; otherwise the check on opening finds nothing new | A check of every sign-in |
| Lost answer | A scripted break, or the phone's own airplane mode | Any broken or timed-out request |
| Card during an unanswered switch | It keeps the text of before the switch | It says what the node says; when the switch ends it is read again and keeps its text until the new reading is there |
| Grok Build | Signed in on the phone's example, "Not installed" on the desktop page's | Both show the node's truth |

**For the solution design** (what the design needs from it):

1. The list must say per runtime whether an account change runs now. The design relies on it (Solution Designer, 2026-12-22: it is added).
2. How many agents were stopped or could not be stopped is only in the switch's answer. After a lost answer an agent that could not be stopped isn't mentioned.
3. The list must also let the phone tell "not installed" and "not checked yet" apart, for the first check.
4. The card's reading of the accounts is kept for 30 s and forgotten only after a successful answer. It must also be forgotten after a lost one, and the open card must be read again when a switch from this phone ends; otherwise he comes back to an old card.
5. Continue pressed while the switch still runs isn't blocked. The Solution Designer: a message to an agent that is just starting is delivered once, on the new account.

## Visual Reference Inventory

Final captures, taken again after the approval and the merge of the refreshed baseline; normative. All in `visual-references/`, 390 × 844 unless the name or the table says otherwise. Every name, email, chat, number and time in them is illustrative.

| Visual ID | State | How to see it |
| --- | --- | --- |
| VIS-01 | Run list | start |
| VIS-02 | Accounts | start |
| VIS-03, 04, 05 | Question, switching, switched | start, Claude |
| VIS-06 | An agent could not be stopped | `runtimeAccounts` = `not_stopped_one`, Claude |
| VIS-07, 09, 10 | Limit card, card after the switch, continued | start, "Send the pilot invitation email (one time)" |
| VIS-11, 12, 13 | Answer lost, not known yet, it had switched | `phoneSwitch` = `lost_done` |
| VIS-14 | It had not switched | `phoneSwitch` = `lost_not_done` |
| VIS-15 | Refused: signed out (Codex), not checked (Claude) | `runtimeAccounts` = `stale` |
| VIS-16 | Refused: busy | `phoneSwitch` = `busy` |
| VIS-17 | Failed | `runtimeAccounts` = `fails` |
| VIS-18 to VIS-24 | One account; none; the only one signed out; signed out with another one; same email; email unknown; not checked | the name's last part |
| VIS-25, 26 | Signed-out card, before and after a switch | `runtimeAccounts` = `signed_out`, "Draft the changelog for 1.6" |
| VIS-27, 28 | Node not reachable; Phone access off | `scenario` = `mobile_runs_node_offline`, `mobile_phone_access_off` |
| VIS-29, 30 | 360 × 740: long email; Largest text | `runtimeAccounts` = `three` |
| VIS-31 | 360 × 740, Largest: question with a long node name | see the runbook |
| VIS-32, 33 | 1180 × 820: two panes; question | start |
| VIS-34, 35 | Chinese | start |
| VIS-36 | 1280 × 860: limit card in the window after a switch | `runtimeAccounts` = `account_changed` |
| VIS-37, 38 | Just started: first check running; Codex checked | `phoneList` = `first_check` |
| VIS-39, 40, 41 | Accounts not readable; relayed; Codex needs no sign-in | `phoneList` = `unreadable`, `relayed`, `no_sign_in` |
| VIS-42 | The open menu | start |
| VIS-43 | 360 × 740: the open menu | start |
| VIS-44, 45 | 360 × 740, Largest: run list; with a long computer name | `textSize` = `largest`; the name: see the runbook |
| VIS-46 | Question, none running | start, switch Claude, then switch back |
| VIS-47, 48 | 1180 × 820: Applications with the menu open; a chat | start |
| VIS-49 | 360 × 740, Largest: the open menu | `textSize` = `largest` |
| VIS-50 | 1180 × 820: Accounts with the menu open | start |
| VIS-51 | The open menu in Chinese | start |

Keys and commands: `ui-reference-runbook.md`, section phone-account-switch-902.

## Implementation Fidelity Boundary

Reproduce layout, type, colours, texts, states and transitions. Not from the reference: its local state, its scripted breaks, its timings of the node, and the review page of starting states.

## Out Of Scope

Sign-in, add and remove on the phone; usage and plan; proposing an account; other nodes; the desktop page's layout; the node's refusal of phone credentials (REQ-007).

## Open Decisions And Risks

- No open decision. The user saw `9095bafe` and wanted Accounts global like Applications; the Solution Designer then decided the UI (`ui-direction.md`, SR-005, SR-008), and the user tried it on his phone.
- In Chinese the row says 应用程序 while the Applications screen itself is English only today; that screen isn't part of this ticket.
- The user tried the version before the two corrections on an Android phone. Not tried on an iPhone.
- At 360 px and Largest text a computer's name shows about 15 characters ("Studio Mac in th…").
- DC-7 changes the desktop's card too, as proposed in the request.
