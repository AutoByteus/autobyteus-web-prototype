// token-area-687 (design): which key of the simulated vault paid how much on each simulated node. Token Statistics and the rows of the Token tab
// read it, so they agree with each other and with the labels in the Key Vault. Kept in localStorage beside the simulated vault
// (prototype/vault/vaultWorld.ts). Every amount is invented.
//
// Starting state (hidden seed, localStorage `autobyteus.prototype.spend`; a new value starts again):
//   in_use (default)   a node in use for a while: several keys, subscriptions, a runtime that cannot tell, a local model, tokens without a price
//   nothing_spent      the day of the update: nothing was billed yet
//   three_keys         $40 on Anthropic "Company", $5 on Anthropic "Private", $12 on OpenAI "Default", all in this month, and one Codex run on a subscription
//   names_unreadable   as in_use, but the node with the Key Vault can't be reached: the keys have no names
//   subscriptions_only no key in the Key Vault; every run is on a subscription
import { reactive } from 'vue'
import { partsBeforeThisMonth } from './spendDays'
import { loadWorld, type NodeId } from '~/prototype/vault/vaultWorld'

const SEED_KEY = 'autobyteus.prototype.spend'
const STORE_KEY = 'autobyteus.prototype.spendWorld'
/** Raise it when the entries get other fields: a browser's older ones are then made anew. The later design of spend limits uses 7. */
const FORM = 100
export const SPEND_SEEDS = ['in_use', 'nothing_spent', 'three_keys', 'names_unreadable', 'subscriptions_only'] as const
export type SpendSeed = typeof SPEND_SEEDS[number]

/** `spent`: this month. `usual`: a whole month before it. `unpriced`: this month's tokens without a price. */
type Entry = { spent: number; usual: number; unpriced?: number }
interface SpendWorld { form: number; seed: string; vaultSeed: string; /** by node, then by key id */ nodes: Record<NodeId, Record<string, Entry>> }

const read = (key: string) => { try { return localStorage.getItem(key) } catch { return null } }
export const spendSeed = (): SpendSeed => {
  const value = read(SEED_KEY) as SpendSeed | null
  return value && SPEND_SEEDS.includes(value) ? value : 'in_use'
}

const utc = (year: number, month: number, day = 1) => new Date(Date.UTC(year, month, day)).toISOString()
/** The day of the simulated update: keys and billing are recorded since then. */
export const updateDay = (): string => {
  const now = new Date()
  return spendSeed() === 'nothing_spent' ? utc(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) : utc(now.getUTCFullYear(), now.getUTCMonth() - 2, 14)
}
/** This much since the update, evenly over the months. */
const total = (usd: number, unpriced?: number): Entry => {
  const months = 1 + partsBeforeThisMonth(updateDay())
  return { spent: usd / months, usual: usd / months, ...(unpriced ? { unpriced: unpriced / months } : {}) }
}
const thisMonth = (usd: number): Entry => ({ spent: usd, usual: 0 })

/** By provider and label (a key's id is made by the vault). */
const MAC: Record<string, () => Entry> = {
  'ANTHROPIC Company': () => total(412.6), 'ANTHROPIC Private': () => total(29.37), 'OPENAI Company': () => total(94.62), 'DEEPSEEK Company': () => total(490.37),
  'GEMINI_AI_STUDIO Default': () => total(14.18, 2_838_000), 'KIMI Default': () => total(74.77),
}
const THREE: Record<string, () => Entry> = { 'ANTHROPIC Company': () => thisMonth(40), 'ANTHROPIC Private': () => thisMonth(5), 'OPENAI Default': () => thisMonth(12) }

const ringsOf = (node: NodeId) => { const vault = loadWorld(); return (vault.nodes[node].connection ? vault.nodes.mac : vault.nodes[node]).keyrings }
const createWorld = (): SpendWorld => {
  const seed = spendSeed()
  const world: SpendWorld = { form: FORM, seed, vaultSeed: loadWorld().seed, nodes: { mac: {}, docker: {}, linux: {} } }
  if (seed === 'nothing_spent') return world
  for (const node of ['mac', 'docker', 'linux'] as const) {
    // A node connected to another one's vault uses that vault's keys; what it spends is its own.
    for (const [provider, ring] of Object.entries(ringsOf(node))) for (const key of ring.keys) {
      const name = `${provider} ${key.label}`
      const entry = seed === 'three_keys' ? THREE[name]?.() : MAC[name]?.() ?? (['ANTHROPIC', 'OPENAI', 'DEEPSEEK'].includes(provider) && ring.inUse === key.id ? total(21.05) : null)
      if (entry) world.nodes[node][key.id] = node === 'mac' ? entry : { spent: entry.spent * 0.07, usual: entry.usual * 0.07 }
    }
  }
  return world
}

const revision = reactive({ value: 0 })
let held: SpendWorld | null = null
const save = (next: SpendWorld): SpendWorld => { held = next; try { localStorage.setItem(STORE_KEY, JSON.stringify(next)) } catch { /* memory only */ } return next }
const world = (): SpendWorld => {
  try {
    const stored = JSON.parse(read(STORE_KEY) || 'null') as SpendWorld | null
    if (stored?.form === FORM && stored.seed === spendSeed() && stored.vaultSeed === loadWorld().seed) return stored
  } catch { /* start again */ }
  if (held && held.seed === spendSeed() && !read(STORE_KEY)) return held
  return save(createWorld())
}

/** What the node spent on every key this calendar month and in a usual month before it. For Token Statistics. */
export const monthSpendOf = (node: NodeId): { option: string; id: string; label: string; spentUsd: number; usual: number; unpriced: number }[] => {
  void revision.value
  const entries = world().nodes[node]
  return Object.entries(ringsOf(node)).flatMap(([option, ring]) => ring.keys.flatMap((key) => {
    const entry = entries[key.id]
    return entry ? [{ option, id: key.id, label: key.label, spentUsd: entry.spent, usual: entry.usual, unpriced: entry.unpriced ?? 0 }] : []
  }))
}
/** A model call on the key: what it cost is added. */
export const spendOn = (node: NodeId, keyId: string, cost: number): void => {
  const next = world()
  const entry = next.nodes[node][keyId] ?? { spent: 0, usual: 0 }
  next.nodes[node][keyId] = { ...entry, spent: entry.spent + cost }
  save(next); revision.value += 1
}
/** The key a node's provider has in use now. */
export const keyInUseOf = (node: NodeId, provider: string): { id: string; label: string } | null => {
  const own = loadWorld().nodes[node], ring = ringsOf(node)[provider]
  const id = own.connection?.choices[provider]?.id ?? ring?.inUse
  const key = ring?.keys.find((entry) => entry.id === id)
  return key ? { id: key.id, label: key.label } : null
}
export const keyIdOf = (node: NodeId, provider: string, label: string): string | null => loadWorld().nodes[node].keyrings[provider]?.keys.find((key) => key.label === label)?.id ?? null
