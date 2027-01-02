// spend-budgets-937 (design), on token-area-687: what each simulated node spent for its provider organizations in each month, and the budgets their owner set.
// The Key Vault, Settings → Agent Runtimes, Model Routing → Runtimes, the failed-turn card and Token Statistics all read this one place, so
// they agree. Kept in localStorage beside the simulated vault (prototype/vault/vaultWorld.ts), so every window sees it. It holds what the
// data contract stores: the spend of a month, a row for each change of the monthly budget, and the months with a budget of their own. Every
// amount is invented.
//
// Starting state (hidden seed, localStorage `autobyteus.prototype.spend`; a new value starts again):
//   in_use (default)  counting began on the 25th of last month; DeepSeek "Company" is stopped with $4 left of $100, OpenAI "Company" is a little
//                     over its budget, some have none, two are not used yet
//   long_use          as in_use, and counting began five months ago
//   no_limits         no budget anywhere
//   nothing_spent     right after the update: nothing spent yet, one month
//   near_next         the next model call on "Company" (Anthropic) crosses 80 % of what may be spent
//   limit_next        the next model call on "Company" (Anthropic) reaches the stop
//   provider_date     Anthropic itself refuses "Company" until a date
//   both              the owner's budget and Anthropic's limit both block "Company"
//   nothing_else      no other runtime is signed in and no other provider has a key: nothing to switch to
//   three_keys        $40 on Anthropic "Company", $5 on Anthropic "Private", $12 on OpenAI "Default", all in this month, and one Codex run on a subscription
//   names_unreadable  as in_use, but the node with the Key Vault can't be reached: the organizations have no names
//   subscriptions_only no key in the Key Vault; every run is on a subscription
//   slow, unavailable the spend is being read; it could not be read
// The day (localStorage `autobyteus.prototype.spendToday`, for example `2027-02-01`): what the node takes for today. A later month begins
// by itself, with what was spent and saved before. Token Statistics keeps the computer's own day.
import { reactive } from 'vue'
import { DAY, partsBeforeThisMonth } from './spendDays'
import { loadWorld, type NodeId } from '~/prototype/vault/vaultWorld'
import { vaultOption } from '~/types/keyVault'
import { BUDGET_MAX, type BudgetState, type OrganizationBudget, type OrganizationSpend, type VaultSpending } from '~/types/usageFigures'

const SEED_KEY = 'autobyteus.prototype.spend'
const TODAY_KEY = 'autobyteus.prototype.spendToday'
const STORE_KEY = 'autobyteus.prototype.spendWorld'
/** Raise it when the entries get other fields: a browser's older ones are then made anew. */
const FORM = 112
export const SPEND_SEEDS = ['in_use', 'long_use', 'no_limits', 'nothing_spent', 'near_next', 'limit_next', 'provider_date', 'both', 'nothing_else', 'three_keys', 'names_unreadable', 'subscriptions_only', 'slow', 'unavailable'] as const
export type SpendSeed = typeof SPEND_SEEDS[number]

/** `spent` and `unpriced` (tokens without a price) by month; `monthly`: from that month on, until a newer row; `own`: only in that month. */
interface Entry { spent: Record<string, number>; unpriced: Record<string, number>; monthly: { fromMonth: string; budget: OrganizationBudget | null }[]; own: Record<string, OrganizationBudget> }
type Refusal = { provider: string; until: string | null }
interface SpendWorld { form: number; seed: string; vaultSeed: string; /** The day counting began. */ update: string; /** by node, then by organization */ nodes: Record<NodeId, Record<string, Entry>>; /** The provider's own refusals. */ refusals: Record<string, Refusal>
  /** The examples' organizations by provider and label, and the removed ones: their past usage stays in Token Statistics. */ named: Record<string, string>; removed: Record<string, string> }

const read = (key: string) => { try { return localStorage.getItem(key) } catch { return null } }
export const spendSeed = (): SpendSeed => {
  const value = read(SEED_KEY) as SpendSeed | null
  return value && SPEND_SEEDS.includes(value) ? value : 'in_use'
}

/** Months are UTC, like the days of Token Statistics. */
const today = (): number => { const set = read(TODAY_KEY); return set && !Number.isNaN(Date.parse(set)) ? Date.parse(set) : Date.now() }
const monthAt = (time: number) => new Date(time).toISOString().slice(0, 7)
const shifted = (month: string, by: number) => { const [year, number] = month.split('-').map(Number); return monthAt(Date.UTC(year!, number! - 1 + by)) }
export const thisMonth = (): string => monthAt(today())
/** When this month's budget ends. */
export const nextMonthStart = (): string => `${shifted(thisMonth(), 1)}-01T00:00:00.000Z`

