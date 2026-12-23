# Texts of token-area-687 (token figures)

Every new text in both languages of the app. `{{…}}` is filled in. One text is one row; a place that needs the same fact uses the same text. The keys are the reference's; production may name them otherwise.

## How the calls were paid

| Key | English | 简体中文 | Where |
| --- | --- | --- | --- |
| `usage.billing.per_token` | API | API |  |
| `usage.billing.subscription` | Subscription | 订阅 |  |
| `usage.billing.local` | Local model | 本地模型 |  |
| `usage.billing.unknown` | Billing unknown | 计费方式未知 |  |
| `usage.billedTo` | Billed to “{{label}}” | 计费到“{{label}}” |  |
| `usage.billedToRemoved` | Billed to a removed key | 计费到已删除的密钥 |  |
| `usage.removedKey` | removed key | 已删除的密钥 | Group by Key: "OpenAI · removed key" |
| `usage.billedToUnreadable` | Billed to a key (name not available now) | 计费到密钥（名称暂不可用） | A key of another node's Key Vault, that node cannot be reached |
| `usage.unreadableKey` | key name not available now | 密钥名称暂不可用 | Group by Key: "OpenAI · key name not available now" |
| `usage.noVaultKey` | not a Key Vault key | 非密钥库密钥 | Group by Key: "Gemini · not a Key Vault key" |

## Usage from before it was recorded per runtime and model

| Key | English | 简体中文 | Where |
| --- | --- | --- | --- |
| `usage.earlier.name` | Earlier usage | 较早的用量 |  |
| `usage.earlier.line` | Not split by runtime and model · Billing unknown | 未按运行时和模型区分 · 计费方式未知 |  |

## Money, and what has none

| Key | English | 简体中文 | Where |
| --- | --- | --- | --- |
| `usage.money.billed` | API cost | API 费用 |  |
| `usage.money.subscription` | Subscription | 订阅 |  |
| `usage.money.unknown` | Billing unknown | 计费方式未知 |  |
| `usage.moneyLine.billed` | API cost | API 费用 | Token tab, large amount |
| `usage.moneyLine.subscription` | Subscription, API-equivalent cost | 订阅，等值 API 费用 | Token tab, large amount |
| `usage.moneyLine.unknown` | Billing unknown | 计费方式未知 | Token tab, large amount |
| `usage.moneyNote.subscription` | API-equivalent cost, not billed | 等值 API 费用，未计费 | Token Statistics, under the figure |
| `usage.moneyNote.unknown` | API-equivalent cost | 等值 API 费用 | Token Statistics, under the figure |
| `usage.noBill` | No bill | 无账单 |  |
| `usage.noPrice` | No price | 无价格 |  |
| `usage.noPriceReason.model_not_found` | Not in the price list | 不在价格表中 |  |
| `usage.noPriceReason.no_public_price` | No public price | 没有公开价格 |  |
| `usage.partlyPriced` | part has no price | 部分无价格 | Under the amount of a row |
| `usage.unpricedTokens` | {{tokens}} tokens have no price | {{tokens}} 个 token 无价格 | Amber, under the amounts |
| `usage.unpricedTokensShort` | {{tokens}} without a price | {{tokens}} 无价格 | Amber, in a table |

## The cache hit where there is no rate

| Key | English | 简体中文 | Where |
| --- | --- | --- | --- |
| `usage.notReported` | Not reported | 未报告 | Cache hit of a row whose record says so |
| `usage.cacheUnknown` | Unknown | 未知 | Cache hit of Earlier usage |
| `usage.cacheUnknownMeaning` | Some runtimes may not have reported their cache use. | 部分运行时可能没有报告缓存用量。 | Its tooltip |
| `usage.cacheNotReported` | Cache not reported | 未报告缓存 | Line of tokens, no row has a rate |

## Columns

| Key | English | 简体中文 | Where |
| --- | --- | --- | --- |
| `usage.column.runtimeModel` | Runtime and model | 运行时和模型 |  |
| `usage.column.input` | Input | 输入 |  |
| `usage.column.cacheHit` | Cache hit | 缓存命中 |  |
| `usage.column.output` | Output | 输出 |  |
| `usage.column.cost` | Est. cost | 预估费用 |  |
| `usage.column.part` | Part | 组成 |  |
| `usage.column.tokens` | Tokens | Token |  |
| `usage.column.price` | Per 1M | 每百万 |  |
| `spend.column.key` | Key | 密钥 | Group by |

