# UI/UX Specification — runtime-accounts-498

## Status And User Confirmation

- Status: `Approved`
- Request / ticket: Project Task autobyteus-498, package `runtime-accounts-498`: several accounts per runtime, with a manual switch, in Settings → Agent Runtimes
- Related requirements revision ID: SR-003
- Related IDs: UC-001–UC-010, REQ-001–REQ-011, AC-001–AC-013, D-2, D-3, DEC-001, DEC-002
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`, ticket branch `design/runtime-accounts-498`
- Review URL: <http://127.0.0.1:4598/settings?section=agent-runtimes> (starting states in "Linked UI Reference Evidence")
- Explicit user-confirmation reference: approved by the Solution Designer (run `solution_designer_42db1c23a3f14128a67a190e941600f6`, founder's standing rule), 2026-12-21, on `design/runtime-accounts-498` @ `b6a6b11b`; AC-013, UC-010 and the status-only window rule reworded in the requirements to match
- Final check date: 2026-12-21

## Repository And Baseline Provenance

- Source repository: `autobyteus-workspace-superrepo/autobyteus-web` (read only)
- Selected frontend application or product surface: Settings → Agent Runtimes (the Account cell of each runtime row); the failed-turn card in a conversation
- Pinned source commit or revision: `37759a4616` (origin/personal)
- Design repository/root: `/Users/normy/autobyteus_org/autobyteus-web-design`
- UI reference revision or commit: approved at `b6a6b11b` (`design/runtime-accounts-498`, based on `personal` @ `fd31e984`); integrated into `personal` (see the ticket record for the merge commit)
- Ticket folder: `tickets/done/runtime-accounts-498/`
- Baseline report path: `ui-baseline-report.md`. The Agent Runtimes baseline was refreshed to `37759a4616` by `agent-runtimes-baseline-refresh-498`: accepted, `tickets/done/agent-runtimes-baseline-refresh-498/`.

## Problem And Design Rationale

- **User problem and intent:** the user signs in to a runtime (Claude, Codex, Grok, Antigravity) with more than one account, for example a work account and a personal one. Today the page knows one sign-in per runtime, and changing it means a terminal. He wants to keep several accounts by his own labels, see which one is in use and how much it has left, and switch them himself in one action.
- **Key UX decisions (the five questions of the request):**
  1. **A row with several accounts, and a row with one (Q1).**
     - **One account, which is most users:** the row is today's row. "+ Add account" is a quiet gray text button on the same line as "Signed in" / "Not signed in", at the right of the Account cell. On desktop the row is not one pixel taller (VIS-001).
     - **Several accounts:** the Account cell names the account in use ("● Work"; amber "Work · Not signed in" when its sign-in ended). A light gray block under the row, from the Installed column to the right edge, lists every account. Each one has its label, its sign-in state, its usage left with reset times, and one action slot: an "In use" pill, or a Use button. Remove sits at the end (VIS-002).
     - The row's other columns do not change.
  2. **The switch lives in Settings only (Q2).** It is not near a run's model or runtime menu:
     - The account is one per node and runtime (DEC-001). A switch beside one run's menu would read as "this run's account", while it changes every agent of that runtime on the node.
     - A switch next to a run is also one step from "the limit card offers another account", which D-2 rules out.
     - The way to the switch is the existing Settings → Agent Runtimes. The card names the account, so the user knows what to look for there.
  3. **One sign-in flow for both ways (Q3).** An account that is not signed in shows one sign-in step line under it: one sentence, then what to press.
     - Codex and Grok: "Sign in to “Side” in your browser." and **Sign in**. Then "Finish signing in to “Side” in your browser." with **Cancel**. If it fails: "Sign-in didn't finish. Try again." with **Sign in**.
     - Claude and Antigravity: "Run this in a terminal, then check again.", then the command in a code box, **Copy** and **Check again**. If still out: "Not signed in yet."
     - Both ways end the same: the line goes away and the account shows "Signed in" with its usage and a Use button.
  4. **The moment of effect, told once (Q4).** Right after the user's own Use, one note appears with an info icon above "+ Add account": "New agents use “Default” now. Open conversations use it from their next message." When agents are working, it adds: "Agents that are working finish on “Work”." (VIS-003). It stays until the next account action or reload. The live region says it too.
  5. **The way back from a usage-limit card (Q5).** The card adds the account's name on its reset line: "Account “Work” · Resets at 10:45 AM" (VIS-017). It offers no other account and no link (D-2, REQ-005, REQ-007).
     - The user goes to Settings → Agent Runtimes, presses Use on another account, comes back and presses the card's existing **Continue**.
     - Continue runs on the account in use at that moment. If that account is still the exhausted one, the turn fails again and the new card names it again (VIS-018), so the result is never silent.
- **Alternatives considered and rejected:**
  - A dropdown in the Account cell to choose the account. Rejected: it hides each account's usage, which is what the choice depends on, and a select with "Add account…" inside it mixes choosing with managing.
  - Always showing the account list, even with one account. Rejected: it doubles the height of every row for most users, against "as light as today".
  - An account menu beside the run's model/runtime menu. Rejected under Q2.
  - "Use another account" on the limit card. Ruled out by D-2.
  - A modal sign-in wizard. Rejected: the step needs one sentence and one or two buttons, and fits under the account it is for.
  - A confirmation dialog before Use. Rejected: Use changes nothing irreversible; the note after it tells the user what happened.

## Scope And Experience Goal

- **User or actor:** the node's user (owner) in Settings; the agents of a runtime as the system actor that fails at a limit or a sign-in end.
- **Context:** Settings → Agent Runtimes, in this computer's window, in a remote node's window (a desktop that can sign in, or status only), and on a relayed node. Also a conversation with a failed-turn card.
- **Goal:** keep several accounts per runtime by the user's own labels, sign each one in, and choose the one in use in one action, knowing when it takes effect.
- **Observable success:** after Use, the cell names the new account, the "In use" pill moves to it, the note says when it takes effect, and new agents and Continue run on it.
- **In-scope surfaces and journeys:** the Agent Runtimes row and its account list (UIS-001, UIS-002); the failed-turn card (UIS-003); UXJ-001 to UXJ-010.
- **Non-goals:**
  - Automatic or suggested switching.
  - A per-run account choice.
  - Showing email, plan or token.
  - Accounts for DeepSeek (key only).
  - Accounts on a relayed node.
  - Changes to the Key Vault.

## Related Requirements And Acceptance Criteria

| Behavior / Requirement / AC ID | UI/UX Obligation | Covered Journey / Surface / State |
| --- | --- | --- |
| REQ-001, UC-001, AC-001 | One account "Default" active; the page is as today plus "+ Add account" | UXJ-001; UIS-001 one account; VIS-001, VIS-025, VIS-026 |
| REQ-001, REQ-002, UC-001, AC-002 | Every account listed by its label, one marked In use, each with its state and usage; signed-out shows no usage; unreadable shows "Sign-in unknown" / "Usage unknown" | UXJ-002; UIS-002; VIS-002, VIS-020 |
| REQ-003, UC-002, AC-003 | Add with a label; Codex/Grok Sign in button for that account; Claude/Antigravity its exact command; empty or taken labels refused | UXJ-003, UXJ-004; VIS-004–VIS-008, VIS-023 |
| REQ-004, REQ-005, UC-003, AC-004 | Use in one action; refused when not signed in ("Sign in to this account first."); nothing switches by itself | UXJ-005; VIS-003, VIS-019 |
| REQ-006, UC-004, UC-005, AC-005, AC-006 | The note states new agents now, open conversations from their next message, working agents finish on the previous account | UXJ-005; VIS-003, VIS-021, VIS-024 |
| REQ-007, UC-006, AC-007, AC-008, D-2 | The card names the account; no other account offered; the way back is Settings → Use → Continue | UXJ-007; UIS-003; VIS-017, VIS-018 |
| REQ-008, UC-007, AC-009 | Rename by clicking the label; Remove after an inline confirmation that says what happens; refusals for working, in-use and default | UXJ-006; VIS-009, VIS-010 |
| UC-008, AC-010 | The run fails with a message naming the account and the command; the row shows the account in use as not signed in with its sign-in step | UXJ-008; VIS-015, VIS-016 |
| REQ-009, DEC-002, AC-011 | No email, plan, token or sign-in output anywhere; only labels | All surfaces |
| REQ-011, AC-012 | Claude, 2+ accounts: the one note about MCP servers added inside Claude Code | UIS-002 footer; VIS-002 |
| UC-010, AC-013 | API key chosen: list hidden, "Your accounts aren't used with an API key."; relayed node: as today | UXJ-009; VIS-011, VIS-014 |

## Visual Language

- **Existing product language to preserve:** the Agent Runtimes table, its Sign-in / API key switch, its state dots, and its `settingsStyles` buttons. From the Key Vault: click-to-rename labels, the green "In use" pill, red "Remove" text links with an inline confirmation, and the inline new row with a field and Add. From Model Routing: the usage wording ("5-hour 88% left · resets 10:36 AM") and its colours.
- **Layout and hierarchy:**
  - The account list is a block under the runtime row, in columns 2 to the end of the row grid (Installed to the right edge).
  - On a desktop-width container (≥ 40rem) each account is one grid line. Columns: label `minmax(0, 9rem)`, state `8rem`, usage `minmax(0, 1fr)`, action slot `7rem`, Remove `4.5rem`.
  - The sign-in step, the confirmation and the add form span from the state column to the end.
  - The footer has "+ Add account" and, for Claude, the MCP note.
- **Spacing and density:**
  - Block padding `0.25rem 0.75rem 0.5rem`. Account lines are `0.5rem` vertical, separated by 1px `gray-100` lines.
  - On the wide layout the label, state and usage cells start `0.375rem` down, so their first line centres on the 36px Use button.
- **Typography:** the product font; `text-sm`, leading 6.
  - Labels `font-medium gray-900` (`text-base` below 1024 px, like the Key Vault labels).
  - States and usage `gray-700`; secondary text `gray-500`; the MCP note `text-xs gray-500`.
  - The command is `font-mono text-xs` in a white box with a `gray-200` border and `rounded-md`, and wraps anywhere.
- **Colours:**
  - Signed in: `green-600` dot.
  - Not signed in: `amber-500` dot with `amber-700` text.
  - Unknown: `gray-500`, no dot.
  - In use: `green-50` pill with `green-700` text and a `green-500` dot.
  - Usage: Model Routing's colours: `font-medium red-700` at 0%, `amber-700` below 20%, `gray-700` otherwise.
  - Refusals and errors: `red-700` (the add error `red-600`).
  - Remove: `red-700` link; the confirmation's Remove is the product's `dangerButton`.
  - The list block is `gray-50`.
- **Surfaces:** the list block is `rounded-lg` with no border and no shadow. Nothing floats; no popovers or modals.
- **Controls and icons:**
  - Use, Copy, Check again, Sign in: `secondaryButton`. Use fills its 7rem slot.
  - "+ Add account": a heroicons plus-20 with text, `text-sm font-medium gray-500`, hover `gray-100` background with `gray-900` text.
  - The switch note uses heroicons information-circle-20 in `gray-400`.
  - Check again shows a 12px spinner while it checks.
- **States:**
  - Focus is the product's `ring-2 blue-500`.
  - Disabled buttons use the product's disabled opacity while an action runs.
  - Copy changes to "Copied" for 2 s.
  - The label pencil shows on hover or focus, and always on touch screens (VaultName).

### New Or Changed Components

| Component | Purpose | Variants And States | UI Reference Location |
| --- | --- | --- | --- |
| Account cell (row) | Says which account is in use, or offers "+ Add account" | one account (state + Add); several (in-use label, amber "· Not signed in"); API key with accounts (the "not used" line) | `components/settings/agent-runtimes/AgentRuntimeRow.vue` |
| Account list | Every account of the runtime, the switch, sign-in, rename, remove, add | rows: default / added; signed in / not / unknown / checking; in use / Use / none; step; confirmation; refusal; add form; switch note; footer | `components/settings/agent-runtimes/AgentRuntimeAccounts.vue` |
| Sign-in step line | One sign-in flow for both ways | command (Copy, Check again, checking, still out); browser (Sign in, waiting with Cancel, didn't finish); "on that node" wording | same file, `.ra-step` |
| Failed-turn card reset line | Names the account at a usage limit | with reset time: "Account “Work” · Resets at 10:45 AM"; without reset time: "Account “Work”" | `components/conversation/segments/TurnFailureSegment.vue` |

## Journey Inventory

| Journey ID | User / Context | Starting State | Goal | Completion State | Related IDs |
| --- | --- | --- | --- | --- | --- |
| UXJ-001 | User, one account | Today's row | Nothing changes for him | Row as today with "+ Add account" | UC-009, AC-001 |
| UXJ-002 | User, several accounts | Rows with lists | See which account is in use and what each has left | Read | UC-001, AC-002 |
| UXJ-003 | User adds a Codex/Grok account | One or several accounts | Add "Side" and sign it in | "Side" signed in, with Use | UC-002, AC-003 |
| UXJ-004 | User adds a Claude/Antigravity account | One or several | Add "Personal", run the command | "Personal" signed in, with Use | UC-002, AC-003 |
| UXJ-005 | User switches | Several, the other one signed in | Use it | It is In use; the note says when | UC-003–005, AC-004–006 |
| UXJ-006 | User renames or removes | Several | Change a label; remove an account | Label changed; account gone, or the refusal reason | UC-007, AC-009 |
| UXJ-007 | Agent at a usage limit | A card in a conversation | Continue on another account | Turn continues on it | UC-006, AC-007, AC-008 |
| UXJ-008 | The in-use account's sign-in ends | Run fails | Sign it in again | Signed in; Continue works | UC-008, AC-010 |
| UXJ-009 | API key chosen, or a relayed node | Row with the key, or a relayed row | Know accounts are not used | Read | UC-010, AC-013 |
| UXJ-010 | A remote node's window | Remote row | Same management, the sign-in on that node | As UXJ-003/004 with "on that node" | UC-001–003 |

## Journey Details

**UXJ-001 One account (VIS-001, VIS-025, VIS-026).**
- The row is exactly the baseline row.
- The Account cell's state line gets "+ Add account" at its right on desktop; below 1024 px it follows the state.
- The row's desktop height is unchanged (measured: rows at the same y as the baseline).
- Pressing it opens the list with only the add form under "Default" (the list shows while adding).
- Cancel or Esc closes it and the row is one account again.

**UXJ-002 Several accounts (VIS-002, VIS-020, VIS-022).**
- The cell says the account in use.
- The list shows Default first, then the added accounts in the order they were added.
- Usage lines are the Model Routing lines. A signed-out account shows no usage. An unreadable one shows "Sign-in unknown" and "Usage unknown", and the cell dot is gray.

**UXJ-003 Add and sign in, Codex/Grok (VIS-005, VIS-006).**
- "+ Add account" opens a new row with the field "Label, e.g. Work", **Add** and **Cancel**. Enter adds; Esc cancels.
- The new account appears "Not signed in" with its step: "Sign in to “Side” in your browser." and **Sign in**.
- Sign in opens the vendor's sign-in in the browser. The line becomes "Finish signing in to “Side” in your browser." with **Cancel**.
- When the vendor reports it finished, the step goes away. The account shows "Signed in", its usage and **Use**. The live region says "“Side” is signed in."
- If it fails or is cancelled: "Sign-in didn't finish. Try again." in red with **Sign in**.
- Adding never changes the account in use.

**UXJ-004 Add and sign in, Claude/Antigravity (VIS-007, VIS-008).**
- Add works as in UXJ-003. The step reads "Run this in a terminal, then check again.", then the exact command for this account, **Copy** and **Check again**.
- Copy writes the command to the clipboard; the button reads "Copied" for 2 s.
- Check again shows "Checking…" with a spinner in the state cell. Then either the account is signed in (step gone, usage, Use), or the step stays with "Not signed in yet." under it.
- The default account's command is the runtime's plain command (`claude auth login`, `agy login`).

**UXJ-005 Switch (VIS-003, VIS-019, VIS-021, VIS-024).**
- **Use** on a signed-in account moves the "In use" pill to it at once, and the cell names it.
- The note appears: "New agents use “X” now. Open conversations use it from their next message." It adds "Agents that are working finish on “Y”." while agents of that runtime are working on Y.
- The live region says "Claude Agent SDK now uses “X”."
- Refused when its sign-in has ended since the last check: "Sign in to this account first." under that account. The account shows Not signed in with its step, and the account in use stays.
- There is no undo button: the previous account has its own Use.

**UXJ-006 Rename and remove (VIS-009, VIS-010).**
- **Rename:** click an added account's label to edit it in place (VaultName). Enter or click away saves; Esc cancels. An empty label or a taken one (ignoring case, "Default" included) shows "Enter a label." / "That label is taken." under the field. The default account's label is not editable.
- **Remove:** the red **Remove** on an added account that is not in use replaces that account's line with "Remove “Personal”?", "AutoByteus signs it out of Claude Agent SDK. Conversations stay.", a red **Remove** and **Cancel**.
- Confirmed: the account is gone. The live region says "Account “Personal” removed.". If one account is left, the row returns to the one-account form.
- **Refusals,** shown in red inside the confirmation:
  - "Agents are still working on “Work”. Remove it when they finish."
  - "Choose another account first." (in use; normally not reachable, since Remove is not offered on the account in use)
  - "The default account can't be removed." (not offered)

**UXJ-007 Usage limit → switch → Continue (VIS-017, VIS-018).**
- The usage-limit card keeps its title, guidance and buttons. Its reset line starts with "Account “Work”".
- The user opens Settings → Agent Runtimes (sidebar Settings), presses **Use** on another signed-in account, goes back to the conversation and presses **Continue**.
- The turn continues on the account now in use. If the user did not switch and Work is still at its limit, Continue fails again and the new card names "Work" again.

**UXJ-008 The in-use account's sign-in ended (VIS-015, VIS-016).**
- The failed turn's card shows the server's message, naming the account and the command: "Claude account “Work” is not signed in. To sign in again, run in a terminal: …".
- In Settings the cell reads "● Work · Not signed in" (amber). Work's line has its sign-in step.
- The user either signs Work in again, or presses Use on Default. Nothing falls back by itself.

**UXJ-009 API key, relayed node (VIS-011, VIS-014).**
- With **API key** chosen on a runtime that has added accounts, the list is hidden. The cell shows the key line as today, then "Your accounts aren't used with an API key."
- With one account, nothing is added: today's key cell.
- A relayed node shows today's row with no switch and no accounts.

**UXJ-010 Remote windows (VIS-012, VIS-013).**
- A remote node whose desktop can sign in: as on this computer, with "on that node" wording, e.g. "Run this in a terminal on that node, then check again." and "Sign in to “Side” in the browser on that node (Computers tab).".
- A status-only remote window lists the accounts, Use, rename and remove. There is no "+ Add account" and no sign-in step, because signing in cannot be finished from it.

## Screen And Surface Specification

| Surface ID | Surface Name | Route / Entry | Purpose And Primary Action | Layout And Key Sections | Visual ID |
| --- | --- | --- | --- | --- | --- |
| UIS-001 | Agent Runtimes row, Account cell | `/settings?section=agent-runtimes` | Which account; Add account | Sign-in / API key switch; state or in-use label; "+ Add account" with one account | VIS-001, VIS-002, VIS-011, VIS-025 |
| UIS-002 | Account list | Under a row with several accounts, or while adding | Use; sign in; manage | Account lines; step; confirmation; new row; switch note; footer | VIS-002–VIS-010, VIS-012, VIS-013, VIS-019–VIS-024 |
| UIS-003 | Failed-turn card | A conversation whose turn failed | Continue / Switch model (unchanged) | The reset line names the account | VIS-016–VIS-018 |

## Interaction And State Transitions

| Transition ID | Surface / From State | User Action Or System Trigger | Immediate Feedback | Resulting State | Relevant Data Or Side Effect | Next Available Actions |
| --- | --- | --- | --- | --- | --- | --- |
| TR-001 | UIS-001 one account | + Add account | List opens with the field focused | Adding | — | Add, Cancel, Esc |
| TR-002 | Adding | Add (valid label) | New line "Not signed in" with its step | Several accounts | Server creates the account folder | Sign in / Copy, Check again |
| TR-003 | Adding | Add (empty / taken) | Red message under the field; focus stays | Adding | Refused (`ACCOUNT_LABEL_REFUSED`) | Edit, Cancel |
| TR-004 | Browser step | Sign in | "Finish signing in …" + Cancel | Waiting | Vendor sign-in opens | Cancel |
| TR-005 | Waiting | Vendor finishes | Step gone; usage; Use | Signed in | — | Use |
| TR-006 | Waiting | Fails / Cancel | "Sign-in didn't finish. Try again." | Signed out | — | Sign in |
| TR-007 | Command step | Copy | "Copied" 2 s | Same | Clipboard | Check again |
| TR-008 | Command step | Check again | "Checking…" spinner | Signed in, or "Not signed in yet." | Server reads the account's state | Use / Check again |
| TR-009 | Account signed in, not in use | Use | Pill moves; cell names it; note | Switched | Server sets the active account | Use on another |
| TR-010 | Account whose sign-in ended | Use | "Sign in to this account first." | Unchanged; that account Not signed in | Refused (`ACCOUNT_NOT_SIGNED_IN`) | Its step |
| TR-011 | Added account | Click its label | Field in place | Renaming | — | Enter, Esc, blur |
| TR-012 | Added, not in use | Remove | Inline confirmation | Confirming | — | Remove, Cancel |
| TR-013 | Confirming | Remove | Line gone, or a red reason in the confirmation | Removed / Refused | Signs out with the vendor's command; folder removed; `ACCOUNT_HAS_WORKING_AGENTS` | — / Cancel |
| TR-014 | Limit card | Continue | Turn runs | Continues, or a new card naming the exhausted account | Runs on the active account | — |
| TR-015 | Account list | API key chosen | List hidden; "not used" line | Key in use | Unchanged accounts | Sign-in |

## State Behavior

| Surface / State | Trigger | Required Presentation And Copy | Available Actions | Recovery Or Exit | Visual ID |
| --- | --- | --- | --- | --- | --- |
| Cell, one account | Default only | Today's state line + "+ Add account" | Add account | — | VIS-001 |
| Cell, several | Added accounts exist | "● {label}"; amber "{label} · Not signed in" | — | — | VIS-002, VIS-015 |
| Cell, unknown | In-use account unreadable | Gray dot, label | — | Check again (page) | VIS-020 |
| Line, signed in | — | "● Signed in", usage lines | Use (if not in use), Remove (added) | — | VIS-002 |
| Line, not signed in | — | Amber "● Not signed in", no usage, the step | Step actions, Remove (added, not in use) | Sign in | VIS-007 |
| Line, unknown | Unreadable | "Sign-in unknown", "Usage unknown" | Remove (added, not in use) | Check again (page) | VIS-020 |
| Line, checking | Check again | Spinner "Checking…" | — | — | — |
| Step, still out | Check again, still out | "Not signed in yet." | Copy, Check again | — | VIS-007 |
| Step, waiting | Sign in | "Finish signing in to “X” in your browser." | Cancel | — | VIS-005 |
| Step, didn't finish | Failure / cancel | Red "Sign-in didn't finish. Try again." | Sign in | — | VIS-006 |
| Use refused | Sign-in ended | Red "Sign in to this account first." | Step | — | VIS-019 |
| Switch note | After Use | Two or three sentences, info icon | — | Next action / reload clears | VIS-003, VIS-021, VIS-024 |
| Remove confirm | Remove | Question, note, Remove, Cancel | Remove, Cancel | Cancel | VIS-010 |
| Remove refused | Working agents | Red reason inside the confirmation | Cancel | After work ends | VIS-009 |
| Add error | Empty / taken | "Enter a label." / "That label is taken." | Edit | Cancel | VIS-004, VIS-023 |
| API key with accounts | API key | Key line + "Your accounts aren't used with an API key." | Sign-in | — | VIS-011 |
| Remote, desktop | Remote window, browser on node | "on that node" wording | All | — | VIS-012 |
| Remote, status only | Remote window, no browser | No Add, no steps | Use, rename, remove | — | VIS-013 |
| Relayed node | Relay | Today's row | — | — | VIS-014 |
| Long label | 60 chars max | Wraps in the label column (break-words) | — | — | — |
| Card, limit | Usage limit | "Account “Work” · Resets at …" | Continue, Switch model | — | VIS-017, VIS-018 |
| Card, sign-in ended | UC-008 | The server's message naming the account and command | Continue, Switch model | — | VIS-016 |

## Content, Labels, Validation, And Feedback

- **Voice:** short, plain sentences. Labels in curly quotes “ ”. "Agents" (zh 智能体), "account" (zh 账号). No email, plan, token or sign-in output, and no vendor names other than the runtimes' own.
- **Exact labels (en / zh-CN):**
  - Add account / 添加账号; Default / 默认; In use / 使用中; Use / 使用; Remove / 移除; Add / 添加; Cancel / 取消; Copy / 复制; Copied / 已复制; Check again / 重新检查; Sign in / 登录.
  - Placeholder "Label, e.g. Work".
- **Messages:**

| Situation | English |
| --- | --- |
| Command step | "Run this in a terminal, then check again." / "Run this in a terminal on that node, then check again." |
| Browser step | "Sign in to “{label}” in your browser." / "Sign in to “{label}” in the browser on that node (Computers tab)." |
| Waiting | "Finish signing in to “{label}” in your browser." (and the on-node form) |
| Still out | "Not signed in yet." |
| Failed | "Sign-in didn't finish. Try again." |
| Use refused | "Sign in to this account first." |
| Switch note | "New agents use “{label}” now. Open conversations use it from their next message." + "Agents that are working finish on “{label}”." (zh joins the sentences without a space) |
| Remove | "Remove “{label}”?" / "AutoByteus signs it out of {runtime}. Conversations stay." |
| Remove refused | "Agents are still working on “{label}”. Remove it when they finish." / "Choose another account first." / "The default account can't be removed." |
| API key | "Your accounts aren't used with an API key." |
| Claude, 2+ accounts | "MCP servers added inside Claude Code stay with the account they were added on." |
| Card | "Account “{label}”" before the reset text |
| Live region | "{runtime} now uses “{label}”." / "Account “{label}” added." / "“{label}” is signed in." / "Account “{label}” removed." |

  zh-CN equivalents are in `localization/messages/zh-CN/agentRuntimesSettings.ts` and `turnFailure.ts` (same keys).

### Form And Input Validation

| Field / Control | Input Type | Required | Validation Rule | Validation Trigger | Exact Message |
| --- | --- | --- | --- | --- | --- |
| New account label | text, max 60 | Yes | Not empty after trim | Add / Enter | "Enter a label." |
| New account label | text | — | Not the same as another account's label of that runtime, ignoring case ("Default" included) | Add / Enter | "That label is taken." |
| Rename label | text, max 60 | Yes | Same two rules, ignoring the account itself | Enter / blur | same messages |

## Responsive And Platform Behavior

| Viewport Or Context | Range Or Condition | Layout And Navigation Changes | Interaction Changes |
| --- | --- | --- | --- |
| Desktop, wide container | List container ≥ 40rem | One grid line per account (5 columns) | Hover pencil on labels |
| Below 58rem row container | Baseline stacked row | The list spans the row width under the stacked fields | — |
| Narrow list container | < 40rem (390 px) | Each account: label, state and usage stacked on the left; the action slot at the right of the label; Remove under it, or beside the label when the slot is empty; the step, command and buttons wrap below (VIS-022–VIS-024) | Buttons and the Add link are 44px tall below 1024 px; the label text is `text-base` |
| Touch screens | hover: none | Pencil always shown | — |
| Remote window | Not this computer's node | On-node wording; status only: no Add, no steps | — |

## Accessibility And Keyboard Behavior

- **Accessibility target:** the product's existing level (WCAG 2.1 AA contrast, full keyboard use).
- **Focus:**
  - "+ Add account" moves focus to the label field. Add or Cancel closes the form.
  - Remove moves focus to the confirmation's Remove. Cancel or Esc returns it to that account's Remove.
  - After Use, the "In use" pill replaces the button.
- **Keyboard:** Enter adds or saves; Esc cancels add, rename and the remove confirmation. Every action is a native button.
- **Names:**
  - The list has `aria-label` "{runtime} accounts".
  - Use has "Use {label} for {runtime}"; Copy has "Copy the sign-in command for {label}"; Remove has "Remove: {label}"; Sign in has "Sign in: {label}".
  - Refusals and errors are `role="alert"`; the waiting, still-out and switch notes are `role="status"`.
  - The page's existing live region announces Use, add, sign-in and remove.
- **Contrast:** text colours are the product's existing ones on `gray-50` (`gray-500` text ≥ 4.6:1; `amber-700`, `red-700`, `green-700` pass).

## Motion And Transitions

- Motion: none new. The checking spinner is the product's existing spinner; colour transitions on hover are the product's.
- Durations and easing: Unchanged — follows baseline.
- Reduced-motion behavior: Unchanged — follows baseline.

## Data, Contract, And Mock Boundaries

| Boundary / Data | UI Dependency | UI Reference Behavior | Production Behavior Required Or Still Unknown |
| --- | --- | --- | --- |
| `runtime.accounts[]` (id, label, active, state, usage, signInCommand) | List, cell | `prototype/runtime-accounts/accountsWorld.ts`, seeded, kept in localStorage | From the server (design-spec Data Contract); usage read without tokens |
| Add / Rename / Use / Remove / Sign in / Check | Actions and refusals | Scripted: sign-in about 4 s; a check signs in only after Copy | Server mutations with refusal codes `ACCOUNT_LABEL_REFUSED`, `ACCOUNT_NOT_SIGNED_IN`, `ACCOUNT_IS_DEFAULT`, `ACCOUNT_IS_ACTIVE`, `ACCOUNT_HAS_WORKING_AGENTS`, `ACCOUNT_NOT_FOUND` |
| Working agents per account | Third sentence; remove refusal; Update blocked | 2 Claude agents on the previous account for 20 s after a switch (seed `working`) | Server count per account |
| `turn_failure.account_label` | Card reset line | `limitAccountOf` / fixture; "Default" when the default failed and others exist | Present only when the runtime has added accounts |
| Sign-in ended message | UC-008 card | Scripted server message | Server text naming the account and command |
| Continue after a switch | UXJ-007 | Fails again while the active account is exhausted; otherwise continues | Runs on the active account |

## Final Visual Reference Inventory

All at `tickets/done/runtime-accounts-498/visual-references/`. Captured with Chrome for Testing; 1440 px images are 1440×(700–1100) viewport or element captures, 390 px ones are 390×(1800–2400) viewport captures.

| Visual ID | Journey / Surface / State | Viewport | Image Path | Requirements-Defining Visible Details | Illustrative Content Or Permitted Variation |
| --- | --- | --- | --- | --- | --- |
| VIS-001 | UXJ-001 one account | 1440 | `VIS-001-one-account-1440.png` | "+ Add account" on the state line, row heights as baseline | Versions, runtimes installed |
| VIS-002 | UXJ-002 several | 1440 | `VIS-002-several-accounts-1440.png` | Cell label, list columns, In use / Use / Remove, usage, footer and MCP note | Labels, percentages, times |
| VIS-003 | UXJ-005 note with working agents | 1440 | `VIS-003-switch-note-working-1440.png` | Note with three sentences, position above the footer | Labels |
| VIS-004 | UXJ-003 add, taken | 1440 element | `VIS-004-add-label-taken-1440.png` | New row, field width, error | — |
| VIS-005 | UXJ-003 waiting | 1440 element | `VIS-005-codex-sign-in-waiting-1440.png` | Waiting sentence + Cancel | Label "Side" |
| VIS-006 | UXJ-003 didn't finish | 1440 element | `VIS-006-codex-sign-in-did-not-finish-1440.png` | Red sentence + Sign in | — |
| VIS-007 | UXJ-004 command, still out | 1440 element | `VIS-007-claude-command-still-not-signed-in-1440.png` | Step sentence, command box, Copy, Check again, "Not signed in yet." | Path in the command |
| VIS-008 | UXJ-004 signed in | 1440 element | `VIS-008-claude-signed-in-after-command-1440.png` | Step gone, usage, Use, Remove | Usage |
| VIS-009 | UXJ-006 remove refused | 1440 element | `VIS-009-remove-refused-working-1440.png` | Confirmation with red reason; note | — |
| VIS-010 | UXJ-006 remove confirm | 1440 element | `VIS-010-remove-confirm-1440.png` | Question, note, red Remove, Cancel | — |
| VIS-011 | UXJ-009 API key | 1440 | `VIS-011-api-key-with-accounts-1440.png` | List hidden; "Your accounts aren't used with an API key." | Key label |
| VIS-012 | UXJ-010 remote desktop | 1440 | `VIS-012-remote-desktop-1440.png` | "on that node" step; Add shown | Node name |
| VIS-013 | UXJ-010 status only | 1440 | `VIS-013-remote-status-only-1440.png` | No Add, no steps; Use, Remove | — |
| VIS-014 | UXJ-009 relayed | 1440 | `VIS-014-relayed-node-unchanged-1440.png` | Today's row, no accounts | — |
| VIS-015 | UXJ-008 row | 1440 | `VIS-015-sign-in-ended-row-1440.png` | Amber "Work · Not signed in" cell; In use stays on Work; step | — |
| VIS-016 | UXJ-008 card | 1440 | `VIS-016-sign-in-ended-card-1440.png` | Message names account and command | Run, path |
| VIS-017 | UXJ-007 card | 1440 | `VIS-017-limit-card-names-account-1440.png` | "Account “Work”" on the reset line; no other account offered | Run |
| VIS-018 | UXJ-007 Continue on exhausted | 1440 | `VIS-018-continue-on-exhausted-account-1440.png` | New card names Work again | Run |
| VIS-019 | UXJ-005 Use refused | 1440 element | `VIS-019-use-refused-sign-in-ended-1440.png` | Red "Sign in to this account first." under the step | — |
| VIS-020 | UXJ-002 unknown | 1440 element | `VIS-020-usage-unknown-1440.png` | "Sign-in unknown", "Usage unknown", In use | — |
| VIS-021 | UXJ-005 zh-CN | 1440 | `VIS-021-zh-switch-note-1440.png` | Chinese copy; note without spaces between sentences | Limit names come from the runtime |
| VIS-022 | UXJ-002 narrow | 390 | `VIS-022-several-390.png` | Narrow account layout; command wrapping | — |
| VIS-023 | UXJ-003 narrow zh-CN | 390 | `VIS-023-zh-add-label-taken-390.png` | Narrow add row and error in Chinese | — |
| VIS-024 | UXJ-005 narrow | 390 element | `VIS-024-switch-note-working-390.png` | Use at right, Remove below; note wraps | — |
| VIS-025 | UXJ-001 narrow | 390 | `VIS-025-one-account-390.png` | Add account after the state | — |
| VIS-026 | UXJ-001 zh-CN | 1440 | `VIS-026-zh-one-account-1440.png` | 添加账号 on the state line | — |

## Linked UI Reference Evidence

- **Runnable UI reference:** design worktree `/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/runtime-accounts-498`, `corepack pnpm dev --port 4598`, then <http://127.0.0.1:4598/settings?section=agent-runtimes>.
- **Starting states:** set them in the browser console, then reload.
  - Seed: `localStorage.setItem('autobyteus.prototype.runtimeAccounts', '<seed>')`.
    - `one` (default): one account each.
    - `several`: Codex Default + "Work" (in use, Weekly 0%); Claude Default (in use, 2 agents working) + "Personal" (not signed in).
    - `signin_ended`: Claude "Work" in use and signed out (UC-008).
    - `stale`: Codex Default's sign-in ended since the last check, so Use is refused.
    - `unknown`: Codex Work unreadable.
    - `working`: Claude "Work" in use with 2 agents working.
  - A changed seed rebuilds the accounts; the accounts otherwise persist across reloads.
  - Sign-in that does not finish: `autobyteus.prototype.accountSignIn = 'fails'`.
  - API key: press **API key** (Key Vault start `autobyteus.prototype.vault = 'runtimes_api_key'`).
  - Remote windows: `autobyteus.prototype.context = 'electron_external'`, with `autobyteus.prototype.scenario = 'runtimes_remote_desktop'` for a desktop that can sign in; without it the window is status only. A relayed node: also `autobyteus.prototype.vault = 'relayed'`.
  - Chinese: `autobyteus.localization.preference-mode = 'zh-CN'`.
  - Cards: Workspaces → prototype-workspace → Research Assistant → "Reconcile the invoice export" (usage limit, Codex) and "Draft the changelog for 1.6" (Claude; with `signin_ended`, the UC-008 message).
- **Ticket record:** `tickets/done/runtime-accounts-498/product-ticket.md`.
- **Mocked boundaries and limitations:**
  - All accounts, usage, commands and paths are invented.
  - Working agents stop 20 s after a switch.
  - The reference resets the example failed runs in the run tree after Settings → Back to Workspace. This happens on `personal` too and is not part of this change. Reload `/workspace` and open the run again: the accounts and the switch are kept.

## Implementation Fidelity Boundary

- **Implementation must preserve:**
  - one-account rows exactly as today, with "+ Add account" on the state line;
  - the list placement, its columns and the single action slot;
  - one sign-in step line for both ways;
  - the switch note and its sentences;
  - the inline confirmation and refusals;
  - the card's "Account “X”" naming, with no other account offered;
  - no switch outside Settings;
  - the exact copy (en, zh-CN);
  - the narrow layout.
- **Not prescribed:** the reference's localStorage world, scripted timings, the apollo-layer hooks (`utils/apolloClient.ts`, the turn-failure simulation) and component split are reference mechanisms only.
- **May vary:** labels, percentages, times, paths in commands, node names and versions; limit names ("5-hour", "Weekly") are the runtime's.
- **Responsive:** the narrow switch point follows the list's container width (40rem), not the viewport.
- **Design-system constraints:** `settingsStyles` buttons, Key Vault's `VaultName`, Model Routing's usage presentation.

## Out Of Scope

- Account choice per run or per agent; account choice near the run's model or runtime menu.
- Suggesting or switching accounts on a limit (D-2).
- Accounts on a relayed node (D-4 / FU-003); DeepSeek accounts.
- Renaming the default account.
- Ordering accounts by hand.

## Open Decisions And Risks

- Resolved at approval:
  - **AC-013 / UC-010:** a relayed node keeps today's row, with no account list and no "+ Add account". The requirements are reworded to match.
  - **Default:** keeps its fixed label ("Default" / 默认) and can't be renamed or removed. Rename on it is refused (`ACCOUNT_IS_DEFAULT`).
  - **Status-only remote window:** Use, Rename and Remove work; Add and the sign-in steps are hidden. This is now in the requirements.
  - **Remove:** runs the runtime's own sign-out command before it deletes the account's folder, as the confirmation text says.
- **Risk:** if the server cannot report "agents working on the previous account", the note's third sentence is dropped. The first two sentences stand alone.
- **Accepted, out of scope:** after Settings → Back to Workspace the reference's example failed runs leave the run tree. The same happens on `personal`.

## Final Consistency Check

- User confirmation is recorded: `Yes`
- Design repository/root, source pin, and UI reference revision are recorded: `Yes`
- Ticket record, ticket folder, and linked artifacts agree: `Yes`
- Every in-scope journey is specified: `Yes`
- Every surface and state needed to define the approved experience has an applicable final visual reference: `Yes` (checking spinner and long labels are described, not captured)
- Every section covers the affected scope or is marked `Unchanged — follows baseline` or `N/A`: `Yes`
- Recorded visual, content, responsive, accessibility, and motion values come from the existing product or the approved change: `Yes`
- UI reference, screenshots, and this specification agree: `Yes`
- Final visuals are production-quality and contain no unintended placeholders, generic starter styling, clipping, overlap, or visual drift: `Yes`
- Every visible detail is requirements-defining unless an explicit illustrative or permitted-variation entry says otherwise: `Yes`
- Mocked boundaries and unresolved production behavior are explicit: `Yes`
- Design repository artifact and visual-reference paths agree with this specification: `Yes`
