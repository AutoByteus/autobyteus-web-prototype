// What the node says on Settings → Agent Runtimes about the key of a runtime that calls with one (`key`: DeepSeek Harness), answered from the
// simulated vault (vaultNode.ts), so the Key Vault page and the row agree. A relayed node uses no key of its own: `key` is null there.
import { vaultKeyInUse } from './vaultNode'

/** An `AgentRuntimes` answer with the key in use of DeepSeek Harness, or why there is none. */
export const withVaultRuntimeKey = (data: any): any => {
  if (!Array.isArray(data?.agentRuntimes)) return data
  const { relayed, label, problem } = vaultKeyInUse('DEEPSEEK')
  if (relayed) return data
  return { ...data, agentRuntimes: data.agentRuntimes.map((row: any) => (row.runtimeKind === 'deepseek_harness' ? { ...row, key: { label, problem } } : row)) }
}
