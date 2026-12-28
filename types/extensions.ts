/**
 * A node's extensions as its `extensions` query answers them (extension-contract.md §6; design-spec.md, Data
 * Contract): one item per extension offered on that node, plus every installed one.
 */
export type ExtensionCatalogStatus = 'verified' | 'unverified' | 'unreachable'
/** The node's network slot: the role a network extension (Tailscale, later others) provides. */
export const PRIVATE_NETWORK_ROLE = 'private-network'
/** autobyteus-770: the engine computers run in (the Computer Engine), a virtual machine on this computer. */
export type ExtensionRole = typeof PRIVATE_NETWORK_ROLE | 'computer-engine'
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
  /** autobyteus-736: `routed` for a network provider that uses this computer's own VPN (Your VPN); `null` otherwise. */
  networkKind: 'routed' | null
  state: ExtensionState
  catalogVersion: string | null
  /** `container`: a node in Docker cannot use it (autobyteus-736 Your VPN; autobyteus-770 the Computer Engine). */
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
   * windows-first-run-792 (design, proposed field): a failed install that needs one step on this computer first names the
   * command for it (the Computer Engine on Linux without QEMU, autobyteus-800); the card shows it with Copy.
   */
  hostCommand?: string | null
  /**
   * shared-file-system-834 (design, proposed fields): `statusTranslations` is the status line in other languages, from the
   * extension, as `translations` is for its name (DC-006). `turnOffWarning` is what turning it off stops now; the switch asks
   * first when there is one (DC-007).
   */
  turnOffWarning?: string | null
  statusTranslations?: Record<string, { message: string; turnOffWarning: string | null; removeWarning?: string | null }> | null
  /**
   * autobyteus-vpn-945 (design, proposed fields): `removeWarning` is what Remove ends, in the extension's own words;
   * `needsSetup` says it is not set up yet: nothing is wrong, so the card looks neutral ("Not set up"), for every network provider.
   */
  removeWarning?: string | null
  needsSetup?: boolean
}

export interface ExtensionList {
  catalog: ExtensionCatalogStatus
  /** The node's `<os>-<cpu>`. */
  platform: string
  extensions: ExtensionItem[]
}

/** The status line and the warning in the app's language; English when the extension has no text in it. */
export const extensionStatusOf = (item: ExtensionItem, locale: string) => {
  const translated = item.statusTranslations?.[locale]
  return translated ? { ...translated, lang: locale } : { message: item.message, turnOffWarning: item.turnOffWarning ?? null, removeWarning: item.removeWarning ?? null, lang: 'en' }
}

/** The name and description the card shows in the app's language (contract §1, DEC-015). */
export const extensionTextOf = (item: Pick<ExtensionItem, 'name' | 'description' | 'translations'>, locale: string) => {
  const translated = item.translations?.[locale]
  return translated ? { ...translated, lang: locale } : { name: item.name, description: item.description, lang: 'en' }
}
