// token-area-687 (design): what the node does when an example run works on a Key Vault key: before the first call it looks at the key (the
// owner's budget, the provider's own refusal); each turn costs something, which the run's usage and the key's spend both show; and the
// call that crosses 80 % of what may be spent puts one notice into the conversation. Beneath the UI; nothing on a page triggers it.
import { boundNode, loadWorld } from '~/prototype/vault/vaultWorld'
import { useTokenUsageMeterStore } from '~/stores/tokenUsageMeterStore'
import type { TokenUsageUpdatedPayload } from '~/types/tokenUsageMeter'
import { vaultKeyringId } from '~/types/keyVault'
import { addCall } from './usageWorld'
import { keyInUseOf, keySpendOf, refusalOf, spendOn, thisMonth } from './spendWorld'
import type { KeySpend } from '~/types/usageFigures'
import type { Entry, Launch } from '~/prototype/turn-failure/turnFailureFixture'

const PROVIDER_OF = (launch: Launch): string | null => (launch.runtimeKind === 'deepseek_harness' ? 'DEEPSEEK' : launch.runtimeKind !== 'autobyteus' ? null
  : launch.model.startsWith('claude') ? 'ANTHROPIC' : launch.model.startsWith('gpt') ? 'OPENAI' : launch.model.startsWith('kimi') ? 'KIMI' : launch.model.startsWith('gemini') ? 'GEMINI_AI_STUDIO' : launch.model.startsWith('deepseek') ? 'DEEPSEEK' : null)
/** The vault the key comes from, when it is another node's. */
const vaultOf = () => { const { connection } = loadWorld().nodes[boundNode()]; return connection ? { name: connection.nodeName ?? '', address: connection.address } : null }
const isSpendRun = (runId: string) => /^(run|mx)-tk-/.test(runId)
const now = () => Date.now() / 1000

/** The month's budget, as a card or a notice says it. */
const budgetFacts = ({ budget, spentUsd, leftUsd }: KeySpend) => ({ month: thisMonth(), amountUsd: budget!.amountUsd, spentUsd, leftUsd: leftUsd!, stopWhenLeftUsd: budget!.stopWhenLeftUsd })
/** Why the run can't call its model now: the failed turn, or null. */
export const limitFailure = (runId: string, launch: Launch): Extract<Entry, { kind: 'failure' }> | null => {
  const provider = isSpendRun(runId) ? PROVIDER_OF(launch) : null
  const key = provider && keyInUseOf(boundNode(), provider)
  if (!provider || !key) return null
  const spend = keySpendOf(boundNode(), key.id)
  const base = { keyring: vaultKeyringId(provider), label: key.label, vault: vaultOf() }
  const keyProblem = spend.state === 'reached' ? { ...base, problem: 'BUDGET_REACHED' as const, budget: budgetFacts(spend) }
    : refusalOf(key.id) ? { ...base, problem: 'PROVIDER_LIMIT_REACHED' as const } : null
  return keyProblem && { kind: 'failure', turnId: `turn-tk-${Date.now()}`, code: 'PROVIDER_KEY_PROBLEM', message: '', errorKind: 'usage_limit', runtimeKind: launch.runtimeKind, model: launch.model, ts: now(), keyProblem }
}

/** A turn's calls: their tokens and cost go to the run and to the key. The notice, when one of them crossed 80 %. */
export const workOnKey = (runId: string, launch: Launch): Entry | null => {
  if (!isSpendRun(runId)) return null
  const provider = PROVIDER_OF(launch)
  const key = provider && keyInUseOf(boundNode(), provider)
  const local = launch.model.startsWith('qwen')
  const used = addCall(runId, {
    runtime: launch.runtimeKind, model: launch.model, calls: 9, tokens: { in: 110_000, hit: 1_350_000, ...(launch.model.startsWith('claude') ? { w5: 72_000 } : {}), out: 40_000, think: 11_000 },
    billing: local ? 'local' : key ? 'per_token' : launch.runtimeKind === 'claude_agent_sdk' || launch.runtimeKind === 'codex_app_server' ? 'subscription' : 'unknown',
    key: key ? { provider: provider!, label: key.label } : null,
  })
  const meter = useTokenUsageMeterStore()
  // Only a call of this session has a measured speed; without one the Token tab has no TPS card.
  meter.applyTokenUsageUpdated({ usage_event_id: `tk-${Date.now()}`, idempotency_key: `tk-${Date.now()}`, run_id: runId, model_identifier: launch.model, output_throughput: { method: 'generation', output_tokens: 4_480, duration_ms: 61_400 }, run_summary_after_event: null } as TokenUsageUpdatedPayload)
  void meter.fetchStandaloneRunSummary(runId).catch(() => undefined)
  if (!key || !used.cost) return null
  if (!spendOn(boundNode(), key.id, used.cost).crossedNear) return null
  return { kind: 'notice', senderId: 'system.budget_near', content: '', ts: now(), details: { kind: 'budget_near', keyring: vaultKeyringId(provider!), label: key.label, ...budgetFacts(keySpendOf(boundNode(), key.id)) } }
}