## Parts of an opened row

| Key | English | 简体中文 | Where |
| --- | --- | --- | --- |
| `usage.part.uncachedInput` | Uncached input | 未缓存输入 | A row with a rate |
| `usage.part.otherInput` | Other input | 其他输入 | Earlier usage with cache hits |
| `usage.part.cacheRead` | Cache hits | 缓存命中 |  |
| `usage.part.cacheWrite5m` | Cache writes, 5 min | 缓存写入，5 分钟 |  |
| `usage.part.cacheWrite1h` | Cache writes, 1 h | 缓存写入，1 小时 |  |
| `usage.part.cacheWrite` | Cache writes | 缓存写入 |  |
| `usage.part.output` | Output | 输出 |  |
| `usage.part.thinking` | Thinking | 思考 |  |
| `usage.inOutput` | in output | 已计入输出 |  |
| `usage.priceVaries` | varies | 不固定 |  |
| `usage.claudeHelperCalls` | Claude’s own helper calls are not included. | 不包含 Claude 自身的辅助调用。 |  |
| `usage.cacheAssumption` | Some cache writes are priced as 1 h, because Claude did not say how long they last. | 部分缓存写入按 1 小时计价，因为 Claude 未说明其有效时长。 |  |
| `usage.callsOne` | 1 call | 1 次调用 |  |
| `usage.calls` | {{count}} calls | {{count}} 次调用 |  |

## Token Statistics

| Key | English | 简体中文 | Where |
| --- | --- | --- | --- |
| `usage.runtimesAndModels` | Runtimes and models | 运行时和模型 |  |
| `usage.stats.estimated` | Estimated | 估算值 | Token Statistics, under API cost |
| `usage.stats.billingSince` | Before {{date}}, how usage was paid was not recorded. It is in Billing unknown. | {{date}}之前未记录计费方式，计入“计费方式未知”。 |  |
| `usage.stats.withoutPrice` | Tokens without a price | 无价格的 token |  |
| `usage.stats.runsWithUsage` | Runs with usage (UTC days) | 有用量的运行（UTC 日期） |  |
| `usage.stats.wholeLife` | The figures cover each run’s whole life, not only these days. | 数字涵盖每个运行的全部用量，不只是这些日期。 |  |
| `usage.stats.runsBefore` | Before {{date}}, a run is listed on every day between its first and its last use. | {{date}}之前，运行会列在首次与最后一次使用之间的每一天。 | Tooltip of "Runs with usage (UTC days)" |
| `usage.stats.noRuns` | No run had usage on these days. | 这些日期内没有运行产生用量。 |  |
| `spend.total.nothing` | No API cost in this period. | 此期间没有 API 费用。 | Chart of API cost |
| `spend.total.notRecorded` | Not recorded | 未记录 | Figures, chart, exact figures |

## Token tab

| Key | English | 简体中文 | Where |
| --- | --- | --- | --- |
| `usage.estimatedCost` | Estimated cost | 预估费用 |  |
| `usage.inputTokens` | Input {{tokens}} | 输入 {{tokens}} |  |
| `usage.outputTokens` | Output {{tokens}} | 输出 {{tokens}} |  |
| `usage.tokensMeaning` | All model calls so far. Cache hit: input read from the cache, as a share of all input. | 到目前为止的全部模型调用。缓存命中：从缓存读取的输入占全部输入的比例。 | Tooltip of the line of tokens |
| `usage.tokensMeaningNoCache` | All model calls so far. | 到目前为止的全部模型调用。 | The same, without a rate |
| `usage.includesOne` | Includes 1 delegated run | 含 1 个委派运行 | The same, one |
| `usage.includes` | Includes {{count}} delegated runs | 含 {{count}} 个委派运行 | Right of Estimated cost; tooltip of the total |
| `usage.input` | Input | 输入 | The same part where cache use is unknown; a phone |
| `usage.output` | Output | 输出 |  |
| `usage.cacheHitRate` | Cache hit {{percent}} | 缓存命中 {{percent}} |  |
| `usage.team` | Team | 团队 |  |
| `usage.org` | Org | 组织 |  |
| `usage.teamTotal` | Team total | 团队合计 |  |
| `usage.orgTotal` | Org total | 组织合计 |  |
| `usage.member` | Member | 成员 |  |
| `usage.totalLoading` | Loading the total… | 正在加载合计… |  |
| `usage.totalUnavailable` | The total could not be loaded. | 无法加载合计。 |  |
| `usage.memberUnavailable` | Could not be loaded | 无法加载 |  |
| `usage.memberNoUsage` | No usage yet | 尚无用量 |  |
| `usage.memberLoading` | Loading… | 正在加载… |  |
| `usage.empty` | No usage yet. It appears after the first model call. | 尚无用量。首次模型调用后会显示。 |  |
| `usage.loading` | Loading usage… | 正在加载用量… |  |
| `usage.unavailable` | Usage could not be loaded. | 无法加载用量。 |  |
| `usage.selectRun` | Open an agent to see its usage. | 请打开一个智能体以查看其用量。 |  |
| `usage.selectMember` | Select a member to see its usage. | 请选择一名成员以查看其用量。 |  |

