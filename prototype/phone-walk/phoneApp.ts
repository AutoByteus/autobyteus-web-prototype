// phone-vpn-path-951 (design): what the AutoByteus app on the phone can know. With the phone stand-in (/review-951) the answers follow what
// the person did on that phone; without it they come from the starting states: `autobyteus.prototype.phoneVpn` (`found`, `late`: on the
// VPN; anything else: not on it) and `autobyteus.prototype.scannedCode` = `wireguard`. Simulation only.

import { connectPhone, phoneOf, serverName } from '~/prototype/autobyteus-vpn/autobyteusVpnWorld.mjs'
import type { NodeWay } from '~/prototype/phone-pairing/phonePairingFixture'
import { codeOnScreen, onOurVpn, phoneAccessNow, readPhone } from './phoneWalkWorld.mjs'

const seed = (key: string): string => localStorage.getItem(`autobyteus.prototype.${key}`) || ''
export const walking = (): boolean => Boolean(readPhone())
/** App 1.5.20: it looks for no computer and knows no other code. */
export const isOld = (): boolean => readPhone()?.app === '1.5.20'
export const onVpn = (): boolean => (walking() ? onOurVpn() : ['found', 'late'].includes(seed('phoneVpn')))
export const tailscaleOn = (): boolean => readPhone()?.vpn === 'tailscale'
export const hasWireGuard = (): boolean => (walking() ? Boolean(readPhone().installed.wireguard) : seed('wireguardApp') !== 'missing')
const deviceNow = () => { const tunnel = readPhone()?.tunnels.find((x: { on: boolean }) => x.on); return tunnel ? phoneOf(tunnel.device) : null }
/** The computer that has just added this phone, asked over the VPN: its name, or nothing. */
export const offers = (): string => {
  if (!walking()) return seed('phoneVpn') === 'found' ? 'Home Mac' : ''
  const device = deviceNow()
  return device?.state === 'connected' && !device.paired && phoneAccessNow() !== 'off' ? serverName() : ''
}
export const connected = (): void => { const device = deviceNow(); if (device?.state === 'connected') connectPhone(device.id) }
/** Does the address of this kind answer this phone now? */
export const reaches = (way?: NodeWay): boolean => (way === 'vpn' ? deviceNow()?.state === 'connected' : way === 'tailscale' ? tailscaleOn() : true)
export const scannedSeed = (): string => seed('scannedCode')
type Seen = { kind: 'wireguard' } | { kind: 'autobyteus'; node: string; way: NodeWay }
export const codeInView = (): Seen | null => {
  if (!walking()) return { kind: 'wireguard' }
  const code = codeOnScreen()
  if (!code) return null
  return code.kind === 'wireguard' ? { kind: 'wireguard' } : { kind: 'autobyteus', node: code.node, way: ({ vpn: 'vpn', tailscale: 'tailscale', local_network: 'lan' } as Record<string, NodeWay>)[code.way] ?? 'other' }
}
/** Another app comes to the front (or its page in the app store, when it is not on the phone). */
export const leaveFor = (app: 'wireguard' | 'tailscale'): void => { if (window.parent !== window) window.parent.postMessage({ openApp: app }, window.location.origin) }
