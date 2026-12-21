# UI/UX Specification — runtime-accounts-redesign-498

Settings → Agent Runtimes: the accounts of each runtime by email, a manual switch, and sign-in inside the app. Also the account part of the
failed-turn cards. It replaces the design of `tickets/done/runtime-accounts-498/`.

## Status And User Confirmation

- Status: `Ready for User Review`. The look is approved and frozen; the founder still reviews the page and this package, then the Solution Designer confirms the merge.
- Request / ticket: Project Task autobyteus-498, `runtime-accounts-redesign-498`
- Related IDs: the reviewed logic L-1 to L-17 with the answers A1–A8 and B1–B2 (all stated below), decisions of the approval message 1–9
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`, branch `design/runtime-accounts-redesign-498`
- Review URL: <http://127.0.0.1:4598/settings?section=agent-runtimes>
- User-confirmation reference: the founder on the look at `4871e442`, 2026-12-21: "right now the UI is perfect." (told by the Solution Designer, run `solution_designer_42db1c23a3f14128a67a190e941600f6`). Logic reviewed by the Solution Designer at `7bda7163`; his changes are in `d2511c79` and the commits after it.
- Final check date: 2026-12-21

## Repository And Baseline Provenance

- Source repository: `autobyteus-workspace-superrepo/autobyteus-web` (read only)
- Product surface: Settings → Agent Runtimes, Accounts column; the failed-turn card in a conversation (window and phone)
- Pinned source revision: `a14b56fc00`
- Design base: `personal` @ `fd5fbcb0`
- UI reference revision: the head of the branch
- Ticket folder: `tickets/in-progress/runtime-accounts-redesign-498/`
- Baseline report: `ui-baseline-report.md`, with `tickets/done/agent-runtimes-baseline-refresh-498/`. "Use previous version" is removed here as in the app (884).

## Problem And Design Rationale

- **Problem:** the user has more than one account for a runtime, for example a private and a work one. He wants to see which one agents use, switch in one click, and sign in without leaving the app.
- **Key decisions:**
  1. An account is one line with its email, in the app's own table. The email is what the user knows it by; no names of our own.
  2. Colour shows the account in use: the green of "Up to date". No label, no check mark.
  3. "Switch" and "Sign in" are plain blue links; Remove is a trash icon. The email stays the strongest thing on the line.
  4. All actions of a cell start at one place, shortly after the longest email, so the eye doesn't cross the table.
  5. Sign-in is the vendor's own command in a terminal under the row, with no text of ours around it. AutoByteus never asks for an email or a password.
  6. Only the user changes the account. Nothing switches, suggests an account or signs in by itself.
- **Rejected:** account names, "Default", a label "In use", usage bars and plans on this page, boxed Use / Remove buttons, an extra block under the row, a sign-in form of ours, vendor logos.

## Scope And Experience Goal

- **User:** the owner of the node, in Settings; later the reader of a failed turn.
- **Goal:** know the account in use, switch, sign in, add and remove accounts.
- **Observable success:** after Switch the colours change places and a note says from when agents use the account.
- **In scope:** Claude Agent SDK, Codex App Server, Antigravity CLI, Grok Build; this computer's window, remote windows, a relayed node; the usage-limit and signed-out cards.
- **Non-goals:** automatic switching, an account per agent or run, usage on this page, names for accounts.

## The Model

- A line shows the account **its program reports now**. A sign-in never moves from one line to another.
- The **first line** is the user's own sign-in of the vendor's program on that computer. "Sign in" in an empty cell signs in there. "+ Add account" always makes a **separate** sign-in, after it.
- **The same account** = same email **and** same organization. No organization equals only no organization.
- **Who reports an organization:** Claude and Codex can. Codex reports the workspace of a company account, and nothing for a personal one. Grok and Antigravity never report one.
- The first account of a runtime becomes the one in use. Any later one doesn't.
- The node keeps the last email (and organization, where reported) that the program itself reported, on that computer only.
- Lines keep their order, also after Switch.

## Rules

The cases of the logic review, as designed. "{who}" is the email, with the organization in brackets when two lines share it: "alex@gmail.com (Northwind)".

| ID | Case | What happens |
| --- | --- | --- |
| L-1 | Same email, other organization | Two different accounts; both stay, each with its organization on its line. An account without one shows its email alone. |
| L-2 | Add ends with an account that is already in the list | The new sign-in is dropped, nothing changes. Note: "{who} is already in the list." If that line is signed out: "{who} is already in the list. Sign in on its line to use it." |
| L-3 | Sign in on a line ends with another listed account | The line is signed in with that account. Note: "{who} is in the list twice." Two equal lines are accepted. |
| L-4 | Sign in on a line ends with a new account | The line shows it. Note: "Signed in as {who}." |
| L-5 | The only account is signed out | The cell shows only the Sign in button, no line. |
| L-6 | A sign-in can't be read (offline, time-out) | The last email with "Couldn't check": dark text when in use, grey otherwise, grey dot; no Switch, no Sign in. Never read before: "Couldn't check" alone, and no "+ Add account". Check again is the way out. The trash icon stays where it is allowed. |
| L-6 | Signed in, but the program reports no email | "Email unknown", in green when in use. |
| L-7 | Checking | Known lines keep their look. "Checking…" only when nothing is known yet. |
| L-8 | Sign-in and a change of version | One at a time per runtime. During a sign-in Update and the channel change are disabled. During an install, update or channel change, Sign in, "+ Add account", the trash icon and the question's Remove are disabled. Switch works in both. |
| L-9 | Sign-in runs on a line | "Signing in…" on the line; its trash icon is disabled. The line keeps its colours. |
| L-10 | The user leaves, reloads, closes or opens a second window | The sign-in goes on, on the node. Every window shows the same terminal with all that was printed. After 10 minutes the program is ended; no time is shown. |
| L-11 | Signed in, but it can't be confirmed | Add: nothing is added. Note: "Couldn't confirm the sign-in. Try again." On a line, or in an empty cell: "Couldn't check" as in L-6, and the note "Couldn't confirm the sign-in. Check again." The note goes away with the next check. |
| L-12 | The program ends | Signed in: the terminal closes by itself. Not signed in: it stays with the program's last text; Sign in or "+ Add account" is there again. |
| L-13 | Conversations can't be shared | Asked before the terminal opens, never after a sign-in, and never for the first line. Add: "This account can't share your conversations, so it wasn't added." Sign in on an added line, and Switch: "Conversations can't be shared with {who}, so nothing was changed." Remove, in its question: "Conversations on {who} aren't shared, so removing it could lose them. Nothing was changed."; "Your conversations stay." is then hidden. |
| L-13 | Any other failure of Switch or Remove | "That didn't work. Try again." |
| L-14 | Switch finds that the account was signed out, or can't be read | Nothing is switched. "{who} was signed out. Sign in to use it." and the line offers Sign in. Or: "Couldn't check {who}. Agents still use {active}." and the line shows "Couldn't check". |
| L-15 | What a conversation keeps of the account | An opaque id for "this line while it was this account", never an email. The line gets a new id when its account changes. A card looks up the email when it is shown, and shows none when the id is no longer in the list. |
| L-16 | Which account a card names | The one the turn failed on, only when the runtime has several accounts. With one account the cards are as before. |
| L-16 | Reset time on the usage-limit card | Only while the failed account is the one in use; the node reads no other. Otherwise the email alone, and "Switch the model, or continue later." |
| L-17 | Signed-out card, another account is in use and not signed out | "Agents now use {active}. Continue to use it." When that account has no known email: "Agents now use another account. Continue to use it." In every other case, also when the same account was signed in again: "Sign in again, then continue." The node's last answer can be older than the failure, so the card doesn't say that the account works again. |
| — | Remove | Never offered on the account in use, nor on the first line. It signs the account out with the vendor's own command. While agents work on it: "Agents are still working on it. Remove it when they finish." |
| — | Add ends without a sign-in or is cancelled | Nothing stays in the list. No note. |

## Visual Language

- **Preserved:** the page's heading, Check again, the table (Runtime, Installed, Updates, Accounts, actions), its row lines, Update and progress. "Account" is now "Accounts".
- **Columns (container width):** from 66rem `10rem 7rem 2fr 3fr 7.5rem`; from 58rem `8rem 5.5rem 9.5rem 1fr 7.5rem`; gap 1.5rem. Below 58rem stacked rows with labels.
- **A line:** a grid shared by the whole cell: dot | email | Switch, Sign in or state text | trash. Columns are as wide as their content; actions start 16 px after the longest email. Height 28 px in the table, 44 px where rows are stacked and below 1024 px. Radius `rounded-md`.
- **Type:** 14 px, line height 20 px; the account in use medium (500). Notes 12 px, line height 20 px.
- **Dot:** 6 px.
- **"+ Add account"** is last: plus 14 px under the dots, text under the emails, `font-medium text-gray-600`; `gray-100` background and `gray-900` on hover.
- **The note** stands under the lines, above "+ Add account": 12 px `gray-600`, aligned with the emails, no icon, no box.
- **Sign in button** (empty cell only): 28 px high, white, `gray-300` border, `rounded-md`, 14 px medium `gray-700`.

| State of a line | Dot | Email |
| --- | --- | --- |
| In use | `green-600` | `green-700`, medium |
| In use, signed out | `amber-500` | `amber-700`, medium |
| In use, couldn't be checked | `gray-400` | `gray-700`, medium |
| Every other line, and "Couldn't check" alone | `gray-400` | `gray-500` |

| Control | Normal | Hover / keyboard focus | Disabled |
| --- | --- | --- | --- |
| Line | no background | `gray-50` | — |
| Switch, Sign in | 14 px medium `blue-700`, no box | underline, `blue-800`; focus ring `blue-500` | 50% opacity |
| Trash icon | 16 px in 28 × 28 px, `gray-700` | `red-700` on `red-50`; focus ring `blue-500` | 50% opacity |

- **Organization:** only when two lines share an email: "alex@gmail.com · Northwind", in the line's colour, normal weight. Without an organization the email stands alone. A plan is never shown.
- **A long email** is cut with "…"; the full one is in its tooltip. Text and actions never overlap.
- **State text in stacked rows:** "Couldn't check", "Signing in…" and "Not signed in" stand beside the email while every email of the cell fits. When one would be cut, the state text goes under its email, in the same 44 px, like an organization. Switch, Sign in and the trash icon stay in their columns. Never in the table (from 58rem).

### New Or Changed Components

| Component | Purpose | Variants And States | UI Reference Location |
| --- | --- | --- | --- |
| Accounts cell | All accounts of a runtime and their actions | checking, never signed in, one, several, unread, question, note | `components/settings/agent-runtimes/AgentRuntimeAccounts.vue` |
| Sign-in terminal | The vendor's login command, under the runtime's row | running, ended without a sign-in | `components/settings/agent-runtimes/AgentRuntimeSignIn.vue` |
| Agent Runtimes row and list | Places the cell and the terminal; column widths | table, stacked | `AgentRuntimeRow.vue`, `AgentRuntimesManager.vue` (same folder) |
| Failed-turn card | Account line and guidance | usage limit, signed out | `components/conversation/segments/TurnFailureSegment.vue` |

**Sign-in terminal:** from the Installed column to the right edge, directly under the row, pushing the next rows down. Surface `gray-50`, `rounded-lg`, padding 16 px, no frame, no heading. The workspace terminal's font and size, black text, line height 1.4, 8 lines, then it scrolls. A close icon (16 px, `gray-400`) at the top right.

## Journey Inventory

| Journey | Starting State | Goal | Completion State | Rules |
| --- | --- | --- | --- | --- |
| UXJ-001 | Runtime never signed in | Sign in | One green line with the email | L-5, L-11, L-12 |
| UXJ-002 | One or more accounts | Add another account | A new grey line with Switch; the account in use is the same | L-1, L-2, L-10 to L-13 |
| UXJ-003 | Several accounts | Switch | The chosen line is green; the note says from when | L-13, L-14 |
| UXJ-004 | An account is signed out | Sign in again | The line shows the account that signed in | L-3, L-4, L-9, L-11 to L-13 |
| UXJ-005 | An added account, not in use | Remove it | The line is gone | L-8, L-9, L-13 |
| UXJ-006 | A turn failed at a usage limit | Know the account; go on | Continue, or Switch model | L-15, L-16 |
| UXJ-007 | A turn failed because the account was signed out | Sign in again or use the other account; go on | Continue runs on the account in use | L-15 to L-17 |

## Journey Details

**UXJ-001 Sign in, first time.** The cell shows only **Sign in** (VIS-04). Click: "Signing in…" takes the button's place, the terminal opens under the row and has the keyboard. The program prints its text and opens the vendor's page. The user signs in there. The terminal closes; the cell shows the email in green and "+ Add account" (VIS-01). A screen reader hears "{who} is signed in."

**UXJ-002 Add account.** Click **+ Add account**: the terminal opens, "+ Add account" is hidden while it runs (VIS-11). Signed in: a new grey line with Switch and the trash icon, last in the list. Close icon: nothing is left (VIS-13). Failed: VIS-12. Already in the list: VIS-14, VIS-15. Not confirmed: VIS-18. Refused before the terminal: VIS-22, Claude Agent SDK.

**UXJ-003 Switch.** Click **Switch**: the colours change places at once, the order stays. Note: "Agents use {who} from their next message."; with agents still working also "Agents working now finish on {from} first."; for Claude Agent SDK also "MCP servers you added in Claude Code stay with {from}." (VIS-19, VIS-20). Refused: VIS-21, VIS-22.

**UXJ-004 Sign in again.** A signed-out line keeps its email, amber when in use, and offers **Sign in** (VIS-05, VIS-06). Click: "Signing in…" on the line, terminal under the row (VIS-10). Same account: the line gets its normal colours. Another account: VIS-16, VIS-17. Not confirmed: VIS-37.

**UXJ-005 Remove.** Click the trash icon: the question takes the line's place, focus on **Remove** (VIS-23). Cancel or Escape: the line is back, focus on its trash icon. Remove: the line goes; a screen reader hears "{who} removed." Refused: the reason in red above the buttons, the question stays (VIS-24, VIS-25).

**UXJ-006 Usage limit.** The card names the account and its reset time (VIS-30). After a switch it keeps the email, without a reset time (VIS-38). When the account is no longer in the list it names none (VIS-33). It never offers another account. Continue runs on the account in use; if that one is at its limit too, a new card names it.

**UXJ-007 Signed out.** The card names the account and says "Sign in again, then continue." (VIS-31). **Open Agent Runtimes** opens the page. After a switch it says which account agents use now (VIS-32), or "another account" when its email isn't known (VIS-39).

## Screen And Surface Specification

| Surface | Name | Route / Entry | Purpose And Primary Action | Visual ID |
| --- | --- | --- | --- | --- |
| UIS-001 | Agent Runtimes, Accounts column | `/settings?section=agent-runtimes` | See, switch, add, sign in, remove | VIS-01 to VIS-09, VIS-13 to VIS-29, VIS-34 to VIS-37 |
| UIS-002 | Sign-in terminal | Sign in or Add account on UIS-001 | The vendor's login command | VIS-10 to VIS-12 |
| UIS-003 | Usage-limit card | The failed turn in a conversation, window and phone | Continue / Switch model | VIS-30, VIS-33, VIS-38 |
| UIS-004 | Signed-out card | The same | Continue / Switch model / Open Agent Runtimes | VIS-31, VIS-32, VIS-39 |

## Interaction And State Transitions

| ID | From State | Trigger | Immediate Feedback | Resulting State |
| --- | --- | --- | --- | --- |
| TR-001 | Empty cell | Sign in | "Signing in…", terminal | TR-006 to TR-009 |
| TR-002 | Accounts listed | + Add account | Terminal; "+ Add account" hidden | TR-006 to TR-009, or refused with a note (L-13) |
| TR-003 | Signed-out line | Sign in | "Signing in…" on the line, terminal | TR-006 to TR-009, or refused with a note (L-13) |
| TR-004 | Other line, signed in | Switch | Actions disabled for a moment | In use, note; or not switched, note (L-13, L-14) |
| TR-005 | Terminal open | Click on the address | The vendor's page opens | — |
| TR-006 | Terminal open | Signed in | The program's last text, then the terminal closes | Line signed in; note only for L-2, L-3, L-4 |
| TR-007 | Terminal open | The program ends without a sign-in, or 10 minutes passed | Its last text stays | List as before; Sign in or Add account available; the icon is now "Close terminal" |
| TR-008 | Terminal open | Close icon | Terminal closes, the program ends | List as before |
| TR-009 | Terminal open | Signed in, not confirmed | Terminal closes | L-11 |
| TR-010 | Added line, not in use | Trash icon | Question in the line's place | TR-011 or TR-012 |
| TR-011 | Question | Remove | Buttons disabled | Line gone; or refused in the question |
| TR-012 | Question | Cancel, Escape | — | Line back |
| TR-013 | Any | Check again | "Checking…" on the button; known lines unchanged | Lines as read now |
| TR-014 | Any | Next action on this runtime, or reload | — | The note is gone |

## Content, Labels, And Feedback

All texts are plain sentences with no icon. Keys are under `settings.agentRuntimes` and `turnFailure`.

| Where | English | 中文 |
| --- | --- | --- |
| Column | Accounts | 账号 |
| Buttons | Sign in · Switch · Add account · Remove · Cancel | 登录 · 切换 · 添加账号 · 移除 · 取消 |
| Line | Signing in… · Not signed in · Couldn't check · Email unknown · Checking… | 登录中… · 未登录 · 无法检查 · 邮箱未知 · 检查中… |
| Instead of an unknown email | this account · the previous account | 此账号 · 之前的账号 |
| After Switch | Agents use {who} from their next message. | 智能体从下一条消息起使用 {who}。 |
| … agents working | Agents working now finish on {who} first. | 正在工作的智能体会先在 {who} 上完成。 |
| … Claude Agent SDK | MCP servers you added in Claude Code stay with {who}. | 你在 Claude Code 中添加的 MCP 服务器仍属于 {who}。 |
| L-2 | {who} is already in the list. | {who} 已在列表中。 |
| L-2, signed out | {who} is already in the list. Sign in on its line to use it. | {who} 已在列表中。请在该行登录后使用。 |
| L-3 | {who} is in the list twice. | {who} 在列表中出现了两次。 |
| L-4 | Signed in as {who}. | 已登录为 {who}。 |
| L-11, Add | Couldn't confirm the sign-in. Try again. | 无法确认登录结果。请重试。 |
| L-11, line | Couldn't confirm the sign-in. Check again. | 无法确认登录结果。请重新检查。 |
| L-13, Add | This account can't share your conversations, so it wasn't added. | 此账号无法共享你的对话，因此未添加。 |
| L-13, Sign in, Switch | Conversations can't be shared with {who}, so nothing was changed. | 无法与 {who} 共享对话，因此未做任何更改。 |
| L-13, other | That didn't work. Try again. | 操作未成功。请重试。 |
| L-14, signed out | {who} was signed out. Sign in to use it. | {who} 已退出登录。请登录后再使用。 |
| L-14, not read | Couldn't check {who}. Agents still use {active}. | 无法检查 {who}。智能体仍使用 {active}。 |
| Question | Remove {who}? | 移除 {who}？ |
| | AutoByteus signs it out of {runtime}. | AutoByteus 会将其从 {runtime} 退出登录。 |
| | Your conversations stay. | 你的对话会保留。 |
| Remove refused | Agents are still working on it. Remove it when they finish. | 仍有智能体在使用它工作。请在它们完成后再移除。 |
| | Conversations on {who} aren't shared, so removing it could lose them. Nothing was changed. | {who} 上的对话未共享，移除它可能会丢失这些对话。未做任何更改。 |
| Card, usage limit | {runtime} usage limit reached · Resets at {time} | {runtime} 用量已达上限 · 将于 {time} 重置 |
| | Switch the model, or continue after the reset. | 请切换模型，或在重置后继续。 |
| | Switch the model, or continue later. | 请切换模型，或稍后继续。 |
| Card, signed out | {runtime} is signed out | {runtime} 已退出登录 |
| | Sign in again, then continue. | 请重新登录，然后继续。 |
| | Agents now use {active}. Continue to use it. | 智能体现在使用 {active}。点击“继续”即可使用。 |
| | Agents now use another account. Continue to use it. | 智能体现在使用另一个账号。点击“继续”即可使用。 |
| | Open Agent Runtimes | 打开智能体运行时 |

On the cards {who} and {active} read "alex@gmail.com · Northwind" where two accounts share the email. Validation: N/A, there is no form.

## State Behavior

| State | Required Presentation | Visual ID | How to see it (`runtimeAccounts` =) |
| --- | --- | --- | --- |
| One account | One green line, "+ Add account" | VIS-01 | `one` |
| Several | Codex: the second is in use. Claude: the first is | VIS-02 | `several` |
| Same email twice | Claude: organization after both emails. Codex: the private account has none, so its email stands alone; the other says "· Northwind" | VIS-03 | `same_email` |
| Never signed in | Only Sign in | VIS-04 | `none` |
| Signed out, in use | Claude: amber line, Sign in. Codex: only account, so only Sign in | VIS-05 | `signed_out` |
| Signed out, other | Grey line, Sign in, trash | VIS-06 | `other_signed_out` |
| Checking | "Checking…" for runtimes not read yet; no "+ Add account" there | VIS-07 | `one`, first load |
| Not readable | L-6: in use, other, and never read | VIS-08 | `unreadable` |
| Email unknown | L-6 | VIS-09 | `unknown` |
| Terminal, sign in on a line | L-9 | VIS-10 | `other_signed_out`, Sign in |
| Terminal, add | "+ Add account" hidden | VIS-11 | `several`, Add account |
| Sign-in failed | Terminal stays | VIS-12 | the same, "Make the sign-in fail" |
| Add cancelled | List as before | VIS-13 | the same, close icon |
| Already in the list | L-2 | VIS-14, VIS-15 | `several`, `other_signed_out`: add alex@company.com |
| In the list twice | L-3 | VIS-16 | `signed_out`: sign in as alex@gmail.com |
| Another account on a line | L-4 | VIS-17 | `signed_out`: sign in as another one |
| Not confirmed, add / line | L-11 | VIS-18, VIS-37 | `several`, `other_signed_out`: "can't be confirmed" |
| After Switch, no agent working | Note | VIS-19 | `several` |
| After Switch, agents working | Note with "finish on … first" | VIS-20 | `working` |
| Switch refused | L-14 | VIS-21 | `stale` |
| Can't be shared | L-13: Codex, Sign in on the line; Claude, Add | VIS-22 | `not_shared` |
| Remove question | | VIS-23 | `several` |
| Remove refused | agents working; not shared | VIS-24, VIS-25 | `working`, `not_shared` |
| Update running | L-8 | VIS-26 | `other_signed_out`, Update |
| Remote window, node has a desktop | As here; the browser opens on that node; the page's note says where to finish | VIS-27 | see the runbook |
| Remote window, status only | "Not signed in" instead of Sign in; no "+ Add account"; Switch and Remove work | VIS-28 | see the runbook |
| Relayed node | No accounts: "Signed in" or "Not signed in" as before | VIS-29 | see the runbook |
| Usage-limit card | L-16 | VIS-30, VIS-33, VIS-38 | `several`, `account_changed`, `several` + Switch |
| Signed-out card | L-16, L-17 | VIS-31, VIS-32, VIS-39 | `signed_out`, the same + Switch, `signed_out_unknown` |
| Line hovered; trash icon focused | | VIS-34, VIS-35 | `several` |
| Three accounts, a long email | Actions stay in one column; the email is cut at 390 px | VIS-36 | `three` |

A runtime that isn't installed shows "–" as before. DeepSeek Harness keeps its key instead of accounts.

## Responsive And Platform Behavior

| Context | Layout | Interaction |
| --- | --- | --- |
| Settings list from 58rem | Table; lines 28 px | Hover shows the line's background |
| Below 58rem, and 390 px | Stacked rows; "Accounts" stands beside the first line; lines 44 px; an organization or a state text without room goes under its email in the same height | Every action is at least 44 × 44 px; the empty cell's Sign in button is 28 px high with a 44 px touch area |
| Terminal at 390 px | Full width, 8 lines, scrolled to the last text | — |
| Card on the phone (`/mobile`) | Buttons share the row | No "Open Agent Runtimes": the phone has no Settings page |

## Accessibility And Keyboard Behavior

- Target: the product's own (WCAG 2.1 AA intent). Colour is never the only sign: a screen reader hears "In use: {email}".
- Focus order follows the lines: Switch or Sign in, then the trash icon; then "+ Add account"; then the terminal's close icon.
- A sign-in the user just started takes the keyboard into the terminal; one he comes back to doesn't. Escape and all keys go to the program.
- The question takes focus on Remove; Cancel and Escape give it back to the trash icon.
- Names: "Switch {runtime} to {who}", "Remove {who}" (also the tooltip), "{who}: Not signed in. Sign in", "Add account: {runtime}", "Cancel sign-in" / "Close terminal", list "{runtime} accounts".
- Live: notes are `role="status"`, refusals in the question and "Sign-in didn't finish." are `role="alert"`; "{who} is signed in." and "{who} removed." are announced.

## Motion And Transitions

- Only the product's colour transitions on hover and its spinner. The terminal and the question appear at once. Reduced motion: unchanged — follows baseline.

## Data, Contract, And Mock Boundaries

**Simulated:** everything about time in a sign-in. In the app **the program decides when the browser opens**, and how. The delay before the vendor's page, its small window, and all text after a finished or failed sign-in are simulated.

| Boundary | UI Reference | Production |
| --- | --- | --- |
| Login command | Scripted text. Claude's and Antigravity's text up to the browser step is what the programs print; Codex's and Grok's, and every ending, is illustrative | The vendor's own program in a terminal on the node |
| Vendor's page | `public/prototype-assets/vendor-sign-in.html`, a stand-in that says so | The vendor's page in the user's browser, or in that node's browser for a remote node |
| Sign-in on the node (L-10) | Kept in the browser's storage, shared by its windows | The program runs on the node, 10 minutes at most |
| Accounts, emails, organizations | Invented | What the programs report; kept on that computer only |
| Reset time | A mocked time | Read by the node for the account in use only |
| Agents working | A number that ends after 20 s | The node's running agents |
| Sharing of conversations | A flag in the starting state | Checked by the node for the line's place, before the terminal opens |

AutoByteus never sees or stores a password.

## Final Visual Reference Inventory

Files: `visual-references/VIS-<number>-<name>-<language>-<width>.png` with language `en` or `zh` and width `1440`, `1280` or `390`. Every state exists in all six, except VIS-34 and VIS-35 (`en-1440` only) and VIS-36 (`en` only). The images at 1440 and 1280 are 760 px high, the cards 900 px; at 390 they are taller than a phone so the whole state shows.

| Visual ID | State | Name in the file |
| --- | --- | --- |
| VIS-01 | One account | `one` |
| VIS-02 | Several accounts | `several` |
| VIS-03 | Same email twice | `same-email` |
| VIS-04 | Never signed in | `never-signed-in` |
| VIS-05 | The account in use is signed out | `signed-out-in-use` |
| VIS-06 | Another account is signed out | `signed-out-other` |
| VIS-07 | Checking | `checking` |
| VIS-08 | Not readable | `not-readable` |
| VIS-09 | Email unknown | `email-unknown` |
| VIS-10 | Terminal, sign in on a line | `terminal-sign-in` |
| VIS-11 | Terminal, add | `terminal-add` |
| VIS-12 | Sign-in failed | `sign-in-failed` |
| VIS-13 | Add cancelled | `add-cancelled` |
| VIS-14 | Already in the list | `already-in-list` |
| VIS-15 | Already in the list, signed out | `already-signed-out` |
| VIS-16 | In the list twice | `in-list-twice` |
| VIS-17 | Another account on the line | `other-email` |
| VIS-18 | Add not confirmed | `not-confirmed` |
| VIS-19 | After Switch | `after-switch` |
| VIS-20 | After Switch, agents working | `after-switch-working` |
| VIS-21 | Switch refused: signed out, not readable | `switch-refused` |
| VIS-22 | Conversations can't be shared: Sign in, Add | `not-shared` |
| VIS-23 | Remove question | `remove-question` |
| VIS-24 | Remove refused, agents working | `remove-refused-working` |
| VIS-25 | Remove refused, not shared | `remove-refused-not-shared` |
| VIS-26 | Update running | `update-running` |
| VIS-27 | Remote node with a desktop | `remote-desktop` |
| VIS-28 | Remote node, status only | `remote-status-only` |
| VIS-29 | Relayed node | `relayed-node` |
| VIS-30 | Usage-limit card | `card-usage-limit` |
| VIS-31 | Signed-out card | `card-signed-out` |
| VIS-32 | Signed-out card after a switch | `card-signed-out-switched` |
| VIS-33 | Usage-limit card, account no longer in the list | `card-account-gone` |
| VIS-34 | A line hovered | `line-hovered` |
| VIS-35 | Trash icon with keyboard focus | `remove-focused` |
| VIS-36 | Three accounts, one long email | `long-email` |
| VIS-37 | Sign in on a line not confirmed | `line-not-confirmed` |
| VIS-38 | Usage-limit card after a switch | `card-usage-limit-switched` |
| VIS-39 | Signed-out card, the account in use has no known email | `card-signed-out-switched-no-email` |

![Several accounts, 1440 px](visual-references/VIS-02-several-en-1440.png)

![Sign in on a line, 1440 px](visual-references/VIS-10-terminal-sign-in-en-1440.png)

![Several accounts, 390 px](visual-references/VIS-02-several-en-390.png)

**Requirements-defining:** everything in the Accounts column, the terminal's surface and place, and the cards' account line and guidance.
**Illustrative:** emails, organizations, versions, times, the terminal's text, `synthetic-claude`, the router's suggestion, the conversations. In VIS-07 which runtimes are already read depends on the moment.

## Linked UI Reference Evidence

- Run: `corepack pnpm dev --port 4598` in the worktree; starting states and remote windows: `ui-reference-runbook.md`, last section
- Starting state: `localStorage['autobyteus.prototype.runtimeAccounts']`, then reload
- Ticket record: `product-ticket.md` in this folder
- Model behind the page: `prototype/runtime-accounts/accountsWorld.ts`, `signIns.ts`, `signInScript.ts`; cards: `prototype/turn-failure/turnFailureSimulation.ts`

## Implementation Fidelity Boundary

- To preserve: the rules, texts, colours, sizes and order above, in both languages, at the three widths.
- Not prescribed: the simulation, its storage, how the node keeps a sign-in or a sharing check, the ids' format.
- Permitted variation: what the vendors' programs print and how the browser opens.

## Out Of Scope

- Automatic switching, account names, usage and plans on this page, removing the user's own sign-in, an account per run.

## Open Decisions And Risks

- For the founder's review: the state text under the email in stacked rows (VIS-08, VIS-10, VIS-21, VIS-37 at 390 px in English) came after his approval of the look. The table is unchanged.
- No open decisions.

## Final Consistency Check

- User confirmation is recorded: `Yes` for the look; the founder's review of the page with this package is open
- Design repository/root, source pin and UI reference revision are recorded: `Yes`
- Ticket record, ticket folder and linked artifacts agree: `Yes`
- Every in-scope journey is specified: `Yes`
- Every state has a final visual reference: `Yes`
- Every section covers the scope or is marked: `Yes`
- Recorded values come from the product or the approved change: `Yes`
- UI reference, screenshots and this specification agree: `Yes`
- Final visuals are production-quality: `Yes`
- Mocked boundaries and unresolved production behavior are explicit: `Yes`
