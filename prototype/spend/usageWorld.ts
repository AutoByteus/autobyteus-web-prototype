// token-area-687 (design): the usage and cost of the example runs, one row per runtime and model, in the shape of the data contract
// (C-5). Everything is invented: models, prices, tokens, keys. Costs are worked out from the tokens and the prices below, so every
// screen's figures add up. The example runs are listed under the folder "supplier-review" (prototype/spend/spendRuns.ts); every other run of
// the reference has one ordinary row.
//
// Starting state (hidden seed, localStorage `autobyteus.prototype.tokenUsage`): `empty` (no run reported usage), `slow`, `unavailable`.
import { reactive } from 'vue'
import { payerOf, spendSeed } from './spendWorld'
import type { RuntimeModelUsage, UsageBilling, UsageCacheState, UsageFigures, UsagePart, UsagePartFigures } from '~/types/usageFigures'

/** Dollars per million tokens: [uncached input, cache hit, cache write 5 min, cache write 1 h, output]. */
type Price = [number, number, number, number, number]
const PRICES: Record<string, Price> = {
  'claude-sonnet-5-5': [3, 0.3, 3.75, 6, 15],
  'claude-opus-5-2': [5, 0.5, 6.25, 10, 25],
  'gpt-6.1-terra': [1.25, 0.125, 1.25, 1.25, 10],
  'gpt-6.1-mini': [0.25, 0.025, 0.25, 0.25, 2],
  'deepseek-v4': [0.28, 0.028, 0.28, 0.28, 0.42],
  'kimi-k3': [0.6, 0.15, 0.6, 0.6, 2.5],
  'gemini-3.8-flash': [0.3, 0.03, 0.3, 0.3, 2.5],
  'grok-5-build': [0.2, 0.02, 0.2, 0.2, 1.5],
}
export type Tokens = { in: number; hit?: number; w5?: number; w1?: number; out: number; think?: number }
export type RowInput = { runtime: string; model: string; billing: UsageBilling; organization?: { provider: string; label: string | null; id?: string } | null; calls: number; tokens: Tokens; cache?: UsageCacheState
  /** Parts without a price. */ noPrice?: 'all' | UsagePart[]; reason?: 'model_not_found' | 'no_public_price'; varies?: UsagePart[] }

const cents = (value: number) => Math.round(value * 1e6) / 1e6
export const row = (input: RowInput): RuntimeModelUsage => {
  const { tokens: t } = input
  const price = PRICES[input.model]
  const local = input.billing === 'local'
  const all = local || input.noPrice === 'all' || !price
  const missing = Array.isArray(input.noPrice) ? input.noPrice : []
  const parts: Partial<Record<UsagePart, UsagePartFigures>> = {}
  const add = (part: UsagePart, tokens: number | undefined, index: number) => {
    if (!tokens && part !== 'uncachedInput' && part !== 'output') return
    const unit = all || missing.includes(part) ? null : price![index]!
    parts[part] = { tokens: tokens ?? 0, unitPrice: unit !== null && input.varies?.includes(part) ? 'varies' : unit, cost: unit === null ? null : cents((tokens ?? 0) * unit / 1e6) }
  }
  add('uncachedInput', t.in, 0); add('cacheRead', t.hit, 1); add('cacheWrite5m', t.w5, 2); add('cacheWrite1h', t.w1, 3); add('output', t.out, 4)
  if (t.think) parts.thinking = { tokens: t.think, unitPrice: null, cost: null }
  const input_ = t.in + (t.hit ?? 0) + (t.w5 ?? 0) + (t.w1 ?? 0)
  const costs = Object.values(parts).map((part) => part!.cost).filter((cost): cost is number => cost !== null)
  const cacheState: UsageCacheState = input.cache ?? (local ? 'unsupported_or_local' : t.hit ? 'positive' : 'zero_reported')
  const unreadable = spendSeed() === 'names_unreadable'
  const payer = input.organization && payerOf(input.organization.provider, input.organization.label, input.organization.id)
  const organization: RuntimeModelUsage['organization'] = payer ? { id: payer.id, label: unreadable ? null : payer.label, state: unreadable ? 'unreadable' : payer.label ? 'named' : 'removed' } : null
  return {
    runtimeModelKey: [input.runtime, input.model, input.billing, organization?.id ?? ''].join(':'), runtimeKind: input.runtime, modelDisplayName: input.model, billing: input.billing, organization,
    calls: input.calls, inputTokens: input_, outputTokens: t.out, cacheReadRate: cacheState === 'positive' || cacheState === 'zero_reported' ? (t.hit ?? 0) / (input_ || 1) : null, cacheState,
    parts, cost: local || !costs.length ? null : cents(costs.reduce((sum, cost) => sum + cost, 0)),
    priceStatus: local ? 'local' : !costs.length ? 'no_price' : missing.length ? 'partly_priced' : 'priced',
    missingPriceReasons: !local && (all || missing.length) ? [input.reason ?? 'model_not_found'] : [],
  }
}

