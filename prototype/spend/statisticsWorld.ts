// token-area-687 (design): the answers of Settings → Token Statistics (data contract C-6). What each organization spent comes from
// prototype/spend/spendWorld.ts; the runs are the example runs of the token area with the
// usage their Token tab shows. A month's usage is spread over its days, so a shorter or longer period changes every figure. All invented.
//
// Starting state: the spend seeds `in_use`, `names_unreadable`, `three_keys`, `subscriptions_only`, and the usage seeds `empty`, `slow`, `unavailable`.
// The simulated node was updated two months ago (spendWorld.updateDay): "Last 3 months" starts before that day.
import { boundNode } from '~/prototype/vault/vaultWorld'
import { SPEND_RUNS } from './spendRuns'
import { DAY, partOf, utcDay } from './spendDays'
import { monthSpendOf, spendSeed, updateDay } from './spendWorld'
import { figuresOf, row, runUsageOf, STATISTICS_READS, sumRows, usageSeed, type RowInput, type RunUsage, type Tokens } from './usageWorld'
import type { TokenUsageAnalyticsResult, TokenUsageAnalyticsRow } from '~/types/tokenUsageAnalytics'
import type { TokenUsageTaskStatisticsRow } from '~/types/tokenUsageRunStatistics'
import type { RuntimeModelUsage, UsagePart } from '~/types/usageFigures'

const AB = 'autobyteus', CLAUDE = 'claude_agent_sdk', CODEX = 'codex_app_server', AGY = 'antigravity_cli', DSH = 'deepseek_harness', GROK = 'grok_build'
const providerOf = (model: string): string => (/^claude/.test(model) ? 'Anthropic' : /^gpt/.test(model) ? 'OpenAI' : /^deepseek/.test(model) ? 'DeepSeek' : /^kimi/.test(model) ? 'Kimi' : /^gemini/.test(model) ? 'Gemini' : /^grok/.test(model) ? 'xAI' : 'LM Studio')

/** How a model's tokens are made up. */
const SHAPES: Record<string, Tokens> = {
  'claude-sonnet-5-5': { in: 312, hit: 9_400, w5: 328, out: 84, think: 24 }, 'claude-opus-5-2': { in: 41, hit: 2_310, w5: 88, w1: 146, out: 40, think: 13 },
  'gpt-6.1-terra': { in: 648, hit: 7_450, out: 51, think: 17 }, 'gpt-6.1-mini': { in: 88, hit: 504, out: 12, think: 2 },
  'deepseek-v4': { in: 984, hit: 6_120, out: 115, think: 40 }, 'kimi-k3': { in: 412, hit: 1_980, out: 31, think: 9 }, 'gemini-3.8-flash': { in: 482, hit: 210, out: 39 },
  'grok-5-build': { in: 1_020, hit: 2_260, out: 41 },
}
const scaled = (shape: Tokens, by: number): Tokens => Object.fromEntries(Object.entries(shape).map(([part, tokens]) => [part, Math.round(tokens! * by)])) as unknown as Tokens
/** A row that cost this amount. */
const costing = (input: Omit<RowInput, 'calls' | 'tokens'>, usd: number): RuntimeModelUsage => {
  const shape = SHAPES[input.model]!
  const unit = row({ ...input, calls: 1, tokens: scaled(shape, 1000) }).cost! / 1000
  const made = row({ ...input, calls: Math.max(1, Math.round(usd / unit / 60)), tokens: scaled(shape, usd / unit) })
  return { ...made, cost: usd }
}
interface MonthRow { row: RuntimeModelUsage; /** This much of this month, and this much of the months before. */ share: (now: number, earlier: number) => RuntimeModelUsage | null; /** From before the update: how it was paid was not recorded. */ before?: boolean }
const priced = (input: Omit<RowInput, 'calls' | 'tokens'>, usd: number, before = false, usual = usd): MonthRow => ({ row: costing(input, usd), share: (now, earlier) => (usd * now + usual * earlier > 0 ? costing(input, usd * now + usual * earlier) : null), before })
const unpriced = (input: Omit<RowInput, 'tokens'>, tokens: Tokens): MonthRow => ({ row: row({ ...input, tokens }), share: (now, earlier) => row({ ...input, calls: Math.max(1, Math.round(input.calls * (now + earlier))), tokens: scaled(tokens, now + earlier) }) })

