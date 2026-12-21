// agent-runtimes-baseline-refresh-498 (design): what the node says on Settings → Agent Runtimes about "Sign-in or API key" and about the DeepSeek key,
// answered from the simulated vault (vaultWorld.ts), so the Key Vault page and the runtime rows agree. The page itself is the source's: it asks the node
// (`auth` on each runtime, a vault read, a server setting) and these functions are the node.
import { useVault } from '~/composables/settings/useVault'
import { vaultKeyringId } from '~/types/keyVault'
import { RUNTIME_AUTH, runtimeOfAuthSetting, withRuntimeAuth } from '~/prototype/source-observation/node-settings-fixtures.mjs'
import { loadWorld } from '~/prototype/vault/vaultWorld'

const OPTION_OF_KEYRING: Record<string, string> = {
  'provider.anthropic.api-key': 'ANTHROPIC', 'provider.openai.api-key': 'OPENAI', 'provider.grok.api-key': 'GROK', 'provider.google.ai-studio.api-key': 'GEMINI_AI_STUDIO',
}
const PROBLEM_OF_STATE = { UNREACHABLE: 'VAULT_NOT_REACHABLE', REFUSED: 'ACCESS_KEY_REFUSED', SHARING_OFF: 'SHARING_OFF' } as const

/** The runtimes of an `AgentRuntimes` answer, each with its choice and the key in use. */
export const withVaultRuntimeAuth = <T>(data: T): T => {
  const vault = useVault()
  return withRuntimeAuth(data, (kind: string) => {
    const known = (RUNTIME_AUTH as Record<string, { keyring: string }>)[kind]!
    const option = OPTION_OF_KEYRING[known.keyring]!
    const ring = vault.view(option)
    const problem = ring.unknown ? PROBLEM_OF_STATE[vault.problem.value ?? 'UNREACHABLE'] : null
    return {
      relayed: Boolean(vault.node.value.relayed),
      choice: vault.node.value.auth[kind] ?? 'sign-in',
      keyLabel: vault.keyInUse(option)?.label ?? null,
      keyProblem: problem ? { problem, vaultName: vault.vaultName.value, vaultAddress: vault.connection.value?.address ?? null } : null,
    }
  }) as T
}

/** A change of one of the four "Sign-in or API key" settings goes to the node's vault state; false when the node refuses to save it. */
export const saveRuntimeAuthSetting = async (variables: { key?: string; value?: string }): Promise<boolean> => {
  const kind = runtimeOfAuthSetting(variables.key)
  const value = String(variables.value ?? '').trim().toLowerCase()
  if (!kind || (value !== 'sign-in' && value !== 'api-key')) return true
  // The node takes a moment, so that "Saving…" shows (runtime-account-choice-888).
  await new Promise((resolve) => setTimeout(resolve, 600))
  if (loadWorld().seed === 'save_fails') return false
  return useVault().setAuth(kind, value)
}

/** `GET /vault` as far as the Agent Runtimes page reads it: the DeepSeek keyring and the key this node uses. */
export const vaultPageForRuntimes = () => {
  const vault = useVault()
  const ring = vault.view('DEEPSEEK')
  return {
    vault: { kind: 'own', state: 'READY' },
    keyrings: [{ id: vaultKeyringId('DEEPSEEK'), inUse: ring.inUse, keys: ring.keys, choice: null }],
    showTestKeys: false,
  }
}