const company = { provider: 'ANTHROPIC', label: 'Company' }
const priv = { provider: 'ANTHROPIC', label: 'Private' }
const openai = { provider: 'OPENAI', label: 'Company' }
const AB = 'autobyteus', CLAUDE = 'claude_agent_sdk', CODEX = 'codex_app_server', AGY = 'antigravity_cli', DSH = 'deepseek_harness', GROK = 'grok_build'

const sonnet = (calls: number, tokens: Tokens, organization = company) => row({ runtime: AB, model: 'claude-sonnet-5-5', billing: 'per_token', organization, calls, tokens })
const codex = (calls: number, tokens: Tokens) => row({ runtime: CODEX, model: 'gpt-6.1-terra', billing: 'subscription', calls, tokens })
const opus = (calls: number, tokens: Tokens) => row({ runtime: CLAUDE, model: 'claude-opus-5-2', billing: 'subscription', calls, tokens })
const neon = (calls: number, tokens: Tokens) => row({ runtime: AGY, model: 'gemini-4-neon-medium', billing: 'unknown', calls, tokens, cache: 'not_reported' })
const mini = (calls: number, tokens: Tokens) => row({ runtime: AB, model: 'gpt-6.1-mini', billing: 'per_token', organization: openai, calls, tokens })

/** Usage from before it was recorded per runtime and model, of a run that used several: one row that can't be split. How it was paid isn't
 *  known; the record keeps cache hits but not whether every runtime reported them, and that a part has no price but not how many tokens. */
const earlier = (): RuntimeModelUsage => ({
  ...sumRows([sonnet(63, { in: 298_000, hit: 4_120_000, w5: 210_000, out: 61_400, think: 18_300 }), codex(18, { in: 214_000, hit: 1_160_000, out: 19_800, think: 5_600 }), neon(7, { in: 388_000, out: 6_200 })]),
  runtimeModelKey: 'before', runtimeKind: '', modelDisplayName: '', billing: 'unknown', organization: null, cacheReadRate: null, cacheState: 'unknown', priceStatus: 'partly_priced', missingPriceReasons: ['model_not_found'],
})

