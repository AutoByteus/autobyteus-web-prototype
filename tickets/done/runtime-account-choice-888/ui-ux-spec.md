# UI/UX Specification — runtime-account-choice-888

## Status And User Confirmation

- Status: `Approved`, 2026-12-21, by the Solution Designer (`solution_designer_d2fc1b76505e43e0b75ed6187d108c97`) for the founder, under his standing rule; approved at `292c4c57`. Correction from the founder the same day, on the approved design ("This is nice, much better now"): the action is without "instead" (DC-01). Second correction from the founder the same day (DC-02): "API key" in the status line, and the billing note at its right; approved by the Solution Designer at `e0d2b76c`, no corrections. Third correction from the founder the same day (DC-03): the question says it straight, with a warning on the way to the API key; approved by the Solution Designer at `23b622e8`. Fourth correction the same day (DC-04): the founder decided that a change also applies to conversations already started; text approved in advance by the Solution Designer
- Request: Project Task autobyteus-888, "New Request (urgent)", 2026-12-21; `product-design-request.md` in the 888 ticket folder
- Contract: autobyteus-779 `data-contract.md` C9
- Page in the reference: `/settings?section=agent-runtimes` (how to run it, and the starting states, are below)

## Repository And Baseline Provenance

- Source (read only): `autobyteus-workspace-superrepo/autobyteus-web`, page baseline at `37759a4616`. `origin/personal` at `673baca1f7` changes no file of `components/settings` since then, so the baseline is current.
- Design repository: `/Users/normy/autobyteus_org/autobyteus-web-design`; default branch `personal`; made on `design/runtime-account-choice-888`, base `4b73aa7c`.
- Changed UI files: `components/settings/agent-runtimes/AgentRuntimeRow.vue`, new `AgentRuntimeAccountChange.vue`, `localization/messages/{en,zh-CN}/agentRuntimesSettings.ts`.

## Problem And Design Rationale

"Sign-in | API key" looked like two tabs. A click on it saved at once and moved new runs to a paid key.

**The design:** the Account cell says in words what the runtime uses now. One text action under it changes that, after a question.

| Uses now | The cell says | The action |
| --- | --- | --- |
| Its own sign-in | ● Signed in (or Not signed in, Checking…, Sign-in unknown: all as today) | **Use API key** |
| The API key | ● OpenAI API key: Work   Billed to API (one row; DC-02) | **Use sign-in** |

- There is nothing to click through: the state is text, and only one thing can be pressed. It names what you would get, in the same words as the main button of the question.
- The sign-in lines are today's. A key reads the same in every row, DeepSeek Harness too: "DeepSeek API key: Default   Billed to API". With sign-in the row is no taller than today.
- **Not chosen:**
  - Radio buttons or a dropdown: they show an unused option in every row and must jump back after Cancel.
  - A "Change…" button: it does not say to what.
  - An extra line that explains sign-in in every row: the question explains it at the moment it matters.

## Scope

- In scope: the Account cell of Codex, Claude Agent SDK, Antigravity and Grok Build, and its question.
- DeepSeek Harness: only the new form of its key line (DC-02).
- Unchanged: the columns Runtime, Installed and Updates (Updates is narrower, see UIS-001), the row's buttons, a runtime that is not installed ("–"), and a relayed node.

## Surfaces

### UIS-001 Account cell

- Order: status line, today's second line if there is one ("Sign in from its command line."), then the action.
- **Key line (DC-02):** dot, "{provider} API key: {label}" in `gray-700`, and 0.75rem to its right "Billed to API" in `gray-500`; both `text-sm`. Shown only when there is a key to use.
  - Where both do not fit, the note goes on a second line and starts under the label, not under the dot. The note itself never breaks. A long label wraps; it is never cut (VIS-021, VIS-022).
- **Column width (DC-02):** the wide layout's columns change from `8rem 9rem minmax(0, 1fr) 15rem 8rem` to `8rem 9rem minmax(0, 1fr) minmax(15rem, 1.2fr) 8rem`, in the header and in the rows. The old 240 px do not hold the key and the note side by side. The space comes from Updates, which was mostly empty.
- Action: `linkButton` of `settingsStyles.ts` (text, `text-sm font-medium blue-700`, underlined on hover), `mt-0.5 block`. Below 1024 px it is 44 px high (`max-lg:-mb-2 max-lg:mt-0`).
- The status line has the row's normal height (2.25rem on the wide layout), so it lines up with "Up to date". The rules `.account-choice …` that made room for the switch go away.
- API key chosen, no key to use: today's amber reason and **Open Key Vault**, then **Use sign-in** (VIS-017).
- The action is not shown while a sign-in is running, where there is no choice (`auth` is null), or when the runtime is not installed.