## Existing texts of these screens that stay

| Key | English | 简体中文 |
| --- | --- | --- |
| `TokenUsageStatistics.rangeSeparator` | to | 至 |
| `TokenUsageStatistics.fetchStatistics` | Fetch Statistics | 获取统计数据 |
| `TokenUsageStatistics.selectDatesAlert` | Please select both start and end dates | 请选择开始日期和结束日期 |
| `TokenUsageStatistics.startDateAriaLabel` | Start date | 开始日期 |
| `TokenUsageStatistics.endDateAriaLabel` | End date | 结束日期 |
| `TokenUsageStatistics.loadingStatistics` | Loading… | 加载中… |
| `TokenUsageStatistics.loadingStatisticsLong` | Loading token usage statistics… | 正在加载 token 用量统计… |
| `TokenUsageStatistics.historyMigrationRequired` | Stored token history is temporarily unavailable while its data migration is incomplete. New runs remain available. Restart after installing the corrected version to retry. | 历史 token 数据迁移尚未完成，因此存量统计暂不可用。新运行仍可使用。请安装修正版后重启以重试迁移。 |
| `TokenUsageStatistics.createdTime` | Created Time | 创建时间 |
| `TokenUsageStatistics.taskRun` | Task / Run | 任务 / 运行 |
| `TokenUsageStatistics.input` | Input | 输入 |
| `TokenUsageStatistics.output` | Output | 输出 |
| `TokenUsageStatistics.sortByColumnAscending` | Sort {{column}} ascending | 按 {{column}} 升序排序 |
| `TokenUsageStatistics.sortByColumnDescending` | Sort {{column}} descending | 按 {{column}} 降序排序 |
| `TokenUsageStatistics.firstUsageObserved` | First usage observed | 首次观测到用量 |
| `TokenUsageStatistics.expandTeam` | Expand team members | 展开团队成员 |
| `TokenUsageStatistics.collapseTeam` | Collapse team members | 收起团队成员 |
| `TokenUsageStatistics.teamIdSuffix` | team {{id}} | 团队 {{id}} |
| `TokenUsageStatistics.runIdSuffix` | run {{id}} | 运行 {{id}} |
| `TokenUsageStatistics.agentRunIdSuffix` | member run {{id}} | 成员运行 {{id}} |
| `TokenUsageStatistics.taskTeamRunIdSuffix` | task team {{id}} | 任务团队 {{id}} |
| `TokenUsageStatistics.taskAgentRunIdSuffix` | task agent {{id}} | 任务代理 {{id}} |
| `TokenUsageAnalytics.viewLabel` | Token statistics view | Token 统计视图 |
| `TokenUsageAnalytics.analytics` | Analytics | 分析 |
| `TokenUsageAnalytics.runDetails` | Run details | 运行详情 |
| `TokenUsageAnalytics.controls` | Analytics controls | 分析控件 |
| `TokenUsageAnalytics.thisMonth` | This month | 本月 |
| `TokenUsageAnalytics.lastMonth` | Last month | 上月 |
| `TokenUsageAnalytics.last3Months` | Last 3 months | 最近 3 个月 |
| `TokenUsageAnalytics.last12Months` | Last 12 months | 最近 12 个月 |
| `TokenUsageAnalytics.custom` | Custom | 自定义 |
| `TokenUsageAnalytics.startDate` | Start date | 开始日期 |
| `TokenUsageAnalytics.endDate` | End date | 结束日期 |
| `TokenUsageAnalytics.apply` | Apply | 应用 |
| `TokenUsageAnalytics.runtime` | Runtime | 运行时 |
| `TokenUsageAnalytics.provider` | Provider | 提供商 |
| `TokenUsageAnalytics.model` | Model | 模型 |
| `TokenUsageAnalytics.metric` | Metric | 指标 |
| `TokenUsageAnalytics.tokens` | Tokens | Token |
| `TokenUsageAnalytics.clearFilters` | Clear filters | 清除筛选 |
| `TokenUsageAnalytics.utcRange` | UTC range | UTC 范围 |
| `TokenUsageAnalytics.utcRangeHelp` | Presets and Custom dates use fixed UTC boundaries. | 预设和自定义日期均使用固定 UTC 边界。 |
| `TokenUsageAnalytics.filters` | Filters | 筛选 |
| `TokenUsageAnalytics.clearAll` | Clear all | 全部清除 |
| `TokenUsageAnalytics.allRuntimes` | All runtimes | 全部运行时 |
| `TokenUsageAnalytics.allProviders` | All providers | 全部提供商 |
| `TokenUsageAnalytics.allModels` | All models | 全部模型 |
| `TokenUsageAnalytics.applyFilters` | Apply filters | 应用筛选 |
| `TokenUsageAnalytics.chooseBothDates` | Choose both dates to apply a custom range. | 请选择两个日期以应用自定义范围。 |
| `TokenUsageAnalytics.invalidDateOrder` | Choose a start date on or before the end date. | 开始日期必须早于或等于结束日期。 |
| `TokenUsageAnalytics.summary` | Analytics summary | 分析摘要 |
| `TokenUsageAnalytics.usageOverTime` | Usage over time | 用量趋势 |
| `TokenUsageAnalytics.dateUtc` | Date (UTC) | 日期（UTC） |
| `TokenUsageAnalytics.detailedUsage` | Detailed usage | 详细用量 |
| `TokenUsageAnalytics.groupBy` | Group by | 分组方式 |
| `TokenUsageAnalytics.runtimeModel` | Runtime + model | 运行时 + 模型 |
| `TokenUsageAnalytics.loading` | Loading token usage analytics… | 正在加载 Token 用量分析… |
| `TokenUsageAnalytics.loaded` | Token usage analytics loaded. | Token 用量分析已加载。 |
| `TokenUsageAnalytics.runControls` | Run details controls | 运行详情控件 |
| `TokenUsageAnalytics.retry` | Retry | 重试 |
| `TokenUsageAnalytics.noTrackedUsage` | No tracked token usage in this period. | 此期间没有已跟踪的 Token 用量。 |
| `TokenUsageAnalytics.widenOrClear` | Try a wider range or clear filters. | 请扩大日期范围或清除筛选。 |

