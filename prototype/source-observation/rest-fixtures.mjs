// The node's REST answers that the source screens read through its axios service (`/rest/...`): the Phone Setup tab (the source's
// Phones panel since extensions-nodes-baseline-refresh-516: phone access, the node's network report, the allowed local network, a
// pairing code, connected phones). One small in-memory state per caller (`state.restState`, reset with the scenario and the phone
// state), shared by the observation node (mock-node.mjs) and the baseline (plugins/00 axios adapter), so both show the same scripted
// outcome. The network facts come from the simulated network of nodes (prototype/nodes/network-world.mjs). Every value is invented;
// nothing is paired or stored.

import { NODE_IDS, tailscaleServeOf } from '../nodes/network-world.mjs'
// autobyteus-vpn-945 (design): a phone that pairs over our VPN.
import { pairedPhones, phonePaired, phoneRevoked, takeJoinedPhones, takeRevoked } from '../autobyteus-vpn/autobyteusVpnWorld.mjs'

import { neverScans, phoneAccessNow, readPhone, sayPhoneAccess } from '../phone-walk/phoneWalkWorld.mjs'
const MINUTE = 60_000
const PHONE_NAMES = ['Pixel 6', 'Phone', 'Galaxy S21', 'Phone', 'Moto G', 'Phone', 'Pixel 7a', 'Phone']
const WAYS = ['tailscale', 'local_network', 'tailscale', 'vpn', 'tailscale', 'local_network']

const restStateOf = (state) => {
  if (state.restState) return state.restState
  const phone = state.phonePairing || 'tailscale'
  const now = Date.now()
  const iso = (offsetMs) => new Date(now + offsetMs).toISOString()
  const device = (id, name, extra = {}) => ({ deviceId: id, displayName: name, clientFacingBaseUrl: 'http://192.168.2.10:29695', connectionWay: null, createdAt: iso(-30 * 24 * 60 * MINUTE), lastSeenAt: null, revokedAt: null, ...extra })
  // phone-vpn-path-951 (design): `vpn_first` is a node as installed (Phone access off, no phone); `vpn_old_phone` has a phone paired through Tailscale.
  const none = ['no_phones', 'vpn_phone', 'vpn_first', 'vpn_old_phone', 'vpn_mixed'].includes(phone)
  state.restState = {
    phoneAccessEnabled: phoneAccessNow() ? phoneAccessNow() === 'on' : !['access_off', 'vpn_first'].includes(phone),
    updatedAt: iso(-24 * 60 * MINUTE),
    sessions: 0,
    active: phone === 'vpn_mixed' ? ['Pixel 8', 'Galaxy S24'].map((name) => ({ ...device945(name), displayName: name, lastSeenAt: iso(-3 * 60 * MINUTE) })) : phone === 'vpn_phone' ? [{ ...device945(0), lastSeenAt: iso(-2 * 60 * MINUTE) }] : phone === 'vpn_old_phone' ? [device('device-old', 'Pixel 9', { connectionWay: 'tailscale', lastSeenAt: iso(-3 * 60 * MINUTE) })] : none ? [] : [
      device('device-pixel-8', 'Pixel 8', { connectionWay: 'tailscale', lastSeenAt: iso(-2 * MINUTE) }),
      device('device-galaxy-tab', 'Galaxy Tab', { connectionWay: 'local_network', lastSeenAt: iso(-26 * 60 * MINUTE) }),
      device('device-new-phone', 'Phone', { connectionWay: 'tailscale', lastSeenAt: null }),
    ],
    // a long history (the list scrolls inside its fold); some phones paired before the way was recorded
    revoked: none ? [] : Array.from({ length: 31 }, (_, index) => device(`device-revoked-${index}`, PHONE_NAMES[index % PHONE_NAMES.length], {
      connectionWay: index % 7 === 6 ? null : WAYS[index % WAYS.length],
      revokedAt: iso(-(index + 1) * 26 * 60 * MINUTE),
    })),
  }
  // `vpn_mixed`: the phones of `phones_mixed`. After a reload the phones of the stand-in are still connected.
  if (readPhone()) { takeJoinedPhones(); const has = new Set(state.restState.active.filter((d) => d.connectionWay === 'vpn').map((d) => d.displayName)); for (const name of pairedPhones()) if (!has.has(name)) state.restState.active.unshift({ ...device945(name), displayName: name }) }
  sayPhoneAccess(state.restState.phoneAccessEnabled)
  return state.restState
}

const device945 = (n) => ({ deviceId: `device-vpn-${n}`, displayName: 'Pixel 9', clientFacingBaseUrl: 'http://10.94.0.1:29695', connectionWay: 'vpn', createdAt: new Date().toISOString(), lastSeenAt: new Date().toISOString(), revokedAt: null })

