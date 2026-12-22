// vault-settings-baseline-refresh-779: while Settings → API Keys is open, the provider store runs the source's own code against
// the invented node of providerKeysWorld.mjs. The model pickers of every other screen keep the accepted catalog: the store's
// provider state is put aside when the page opens and back when it closes.
import { PROVIDER_KEYS_SEED_KEY, createProviderKeysWorld, isProviderKeysOperation, providerKeysAnswer, providerKeysDelayMs } from './providerKeysWorld.mjs'

const PAGE_COMPONENT = 'VaultManager' // vault-settings-779 (design): the page that takes the place of API Keys
const OWNED = ['providerCredentialSettings', 'hasFetchedProviderCredentialSettings', 'catalogByRuntimeKind', 'geminiSetup', 'qwenSetup'] as const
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
  const answer: any = structuredClone(providerKeysAnswer(name, variables, world))
  await new Promise<void>((done) => setTimeout(done, providerKeysDelayMs(name, world)))
  return answer?.__projectError ? { data: null, errors: [answer.__projectError] } : { data: answer }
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
