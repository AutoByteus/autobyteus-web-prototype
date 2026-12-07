import { defineStore } from 'pinia'
import { ref } from 'vue'
import { callExtensionAction } from '~/services/extensions/extensionActionClient'
import { deriveNodeEndpoints } from '~/utils/nodeEndpoints'
import { useWindowNodeContextStore } from '~/stores/windowNodeContextStore'

/**
 * own-vpn-736 (design): the "Your VPN" network provider (`private-network-own-vpn`, autobyteus-736 mode 1) as the Nodes page
 * uses it. The VPN app on this computer makes the network; this node only uses it: Use this network (accept the VPN's
 * range, no restart), Look on the VPN (ask every address of the range "who are you?"; only visible nodes answer), and the
 * switch from another provider. UI-reference state only: the store shape, action names and the switch endpoint are the
 * design's, not a production contract (the node's server and the provider decide them in 736's design).
 */
export const OWN_VPN_ID = 'private-network-own-vpn'

export type OwnVpnState = 'notInstalled' | 'off' | 'standby' | 'starting' | 'noVpn' | 'vpnOff' | 'found' | 'using'
export interface OwnVpnFacts { address: string; range: string; interface: string; searchable: boolean }
export interface OwnVpnStatus { state: OwnVpnState; ready: boolean; message: string; vpn: OwnVpnFacts | null; used: boolean; other?: string | null }
export interface FoundOnVpn { nodeId: string; name: string; address: string }
export interface SwitchPreview {
  from: string | null
  vpn: { connected: boolean; address: string; range: string } | null
  pairedOver: { nodeId: string; name: string }[]
}

export const useOwnVpnStore = defineStore('ownVpn', () => {
  const status = ref<OwnVpnStatus | null>(null)
  const found = ref<FoundOnVpn[]>([])
  const lookState = ref<'using' | 'tooLarge' | null>(null)
  const looking = ref(false)
  const using = ref(false)
  const error = ref('')
  /** The provider the switch dialog would switch this node to, while it is open. */
  const switchFor = ref<string | null>(null)

  const base = (): string => useWindowNodeContextStore().nodeBaseUrl
  const act = async <T>(action: string): Promise<T> => await callExtensionAction(base(), OWN_VPN_ID, action, { json: {} }) as T

  async function refresh(): Promise<void> {
    try {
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
      lookState.value = answer.state === 'tooLarge' ? 'tooLarge' : 'using'
    } catch {
      found.value = []
    } finally {
      looking.value = false
    }
  }
  /** "Use this network": the node accepts connections from the VPN's range at once (no restart). */
  async function useNetwork(): Promise<boolean> {
    using.value = true
    error.value = ''
    try {
      status.value = await act<OwnVpnStatus>('useNetwork')
      void look()
      return true
    } catch (cause) {
      error.value = cause instanceof Error ? cause.message : String(cause)
      return false
    } finally {
      using.value = false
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
  async function switchTo(id: string): Promise<{ ok: true } | { ok: false; message: string }> {
    try {
      const response = await fetch(providerSwitchUrl(), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ to: id }) })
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
