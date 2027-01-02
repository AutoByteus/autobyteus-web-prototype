// token-area-687 (design): what the node does when an example run works for a provider organization of the Key Vault: before the first call it looks at it (its
// key, the owner's budget, the provider's own refusal); each turn costs something, which the run's usage and the organization's spend both show; and the
// call that crosses 80 % of what may be spent puts one notice into the conversation. Beneath the UI; nothing on a page triggers it.
import { boundNode, loadWorld } from '~/prototype/vault/vaultWorld'
import { useTokenUsageMeterStore } from '~/stores/tokenUsageMeterStore'
import type { TokenUsageUpdatedPayload } from '~/types/tokenUsageMeter'
import { vaultKeyringId } from '~/types/keyVault'
import type { TurnKeyProblem } from '~/types/segments'
import { addCall } from './usageWorld'
import { organizationInUseOf, organizationSpendOf, payerOf, refusalOf, spendOn } from './spendWorld'
import type { Entry, Launch } from '~/prototype/turn-failure/turnFailureFixture'

const PROVIDER_OF = (launch: Launch): string | null => (launch.runtimeKind === 'deepseek_harness' ? 'DEEPSEEK' : launch.runtimeKind !== 'autobyteus' ? null
  : launch.model.startsWith('claude') ? 'ANTHROPIC' : launch.model.startsWith('gpt') ? 'OPENAI' : launch.model.startsWith('kimi') ? 'KIMI' : launch.model.startsWith('gemini') ? 'GEMINI_AI_STUDIO' : launch.model.startsWith('deepseek') ? 'DEEPSEEK' : null)
/** The vault the key comes from, when it is another node's. */
const vaultOf = () => { const { connection } = loadWorld().nodes[boundNode()]; return connection ? { name: connection.nodeName ?? '', address: connection.address } : null }
const isSpendRun = (runId: string) => /^(run|mx)-tk-/.test(runId)
const now = () => Date.now() / 1000

/**
 * A running run keeps the key it took, also when the key is removed or another organization is put in use, until it stops or is refused; then
 * it takes the one in use. A page that loads anew finds its runs stopped.
 */
const held = new Map<string, { provider: string; id: string; label: string; hasKey: true }>()
export const letGoOfKey = (runId: string) => { held.delete(runId) }
const payerFor = (runId: string, provider: string) => { const own = held.get(runId); return own?.provider === provider ? { ...own, label: payerOf(provider, own.label, own.id).label ?? own.label } : organizationInUseOf(boundNode(), provider) }

/** Why the run can't call its model now: the failed turn, or null. */
export const limitFailure = (runId: string, launch: Launch): Extract<Entry, { kind: 'failure' }> | null => {
  const provider = isSpendRun(runId) ? PROVIDER_OF(launch) : null
  if (!provider) return null
  const organization = payerFor(runId, provider)
  const base = { keyring: vaultKeyringId(provider), label: organization?.label ?? null, vault: vaultOf() }
  const refused = (keyProblem: TurnKeyProblem, errorKind: 'usage_limit' | null) => { letGoOfKey(runId); return { kind: 'failure' as const, turnId: `turn-tk-${Date.now()}`, code: 'PROVIDER_KEY_PROBLEM', message: '', errorKind, runtimeKind: launch.runtimeKind, model: launch.model, ts: now(), keyProblem } }
  if (!organization) return refused({ ...base, problem: 'NO_KEY_IN_USE' }, null)
  // It stays in use without a key: a run that takes one now is refused until there is one again.
  if (!organization.hasKey) return refused({ ...base, problem: 'KEY_REMOVED' }, null)
  const spend = organizationSpendOf(boundNode(), organization.id)
  if (spend.budget?.state === 'reached') return refused({ ...base, problem: 'BUDGET_REACHED', spend }, 'usage_limit')
  return refusalOf(organization.id) ? refused({ ...base, problem: 'PROVIDER_LIMIT_REACHED' }, 'usage_limit') : null
}

/** A turn's calls: their tokens and cost go to the run and to the organization. The notice, when one of them crossed 80 %. */
export const workPaidBy = (runId: string, launch: Launch): Entry | null => {
  if (!isSpendRun(runId)) return null
  const provider = PROVIDER_OF(launch)
  const payer = provider ? payerFor(runId, provider) : null
  const organization = payer?.hasKey ? payer : null
  if (organization) held.set(runId, { provider: provider!, id: organization.id, label: organization.label, hasKey: true })
  const local = launch.model.startsWith('qwen')
  const used = addCall(runId, {
    runtime: launch.runtimeKind, model: launch.model, calls: 9, tokens: { in: 110_000, hit: 1_350_000, ...(launch.model.startsWith('claude') ? { w5: 72_000 } : {}), out: 40_000, think: 11_000 },
    billing: local ? 'local' : organization ? 'per_token' : launch.runtimeKind === 'claude_agent_sdk' || launch.runtimeKind === 'codex_app_server' ? 'subscription' : 'unknown',
    organization: organization ? { provider: provider!, label: organization.label, id: organization.id } : null,
  })
  const meter = useTokenUsageMeterStore()
  // Only a call of this session has a measured speed; without one the Token tab has no TPS card.
  meter.applyTokenUsageUpdated({ usage_event_id: `tk-${Date.now()}`, idempotency_key: `tk-${Date.now()}`, run_id: runId, model_identifier: launch.model, output_throughput: { method: 'generation', output_tokens: 4_480, duration_ms: 61_400 }, run_summary_after_event: null } as TokenUsageUpdatedPayload)
  void meter.fetchStandaloneRunSummary(runId).catch(() => undefined)
  if (!organization || !used.cost) return null
  if (!spendOn(boundNode(), organization.id, used.cost).crossedNear) return null
  return { kind: 'notice', senderId: 'system.budget_near', content: '', ts: now(), details: { kind: 'budget_near', keyring: vaultKeyringId(provider!), label: organization.label, spend: organizationSpendOf(boundNode(), organization.id) } }
}