const base64Url = (text) => {
  const bytes = new TextEncoder().encode(text)
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

/**
 * `{ status, json }` for a REST request this file answers, or `null`. `pathname` has no `/rest` prefix. `world` is the caller's
 * simulated network of nodes; this node is its bound node.
 */
export const restFixture = (method, pathname, body, state, world) => {
  // extensions-nodes-baseline-refresh-736: this node's extensions (pages, actions) and its owner's access codes and credentials.
  const own = world?.privateNetwork?.rest(world.boundNodeId, method, pathname, body)
  if (own) return own
  const rest = restStateOf(state)
  const settings = () => ({ settings: { phoneAccessEnabled: rest.phoneAccessEnabled, updatedAt: rest.updatedAt, updatedBy: 'loopback-desktop' } })
  if (pathname === '/remote-access/settings') {
    if (method === 'PUT') { rest.phoneAccessEnabled = Boolean(body?.phoneAccessEnabled); rest.updatedAt = new Date().toISOString(); sayPhoneAccess(rest.phoneAccessEnabled) }
    return { status: 200, json: settings() }
  }
  if (pathname === '/remote-access/status' && world) {
    return { status: 200, json: { phoneAccessEnabled: rest.phoneAccessEnabled, pairingAvailable: rest.phoneAccessEnabled, nodeId: world.boundNodeId } }
  }
  if (pathname === '/remote-access/network' && world) {
    const network = world.networkOf(world.boundNodeId)
    // autobyteus-vpn-945 (design, REQ-010): the node also reports its address on the VPN its provider runs, which is no interface.
    const address = world.privateNetwork.abVpnAddress(world.boundNodeId)
    return { status: 200, json: { network: address ? { ...network, vpnAddresses: [address] } : network } }
  }
  // phone-setup-baseline-refresh-792 (D-3): this computer's Tailscale Serve configuration, read by the desktop's own node only.
  if (pathname === '/remote-access/network/tailscale-serve' && world) {
    if (world.boundNodeId !== NODE_IDS.E) return { status: 404, json: { message: 'Not found' } }
    return { status: 200, json: { tailscaleServe: tailscaleServeOf(world.phone) } }
  }
  const allow = pathname.match(/^\/remote-access\/network\/local-networks\/([^/]+)$/)
  if (allow && method === 'PUT' && world) {
    const networkId = decodeURIComponent(allow[1])
    world.setNetworkAllowed(world.boundNodeId, networkId, body?.allowed)
    return { status: 200, json: { networkId, allowed: Boolean(body?.allowed) } }
  }
  if (pathname === '/remote-access/devices' && method === 'DELETE') {
    const at = new Date().toISOString()
    rest.revoked = [...rest.active.map(item => ({ ...item, revokedAt: at })), ...rest.revoked]
    rest.active = []
    return { status: 200, json: { revoked: rest.revoked.length } }
  }
  if (pathname === '/remote-access/devices') {
    // phone-vpn-path-951 (design): AutoByteus on the phone scanned Phone Setup's code, or its user tapped Connect.
    if (rest.pairsAt && Date.now() >= rest.pairsAt) { rest.pairsAt = 0; if (!phonePaired()) rest.active = [{ ...device945(rest.active.length), displayName: 'Pixel 9' }, ...rest.active] }
    for (const name of takeJoinedPhones()) rest.active = [{ ...device945(`${rest.active.length}-${Date.now()}`), displayName: name }, ...rest.active]
  }
  // autobyteus-vpn-945 (design): Remove on the VPN's page also ends that phone's access to this node.
  if (pathname.startsWith('/remote-access/devices') && method !== 'DELETE') for (const name of takeRevoked()) {
    const found = rest.active.find(item => item.displayName === name)
    if (found) { rest.active = rest.active.filter(item => item !== found); rest.revoked = [{ ...found, revokedAt: new Date().toISOString() }, ...rest.revoked] }
  }
  if (pathname === '/remote-access/devices') return { status: 200, json: { devices: structuredClone(rest.active) } }
  if (pathname === '/remote-access/devices/revoked') return { status: 200, json: { devices: structuredClone(rest.revoked) } }
  const revoke = pathname.match(/^\/remote-access\/devices\/([^/]+)$/)
  if (revoke && method === 'DELETE') {
    const found = rest.active.find(item => item.deviceId === decodeURIComponent(revoke[1]))
    const at = new Date().toISOString()
    if (found) { rest.active = rest.active.filter(item => item !== found); rest.revoked = [{ ...found, revokedAt: at }, ...rest.revoked]; phoneRevoked(found.displayName) }
    return { status: 200, json: { device: found ? { ...found, revokedAt: at } : null } }
  }
  if (pathname === '/remote-access/pairing-sessions' && method === 'POST') {
    // A code lives 5 minutes; in the `expired` phone state it runs out after 4 seconds (to show the expired code).
    const lifetimeMs = state.phonePairing === 'expired' ? 4000 : 5 * MINUTE
    rest.sessions += 1
    const serverBaseUrl = String(body?.serverBaseUrl || 'http://192.168.2.10:29695').replace(/\/+$/, '')
    rest.pairsAt = /^http:\/\/10\.94\./.test(serverBaseUrl) && !readPhone() && !neverScans() ? Date.now() + 8000 : 0
    const payload = { version: 1, serverBaseUrl, pairingCode: `SYNTH-${4820 + rest.sessions}`, expiresAt: new Date(Date.now() + lifetimeMs).toISOString(), serverName: String(body?.serverName || 'AutoByteus Desktop') }
    const mobileUrl = `${serverBaseUrl}/mobile?pairing=${base64Url(JSON.stringify(payload))}`
    return { status: 200, json: { sessionId: `pairing-session-${rest.sessions}`, payload, qrText: mobileUrl, mobileUrl } }
  }
  if (/^\/remote-access\/pairing-sessions\/[^/]+$/.test(pathname) && method === 'DELETE') { rest.pairsAt = 0; return { status: 200, json: { discarded: true } } }
  return null
}
