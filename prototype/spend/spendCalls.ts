// token-area-687 (design): a turn of an example run costs something, which the run's usage and Token Statistics both show. Beneath the UI;
// nothing on a page triggers it.
import { boundNode } from '~/prototype/vault/vaultWorld'
import { useTokenUsageMeterStore } from '~/stores/tokenUsageMeterStore'
import type { TokenUsageUpdatedPayload } from '~/types/tokenUsageMeter'
import { addCall } from './usageWorld'
import { keyInUseOf, spendOn } from './spendWorld'
import type { Launch } from '~/prototype/turn-failure/turnFailureFixture'

const PROVIDER_OF = (launch: Launch): string | null => (launch.runtimeKind === 'deepseek_harness' ? 'DEEPSEEK' : launch.runtimeKind !== 'autobyteus' ? null
  : launch.model.startsWith('claude') ? 'ANTHROPIC' : launch.model.startsWith('gpt') ? 'OPENAI' : launch.model.startsWith('kimi') ? 'KIMI' : launch.model.startsWith('gemini') ? 'GEMINI_AI_STUDIO' : launch.model.startsWith('deepseek') ? 'DEEPSEEK' : null)

/** A turn's calls: their tokens and cost go to the run and to the key that paid. */
export const recordTurn = (runId: string, launch: Launch): void => {
  if (!/^run-tk-/.test(runId)) return
  const provider = PROVIDER_OF(launch)
  const key = provider && keyInUseOf(boundNode(), provider)
  const used = addCall(runId, {
    runtime: launch.runtimeKind, model: launch.model, calls: 9, tokens: { in: 110_000, hit: 1_350_000, ...(launch.model.startsWith('claude') ? { w5: 72_000 } : {}), out: 40_000, think: 11_000 },
    billing: launch.model.startsWith('qwen') ? 'local' : key ? 'per_token' : ['claude_agent_sdk', 'codex_app_server'].includes(launch.runtimeKind) ? 'subscription' : 'unknown',
    key: key ? { provider: provider!, label: key.label } : null,
  })
  const meter = useTokenUsageMeterStore()
  // Only a call of this session has a measured speed; without one the Token tab has no TPS card.
  meter.applyTokenUsageUpdated({ usage_event_id: `tk-${Date.now()}`, idempotency_key: `tk-${Date.now()}`, run_id: runId, model_identifier: launch.model, output_throughput: { method: 'generation', output_tokens: 4_480, duration_ms: 61_400 }, run_summary_after_event: null } as TokenUsageUpdatedPayload)
  void meter.fetchStandaloneRunSummary(runId).catch(() => undefined)
  if (key && used.cost) spendOn(boundNode(), key.id, used.cost)
}