/** On which models an organization's money went. */
const PAID_MODELS: Record<string, [string, string, number][]> = {
  ANTHROPIC: [[AB, 'claude-sonnet-5-5', 0.72], [AB, 'claude-opus-5-2', 0.28]], OPENAI: [[AB, 'gpt-6.1-terra', 0.8], [AB, 'gpt-6.1-mini', 0.2]],
  DEEPSEEK: [[DSH, 'deepseek-v4', 0.7], [AB, 'deepseek-v4', 0.3]], GEMINI_AI_STUDIO: [[AB, 'gemini-3.8-flash', 1]], KIMI: [[AB, 'kimi-k3', 1]],
}
/** This month's rows. */
const monthRows = (): MonthRow[] => {
  const seed = spendSeed()
  const node = boundNode()
  const size = node === 'mac' ? 1 : 0.07
  const subscriptions = (claude: number, codex: number) => [...(claude ? [priced({ runtime: CLAUDE, model: 'claude-opus-5-2', billing: 'subscription' }, claude)] : []), priced({ runtime: CODEX, model: 'gpt-6.1-terra', billing: 'subscription' }, codex)]
  if (seed === 'subscriptions_only') return subscriptions(88.36, 64.9)
  const organizations = monthSpendOf(node).flatMap((entry) => {
    const models = seed === 'three_keys' ? PAID_MODELS[entry.option]!.slice(0, 1).map(([runtime, model]) => [runtime, model, 1] as const) : PAID_MODELS[entry.option] ?? []
    const paid = { provider: entry.option, label: entry.label, id: entry.id }
    return [
      ...(entry.spentUsd ? models.map(([runtime, model, part]) => priced({ runtime, model, billing: 'per_token', organization: paid }, entry.spentUsd * part, false, entry.usual * part)) : []),
      ...(entry.unpriced ? [unpriced({ runtime: AB, model: 'gemini-4-flash-preview', billing: 'per_token', organization: paid, calls: 96, reason: 'model_not_found' }, { in: Math.round(entry.unpriced * 0.97), out: Math.round(entry.unpriced * 0.03) })] : []),
    ]
  })
  if (seed === 'three_keys') return [...organizations, ...subscriptions(0, 1.9)]
  return [
    ...organizations, ...subscriptions(88.36 * size, 64.9 * size),
    ...(node === 'mac' && seed !== 'nothing_spent' ? [
      priced({ runtime: AB, model: 'gpt-6.1-terra', billing: 'per_token', organization: { provider: 'OPENAI', label: null } }, 1.88),
      // Gemini through a Google Cloud project: billed per token, but no key of the Key Vault.
      priced({ runtime: AB, model: 'gemini-3.8-flash', billing: 'per_token' }, 0.74),
      priced({ runtime: GROK, model: 'grok-5-build', billing: 'unknown' }, 3.42),
      unpriced({ runtime: AGY, model: 'gemini-4-neon-medium', billing: 'unknown', calls: 74, cache: 'not_reported' }, { in: 18_600_000, out: 79_000 }),
      unpriced({ runtime: AB, model: 'qwen3.5-32b', billing: 'local', calls: 268 }, { in: 6_420_000, out: 231_000 }),
    ] : []),
  ]
}
/** A month before the update: the runtime and model were recorded, how it was paid was not. */
const beforeRows = (): MonthRow[] => [
  priced({ runtime: AB, model: 'claude-sonnet-5-5', billing: 'unknown' }, 118.4, true), priced({ runtime: CODEX, model: 'gpt-6.1-terra', billing: 'unknown' }, 52.1, true),
]

// --- Days -------------------------------------------------------------------------------------------------------------------

const trackingStart = (): number => { const now = new Date(); return Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 6, 4) }

