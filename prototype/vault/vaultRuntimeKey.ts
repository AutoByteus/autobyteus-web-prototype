// What the node says on Settings → Agent Runtimes about the key of a runtime that calls with one (`key`: DeepSeek Harness), answered from the
// simulated vault (vaultWorld.ts), so the Key Vault page and the row agree. A relayed node uses no key of its own: `key` is null there.
import { useVault } from '~/composables/settings/useVault'

const PROBLEM_OF_STATE = { UNREACHABLE: 'VAULT_NOT_REACHABLE', WRONG_NODE: 'VAULT_NOT_REACHABLE', REFUSED: 'ACCESS_KEY_REFUSED', SHARING_OFF: 'SHARING_OFF' } as const

/** An `AgentRuntimes` answer with the key in use of DeepSeek Harness, or why there is none. */
export const withVaultRuntimeKey = (data: any): any => {
  const vault = useVault()
  if (!Array.isArray(data?.agentRuntimes) || vault.node.value.relayed) return data
  const label = vault.keyInUse('DEEPSEEK')?.label ?? null
  const problem = label ? null : {
    problem: vault.view('DEEPSEEK').unknown ? PROBLEM_OF_STATE[vault.problem.value ?? 'UNREACHABLE'] : 'NO_KEY_IN_USE',
    keyring: 'provider.deepseek.api-key', label: null, vaultName: vault.vaultName.value, vaultAddress: vault.connection.value?.address ?? null,
  }
  return { ...data, agentRuntimes: data.agentRuntimes.map((row: any) => (row.runtimeKind === 'deepseek_harness' ? { ...row, key: { label, problem } } : row)) }
}