export interface RunUsage { rows: RuntimeModelUsage[]; latest?: number; own?: number; delegated?: number; prompt?: number; window?: number; compactsAt?: number | null }
const RUNS: Record<string, () => RunUsage> = {
  // Case 1: one runtime on an API key.
  'run-tk-tender': () => ({ rows: [sonnet(42, { in: 386_000, hit: 5_940_000, w5: 412_000, out: 84_200, think: 21_400 })], prompt: 148_300, window: 1_000_000, compactsAt: 900_000 }),
  // Case 2: one runtime on a subscription.
  'run-tk-newsletter': () => ({ rows: [opus(28, { in: 41_200, hit: 2_310_000, w5: 88_000, w1: 146_000, out: 39_700, think: 12_900 })], prompt: 96_400, window: 1_000_000, compactsAt: 967_000 }),
  // Case 3: a key, a subscription, and a model without a price.
  'run-tk-calculator': () => ({ rows: [
    sonnet(42, { in: 312_000, hit: 11_760_000, w5: 328_000, out: 84_200, think: 24_100 }),
    codex(37, { in: 648_000, hit: 7_452_000, out: 51_000, think: 17_100 }),
    neon(9, { in: 2_300_000, out: 9_800 }),
  ], prompt: 214_600, window: 1_000_000, compactsAt: null }),
  // Case 4: one model on "Company", then on "Private".
  'run-tk-sheets': () => ({ rows: [sonnet(31, { in: 204_000, hit: 3_870_000, w5: 236_000, out: 52_600, think: 9_800 }), sonnet(12, { in: 96_000, hit: 1_140_000, w5: 104_000, out: 18_900, think: 3_100 }, priv)], prompt: 121_900, window: 1_000_000, compactsAt: 900_000 }),
  // Case 6: usage from before, then an organization that was removed since, then the one in use.
  'run-tk-archive': () => ({ rows: [earlier(), row({ runtime: AB, model: 'gpt-6.1-terra', billing: 'per_token', organization: { provider: 'OPENAI', label: null }, calls: 17, tokens: { in: 188_000, hit: 1_310_000, out: 22_400, think: 6_200 } }), mini(8, { in: 72_000, hit: 416_000, out: 9_100, think: 1_900 })], prompt: 61_200, window: 400_000, compactsAt: 360_000 }),
  // Before the update too, but on one runtime and model: these were recorded with the run. A local model never has a bill.
  'run-tk-folders': () => ({ rows: [row({ runtime: AB, model: 'claude-sonnet-5-5', billing: 'unknown', calls: 26, tokens: { in: 142_000, hit: 2_180_000, w5: 121_000, out: 31_700, think: 8_400 } })], prompt: 88_600, window: 1_000_000, compactsAt: 900_000 }),
  'run-tk-tags': () => ({ rows: [row({ runtime: AB, model: 'qwen3.5-32b', billing: 'local', calls: 33, tokens: { in: 612_000, out: 21_900 } })], prompt: 19_400, window: 32_768, compactsAt: 29_500 }),
  // Case 7: a local model.
  'run-tk-inbox': () => ({ rows: [row({ runtime: AB, model: 'qwen3.5-32b', billing: 'local', calls: 54, tokens: { in: 1_284_000, out: 46_300 } })], prompt: 23_800, window: 32_768, compactsAt: 29_500 }),
  // DeepSeek Harness and Kimi on a key, two runtimes one after the other, and Gemini without a key of the Key Vault.
  'run-tk-prices': () => ({ rows: [row({ runtime: DSH, model: 'deepseek-v4', billing: 'per_token', organization: { provider: 'DEEPSEEK', label: 'Company' }, calls: 212, tokens: { in: 9_840_000, hit: 61_200_000, out: 1_146_000, think: 402_000 } })], prompt: 88_100, window: 128_000, compactsAt: 115_000 }),
  'run-tk-contracts': () => ({ rows: [row({ runtime: AB, model: 'kimi-k3', billing: 'per_token', organization: { provider: 'KIMI', label: 'Default' }, calls: 19, tokens: { in: 412_000, hit: 1_980_000, out: 31_200, think: 8_700 } })], prompt: 74_500, window: 256_000, compactsAt: 230_000 }),
  'run-tk-switched': () => ({ rows: [row({ runtime: AB, model: 'deepseek-v4', billing: 'per_token', organization: { provider: 'DEEPSEEK', label: 'Company' }, calls: 64, tokens: { in: 1_120_000, hit: 6_300_000, out: 88_000, think: 26_000 } }), codex(22, { in: 236_000, hit: 2_410_000, out: 27_600, think: 8_900 })], prompt: 91_300, window: 400_000, compactsAt: 360_000 }),
  'run-tk-photos': () => ({ rows: [row({ runtime: AB, model: 'gemini-3.8-flash', billing: 'per_token', calls: 118, tokens: { in: 482_000, out: 39_400 } })], prompt: 21_700, window: 1_000_000, compactsAt: 900_000 }),
  // Case 5: an agent with delegated runs, and a Team.
  'run-research-001': () => ({ rows: [sonnet(58, { in: 402_000, hit: 6_730_000, w5: 455_000, out: 97_300, think: 26_800 }), codex(24, { in: 318_000, hit: 3_904_000, out: 33_800, think: 11_200 }), row({ runtime: GROK, model: 'grok-5-build', billing: 'unknown', calls: 14, tokens: { in: 1_020_000, hit: 2_260_000, out: 41_000 } })], latest: 1, delegated: 3, prompt: 172_400, window: 1_000_000, compactsAt: 900_000 }),
}
/** The Product Review Team's researcher delegated two runs: they count with it, and so in the Team's total. */
const delegatedBy = (runId: string) => (runId === 'rs-team-pricing-researcher' ? 2 : undefined)
/** The Team's and the Org's members, by the last part of their run id. */
const MEMBERS: Record<string, () => RunUsage> = {
  researcher: () => ({ rows: [sonnet(36, { in: 241_000, hit: 4_480_000, w5: 302_000, out: 58_900, think: 15_200 })], prompt: 133_700, window: 1_000_000, compactsAt: 900_000 }),
  writer: () => ({ rows: [codex(21, { in: 274_000, hit: 2_916_000, out: 40_100, think: 9_400 })], prompt: 84_200, window: 400_000, compactsAt: 360_000 }),
  reviewer: () => ({ rows: [codex(9, { in: 118_000, hit: 902_000, out: 14_600, think: 5_100 }), neon(6, { in: 1_410_000, out: 7_300 })], prompt: 201_900, window: 1_000_000, compactsAt: null }),
  analyst: () => ({ rows: [opus(17, { in: 26_800, hit: 1_270_000, w1: 98_000, out: 24_300, think: 7_700 })], prompt: 77_100, window: 1_000_000, compactsAt: 967_000 }),
  lead: () => ({ rows: [mini(11, { in: 88_000, hit: 504_000, out: 11_900, think: 2_200 })], prompt: 52_300, window: 400_000, compactsAt: 360_000 }),
}
const memberOf = (runId: string): (() => RunUsage) | undefined => Object.entries(MEMBERS).find(([name]) => new RegExp(`${name}(-\\d+)?$`).test(runId))?.[1]
const ordinary = (runId: string): RunUsage => {
  const size = 1 + ([...runId].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % 7)
  return { rows: [mini(4 * size, { in: 21_000 * size, hit: 96_000 * size, out: 3_100 * size, think: 700 * size })], prompt: 18_400 * size, window: 400_000, compactsAt: 360_000 }
}