The keys above are under `settings.components.settings.`. TPS and Latest prompt: unchanged texts of today's Token tab.

## Existing texts that changed

| Place | Before | Now | 以前 | 现在 |
| --- | --- | --- | --- | --- |
| Token tab, title | Token Meter | – | Token 用量计 | – |
| Token Statistics, the period starts before tracking | Partial coverage + Tracking since {{date}} | Usage before {{date}} was not tracked | 部分覆盖 + 自 {{date}} 起跟踪 | {{date}} 之前的用量未跟踪 |
| the same, the whole period is before tracking | Analytics unavailable for this period; Analytics tracking began {{date}}; …; This range is before analytics tracking began. | No tracked token usage in this period.; Usage before {{date}} was not tracked | 此期间无分析数据；…；此范围早于分析跟踪开始时间。 | 此期间没有已跟踪的 Token 用量。；{{date}} 之前的用量未跟踪 |
| Token Statistics, heading of the filters | Filter current result | Filters | 筛选当前结果 | 筛选 |
| Token Statistics, switch of the chart | Cost | API cost | 费用 | API 费用 |
| Token Statistics, under the chart | Exact bucket data | Exact figures | 精确分桶数据 | 精确数字 |
| Token Statistics, removed without a replacement | Full coverage; the six cards of token parts; All tracked usage; Selections refetch one coherent result.; Mixed currencies/providers | – | 完整覆盖；全部已跟踪用量；选择后会重新获取一个一致的结果。 | – |