/** The examples are of the computer's own month; with a later day set, the months after it began by themselves. */
const madeIn = () => monthAt(Date.now())
const EMPTY: Entry = { spent: {}, unpriced: {}, monthly: [], own: {} }
/** What was spent this month and in the months before, newest first. */
const used = (now: number, ...before: number[]): Entry => ({ ...EMPTY, spent: Object.fromEntries([now, ...before].map((usd, index) => [shifted(madeIn(), -index), usd])) })
/** A monthly budget, from this month on (0) or from an earlier one (1, 2, ...). */
const budget = (entry: Entry, budgetUsd: number, stopWhenLeftUsd: number, ago = 0): Entry => ({ ...entry, monthly: [{ fromMonth: shifted(madeIn(), -ago), budget: { budgetUsd, stopWhenLeftUsd } }] })
const unpriced = (entry: Entry, now: number, before: number): Entry => ({ ...entry, unpriced: { [madeIn()]: now, [shifted(madeIn(), -1)]: before } })

/** By provider and label (the id is made by the vault). */
const MAC: Record<string, () => Entry> = {
  'ANTHROPIC Company': () => budget(used(61.4, 18.75, 88.1, 74.63, 91.27, 40.06), 100, 5, 1),
  'ANTHROPIC Private': () => used(5.12, 3.06, 7.94, 0, 4.41, 2.2),
  'OPENAI Company': () => budget(used(30.42, 8.21, 24.9, 27.35, 19.08, 11.52), 30, 0),
  'OPENAI Private': () => EMPTY,
  'DEEPSEEK Company': () => budget(used(96, 12.4, 58.72, 41.16, 63.5, 22.09), 100, 4),
  'DEEPSEEK Private': () => EMPTY,
  'GEMINI_AI_STUDIO Default': () => unpriced(used(2.18, 0.64, 1.9, 3.02, 0, 0), 1_912_000, 486_000),
  'KIMI Default': () => budget(used(22.43, 6.3, 17.81, 20.4, 9.95, 0), 40, 0, 1),
}
const THREE: Record<string, () => Entry> = { 'ANTHROPIC Company': () => used(40), 'ANTHROPIC Private': () => used(5), 'OPENAI Default': () => used(12) }

const ringsOf = (node: NodeId) => { const vault = loadWorld(); return (vault.nodes[node].connection ? vault.nodes.mac : vault.nodes[node]).keyrings }
const createWorld = (): SpendWorld => {
  const seed = spendSeed(), month = madeIn()
  const update = seed === 'nothing_spent' ? new Date(Math.floor(Date.now() / DAY) * DAY).toISOString() : `${shifted(month, seed === 'long_use' ? -5 : -1)}-${seed === 'long_use' ? 14 : 25}T00:00:00.000Z`
  const world: SpendWorld = { form: FORM, seed, vaultSeed: loadWorld().seed, update, nodes: { mac: {}, docker: {}, linux: {} }, refusals: {}, named: {}, removed: {} }
  for (const [provider, ring] of Object.entries(ringsOf('mac'))) for (const entry of ring.organizations) world.named[`${provider} ${entry.label}`] = entry.id
  if (seed === 'nothing_spent') return world
  for (const node of ['mac', 'docker', 'linux'] as const) {
    // A node connected to another one's vault uses that vault's organizations; what it spends is its own.
    for (const [provider, ring] of Object.entries(ringsOf(node))) for (const { id, label } of ring.organizations) {
      const name = `${provider} ${label}`
      const entry = seed === 'three_keys' ? THREE[name]?.() : MAC[name]?.() ?? (['ANTHROPIC', 'OPENAI', 'DEEPSEEK'].includes(provider) && ring.inUse === id ? used(21.05, 4.6) : null)
      if (!entry) continue
      const own: Entry = { ...entry, spent: Object.fromEntries(Object.entries(entry.spent).filter(([at]) => at >= update.slice(0, 7)).map(([at, usd]) => [at, node === 'mac' ? usd : Math.round(usd * 7) / 100])) }
      if (seed === 'no_limits') own.monthly = []
      if (node === 'mac' && name === 'ANTHROPIC Company') {
        const now = { near_next: 75.4, limit_next: 94.2, both: 95.4 }[seed as string]
        if (now) own.spent[month] = now
        if (seed === 'provider_date' || seed === 'both') world.refusals[id] = { provider, until: `${shifted(month, 1)}-0${seed === 'both' ? 6 : 1}T00:00:00.000Z` }
      }
      // Kimi says "no balance" without a date (contract C-11).
      if (node === 'mac' && provider === 'KIMI') world.refusals[id] = { provider, until: null }
      world.nodes[node][id] = own
    }
  }
  return world
}

