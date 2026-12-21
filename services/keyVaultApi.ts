// agent-runtimes-baseline-refresh-498 (design): the node's vault read that Settings → Agent Runtimes makes (the label of the DeepSeek key in use). The
// source's client reaches the node's REST address; here the simulated vault answers (prototype/vault/vaultRuntimeAuth.ts). The Key Vault page itself
// reads the same vault directly (composables/settings/useVault.ts).
import { vaultPageForRuntimes } from '~/prototype/vault/vaultRuntimeAuth'
import type { KeyVaultView } from '~/types/keyVault'

export function keyVaultApi() {
  return {
    read: async (): Promise<KeyVaultView> => vaultPageForRuntimes() as KeyVaultView,
  }
}
