// The simulated node's Model Routing settings (moved out of utils/apolloClient.ts by token-area-687): the settings page changes them, and a
// turn stopped at a usage limit follows them. The switch and Auto-approve are kept in this browser, so a reload or another window (the
// phone app) finds them as they were left; `localStorage.clear()` or another seed begins again.
import { createRoutingStore, seedNameOf } from '~/prototype/model-routing/modelRoutingWorld.mjs'

const KEPT_KEY = 'autobyteus.prototype.modelRoutingSettings'
type Kept = { seed: string; switchOn: boolean; autoApprove: boolean }
const read = (key: string): string | null => { try { return localStorage.getItem(key) } catch { return null } }
const kept = (): Kept | null => { try { return JSON.parse(read(KEPT_KEY) ?? 'null') } catch { return null } }

let store: ReturnType<typeof createRoutingStore> | null = null
export const routingStoreNow = () => {
  const scenario = read('autobyteus.prototype.scenario') || 'populated'
  const peer = read('autobyteus.prototype.context') === 'electron_external'
  const seed = read('autobyteus.prototype.modelRouting') || (peer ? 'peer' : seedNameOf(null, scenario))
  if (!store || store.seedName !== seed) store = createRoutingStore(seedNameOf(seed, scenario))
  const settings = kept()
  if (settings?.seed === store.seedName) { store.switchOn = settings.switchOn; store.autoApprove = settings.autoApprove }
  return store
}

/** What the node does at a usage limit: nothing; suggest a model on the card; or switch by itself. */
export const usageLimitAction = (): 'off' | 'propose' | 'switch' => {
  const { switchOn, launch, autoApprove } = routingStoreNow()
  return !switchOn || !launch ? 'off' : autoApprove ? 'switch' : 'propose'
}

const listeners = new Set<() => void>()
/** After a change here or in another window of this browser. */
export const onRoutingSettingsChanged = (listener: () => void): void => { listeners.add(listener) }
export const keepRoutingSettings = (): void => {
  if (!store) return
  const next = JSON.stringify({ seed: store.seedName, switchOn: store.switchOn, autoApprove: store.autoApprove })
  if (next === read(KEPT_KEY)) return
  try { localStorage.setItem(KEPT_KEY, next) } catch { /* the page keeps them in memory */ }
  listeners.forEach((listener) => listener())
}
if (typeof window !== 'undefined') window.addEventListener('storage', (event) => { if (event.key === KEPT_KEY) listeners.forEach((listener) => listener()) })