/** What the runs added while this page is open (a call of a working agent). */
const added: Record<string, RunUsage> = {}
export const usageRevision = reactive({ value: 1 })
export const runUsageOf = (runId: string): RunUsage => {
  const usage = added[runId] ?? (RUNS[runId] ?? memberOf(runId) ?? (() => ordinary(runId)))()
  return { ...usage, delegated: usage.delegated ?? delegatedBy(runId) }
}
export const setRunUsage = (runId: string, usage: RunUsage) => { added[runId] = usage; usageRevision.value += 1 }
/** One more model call on a row, in proportion to the row's calls so far; a new row when the run did not use it yet. */
export const addCall = (runId: string, usage: Omit<RowInput, 'calls'> & { calls?: number }): RuntimeModelUsage => {
  const current = runUsageOf(runId)
  const next = row({ calls: 1, ...usage })
  const index = current.rows.findIndex((entry) => entry.runtimeModelKey === next.runtimeModelKey)
  const rows = index < 0 ? [...current.rows, next] : current.rows.map((entry, at) => (at === index ? sumRows([entry, next]) : entry))
  setRunUsage(runId, { ...current, rows, latest: index < 0 ? rows.length - 1 : index, prompt: Math.min((current.prompt ?? 18_000) + 1_900, current.compactsAt ?? current.window ?? 1_000_000) })
  return next
}

export const sumRows = (rows: RuntimeModelUsage[]): RuntimeModelUsage => rows.slice(1).reduce((sum, next) => {
  const parts: RuntimeModelUsage['parts'] = { ...sum.parts }
  for (const [part, figures] of Object.entries(next.parts) as [UsagePart, UsagePartFigures][]) {
    const own = parts[part]
    parts[part] = own ? { tokens: own.tokens + figures.tokens, cost: own.cost === null ? figures.cost : cents(own.cost + (figures.cost ?? 0)), unitPrice: own.unitPrice === figures.unitPrice ? own.unitPrice : 'varies' } : figures
  }
  const inputTokens = sum.inputTokens + next.inputTokens
  const known = sum.cacheReadRate !== null || next.cacheReadRate !== null
  return { ...sum, parts, calls: sum.calls + next.calls, inputTokens, outputTokens: sum.outputTokens + next.outputTokens, cost: sum.cost === null ? next.cost : cents(sum.cost + (next.cost ?? 0)), cacheReadRate: known ? (parts.cacheRead?.tokens ?? 0) / (inputTokens || 1) : null }
}, structuredClone(rows[0]!))