const analytics = (input: Record<string, any>, old: string): TokenUsageAnalyticsResult => {
  const start = Date.parse(input.startTime), end = Math.min(Date.parse(input.endTimeExclusive), utcDay(Date.now()) + DAY)
  const update = Date.parse(updateDay()), tracking = trackingStart()
  const days: number[] = []
  for (let at = Math.max(start, tracking); at < end; at += DAY) days.push(at)
  const today = new Date(), month = Date.UTC(today.getUTCFullYear(), today.getUTCMonth())
  const partIn = (list: number[], now: boolean) => list.filter((day) => (day >= month) === now).reduce((sum, day) => sum + partOf(day), 0)
  const none = usageSeed() === 'empty' || old === 'token_empty'
  const allRows = none ? [] : [...monthRows(), ...(['in_use', 'names_unreadable'].includes(spendSeed()) ? beforeRows() : [])]
  const describe = (entry: RuntimeModelUsage): TokenUsageAnalyticsRow => { const provider = providerOf(entry.modelDisplayName); return { ...entry, provider, modelKey: entry.modelDisplayName } }
  const chosen = allRows.filter(({ row: entry }) => (!input.runtimeKind || entry.runtimeKind === input.runtimeKind) && (!input.providerKey || providerOf(entry.modelDisplayName) === input.providerKey) && (!input.modelKey || entry.modelDisplayName === input.modelKey))
  const rowsIn = (list: number[]) => chosen.flatMap((entry) => { const own = list.filter((day) => (day < update) === Boolean(entry.before)); const now = partIn(own, true), earlier = partIn(own, false); const made = Math.abs(now - 1) < 1e-9 && !earlier ? entry.row : now + earlier > 0 ? entry.share(now, earlier) : null; return made ? [made] : [] })
  const byKey = new Map<string, RuntimeModelUsage[]>()
  for (const entry of rowsIn(days)) byKey.set(entry.runtimeModelKey, [...(byKey.get(entry.runtimeModelKey) ?? []), entry])
  const rows = [...byKey.values()].map(sumRows)
  const { runtimeModels, ...figures } = figuresOf([{ rows }])
  const partTokens: Partial<Record<UsagePart, number>> = {}
  for (const entry of runtimeModels) for (const [part, value] of Object.entries(entry.parts) as [UsagePart, { tokens: number }][]) partTokens[part] = (partTokens[part] ?? 0) + value.tokens
  // Up to 45 days by day, up to 120 by week, else by month.
  const span = Math.round((end - Math.max(start, tracking)) / DAY)
  const groups = new Map<number, number[]>()
  for (const day of days) {
    const date = new Date(day)
    const at = span <= 45 ? day : span <= 120 ? days[0]! + Math.floor((day - days[0]!) / (7 * DAY)) * 7 * DAY : Date.UTC(date.getUTCFullYear(), date.getUTCMonth())
    groups.set(at, [...(groups.get(at) ?? []), day])
  }
  return {
    appliedRange: { preset: input.rangePreset, startTime: input.startTime, endTimeExclusive: input.endTimeExclusive },
    coverage: { status: old === 'token_unavailable' || end <= tracking ? 'UNAVAILABLE' : start < tracking ? 'PARTIAL' : 'FULL', coverageStart: new Date(tracking).toISOString() },
    appliedFilters: { runtimeKind: input.runtimeKind ?? null, providerKey: input.providerKey ?? null, modelKey: input.modelKey ?? null },
    figures: { ...figures, runtimeModels: runtimeModels.map(describe), partTokens },
    countsFrom: start < update ? updateDay() : null,
    trendBuckets: [...groups.values()].map((list) => {
      const { runtimeModels: used, ...sums } = figuresOf([{ rows: rowsIn(list) }])
      void used
      return { bucketStart: new Date(list[0]!).toISOString(), bucketEndExclusive: new Date(list[list.length - 1]! + DAY).toISOString(), tokens: sums.inputTokens + sums.outputTokens, billedCost: sums.billedCost, unbilledApiPriceCost: sums.unbilledApiPriceCost, otherCost: sums.otherCost, unpricedTokens: sums.unpricedTokens }
    }),
    filterOptions: {
      runtimeKinds: [...new Set(allRows.map((entry) => entry.row.runtimeKind))],
      providers: [...new Set(allRows.map((entry) => providerOf(entry.row.modelDisplayName)))].sort().map((name) => ({ key: name, displayName: name })),
      models: [...new Set(allRows.map((entry) => entry.row.modelDisplayName))].sort().map((name) => ({ key: name, displayName: name })),
    },
  }
}

// --- Run details ------------------------------------------------------------------------------------------------------------

