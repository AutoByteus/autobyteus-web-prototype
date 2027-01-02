// token-area-687 (design): what can run on this node now, with each organization's spend and what blocks it (data contract C-10), read from the
// simulated vault and spend. Settings → Model Routing → Runtimes, the failed-turn card's date and its model list read it. The other
// runtimes' entries are the baseline's (prototype/source-observation/node-settings-fixtures.mjs). Everything is invented.
import { availableRuntimesReport } from '~/prototype/source-observation/node-settings-fixtures.mjs'
import { boundNode } from '~/prototype/vault/vaultWorld'
import { organizationInUseOf, organizationSpendOf, nextMonthStart, refusalOf, spendSeed } from './spendWorld'
import type { AutoByteusProviderEntry, AvailableAgentRuntimesReport, AvailableModel, ExternalAgentRuntimeEntry, OrganizationSpendView, LimitBlock } from '~/types/availableAgentRuntimes'

const model = (id: string, contextTokens: number, blocked: LimitBlock[]): AvailableModel => ({ id, name: id, contextTokens, ...(blocked.length ? { blocked } : {}) })
/** The organization in use of a provider, what the node spent for it, and the limits that block it. Without its key nothing can run. */
const usable = (option: string) => { const organization = organizationInUseOf(boundNode(), option); return organization?.hasKey ? organization : null }
const paidBy = (option: string): { spend?: OrganizationSpendView; blocked: LimitBlock[] } => {
  const organization = usable(option)
  if (!organization) return { blocked: [] }
  const spend = organizationSpendOf(boundNode(), organization.id)
  const refusal = refusalOf(organization.id)
  const unread = spendSeed() === 'unavailable'
  return {
    spend: unread ? 'unknown: the spend could not be read' : { ...spend, label: organization.label },
    blocked: [
      ...(!unread && spend.budget?.state === 'reached' ? [{ source: 'your_budget' as const, until: nextMonthStart() }] : []),
      ...(refusal ? [{ source: 'provider' as const, by: refusal.until ? 'Usage limit' : 'Balance or quota used up', until: refusal.until }] : []),
    ],
  }
}
const provider = (option: string, name: string, models: [string, number][], more: Partial<AutoByteusProviderEntry> = {}): AutoByteusProviderEntry | null => {
  if (!usable(option)) return null
  const { spend, blocked } = paidBy(option)
  return { provider: name, ...more, ...(spend ? { spend } : {}), ...(blocked.length ? { blocked } : {}), models: models.map(([id, context]) => model(id, context, blocked)) }
}

/** The baseline's report is of 2026-10-26; its reset times are moved to today so none lies in the past beside the keys' dates. */
const DAY = 86_400_000
const REPORT_DAY = Date.UTC(2026, 9, 26)
const toToday = <T>(value: T): T => {
  const days = Math.max(0, Math.floor((Date.now() - REPORT_DAY) / DAY)) * DAY
  return JSON.parse(JSON.stringify(value), (_key, entry) => typeof entry === 'string' && /^\d{4}-\d\d-\d\dT/.test(entry) && Date.parse(entry) < Date.now() ? new Date(Date.parse(entry) + days).toISOString() : entry) as T
}

/** Its "5 hours" has 88 % left, so it blocks no model and starts again within five hours. */
const codex = (entry: ExternalAgentRuntimeEntry): ExternalAgentRuntimeEntry => ({
  ...entry,
  limits: Array.isArray(entry.limits) ? entry.limits.map((limit) => (limit.name === '5 hours' ? { ...limit, resetsAt: new Date(Math.ceil(Date.now() / 600_000) * 600_000 + 3.5 * 3_600_000).toISOString() } : limit)) : entry.limits,
  models: Array.isArray(entry.models) ? [model('gpt-6.1-terra', 400_000, []), ...entry.models.map(({ blocked, ...open }) => { void blocked; return open })] : entry.models,
})

export const withSpend = (report: AvailableAgentRuntimesReport): AvailableAgentRuntimesReport => {
  // A node without AutoByteus's providers (a Model Routing scenario) stays as it is.
  if (!report.agentRuntimes.some((entry) => entry.runtime === 'autobyteus' && 'providers' in entry && entry.providers.length)) return report
  const alone = spendSeed() === 'nothing_else'
  const harness = paidBy('DEEPSEEK')
  const providers = [
    provider('OPENAI', 'OpenAI', [['gpt-6.1-terra', 400_000], ['gpt-6.1-mini', 400_000]], { limits: 'not reported' }),
    provider('ANTHROPIC', 'Anthropic', [['claude-sonnet-5-5', 1_000_000], ['claude-opus-5-2', 1_000_000]], { limits: 'not reported' }),
    provider('DEEPSEEK', 'DeepSeek', [['deepseek-v4', 128_000]], { balance: '$9.63' }),
    provider('KIMI', 'Kimi', [['kimi-k3', 256_000]], { balance: '$0.00' }),
    provider('GEMINI_AI_STUDIO', 'Gemini', [['gemini-3.8-flash', 1_000_000]], { limits: 'not reported' }),
    { provider: 'LM Studio', limits: 'not reported', models: [model('qwen3.5-32b', 32_768, [])] },
    { provider: 'Custom endpoint', limits: 'unknown: the endpoint did not answer', models: 'unknown: the endpoint did not answer' },
  ].filter((entry): entry is AutoByteusProviderEntry => Boolean(entry) && (!alone || ['DeepSeek', 'Kimi'].includes(entry!.provider)))
  return {
    ...report,
    agentRuntimes: [
      ...toToday(report.agentRuntimes).filter((entry) => entry.runtime !== 'autobyteus' && !alone).map((entry) => (entry.runtime === 'codex_app_server' ? codex(entry as ExternalAgentRuntimeEntry) : entry)),
      ...(usable('DEEPSEEK') ? [{ runtime: 'deepseek_harness' as const, name: 'DeepSeek Harness', limits: 'not reported' as const, ...(harness.spend ? { spend: harness.spend } : {}), models: [model('deepseek-v4', 128_000, harness.blocked)] }] : []),
      { runtime: 'autobyteus' as const, name: 'AutoByteus' as const, providers },
    ],
  }
}
export const spendReport = (): AvailableAgentRuntimesReport => withSpend(availableRuntimesReport('populated') as AvailableAgentRuntimesReport)
