# UI copy: spend-budgets-937

Every text this design adds, changes or removes, generated from the reference's own message files (`localization/messages/en` and `zh-CN`), compared with the accepted baseline. `{{…}}` is filled in by the page. `ui-ux-spec.md` says when each one shows.

**Part** is that of the requirements: **A**, organizations and their keys (autobyteus-1097); **B**, budgets and spending.

Names in both languages: **organization** is 机构 (组织 is the Agent Org, 账号 is a runtime's account), **budget** 预算, **monthly budget** 每月预算, **spending** 花费, **left** 剩余, **key** 密钥.

An organization's label stands as the owner wrote it, in both languages, after its provider where that is not said already: "Anthropic · Company". Quotes stand only inside a sentence.

The keys are those of the reference. In the app the word "Key" in Token Statistics is `usage.column.key`, here `spend.column.key`.

## Settings → Key Vault

`vaultSettings.ts`

### New (8)

| Key | Part | English | 简体中文 |
| --- | --- | --- | --- |
| `settings.vault.tab.budgets` | B | Budgets | 预算 |
| `settings.vault.tab.spending` | B | Spending | 花费 |
| `settings.vault.noKey` | A | No key | 没有密钥 |
| `settings.vault.removeKey` | A | Remove key | 移除密钥 |
| `settings.vault.removeKeyQuestion` | A | Remove the key of “{{label}}”? | 移除“{{label}}”的密钥？ |
| `settings.vault.removeOrganizationQuestion` | A | Remove the organization “{{label}}”? | 移除机构“{{label}}”？ |
| `settings.vault.removeKeyNoteShared` | A | Nodes that chose it have no key until you enter a new one. | 在你输入新密钥之前，选择了它的节点没有密钥可用。 |
| `settings.vault.keyRemoved` | A | Key of “{{label}}” removed. | “{{label}}”的密钥已移除。 |

### Changed (6)

| Key | Part | English | 简体中文 |
| --- | --- | --- | --- |
| `settings.vault.labelPlaceholder` | A | Company, Private, …<br>before: Work, Personal, … | 公司、个人……<br>before: 工作、个人…… |
| `settings.vault.add` | A | Add organization<br>before: Add key | 添加机构<br>before: 添加密钥 |
| `settings.vault.removeNoteShared` | A | Nodes that chose it must choose another one. | 选择了它的节点需要另选一个。<br>before: 选择了它的节点需要选择其他密钥。 |
| `settings.vault.removeInUse` | A | It is in use. {{provider}} has no key until you enter a new one.<br>before: It is in use. {{provider}} has no key until you choose another one. | 它正在使用中。在你输入新密钥之前，{{provider}} 没有密钥可用。<br>before: 它正在使用中。在你选择其他密钥之前，{{provider}} 没有密钥可用。 |
| `settings.vault.removeInUseShared` | A | It is in use, also on other nodes. {{provider}} has no key until you enter a new one.<br>before: It is in use, also on other nodes. {{provider}} has no key until you choose another one. | 它正在使用中，其他节点也在用。在你输入新密钥之前，{{provider}} 没有密钥可用。<br>before: 它正在使用中，其他节点也在用。在你选择其他密钥之前，{{provider}} 没有密钥可用。 |
| `settings.vault.choiceRemovedUnknown` | A | The organization used here was removed from {{node}}. Choose another one.<br>before: The key used here was removed from {{node}}. Choose another key. | 此处使用的机构已从 {{node}} 移除。请选择其他机构。<br>before: 此处使用的密钥已从 {{node}} 移除。请选择其他密钥。 |

### Removed (2)

- `settings.vault.removeQuestion` (A): "Remove “{{label}}”?"
- `settings.vault.choiceRemoved` (A): "“{{label}}” was removed from {{node}}. Choose another key."

## Budgets, Spending, the card, the notice, Model Routing → Runtimes, Token tab and Token Statistics

`tokenArea.ts`

### New (52)

| Key | Part | English | 简体中文 |
| --- | --- | --- | --- |
| `usage.removedOrganization` | A | removed organization | 已移除的机构 |
| `usage.unreadableOrganization` | A | name not available now | 名称暂不可用 |
| `spend.column.organization` | A | Organization | 机构 |
| `usage.stats.spend` | B | Spend | 花费 |
| `spend.loading` | B | Loading spend… | 正在加载花费… |
| `spend.unavailable` | B | The spend could not be loaded. | 无法加载花费。 |
| `spend.loadingBudgets` | B | Loading budgets… | 正在加载预算… |
| `spend.budgetsUnavailable` | B | The budgets could not be loaded. | 无法加载预算。 |
| `spend.noOrganizations` | B | No organizations yet. Add one in API keys. | 还没有机构。请在“API 密钥”中添加。 |
| `spend.month` | B | Month | 月份 |
| `spend.countedFrom` | B | Counted from {{date}} | 自 {{date}}起计算 |
| `spend.column.provider` | B | Provider | 提供商 |
| `spend.column.budget` | B | Budget | 预算 |
| `spend.column.monthlyBudget` | B | Monthly budget | 每月预算 |
| `spend.column.spent` | B | Spent | 已花费 |
| `spend.column.left` | B | Left | 剩余 |
| `spend.none` | B | No limit | 无上限 |
| `spend.stopsAt` | B | stops at {{amount}} | 剩 {{amount}} 时停止 |
| `spend.stopped` | B | stopped | 已停止 |
| `spend.edit` | B | {{budget}}. Change the budget for {{label}} | {{budget}}。更改 {{label}} 的预算 |
| `spend.editStop` | B | Agents stop at {{stop}}. Change it for {{label}} | 智能体停止于{{stop}}。更改 {{label}} 的停止金额 |
| `spend.editMonthly` | B | {{budget}}. Change the monthly budget for {{label}} | {{budget}}。更改 {{label}} 的每月预算 |
| `spend.form.title` | B | Only {{month}} | 仅{{month}} |
| `spend.form.monthly` | B | Monthly budget: {{budget}} | 每月预算：{{budget}} |
| `spend.form.stop` | B | Agents stop at | 智能体停止于 |
| `spend.form.left` | B | left | 剩余 |
| `spend.amountInvalid` | B | Enter an amount from $0.01 to $1,000,000, or nothing. | 请输入 $0.01 到 $1,000,000 之间的金额，或留空。 |
| `spend.stopInvalid` | B | Enter an amount below the budget. | 请输入低于预算的金额。 |
| `spend.monthEnded` | B | {{month}} has ended. Nothing was saved. | {{month}}已结束，未保存。 |
| `spend.savedMonthly` | B | Saved. {{month}} keeps its own {{budget}}. | 已保存。{{month}}仍使用自己的 {{budget}}。 |
| `spend.notCounted` | B | Estimated. Not counted: images, speech, video and other nodes. | 估算值。不含图片、语音、视频和其他节点。 |
| `spend.notCountedWithTokens` | B | Estimated. Not counted: images, speech, video, other nodes and {{tokens}} tokens without a price. | 估算值。不含图片、语音、视频、其他节点，以及 {{tokens}} 个无价格的 token。 |
| `spend.left` | B | {{amount}} left | 剩余 {{amount}} |
| `spend.over` | B | {{amount}} over | 超出 {{amount}} |
| `spend.change` | B | Change budget | 更改预算 |
| `spend.card.stopped` | B | Stopped by your {{provider}} budget | 因你的 {{provider}} 预算而停止 |
| `spend.card.payer` | A | {{provider}} · {{label}} | {{provider}} · {{label}} |
| `spend.card.spent` | B | {{spent}} of {{budget}} spent in {{month}} | {{month}}已花费 {{spent}}，预算 {{budget}} |
| `spend.card.freeAgain` | B | free again {{date}} | {{date}}起可再次使用 |
| `spend.card.usageLimit` | B | {{provider}} usage limit reached | {{provider}} 用量已达上限 |
| `spend.card.check` | B | check your balance at {{provider}} | 请在 {{provider}} 查看余额 |
| `spend.card.checkOnly` | B | Check your balance at {{provider}} | 请在 {{provider}} 查看余额 |
| `spend.card.noOtherModel` | B | No other model can run now. | 当前没有其他可用的模型。 |
| `spend.notice.label` | B | Budget almost used | 预算即将用完 |
| `spend.switch.budget` | B | Your {{provider}} budget stopped the agent. | 你的 {{provider}} 预算使智能体停止。 |
| `spend.unknown` | B | Spend unknown: {{reason}} | 花费未知：{{reason}} |
| `spend.spentOf` | B | {{spent}} of {{budget}} spent this month | 本月已花费 {{spent}}，预算 {{budget}} |
| `spend.spentThisMonth` | B | {{spent}} spent this month | 本月已花费 {{spent}} |
| `spend.stoppedByBudget` | B | Stopped by your budget | 因你的预算而停止 |
| `spend.yourBudget` | B | your budget | 你的预算 |
| `spend.blockedBy` | B | Blocked by {{provider}}: {{by}} | 被 {{provider}} 限制：{{by}} |
| `spend.blockedByUntil` | B | Blocked by {{provider}} until {{date}}: {{by}} | 被 {{provider}} 限制至 {{date}}：{{by}} |

### Changed (2)

| Key | Part | English | 简体中文 |
| --- | --- | --- | --- |
| `usage.billedToRemoved` | A | Billed to a removed organization<br>before: Billed to a removed key | 计费到已移除的机构<br>before: 计费到已删除的密钥 |
| `usage.billedToUnreadable` | A | Billed to an organization (name not available now)<br>before: Billed to a key (name not available now) | 计费到机构（名称暂不可用）<br>before: 计费到密钥（名称暂不可用） |

### Removed (3)

- `usage.removedKey` (A): "removed key"
- `usage.unreadableKey` (A): "key name not available now"
- `spend.column.key` (A): "Key"

## The card in a conversation: a problem with a key

`turnFailure.ts`

### Changed (3)

| Key | Part | English | 简体中文 |
| --- | --- | --- | --- |
| `turnFailure.key.title.KEY_REMOVED` | A | The key of {{provider}} “{{label}}” was removed<br>before: The {{provider}} key “{{label}}” was removed | {{provider}}“{{label}}”的密钥已被移除<br>before: {{provider}} 密钥“{{label}}”已被移除 |
| `turnFailure.key.title.KEY_REJECTED_BY_PROVIDER` | A | {{provider}} refused the key of “{{label}}”<br>before: {{provider}} refused the key “{{label}}” | {{provider}} 拒绝了“{{label}}”的密钥<br>before: {{provider}} 拒绝了密钥“{{label}}” |
| `turnFailure.key.guidance.KEY_REMOVED` | A | Enter a new key or choose another one in the Key Vault, then continue.<br>before: Choose another key in the Key Vault, then continue. | 请在密钥库中输入新密钥或选择其他密钥，然后继续。<br>before: 请在密钥库中选择其他密钥，然后继续。 |

### Removed (1)

- `turnFailure.key.key` (A): "{{provider}} key “{{label}}”"

## Settings → Agent Runtimes, DeepSeek Harness

`agentRuntimesSettings.ts`

### New (2)

| Key | Part | English | 简体中文 |
| --- | --- | --- | --- |
| `settings.agentRuntimes.account.keyBudget` | B | {{provider}} · {{label}} · Stopped by your budget | {{provider}} · {{label}} · 因你的预算而停止 |
| `settings.agentRuntimes.account.keyRemoved` | A | {{provider}} · {{label}} · No key | {{provider}} · {{label}} · 没有密钥 |

### Changed (1)

| Key | Part | English | 简体中文 |
| --- | --- | --- | --- |
| `settings.agentRuntimes.account.keyInUse` | A | {{provider}} · {{label}}<br>before: {{provider}} key: {{label}} | {{provider}} · {{label}}<br>before: {{provider}} 密钥：{{label}} |

## Settings → Model Routing → Runtimes

`modelRoutingSettings.ts`

### New (1)

| Key | Part | English | 简体中文 |
| --- | --- | --- | --- |
| `settings.modelRouting.runtimesNow.unknown` | B | Unknown: {{reason}} | 未知：{{reason}} |

### Changed (2)

| Key | Part | English | 简体中文 |
| --- | --- | --- | --- |
| `settings.modelRouting.runtimesNow.limits.heading` | B | Usage limits<br>before: Limits | 用量上限<br>before: 限额 |
| `settings.modelRouting.runtimesNow.limits.unknown` | B | Usage limits unknown: {{reason}}<br>before: Limits unknown: {{reason}} | 用量上限未知：{{reason}}<br>before: 限额未知：{{reason}} |

### Removed (2)

- `settings.modelRouting.runtimesNow.limits.notReported` (B): "Limits not reported"
- `settings.modelRouting.runtimesNow.providers.blocked` (B): "Cannot run: {{reason}}"