type Listed = Omit<TokenUsageTaskStatisticsRow, 'figures' | 'children'> & { usage: RunUsage[]; children?: Listed[]; lastUsed: number }
const agentRun = (runId: string, summary: string, created: number, lastUsed: number, usage: RunUsage = runUsageOf(runId)): Listed => ({
  rowId: `agent:${runId}`, rowKind: 'AGENT_RUN', runId, rootTeamRunId: null, displayName: 'Research Assistant', summary, createdAt: new Date(created).toISOString(), createdTimeSource: 'RUN_HISTORY', usage: [usage], lastUsed,
})
const listedRuns = (): Listed[] => {
  const seed = spendSeed(), now = Date.now(), hour = 3_600_000
  const alone = (runtime: string, model: string, billing: RowInput['billing'], usd: number, key?: RowInput['key']): RunUsage => ({ rows: [costing({ runtime, model, billing, key }, usd)] })
  if (seed === 'three_keys') return [
    agentRun('run-tk-offers', 'Write the offers for spring', now - 30 * hour, now - 3 * hour, alone(AB, 'claude-sonnet-5-5', 'per_token', 40, { provider: 'ANTHROPIC', label: 'Company' })),
    agentRun('run-tk-invoices', 'Check the invoices of November', now - 52 * hour, now - 47 * hour, alone(AB, 'gpt-6.1-terra', 'per_token', 12, { provider: 'OPENAI', label: 'Default' })),
    agentRun('run-tk-holiday', 'Plan the holiday closing', now - 74 * hour, now - 73 * hour, alone(AB, 'claude-sonnet-5-5', 'per_token', 5, { provider: 'ANTHROPIC', label: 'Private' })),
    agentRun('run-tk-labels', 'Sort the shipping labels', now - 80 * hour, now - 79 * hour, alone(CODEX, 'gpt-6.1-terra', 'subscription', 1.9)),
  ]
  if (seed === 'subscriptions_only') return [
    agentRun('run-tk-newsletter', 'Plan the autumn newsletter', now - 2.5 * hour, now - 2.4 * hour),
    agentRun('run-tk-labels', 'Sort the shipping labels', now - 26 * hour, now - 25 * hour, alone(CODEX, 'gpt-6.1-terra', 'subscription', 1.9)),
  ]
  const team = 'rs-team-pricing'
  const member = (name: string, summary: string): Listed => ({ rowId: `member:${name}`, rowKind: 'MEMBER_RUN', runId: `${team}-${name}`, rootTeamRunId: team, displayName: name, summary, createdAt: new Date(now - 29 * hour).toISOString(), createdTimeSource: 'RUN_HISTORY', usage: [runUsageOf(`${team}-${name}`)], lastUsed: now - 6 * hour })
  const members = [member('researcher', 'Collect the competitors’ prices'), member('writer', 'Write the comparison'), member('reviewer', 'Check the figures')]
  return [
    { rowId: `team:${team}`, rowKind: 'TEAM_RUN', runId: team, rootTeamRunId: team, displayName: 'Product Review Team', summary: 'Compare our prices with the market', createdAt: new Date(now - 29 * hour).toISOString(), createdTimeSource: 'RUN_HISTORY', usage: members.flatMap((entry) => entry.usage), children: members, lastUsed: now - 6 * hour },
    ...SPEND_RUNS.map((run) => {
      const first = run.transcript[0]!.ts * 1000
      // The archive run is older than the period and older than the update; it was used again yesterday.
      return agentRun(run.runId, run.summary ?? '', run.runId === 'run-tk-archive' ? Date.parse(updateDay()) - 9 * DAY + 10 * hour : first, first)
    }),
    agentRun('run-research-001', 'Research the parts market', now - 9 * hour, now - 1 * hour),
  ]
}
const taskRow = (entry: Listed): TokenUsageTaskStatisticsRow => {
  const { usage, children, lastUsed, ...more } = entry
  void lastUsed
  return { ...more, figures: figuresOf(usage), children: (children ?? []).map(taskRow) }
}

export const withStatistics = (name: string, variables: Record<string, any>, data: any, scenario: string): any => {
  if (!(name in STATISTICS_READS)) return data
  if (usageSeed() === 'unavailable') return { __projectError: { message: 'The usage could not be read.', extensions: { code: 'TOKEN_USAGE_UNAVAILABLE' } } }
  if (name === 'GetTokenUsageAnalytics') return { tokenUsageAnalytics: analytics(variables.input ?? {}, scenario) }
  const from = Date.parse(`${variables.startTime}T00:00:00Z`), until = Date.parse(`${variables.endTime}T00:00:00Z`) + DAY
  const rows = usageSeed() === 'empty' || scenario === 'token_empty' ? [] : listedRuns().filter((entry) => Date.parse(entry.createdAt) < until && entry.lastUsed >= from).map(taskRow)
  return { tokenUsageTaskStatisticsInPeriod: { rows, countsFrom: from < Date.parse(updateDay()) ? updateDay() : null } }
}
