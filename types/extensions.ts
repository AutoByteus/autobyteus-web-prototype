/**
 * A node's extensions as its `extensions` query answers them (extension-contract.md §6; design-spec.md, Data
 * Contract): one item per extension offered on that node, plus every installed one.
 */
export type ExtensionCatalogStatus = 'verified' | 'unverified' | 'unreachable'
/** The node's network slot: the role a network extension (Tailscale, later others) provides. */
export const PRIVATE_NETWORK_ROLE = 'private-network'
export type ExtensionRole = typeof PRIVATE_NETWORK_ROLE
export type ExtensionState = 'notAvailableHere' | 'notInstalled' | 'installing' | 'updating' | 'installed' | 'failed'

export interface ExtensionItem {
  id: string
  name: string
  description: string
  /** Optional: `{ "<locale>": { name, description } }`; the card shows the app language's entry when there is one. */
  translations: Record<string, { name: string; description: string }> | null
  platforms: string[]
  /** The role this extension fills on a node, from its installed package, else its catalog entry; `null` for none. */
  provides: ExtensionRole | null
  state: ExtensionState
  catalogVersion: string | null
  /** own-vpn-736 (design): `container`: a node in Docker never sees the computer's VPN (Your VPN only). */
  notAvailableReason: 'platform' | 'newerAutoByteus' | 'container' | null
  progress: { message: string; percent: number | null } | null
  installedVersion: string | null
  enabled: boolean | null
  ready: boolean | null
  message: string | null
  starting: boolean
  update: 'available' | 'needsNewerAutoByteus' | 'none' | null
  failureMessage: string | null
  /**
   * windows-first-run-792 (design, proposed field): the extension comes with the app on this computer and cannot be turned
   * off or removed (the Computer Engine on Windows, where AutoByteus itself runs in it).
   */
  builtIn?: boolean
  /**
   * windows-first-run-792 (design, proposed field): a failed install that needs one step on this computer first names the
   * command for it (the Computer Engine on Linux without QEMU, autobyteus-800); the card shows it with Copy.
   */
  hostCommand?: string | null
}

export interface ExtensionList {
  catalog: ExtensionCatalogStatus
  /** The node's `<os>-<cpu>`. */
  platform: string
  extensions: ExtensionItem[]
}

/** The name and description the card shows in the app's language (contract §1, DEC-015). */
export const extensionTextOf = (item: Pick<ExtensionItem, 'name' | 'description' | 'translations'>, locale: string) => {
  const translated = item.translations?.[locale]
  return translated ? { ...translated, lang: locale } : { name: item.name, description: item.description, lang: 'en' }
}
