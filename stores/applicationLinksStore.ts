// application-link-confirmation-749 (design): links from an entered application (REQ-006, REQ-007).
//
// UI reference simulation, not a production design. In the product the application page's SDK passes a link click to
// AutoByteus, which checks it (REQ-004: a recent click, the application on screen with nothing of AutoByteus open over
// it, http/https, never AutoByteus's own address, one per click) and then asks in its own box, or opens it at once when
// the user chose "Don't ask again" for that application. The choice is kept on the node per application; here it is kept
// in localStorage (`autobyteus.prototype.linkTrust`). Opening is `window.open` in a new tab for both contexts: in the
// desktop app the product opens the default browser instead.
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useApplicationRunsStore } from '~/stores/applicationRunsStore'

const TRUST_KEY = 'autobyteus.prototype.linkTrust'
/** Applications built with the Application SDK that passes links to AutoByteus (illustrative: Signal Desk). */
const LINK_CAPABLE = new Set(['signal-desk'])

const readTrust = (): Record<string, true> => {
  try {
    const raw = typeof localStorage === 'undefined' ? null : localStorage.getItem(TRUST_KEY)
    return raw ? JSON.parse(raw) as Record<string, true> : {}
  } catch {
    return {}
  }
}

export interface PendingLink {
  applicationId: string
  url: string
}

export const useApplicationLinksStore = defineStore('applicationLinks', () => {
  /** Applications whose links open without asking ("Don't ask again"). Absent: ask (the default). */
  const trusted = ref<Record<string, true>>(readTrust())
  const pending = ref<PendingLink | null>(null)

  const persist = (): void => { localStorage.setItem(TRUST_KEY, JSON.stringify(trusted.value)) }
  const canOpenLinks = (id: string): boolean => LINK_CAPABLE.has(id)
  const asksBeforeOpening = (id: string): boolean => !trusted.value[id]
  const setAskBeforeOpening = (id: string, ask: boolean): void => {
    const next = { ...trusted.value }
    if (ask) delete next[id]
    else next[id] = true
    trusted.value = next
    persist()
  }

  const openInBrowser = (url: string): void => { window.open(url, '_blank', 'noopener,noreferrer') }

  /** A link request from an application page. Refused unless it comes from the application on screen with nothing open over it. */
  const request = (applicationId: string, url: string, somethingOpen: boolean): void => {
    const runs = useApplicationRunsStore()
    if (pending.value || somethingOpen) return
    if (runs.frontId !== applicationId || runs.statusOf(applicationId) !== 'running') return
    if (runs.sidePanel || runs.stopAskId) return
    let parsed: URL
    try { parsed = new URL(url) } catch { return }
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return
    if (parsed.origin === window.location.origin) return
    if (asksBeforeOpening(applicationId)) pending.value = { applicationId, url: parsed.href }
    else openInBrowser(parsed.href)
  }

  const confirm = (dontAskAgain: boolean): void => {
    const link = pending.value
    if (!link) return
    if (dontAskAgain) setAskBeforeOpening(link.applicationId, false)
    pending.value = null
    openInBrowser(link.url)
  }
  const cancel = (): void => { pending.value = null }

  return { trusted, pending, canOpenLinks, asksBeforeOpening, setAskBeforeOpening, request, confirm, cancel }
})