Texts of the key line:

| English | 中文 |
| --- | --- |
| {provider} API key: {label} | {provider} API 密钥：{label} |
| Billed to API | 按 API 计费 |
| No {provider} API key in use | 没有使用中的 {provider} API 密钥 |

### UIS-002 The question

The app's shared `ConfirmationModal` (max width 28rem, black 50% behind it, Cancel and one main button). Text `text-sm leading-6 gray-600`, 0.5rem between paragraphs. The warning (DC-03) is a line of its own in `amber-700`, without a box: a 1rem `heroicons:exclamation-triangle-20-solid` in `amber-500`, 0.375rem, then the text. The way back to sign-in has no warning.

| | English | 中文 |
| --- | --- | --- |
| Action, to key | Use API key | 改用 API 密钥 |
| Title, to key | Use an API key for {name}? | {name} 改用 API 密钥？ |
| Body, to key | Agents will use your {provider} API key “{label}”, not your subscription. | 智能体将使用你的 {provider} API 密钥“{label}”，而不是你的订阅。 |
| Button, to key | Use API key | 改用 API 密钥 |
| Action, to sign-in | Use sign-in | 改用账户登录 |
| Title, to sign-in | Use sign-in for {name}? | {name} 改用账户登录？ |
| Body, to sign-in | Agents will use your subscription, not your {provider} API key. | 智能体将使用你的订阅，而不是你的 {provider} API 密钥。 |
| Button, to sign-in | Use sign-in | 改用账户登录 |
| Warning, only to key, after the body | Every use will be billed to your API key. | 每次使用的费用都会计入你的 API 密钥。 |
| Both, last paragraph | This also applies to conversations you already started. | 已经开始的对话也会随之切换。 |
| Saving | Saving… | 保存中… |
| Failed (`settings.vault.saveFailed`) | Couldn't save. Try again. | 无法保存。请重试。 |

**No key can be used** (`auth.keyLabel` is null). The same action opens this instead; nothing can be saved from it:

