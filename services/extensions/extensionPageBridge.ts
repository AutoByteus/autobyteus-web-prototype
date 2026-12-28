/**
 * The AutoByteus side of an extension page's message bridge (extension-contract.md §5). The page runs in a sandboxed
 * frame with an opaque origin, so the bridge accepts a message only when its `event.source` is that frame's window and
 * replies to that window. `{ id, call, input }` becomes one action call; `{ resize: { height } }` (no id, no reply)
 * sets the frame's height, clamped to 48–2000 px; the app's language is sent once, as `{ locale }`, when the page loads.
 * `{ openUrl }` (no id, no reply; autobyteus-661) opens an `https:` link in the owner's browser, at most one per
 * extension every 3 seconds; the link is never logged.
 *
 * shared-file-system-834 (design, proposed additions to contract §5):
 * - with the language the page also learns whether this window is that computer's own: `{ locale, ownComputer }` (DC-005);
 * - `{ id, pickFolder: true }` opens this computer's folder window, only there; the answer is `{ path }`, null when closed (DC-005);
 * - `{ statusChanged: true }` (no id, no reply): the card reads the extension's status at once, not at its next turn (DC-008);
 * - a refused call also carries its `code`, so the page can say it in its own words (DC-009).
 *
 * autobyteus-vpn-945 (design, proposed additions to contract §5; no id, no reply):
 * - `{ openPage: 'phoneSetup' | 'manageNodes' }` opens that page of AutoByteus: these two only;
 * - `{ saveFile: { fileName, content } }` saves a small text file with the system's own save (a sandboxed frame cannot).
 *
 * phone-vpn-path-951 (design, proposed addition to contract §5): the first message can carry `open` beside the language, `{ panel: 'addPhone' }` or
 * `{ panel: 'newCode', device }`: the page opens its "Add a phone", or that device's "New code", at once, because the person pressed that button on another page of AutoByteus.
 */
export const EXTENSION_PAGE_MIN_HEIGHT = 48
export const EXTENSION_PAGE_MAX_HEIGHT = 2000
/** At most one link per extension in this window every this many milliseconds (contract §5 `openUrl`). */
export const EXTENSION_PAGE_OPEN_URL_INTERVAL_MS = 3_000
const lastOpenedAt = new Map<string, number>()

/** `https:` only: anything else (http, javascript, file, data, …) is refused. */
export const isOpenableExtensionPageUrl = (url: unknown): url is string => {
  if (typeof url !== 'string') return false
  try {
    return new URL(url).protocol === 'https:'
  } catch {
    return false
  }
}

export type ExtensionPageBridge = Readonly<{
  /** Call when the frame's document has loaded. */
  pageLoaded(locale: string): void
  dispose(): void
}>

export const connectExtensionPage = (input: Readonly<{
  /** The extension whose page this is: the `openUrl` limit is per extension. */
  extensionId: string
  frame: () => HTMLIFrameElement | null
  call: (action: string, actionInput: unknown) => Promise<unknown>
  resize: (height: number) => void
  /** Opens a checked link in the owner's browser (the desktop's main process, or a new browser tab). */
  openUrl: (url: string) => void
  /** shared-file-system-834: this window is the own window of the computer the node runs on. */
  ownComputer?: () => boolean
  pickFolder?: () => Promise<string | null>
  statusChanged?: () => void
  openPage?: (page: 'phoneSetup' | 'manageNodes') => void
  /** phone-vpn-path-951: what the page opens at once. */
  open?: () => { panel: 'addPhone' } | { panel: 'newCode', device: string } | null
  saveFile?: (fileName: string, content: string) => void
  now?: () => number
}>): ExtensionPageBridge => {
  const now = input.now ?? Date.now
  const onMessage = async (event: MessageEvent): Promise<void> => {
    const page = input.frame()?.contentWindow
    if (!page || event.source !== page) return
    const message = event.data as { id?: unknown; call?: unknown; input?: unknown; resize?: { height?: unknown }; openUrl?: unknown; pickFolder?: unknown; statusChanged?: unknown; openPage?: unknown; saveFile?: { fileName?: unknown; content?: unknown } } | null
    if (!message || typeof message !== 'object') return
    if (message.id === undefined && message.openUrl !== undefined) {
      if (!isOpenableExtensionPageUrl(message.openUrl)) {
        console.warn(`Extensions: refused a link for ${input.extensionId}: only https links open`)
        return
      }
      const last = lastOpenedAt.get(input.extensionId)
      if (last !== undefined && now() - last < EXTENSION_PAGE_OPEN_URL_INTERVAL_MS) {
        console.warn(`Extensions: ignored a link for ${input.extensionId}: one every 3 seconds`)
        return
      }
      lastOpenedAt.set(input.extensionId, now())
      input.openUrl(message.openUrl)
      return
    }
    if (message.id === undefined && message.statusChanged) { input.statusChanged?.(); return }
    if (message.id === undefined && (message.openPage === 'phoneSetup' || message.openPage === 'manageNodes')) { input.openPage?.(message.openPage); return }
    if (message.id === undefined && typeof message.saveFile?.fileName === 'string' && typeof message.saveFile.content === 'string') { input.saveFile?.(message.saveFile.fileName, message.saveFile.content); return }
    if (typeof message.id === 'string' && message.pickFolder) {
      const path = input.ownComputer?.() && input.pickFolder ? await input.pickFolder() : null
      page.postMessage({ id: message.id, ok: true, output: { path } }, '*')
      return
    }
    if (message.id === undefined && message.resize) {
      const height = Number(message.resize.height)
      if (Number.isFinite(height) && height > 0) {
        input.resize(Math.min(Math.max(Math.round(height), EXTENSION_PAGE_MIN_HEIGHT), EXTENSION_PAGE_MAX_HEIGHT))
      }
      return
    }
    if (typeof message.id !== 'string' || typeof message.call !== 'string') return
    try {
      const output = await input.call(message.call, message.input ?? null)
      page.postMessage({ id: message.id, ok: true, output: JSON.parse(JSON.stringify(output ?? null)) }, '*')
    } catch (cause) {
      page.postMessage({ id: message.id, ok: false, error: cause instanceof Error ? cause.message : String(cause), code: (cause as { code?: unknown } | null)?.code ?? null }, '*')
    }
  }
  window.addEventListener('message', onMessage)
  return Object.freeze({
    pageLoaded: (locale: string) => input.frame()?.contentWindow?.postMessage({ locale, ownComputer: input.ownComputer?.() ?? false, open: input.open?.() ?? null }, '*'),
    dispose: () => window.removeEventListener('message', onMessage),
  })
}