/** Read again by every screen after a change. */
export const spendRevision = reactive({ value: 0 })
let held: SpendWorld | null = null
const world = (): SpendWorld => {
  try {
    const stored = JSON.parse(read(STORE_KEY) || 'null') as SpendWorld | null
    if (stored?.form === FORM && stored.seed === spendSeed() && stored.vaultSeed === loadWorld().seed) return stored
  } catch { /* start again */ }
  if (held && held.seed === spendSeed() && !read(STORE_KEY)) return held
  return save(createWorld())
}
const save = (next: SpendWorld): SpendWorld => { held = next; try { localStorage.setItem(STORE_KEY, JSON.stringify(next)) } catch { /* memory only */ } return next }
const change = (edit: (next: SpendWorld) => void) => { const next = world(); edit(next); save(next); spendRevision.value += 1 }

/** The day of the simulated update: spend, organizations and billing are recorded since then. */
export const updateDay = (): string => world().update

const cents = (usd: number) => Math.round(usd * 100) / 100
/** The monthly budget as it is in a month: its newest row from that month or earlier. */
const monthlyOf = (entry: Entry, month: string): OrganizationBudget | null =>
  entry.monthly.filter((row) => row.fromMonth <= month).sort((left, right) => right.fromMonth.localeCompare(left.fromMonth))[0]?.budget ?? null
const entryOf = (node: NodeId, id: string): Entry => world().nodes[node][id] ?? EMPTY

