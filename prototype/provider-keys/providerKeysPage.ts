// vault-settings-baseline-refresh-779: while Settings → Key Vault is open, the provider store runs the source's own code against
// the invented node of providerKeysWorld.mjs. The model pickers of every other screen keep the accepted catalog: the store's
// provider state is put aside when the page opens and back when it closes.
import { vaultGraphqlAnswer } from '~/prototype/vault/vaultNode'
import { PROVIDER_KEYS_SEED_KEY, createProviderKeysWorld, isProviderKeysOperation, providerKeysAnswer, providerKeysDelayMs } from './providerKeysWorld.mjs'

const PAGE_COMPONENT = 'VaultManager'
const OWNED = ['providerCredentialSettings', 'hasFetchedProviderCredentialSettings', 'catalogByRuntimeKind', 'geminiSetup'] as const
let world: ReturnType<typeof createProviderKeysWorld> | null = null
let open = false
let outside: Record<string, unknown> | null = null
let page: Record<string, unknown> | null = null

const seed = (): string => {
  try {
    const scenario = localStorage.getItem('autobyteus.prototype.scenario')
    return localStorage.getItem(PROVIDER_KEYS_SEED_KEY) || (scenario === 'empty' ? 'none' : scenario === 'error' ? 'load_fails' : 'populated')
  } catch { return 'populated' }
}
const take = (store: any) => Object.fromEntries(OWNED.map((key) => [key, store.$state[key]]))

export const providerKeysPageOpen = (): boolean => open
export const answersProviderKeys = (name: string): boolean => open && isProviderKeysOperation(name)
export const answerProviderKeys = async (name: string, variables: Record<string, unknown>) => {
  world ??= createProviderKeysWorld(seed())
  // The active Gemini mode and web-search service belong to the node of the simulated vault.
  const answer: any = structuredClone(vaultGraphqlAnswer(name, variables) ?? providerKeysAnswer(name, variables, world))
  await new Promise<void>((done) => setTimeout(done, providerKeysDelayMs(name, world)))
  // As the source's client does: an answer with errors rejects, and the error carries the node's code.
  if (answer?.__projectError) throw Object.assign(new Error(answer.__projectError.message), { graphQLErrors: [answer.__projectError] })
  return { data: answer }
}

/** Follows the page's component (its own code is the source's, unchanged). */
export const installProviderKeysPage = (vueApp: any, providerStore: () => any): void => {
  vueApp.mixin({
    beforeMount(this: any) {
      if (this.$options.__name !== PAGE_COMPONENT) return
      const store = providerStore()
      outside = take(store)
      open = true
      store.resetCatalogState()
      store.$patch((state: any) => Object.assign(state, page ?? { providerCredentialSettings: [], hasFetchedProviderCredentialSettings: false }))
    },
    unmounted(this: any) {
      if (this.$options.__name !== PAGE_COMPONENT) return
      const store = providerStore()
      page = take(store)
      open = false
      store.resetCatalogState()
      store.$patch((state: any) => Object.assign(state, outside))
    },
  })
}