| | English | 中文 |
| --- | --- | --- |
| Title, no key in use (the row says the same) | No {provider} API key in use | 没有使用中的 {provider} API 密钥 |
| Body, no key in use | To use an API key for {name}, add one in the Key Vault or choose one there first. | 要让 {name} 使用 API 密钥，请先在密钥库中添加或选择一个。 |
| Title, vault problem | Today's reason: Can't reach {node} · {node} refused the access key · Sharing is off on {node} | as today |
| Body, vault problem | {name} can't use an API key until this is fixed. | 解决此问题之前，{name} 无法使用 API 密钥。 |
| Button | Open Key Vault → `/settings?section=vault&provider={keyring}` (today's link) | 打开密钥库 |

## Interaction And States

| ID | From | Trigger | Result |
| --- | --- | --- | --- |
| TR-01 | Row | Action | The question opens. Nothing is saved. Its text stays as it was at opening, also when the page re-reads |
| TR-02 | Question | Cancel or Esc | Closes, nothing changed, focus back on the action. A click beside the box does nothing (the shared dialog's behavior) |
| TR-03 | Question | Main button | "Saving…", both buttons off, Esc off |
| TR-04 | Saving | Saved | The question closes when the row shows the new choice, so the row never shows the old one after a save. Focus on the action, now with the other label |
| TR-05 | Saving | Failed | The question stays, with "Couldn't save. Try again." in `red-700` (`role="alert"`). Focus on the main button, which tries again. The row is unchanged |
| TR-06 | Saved, back to sign-in | – | The line says "Checking…" until the runtime's own sign-in has been read, then Signed in / Not signed in / Sign-in unknown (VIS-004) |
| TR-07 | No key | Open Key Vault | Closes and opens the provider in the Key Vault. The choice is not changed; the user comes back and presses the action again |

## Accessibility And Responsive

- Focus goes to Cancel when the question opens, Tab stays inside, Esc cancels. `ConfirmationModal` has none of this today; the row's question adds it for itself.
- The action's accessible name is "Use API key: Codex App Server".
- 390 px: the row is stacked as today, with the action under the status. The question has 1rem on both sides (VIS-011, 012, 015, 018).
- Motion: the shared dialog's fade only.

## Data And What Engineering Must Make True

- **No new server data.** Everything comes from `auth` (`setting`, `choice`, `providerName`, `keyLabel`, `keyProblem`).
- **E-1 (DC-04):** "This also applies to conversations you already started" must be true for every runtime, in both directions (this ticket's engineering). It replaces the earlier rule that a run stays on the sign-in or key it started with. A started conversation changes over at its next message, and an agent that is working finishes that work on the old account first (the same rule as 498; Solution Designer, 2026-12-21).
- **E-2 (found in the source):** while a runtime uses the API key, `account.state` is the key's state, not the sign-in's (`AgentRuntimeSignInReader.read` → `statusOf`), and it is only read again at a check. After a change back to sign-in, today's row can therefore say "Signed in" wrongly until Check again. TR-06 needs one new read of that runtime after the save (confirmed by the Solution Designer). For the same reason the question does not say whether the runtime is signed in.
- The action and the main button have the same text in both languages; the reference uses one text for both (`account.useKey`, `account.useSignIn`).
- Remove the texts `account.sign-in`, `account.api-key` and `account.choice`.

## Together With Several Accounts (autobyteus-498, designed, not shipped)

- The action sits under the status line in the same way. "+ Add account" and the account list do not change (VIS-016, VIS-019). This replaces the switch in 498's screens and nothing else.
- Both changes reach conversations already started (DC-04): choosing another **account** (498: "Open conversations use it from their next message.") and sign-in ↔ API key (888). 888 changes how use is paid; 498 chooses which account a sign-in uses.

## Visual References

The files in `visual-references/`. Runtime versions, key labels, node names and which runtime is installed are illustrative; everything else is the design. Unless it says otherwise, a reference shows the page without 498's part.

| ID | Shows |
| --- | --- |
| VIS-001 | Page: sign-in, API key, not signed in, not installed, DeepSeek |
| VIS-002, 003 | Question to the API key; to sign-in |
| VIS-004 | Back on sign-in: Antigravity's line is "Checking…" |
| VIS-005, 006, 007 | Saving; failed save; after the change |
| VIS-008, 009 | No key in use; vault problem |
| VIS-010 | Relayed node: no action |
| VIS-011, 012, 018 | 390 px: page, question, no key |
| VIS-013, 014, 015 | Chinese: page, question, question at 390 px |
| VIS-016, 019 | With 498: several accounts; "+ Add account" |
| VIS-017 | API key chosen but not usable |
| VIS-020, 021, 022 | Every installed runtime on a key: 1440 px; 1290 px, near the narrowest table; 390 px |

## Linked UI Reference Evidence

- Run: `corepack pnpm install --ignore-workspace --frozen-lockfile`, `corepack pnpm dev --port 4888` in the design repository.
- Starting states: set in the browser console with `localStorage.setItem(key, value)`, then reload. `localStorage.clear()` resets.

| Key | Values |
| --- | --- |
| `autobyteus.prototype.runtimeAccounts` | `off`: the page as the app has it now, without 498 (use this for the review); `one` (default) and `several`: with 498 |
| `autobyteus.prototype.vault` | `several`: keys in use · `runtimes_api_key`: Claude on an API key · `none`: no keys · `save_fails` |
| Another node's window | `autobyteus.prototype.context` = `electron_external`, `autobyteus.prototype.scenario` = `nodes_user`, `autobyteus.prototype.windowEntry` = `remote-docker`; with vault `unreachable_after_restart` or `relayed` |
| `autobyteus.localization.preference-mode` | `zh-CN` |

- Simulated: the vault, the saves (0.6 s) and the sign-in read after a change (about 1.8 s). All data is invented.
- Checked in the browser on 2026-12-21: each reference above, and by keyboard: open, Tab around, Esc, focus back, Open Key Vault.

## Open Decisions

None. The Solution Designer answered E-1, E-2 and the note on 498 with the approval.
