import { defineStore } from 'pinia'
import { ref } from 'vue'
import { callExtensionAction } from '~/services/extensions/extensionActionClient'
import { deriveNodeEndpoints } from '~/utils/nodeEndpoints'
import { useWindowNodeContextStore } from '~/stores/windowNodeContextStore'
import { useExtensionsStore } from '~/stores/extensionsStore'
import { AB_VPN_ID } from '~/prototype/autobyteus-vpn/productName.mjs'

/**
 * own-vpn-736 (design): the "Your VPN" network provider (`private-network-own-vpn`, autobyteus-736 mode 1) as the Nodes page
 * uses it. The VPN app on this computer makes the network; this node only uses it: Use this network (accept the VPN's
 * range, no restart), Look on the VPN (ask every address of the range "who are you?"; only visible nodes answer), and the
 * switch from another provider. UI-reference state only: the store shape, action names and the switch endpoint are the
 * design's, not a production contract (the node's server and the provider decide them in 736's design).
 */
export const OWN_VPN_ID = 'private-network-own-vpn'
/** autobyteus-vpn-945 (design): our own VPN (autobyteus-945). The Nodes page treats its nodes as it treats those of Your VPN. */
export { AB_VPN_ID } from '~/prototype/autobyteus-vpn/productName.mjs'

export type OwnVpnState = 'notInstalled' | 'off' | 'standby' | 'starting' | 'noVpn' | 'vpnOff' | 'changed' | 'found' | 'using'
/** A VPN this computer is on. `range` is null when neither the interface's netmask nor the VPN's routes say it (Solution Designer C1). */
export interface OwnVpnFacts { address: string; range: string | null; interface: string; searchable: boolean }
/**
 * `offers`: the connected VPNs the owner can choose (found; several at once, C7; or a different one after the chosen VPN
 * went away, `changed`, C6). `previous`: the range this node used before (the choice is stored by range).
 */
export interface OwnVpnStatus { state: OwnVpnState; ready: boolean; message: string; vpn: OwnVpnFacts | null; used: boolean; offers: OwnVpnFacts[]; previous: string | null; alsoConnected?: OwnVpnFacts[]; other?: string | null }
export interface FoundOnVpn { nodeId: string; name: string; address: string }
export interface SwitchPreview {
  from: string | null
  /** `several`: how many VPNs are connected when none is chosen yet (the card offers them after the switch). */
  vpn: { connected: boolean; address: string | null; range: string | null; several: number; offers?: { address: string; range: string | null }[] } | null
  pairedOver: { nodeId: string; name: string }[]
  /** autobyteus-vpn-945: this node runs our VPN, which ends for these devices. */
  endsFor?: string[]
  runsVpn?: boolean
}

export const useOwnVpnStore = defineStore('ownVpn', () => {
  const status = ref<OwnVpnStatus | null>(null)
  const found = ref<FoundOnVpn[]>([])
  const lookState = ref<'using' | 'tooLarge' | 'rangeUnknown' | null>(null)
  const looking = ref(false)
  /** The VPN address being chosen with Use this network, while it runs. */
  const using = ref<string | null>(null)
  const error = ref('')
  /** The provider the switch dialog would switch this node to, while it is open. */
  const switchFor = ref<string | null>(null)

  const base = (): string => useWindowNodeContextStore().nodeBaseUrl
  const act = async <T>(action: string, input: Record<string, unknown> = {}): Promise<T> => await callExtensionAction(base(), onAbVpn() ? AB_VPN_ID : OWN_VPN_ID, action, { json: input }) as T
  /** autobyteus-vpn-945: the node's provider is our own VPN; its status tells whether the node is on it, and its address. */
  const onAbVpn = (): boolean => useExtensionsStore().networkExtension?.id === AB_VPN_ID

  async function refresh(): Promise<void> {
    try {
      if (onAbVpn()) {
        const s = await act<{ online?: boolean; ip: string | null }>('status')
        status.value = { state: s.online ? 'using' : 'off', ready: Boolean(s.online), message: '', vpn: s.ip ? { address: s.ip, range: null, interface: '', searchable: true } : null, used: Boolean(s.online), offers: [], previous: null }
        return
      }
      status.value = await act<OwnVpnStatus>('status')
    } catch {
      status.value = null
    }
  }
  /** Looks through the VPN's range for visible nodes (about 1.6 s for a /24). */
  async function look(): Promise<void> {
    if (status.value?.state !== 'using') { found.value = []; lookState.value = null; return }
    looking.value = true
    try {
      const answer = await act<{ state: string; nodes: FoundOnVpn[] }>('look')
      found.value = answer.nodes
      lookState.value = answer.state === 'tooLarge' || answer.state === 'rangeUnknown' ? answer.state : 'using'
    } catch {
      found.value = []
    } finally {
      looking.value = false
    }
  }
  /** "Use this network": the node accepts connections from the chosen VPN's range at once (no restart); stored by range. */
  async function useNetwork(address: string): Promise<boolean> {
    using.value = address
    error.value = ''
    try {
      status.value = await act<OwnVpnStatus>('useNetwork', { address })
      void look()
      return true
    } catch (cause) {
      error.value = cause instanceof Error ? cause.message : String(cause)
      return false
    } finally {
      using.value = null
    }
  }
  async function stopUsing(): Promise<void> {
    status.value = await act<OwnVpnStatus>('stopUsing')
    found.value = []
    lookState.value = null
  }

  const providerSwitchUrl = (): string => `${deriveNodeEndpoints(base()).rest}/private-network/provider-switch`
  async function switchPreview(): Promise<SwitchPreview | null> {
    try {
      const response = await fetch(providerSwitchUrl())
      return response.ok ? await response.json() as SwitchPreview : null
    } catch {
      return null
    }
  }
  /** Switches this node's provider in one step on the node; the window may lose a node it reaches over the old network. */
  async function switchTo(id: string, address: string | null = null): Promise<{ ok: true } | { ok: false; message: string }> {
    try {
      const response = await fetch(providerSwitchUrl(), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ to: id, address }) })
      const body = await response.json().catch(() => null) as { output?: OwnVpnStatus; message?: string } | null
      if (!response.ok) return { ok: false, message: body?.message ?? `The node answered HTTP ${response.status}.` }
      if (body?.output) status.value = body.output
      return { ok: true }
    } catch (cause) {
      return { ok: false, message: cause instanceof Error ? cause.message : String(cause) }
    }
  }

  return { status, found, lookState, looking, using, error, switchFor, refresh, look, useNetwork, stopUsing, switchPreview, switchTo }
})
