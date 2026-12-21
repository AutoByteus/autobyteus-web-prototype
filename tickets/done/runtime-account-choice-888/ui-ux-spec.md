# UI/UX Specification — runtime-account-choice-888

## Status And User Confirmation

- Status: `Approved`, 2026-12-21, by the founder's own words: "let's completely remove that feature … It's just checking whether you're [signed in] or not." (DC-05; checked for him by the Solution Designer, `solution_designer_d2fc1b76505e43e0b75ed6187d108c97`)
- It replaces the earlier design of this ticket (a "Use API key" action with a question). That design was never built.
- Requirements: UC-011, UC-016, UC-017, REQ-009, REQ-014, AC-015, AC-022 of Project Task autobyteus-888 (SR-006)
- Page in the reference: `/settings?section=agent-runtimes` (how to run it, and the starting states, are below)

## Repository And Baseline Provenance

- Source (read only): `autobyteus-workspace-superrepo/autobyteus-web`, page baseline at `37759a4616`
- Design repository: `/Users/normy/autobyteus_org/autobyteus-web-design`, default branch `personal`

## The Design

Settings → Agent Runtimes only says whether Codex, Claude Agent SDK, Antigravity and Grok Build are signed in. The "Sign-in / API key" choice is gone, with everything that belonged to it. DeepSeek Harness always uses a key, so its row names the key.

### UIS-001 Account cell of the four runtimes

One state, as the app shows it today with sign-in chosen, without the switch above it:

| State | English | 中文 | Look |
| --- | --- | --- | --- |
| Being read | Checking… | 检查中… | Spinner, `gray-500` |
| Signed in | Signed in | 已登录 | Green dot, `gray-700` |
| Not signed in | Not signed in | 未登录 | Amber dot, `amber-700` |
| Not known | Sign-in unknown | 登录状态未知 | No dot, `gray-500` |
| Not installed | – | – | `gray-400`; "Not applicable" for screen readers |

- **Sign in** is where it is today: a button at the end of the row for a runtime that signs in through the browser, or the line "Sign in from its command line." under the state. Waiting, Cancel and "didn't finish" are unchanged.
- The state has the normal height of a row's line (2.25rem on the wide layout), so it lines up with "Up to date". The rules `.account-choice …` that made room for the switch go away. The columns are today's: `8rem 9rem minmax(0, 1fr) 15rem 8rem`.

### UIS-002 Account cell of DeepSeek Harness

| Case | English | 中文 |
| --- | --- | --- |
| A key is in use | DeepSeek key: {label} | DeepSeek 密钥：{label} |
| No key in use | No DeepSeek key in use, and **Open Key Vault** | 没有使用中的 DeepSeek 密钥, and **打开密钥库** |
| The vault can't give one | Can't reach {node} · {node} refused the access key · Sharing is off on {node} (`settings.vault.state.*`), and **Open Key Vault** | The same texts' Chinese |

- Look, texts and link (`/settings?section=vault&provider=DEEPSEEK`) are today's. There is no billing note.
- The third case is the only difference from the app today: it says "No DeepSeek key in use" there, because the page could not know more. The node's `key.problem` now has the reason (VIS-011).
- **Relayed node:** no key line; the row shows the runtime's state, as today (VIS-010).

## Removed

- The switch "Sign-in | API key"; its saving and "Couldn't save".
- For the four runtimes: the key line, the "No … key in use" line with Open Key Vault, and "Usage is billed to this key."
- Texts, both languages: `account.sign-in`, `account.api-key`, `account.choice`, `account.billed`. `account.keyInUse`, `account.noKey` and `account.openVault` stay for DeepSeek Harness.

## Unchanged

The other columns, the row's buttons, the Key Vault page and every other page.

## Data

The reference reads what the engineering design defines: `AgentRuntime.key` (`label`, `problem`), set only for DeepSeek Harness on a node that is not relayed, instead of `auth`. The page no longer reads the key list.

## Accessibility And Responsive

As today. At 390 px each row is stacked with its labels, and "Account" has the same single state (VIS-002, 004, 009).

## Together With Several Accounts (autobyteus-498, designed, not shipped)

- "+ Add account" stands beside the state, and the account list is under the row, both as designed in 498 (VIS-012, VIS-013).
- 498's screens still show the old switch, and its "Your accounts aren't used with an API key." had a meaning only with the choice. Both fall away: UC-010's API key case and VIS-011 of `runtime-accounts-498` no longer apply. A relayed node still shows no accounts.

## Visual References

The files in `visual-references/`. Runtime versions, key labels, node names and which runtime is installed are illustrative; everything else is the design. Unless it says otherwise, a reference shows the page without 498's part.

| ID | Shows |
| --- | --- |
| VIS-001, 002 | Page at 1440 and 390 px: signed in, not signed in, not installed, DeepSeek's key |
| VIS-003, 004 | The same in Chinese |
| VIS-005 | Checking |
| VIS-006 | Sign-in unknown; not signed in with the **Sign in** button |
| VIS-007 | Signing in |
| VIS-008, 009 | DeepSeek without a key, 1440 and 390 px |
| VIS-010 | Relayed node |
| VIS-011 | DeepSeek's key can't be read from another node's vault |
| VIS-012, 013 | With 498: "+ Add account"; several accounts |

## Linked UI Reference Evidence

- Run: `corepack pnpm install --ignore-workspace --frozen-lockfile`, `corepack pnpm dev --port 4888` in the design repository.
- Starting states: set in the browser console with `localStorage.setItem(key, value)`, then reload. `localStorage.clear()` resets.

| Key | Values |
| --- | --- |
| `autobyteus.prototype.runtimeAccounts` | `off`: the page without 498 (use this for the review); `one` (default) and `several`: with 498 |
| `autobyteus.prototype.scenario` | `runtimes_mixed`: Sign-in unknown, and Grok Build with **Sign in** |
| `autobyteus.prototype.vault` | `several`: keys in use · `none`: no keys |
| Another node's window | `autobyteus.prototype.context` = `electron_external`, `autobyteus.prototype.scenario` = `nodes_user`, `autobyteus.prototype.windowEntry` = `remote-docker`; with vault `relayed` or `unreachable_after_restart` |
| `autobyteus.localization.preference-mode` | `zh-CN` |

- Checked in the browser on 2026-12-21: each reference above, also at 1240 and 1290 px, Sign in, and Open Key Vault. All data is invented.

## Open Decisions

None.