/** An organization's month: what was spent, and its budget: the month's own, else the monthly one. */
export const organizationSpendOf = (node: NodeId, id: string, month = thisMonth()): OrganizationSpend => {
  void spendRevision.value
  const entry = entryOf(node, id), set = entry.own[month] ?? monthlyOf(entry, month)
  const spentUsd = cents(entry.spent[month] ?? 0)
  if (!set) return { month, spentUsd, budget: null }
  const mayBeSpent = cents(set.budgetUsd - set.stopWhenLeftUsd)
  const state: BudgetState = spentUsd >= mayBeSpent ? 'reached' : spentUsd >= mayBeSpent * 0.8 ? 'near' : 'below'
  return { month, spentUsd, budget: { ...set, leftUsd: cents(set.budgetUsd - spentUsd), state } }
}
/** The Spending tab's answer, for these organizations: all months at once, newest first. */
export const vaultSpendingOf = (node: NodeId, organizations: readonly { id: string; keyring: string; label: string }[]): VaultSpending => {
  void spendRevision.value
  const { update } = world(), months: string[] = []
  for (let month = thisMonth(); month >= update.slice(0, 7); month = shifted(month, -1)) months.push(month)
  const without = (id: string, month: string) => Math.round(entryOf(node, id).unpriced[month] ?? 0)
  return {
    months: months.map((month) => ({ month, countsFrom: month === update.slice(0, 7) && !update.startsWith(`${month}-01`) ? update : null, unpricedTokens: organizations.reduce((sum, { id }) => sum + without(id, month), 0) })),
    organizations: organizations.map((organization) => ({
      ...organization, monthlyBudget: monthlyOf(entryOf(node, organization.id), months[0]!), singleMonthBudget: entryOf(node, organization.id).own[months[0]!] ?? null,
      months: months.map((month) => organizationSpendOf(node, organization.id, month)),
    })),
  }
}
/** What the node spent for every organization this calendar month and in a usual month before it, also for the removed ones (no label). For Token Statistics. */
export const monthSpendOf = (node: NodeId): { option: string; id: string; label: string | null; spentUsd: number; usual: number; unpriced: number }[] => {
  void spendRevision.value
  const { nodes, update, removed } = world(), parts = partsBeforeThisMonth(update), now = monthAt(Date.now())
  const all: { option: string; id: string; label: string | null }[] = [
    ...Object.entries(ringsOf(node)).flatMap(([option, ring]) => ring.organizations.map(({ id, label }) => ({ option, id, label }))),
    ...Object.entries(removed).map(([id, option]) => ({ option, id, label: null })),
  ]
  return all.flatMap((organization) => {
    const entry = nodes[node][organization.id]
    const before = Object.entries(entry?.spent ?? {}).reduce((sum, [month, usd]) => sum + (month < now ? usd : 0), 0)
    return entry && (before || entry.spent[now] || entry.unpriced[now]) ? [{ ...organization, spentUsd: entry.spent[now] ?? 0, usual: parts ? before / parts : 0, unpriced: entry.unpriced[now] ?? 0 }] : []
  })
}
/** Sets the monthly budget from this month on, or with `month` that month's own; null takes it away. Earlier months never change. */
export const setBudget = (node: NodeId, id: string, budget: OrganizationBudget | null, month?: string): 'BUDGET_INVALID' | 'STOP_AMOUNT_INVALID' | 'MONTH_ENDED' | null => {
  const now = thisMonth()
  if (month && month !== now) return 'MONTH_ENDED'
  if (budget && (!(budget.budgetUsd > 0) || budget.budgetUsd > BUDGET_MAX)) return 'BUDGET_INVALID'
  if (budget && (!(budget.stopWhenLeftUsd >= 0) || budget.stopWhenLeftUsd >= budget.budgetUsd)) return 'STOP_AMOUNT_INVALID'
  change((next) => {
    const entry = next.nodes[node][id] ?? EMPTY
    const { [now]: _before, ...otherMonths } = entry.own
    next.nodes[node][id] = month ? { ...entry, own: budget ? { ...otherMonths, [now]: budget } : otherMonths }
      : { ...entry, monthly: [...entry.monthly.filter((row) => row.fromMonth !== now), { fromMonth: now, budget }] }
  })
  return null
}
/** A model call the organization pays: what it cost is added; says what the call crossed. */
export const spendOn = (node: NodeId, id: string, cost: number): { crossedNear: boolean; reached: boolean } => {
  const before = organizationSpendOf(node, id).budget?.state, month = thisMonth()
  change((next) => { const entry = next.nodes[node][id] ?? EMPTY; next.nodes[node][id] = { ...entry, spent: { ...entry.spent, [month]: (entry.spent[month] ?? 0) + cost } } })
  const after = organizationSpendOf(node, id).budget?.state
  return { crossedNear: before === 'below' && after === 'near', reached: after === 'reached' }
}

/** The provider's own refusal of the organization, or null. */
export const refusalOf = (id: string | null | undefined): Refusal | null => { void spendRevision.value; return id ? world().refusals[id] ?? null : null }
/** The organization a node uses for a provider now; it can lack its key. */
export const organizationInUseOf = (node: NodeId, provider: string): { id: string; label: string; hasKey: boolean } | null => {
  void spendRevision.value
  const vault = loadWorld()
  const own = vault.nodes[node]
  const ring = (own.connection ? vault.nodes.mac : own).keyrings[provider]
  const id = own.connection?.organizationChoices[provider]?.id ?? ring?.inUse
  const organization = ring?.organizations.find((entry) => entry.id === id)
  return organization ? { id: organization.id, label: organization.label, hasKey: Boolean(organization.key) } : null
}
/** Called before the vault forgets it. */
export const removeOrganization = (id: string, provider: string) => change((next) => { next.removed[id] = provider })
/** Who paid a call, as it is known now: renamed, or removed since. An example names its organization by the label it began with. */
export const payerOf = (provider: string, label: string | null, known?: string): { id: string; label: string | null } => {
  void spendRevision.value
  const { named, removed } = world()
  const id = known ?? named[`${provider} ${label}`]
  if (!label || !id) return { id: id ?? `removed-${provider}`, label }
  return { id, label: removed[id] ? null : loadWorld().nodes.mac.keyrings[provider]?.organizations.find((entry) => entry.id === id)?.label ?? label }
}

/** The providers' names, as the pages write them. */
export const PROVIDERS: Record<string, string> = { ANTHROPIC: 'Anthropic', OPENAI: 'OpenAI', DEEPSEEK: 'DeepSeek', GEMINI_AI_STUDIO: 'Gemini', KIMI: 'Kimi' }
export const keyProviderName = (keyring: string): string | null => PROVIDERS[vaultOption(keyring) ?? ''] ?? null