const total = (values: (number | null)[]): number | null => { const known = values.filter((value): value is number => value !== null); return known.length ? cents(known.reduce((sum, value) => sum + value, 0)) : null }
/** The server's sums over the runs (C-5): one row per runtime and model, in the order they were first used. */
export const figuresOf = (runs: RunUsage[]): UsageFigures => {
  const byKey = new Map<string, RuntimeModelUsage[]>()
  for (const run of runs) for (const entry of run.rows) byKey.set(entry.runtimeModelKey, [...(byKey.get(entry.runtimeModelKey) ?? []), entry])
  const rows = [...byKey.values()].map(sumRows)
  const first = runs[0]
  const reported = rows.filter((entry) => entry.cacheReadRate !== null)
  const inputTokens = rows.reduce((sum, entry) => sum + entry.inputTokens, 0)
  return {
    runtimeModels: rows, latestRuntimeModelKey: first ? first.rows[first.latest ?? first.rows.length - 1]?.runtimeModelKey ?? null : null,
    billedCost: total(rows.filter((entry) => entry.billing === 'per_token').map((entry) => entry.cost)),
    unbilledApiPriceCost: total(rows.filter((entry) => entry.billing === 'subscription').map((entry) => entry.cost)),
    otherCost: total(rows.filter((entry) => entry.billing === 'unknown').map((entry) => entry.cost)),
    unpricedTokens: rows.filter((entry) => entry.priceStatus === 'no_price').reduce((sum, entry) => sum + entry.inputTokens + entry.outputTokens, 0),
    calls: rows.reduce((sum, entry) => sum + entry.calls, 0), inputTokens, outputTokens: rows.reduce((sum, entry) => sum + entry.outputTokens, 0),
    thinkingTokens: rows.reduce((sum, entry) => sum + (entry.parts.thinking?.tokens ?? 0), 0),
    // The hit rate is over the runtimes that report cache use.
    cacheReadRate: reported.length ? reported.reduce((sum, entry) => sum + (entry.parts.cacheRead?.tokens ?? 0), 0) / (reported.reduce((sum, entry) => sum + entry.inputTokens, 0) || 1) : null,
    cacheState: reported.length ? 'positive' : rows[0]?.cacheState ?? 'unknown',
    ownRunCount: runs.reduce((sum, run) => sum + (run.own ?? 1), 0), delegatedRunCount: runs.reduce((sum, run) => sum + (run.delegated ?? 0), 0),
  }
}

// --- The node's answers to the Token tab's reads --------------------------------------------------------------------------

export const usageSeed = () => { try { return localStorage.getItem('autobyteus.prototype.tokenUsage') } catch { return null } }
export const USAGE_READS: Record<string, string> = {
  GetAgentRunTokenUsageSummary: 'getAgentRunTokenUsageSummary', GetStandaloneRunTokenUsageSummary: 'getStandaloneRunTokenUsageSummary', GetTeamRunTokenUsageSummary: 'getTeamRunTokenUsageSummary',
  GetTeamMemberTokenUsageSummary: 'getTeamMemberTokenUsageSummary', GetAgentOrgMemberTokenUsageSummary: 'getAgentOrgMemberTokenUsageSummary', GetAgentOrgRunTokenUsageSummary: 'getAgentOrgRunTokenUsageSummary',
}
/** Settings → Token Statistics (prototype/spend/statisticsWorld.ts). */
export const STATISTICS_READS: Record<string, true> = { GetTokenUsageAnalytics: true, GetTokenUsageTaskStatisticsInPeriod: true }
export const usageReadDelayMs = (name: string): number => ((name in USAGE_READS || name in STATISTICS_READS) && usageSeed() === 'slow' ? 6000 : 0)
const groupRunIds = (id: string): string[] => (/org/.test(id) ? ['analyst', 'review-researcher', 'review-writer'] : id === 'rs-team-pricing' ? ['researcher', 'writer', 'reviewer'] : ['researcher', 'writer']).map((name) => `${id}-${name}`)
export const withUsageFigures = (name: string, variables: Record<string, any>, data: any): any => {
  const field = USAGE_READS[name]
  if (!field) return data
  if (usageSeed() === 'unavailable') return { __projectError: { message: 'The usage could not be read.', extensions: { code: 'TOKEN_USAGE_UNAVAILABLE' } } }
  // The node knows the runs of a Team and of an Org.
  const group = variables.agentRunId ? null : variables.teamRunId ?? variables.orgRunId ?? null
  const ids: string[] = group ? groupRunIds(group) : [variables.agentRunId ?? variables.runId]
  // A run without usage: nothing was reported yet.
  if (usageSeed() === 'empty' || ids.every((id) => id === 'rs-run-temp-dates')) return { [field]: null }
  const runs = ids.filter(Boolean).map(runUsageOf)
  const first = runs[0]!
  const base = data?.[field] ?? {}
  return { [field]: {
    ...base, ...figuresOf(runs), runId: group ?? ids[0],
    latestPromptTokens: first.prompt ?? null, effectiveContextWindowTokens: first.window ?? null, contextCompactionThresholdTokens: first.compactsAt ?? null,
    contextWindowUsagePercent: first.prompt && first.window ? first.prompt / first.window * 100 : null, revision: usageRevision.value, latestRuntimeKind: first.rows[first.latest ?? first.rows.length - 1]?.runtimeKind ?? null,
  } }
}
