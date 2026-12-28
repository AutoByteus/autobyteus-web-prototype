// autobyteus-vpn-945 (design): what the AutoByteus WireGuard VPN extension's server part answers on each node, and the one VPN of the
// owner's nodes. UI-reference simulation only: no tunnel, key, port or name exists; nothing is contacted. Every name, address, code
// and delay is invented and illustrative (public addresses from the documentation ranges 203.0.113.0/24 and 198.51.100.0/24).
//
// The state lives in localStorage (`autobyteus.prototype.abVpnWorld`), so this computer's window and the window opened on linux-box
// (Nodes → Open) see the same VPN: a code made here joins there. The starting state is chosen with `autobyteus.prototype.abVpn`
// (see SEEDS); changing it starts again. Reset: remove both keys.
//
// Scripted actors: a phone that scans the WireGuard code is on the VPN 6 s after the code is shown (never with the seed `phone_waits`:
// the port is closed), and AutoByteus is opened on it 6 s later and is connected with one tap (REQ-013; never with the seed `phone_code`:
// only Phone Setup's code connects it); a device that got a new code is back 8 s later; Cloud server and Office PC are computers outside the two windows.
import { AB_VPN_ID, AB_VPN_NAME } from './productName.mjs'
// phone-vpn-path-951 (design): with the phone stand-in of /walk, the phone does what its user does there, not a timeline.
import QRCode from 'qrcode'
import { portIsOpen, readPhone, showOnScreen } from '../phone-walk/phoneWalkWorld.mjs'

export const AB_VPN = AB_VPN_ID
export const AB_VPN_WORLD_KEY = 'autobyteus.prototype.abVpnWorld'
export const AB_VPN_SEED_KEY = 'autobyteus.prototype.abVpn'
export const AB_VPN_PORT = 51820
const PUBLIC = '203.0.113.24'
const PUBLIC_NEXT = '203.0.113.87'
const DOMAIN = 'vpn.example.net'
const LAN = '192.168.2.10'
const CODE_MS = 30 * 60_000
const START_MS = 2200
const PHONE_MS = 6000
const NO_ANSWER_MS = 3000
/** A device with its new code, or a computer that learned the new port, is back after this. */
const BACK_MS = 8000
/** Codes that can be pasted under Join without a second window (documented in the runbook). */
export const EXAMPLE_CODES = { 'abvpn_EXAMPLE-CLOUD': 'cloud', 'abvpn_EXAMPLE-USED': 'used', 'abvpn_EXAMPLE-EXPIRED': 'expired', 'abvpn_EXAMPLE-NOANSWER': 'noAnswer' }

/**
 * Starting states (`autobyteus.prototype.abVpn`):
 *   '' — not installed anywhere;
 *   installed — installed on this computer's node and on linux-box; no VPN yet;
 *   server_new — this computer runs the VPN at home; nothing added yet;
 *   server — the same with devices: Office PC and Pixel 9 connected, Work laptop (a WireGuard file) seen yesterday;
 *   server_domain — as `server`, at vpn.example.net, kept up to date by this computer;
 *   phone_on_vpn — (951) as `server`, and a second phone is on the VPN; AutoByteus on it was never connected;
 *   new_code_unpaired — (951) as `address_changed`; AutoByteus on Pixel 9 was never connected;
 *   phones_mixed — (951) three phones: Pixel 8 has the old address, Galaxy S24 is switched off, and a new one waits for AutoByteus;
 *   phone_waits — as `server_new`; the phone that scans never connects (the port is closed);
 *   phone_code — as `server_new`; AutoByteus on the phone doesn't offer the computer, so it scans Phone Setup's code;
 *   domain_refused / domain_unreachable — as `server_domain`; the domain provider refuses the password / does not answer;
 *   address_unknown — started, and the internet address could not be found;
 *   address_changed — as `server`; the internet address changed, so the devices don't find this computer;
 *   away — as `server`; this computer (a laptop) is on another network;
 *   port_in_use — as `server`; another program took the port;
 *   cloud — this node is on a cloud server with its own public address; nothing added yet;
 *   joined — this computer joined the VPN of Cloud server; joined_no_answer — Cloud server does not answer;
 *   standby — installed and off, while Tailscale is on (with `autobyteus.prototype.extensions` = network_joined);
 *   server_and_tailscale — as `server`, with Tailscale installed and off (switching away ends the VPN).
 */
export const SEEDS = ['', 'installed', 'server_new', 'server', 'phone_on_vpn', 'phones_mixed', 'new_code_unpaired', 'server_domain', 'phone_waits', 'phone_code', 'domain_refused', 'domain_unreachable',
  'address_unknown', 'address_changed', 'away', 'port_in_use', 'cloud', 'joined', 'joined_no_answer', 'standby', 'server_and_tailscale']

const now = () => Date.now()
const HOUR = 3_600_000
const officePc = () => ({ id: 'd-office', kind: 'computer', nodeKey: 'office-pc', name: 'Office PC', ip: '10.94.0.2', state: 'connected', at: now() })
const devicesOf = () => [
  officePc(),
  { id: 'd-pixel', kind: 'phone', name: 'Pixel 9', ip: '10.94.0.3', state: 'connected', at: now(), paired: true },
  { id: 'd-laptop', kind: 'file', name: 'Work laptop', ip: '10.94.0.4', state: 'away', at: now() - 26 * HOUR },
]
const serverOn = (key, name, extra = {}) => ({
  key, name, since: now(), startingUntil: 0, port: AB_VPN_PORT, address: PUBLIC, domain: null, lan: LAN, cloud: false,
  reached: false, problem: null, next: 2, devices: [], ...extra,
})
const fresh = (seed) => {
  const s = { seed, installed: {}, enabled: {}, member: {}, server: null, codes: {}, seq: 0, phone: null, revoked: [], log: {} }
  if (seed === '') return s
  s.installed = { home: true, linux: true }
  s.enabled = { home: seed !== 'standby', linux: true }
  const withDevices = ['server', 'phone_on_vpn', 'phones_mixed', 'new_code_unpaired', 'server_domain', 'domain_refused', 'domain_unreachable', 'address_changed', 'away', 'port_in_use', 'server_and_tailscale']
  if (['server_new', 'phone_waits', 'phone_code', 'address_unknown', 'cloud', ...withDevices].includes(seed)) {
    const devices = withDevices.includes(seed) ? devicesOf() : []
    s.server = serverOn('home', seed === 'cloud' ? 'Cloud server' : 'Home Mac', { devices, reached: devices.length > 0, next: 2 + devices.length })
    s.member.home = { role: 'server', ip: '10.94.0.1' }
  }
  const lose = () => { for (const d of s.server.devices) { if (d.state === 'connected') { d.state = 'away'; d.at = now() - 2 * HOUR } } }
  if (['server_domain', 'domain_refused', 'domain_unreachable'].includes(seed)) s.server.domain = { name: DOMAIN, keep: true, user: 'alex' }
  if (seed === 'domain_refused') s.server.problem = { kind: 'domainRefused' }
  if (seed === 'domain_unreachable') s.server.problem = { kind: 'domainUnreachable' }
  if (seed === 'address_unknown') s.server.address = null
  if (seed === 'phone_on_vpn') { s.server.devices.push({ id: 'd-new', kind: 'phone', name: 'Phone', ip: '10.94.0.5', state: 'connected', at: now(), paired: false, code: 'seed' }); s.server.next += 1 }
  if (seed === 'phones_mixed') {
    const phone = (id, name, ip, extra) => ({ id, kind: 'phone', name, ip, state: 'away', at: now() - 3 * HOUR, paired: true, ...extra })
    s.server.devices = [officePc(), phone('d-pixel-8', 'Pixel 8', '10.94.0.3', { old: PUBLIC_NEXT }), phone('d-galaxy', 'Galaxy S24', '10.94.0.4'), phone('d-new', 'Phone', '10.94.0.5', { state: 'connected', at: now(), paired: false, code: 'seed' })]
  }
  if (seed === 'new_code_unpaired') Object.assign(s.server.devices.find((d) => d.kind === 'phone'), { name: 'Phone', paired: false })
  if (seed === 'address_changed' || seed === 'new_code_unpaired') { s.server.address = PUBLIC_NEXT; s.server.problem = { kind: 'addressChanged', from: PUBLIC }; lose(); s.server.devices.forEach((d) => { d.old = PUBLIC }) }
  if (seed === 'away') { s.server.problem = { kind: 'away' }; lose() }
  if (seed === 'port_in_use') { s.server.problem = { kind: 'portInUse' }; lose() }
  if (seed === 'cloud') { s.server.cloud = true; s.server.lan = null }
  if (seed === 'joined' || seed === 'joined_no_answer') s.member.home = { role: 'joined', server: 'Cloud server', ip: '10.94.0.3', answers: seed === 'joined' }
  return s
}

const storage = () => { try { return globalThis.localStorage ?? null } catch { return null } }
let memory = null
const write = (s) => { const ls = storage(); if (ls) ls.setItem(AB_VPN_WORLD_KEY, JSON.stringify(s)); else memory = s }
/** A new phone, or a phone's new code, waits for its scan for 30 minutes. A phone that never came is not a device (REQ-007). */
const expired = (d) => d.kind === 'phone' && d.state === 'new' && d.codeUntil && now() > d.codeUntil
/** Two phones never have the same name (REQ-007): "Phone (2)", "Pixel 9 (2)". */
const freeName = (s, name, id) => { const taken = (n) => s.server.devices.some((d) => d.id !== id && d.name === n); let n = name; for (let i = 2; taken(n); i += 1) n = `${name} (${i})`; return n }
/** AutoByteus on that phone is connected to this node: the device takes the phone's name. */
const pair = (s, id, name = 'Pixel 9') => {
  const d = s.server?.devices.find((x) => x.id === id)
  if (!d || d.paired) return
  d.paired = true
  if (/^Phone( \(\d+\))?$/.test(d.name)) d.name = freeName(s, name, id)
  s.joinedPhones = [...(s.joinedPhones ?? []), d.name]
}
/** phone-vpn-path-951: the phone stand-in's switch in WireGuard decides who is on the VPN. */
const followPhone = (s) => {
  const phone = readPhone()
  if (!phone) return false
  let changed = false
  for (const d of s.server.devices.filter((x) => x.kind === 'phone')) {
    const tunnel = phone.tunnels.find((x) => x.device === d.id && x.code === d.code)
    if (!tunnel) continue
    const on = phone.vpn === 'wireguard' && tunnel.on && now() >= tunnel.onAt + 1500 && portIsOpen() && tunnel.port === s.server.port
    if (on && d.state !== 'connected') { Object.assign(d, { state: 'connected', at: now(), old: null }); s.server.reached = true; changed = true }
    if (!on && d.state === 'connected') { Object.assign(d, { state: 'away', at: now() }); changed = true }
  }
  if (changed && s.server.problem?.kind === 'addressChanged' && !s.server.devices.some((d) => d.old)) s.server.problem = null
  return changed
}
export const readWorld = () => {
  const ls = storage()
  const seed = ls?.getItem(AB_VPN_SEED_KEY) || ''
  let s = null
  try { s = ls ? JSON.parse(ls.getItem(AB_VPN_WORLD_KEY) || 'null') : memory } catch { s = null }
  if (!s || s.seed !== seed) { s = fresh(seed); write(s) }
  // The scripted phone: it scanned the code and turned the switch on.
  const v = s.server
  if (v && followPhone(s)) write(s)
  const back = v?.devices.filter((d) => d.back && now() >= d.back) ?? []
  if (back.length) {
    for (const d of back) { d.state = 'connected'; d.at = now(); d.old = null; d.back = 0; d.moving = false }
    v.reached = true
    // With every device back, the changed address is no problem any more.
    if (v.problem?.kind === 'addressChanged' && !v.devices.some((d) => d.old)) v.problem = null
    write(s)
  }
  if (s.phone && s.phone.connectsAt && now() >= s.phone.connectsAt) {
    const d = s.server?.devices.find((x) => x.id === s.phone.id)
    if (d) { d.state = 'connected'; d.at = now(); s.server.reached = true; s.opens = s.seed === 'phone_code' ? 0 : now() + PHONE_MS; s.opensId = d.id }
    s.phone = null
    write(s)
  }
  // Nobody scanned in time, so no phone stays behind (REQ-007).
  if (v?.devices.some((d) => expired(d))) { v.devices = v.devices.filter((d) => !expired(d)); write(s) }
  // AutoByteus was opened on the phone and its user tapped Connect.
  if (s.opens && now() >= s.opens) { s.opens = 0; pair(s, s.opensId); write(s) }
  return s
}
const change = (fn) => { const s = readWorld(); const out = fn(s); write(s); return out }

// ---------------------------------------------------------------- which computer
export const keyOfNode = (nodeId, N) => (nodeId === N.E ? 'home' : nodeId === N.LINUX ? 'linux' : nodeId === N.D1 ? 'docker' : null)
const NAME = { home: 'Home Mac', linux: 'linux-box', docker: 'docker' }
const nameOfKey = (s, key) => (key === 'home' && s.seed === 'cloud' ? 'Cloud server' : NAME[key])
export const installedOn = (nodeId, N) => Boolean(readWorld().installed[keyOfNode(nodeId, N)])
export const enabledOn = (nodeId, N) => Boolean(readWorld().enabled[keyOfNode(nodeId, N)])
export const setInstalled = (nodeId, N, enabled) => change((s) => { const k = keyOfNode(nodeId, N); if (k) { s.installed[k] = true; s.enabled[k] = enabled } })
export const setEnabled = (nodeId, N, enabled) => change((s) => { const k = keyOfNode(nodeId, N); if (k) s.enabled[k] = enabled })
/** Remove deletes the key and the devices of a server, or this computer's place on a VPN. */
export const removeFrom = (nodeId, N) => change((s) => {
  const k = keyOfNode(nodeId, N)
  delete s.installed[k]; delete s.enabled[k]
  if (s.member[k]?.role === 'server') { s.server = null; s.codes = {}; s.phone = null }
  if (s.member[k]?.role === 'joined' && s.server) s.server.devices = s.server.devices.filter((d) => d.nodeKey !== k)
  delete s.member[k]
})

/** The server of this world runs now: its extension is on and nothing stops it. */
const serverRuns = (s) => Boolean(s.server && s.enabled[s.server.key] && now() >= s.server.startingUntil && s.server.problem?.kind !== 'portInUse')
const answers = (s, member) => (member.server === 'Cloud server' && s.seed !== 'cloud' ? member.answers !== false : serverRuns(s) && s.server.devices.some((d) => d.nodeKey === member.key && !d.old))
const deviceView = (s, d) => {
  // A computer of this world follows its own node: off there, or the server off, it is not connected.
  const on = d.nodeKey === 'linux' || d.nodeKey === 'home' ? Boolean(s.enabled[d.nodeKey]) : d.state === 'connected'
  return { id: d.id, kind: d.kind, name: d.name, state: d.state === 'new' ? 'new' : on && d.state === 'connected' ? 'connected' : 'away', lastSeen: d.at ?? null, old: Boolean(d.old), moving: Boolean(d.moving), paired: Boolean(d.paired) }
}

/** The status every surface reads: the extension's page, its card, the Nodes page and Phone Setup. */
export const status = (nodeId, N, { container = false } = {}) => {
  const s = readWorld()
  const key = keyOfNode(nodeId, N)
  const member = key ? s.member[key] : null
  const base = { name: AB_VPN_NAME, computer: key ? nameOfKey(s, key) : 'this computer', container, port: s.server?.port ?? AB_VPN_PORT, ip: null }
  if (!member) return { ...base, state: 'new' }
  if (member.role === 'server') {
    const v = s.server
    const state = now() < v.startingUntil ? 'starting' : 'server'
    return {
      ...base, state, ip: member.ip, online: serverRuns(s), problem: v.address ? v.problem : { kind: 'addressUnknown' }, reached: v.reached,
      address: v.domain?.name ?? v.address, publicAddress: v.address, domain: v.domain, lan: v.lan, cloud: v.cloud,
      devices: v.devices.filter((d) => !(d.kind === 'phone' && d.state === 'new')).map((d) => deviceView(s, d)),
    }
  }
  const up = answers(s, { ...member, key })
  return { ...base, state: 'joined', ip: member.ip, server: member.server, online: up }
}
const connectedNames = (st) => (st.devices ?? []).filter((d) => d.state !== 'new').map((d) => d.name)
const listText = (names, and) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(and === '、' ? '、' : ', ')}${and}${names.at(-1)}`)
/** The card's line, and what turning it off or removing it ends (each in English and Chinese). */
export const cardStatus = (nodeId, N, { other = null, enabled = true } = {}) => {
  const st = status(nodeId, N)
  const say = (ready, message, zh) => ({ ready, message, zh })
  const line = !enabled ? (other ? say(false, `Not in use: ${other} is this node’s network provider.`, `未使用：${other} 是此节点的网络提供者。`)
    : st.state === 'server' ? say(false, 'Off: the VPN is stopped.', '已关闭：VPN 已停止。') : say(false, 'Off.', '已关闭。'))
    : st.state === 'new' ? say(false, null, null)
      : st.state === 'starting' ? say(false, 'Starting…', '正在启动…')
        : st.state === 'joined' ? (st.online ? say(true, `On the VPN of ${st.server}.`, `已加入 ${st.server} 的 VPN。`) : say(false, `${st.server} does not answer.`, `${st.server} 没有响应。`))
          : { portInUse: say(false, 'The VPN is not running.', 'VPN 未运行。'), addressUnknown: say(false, 'The VPN needs this computer’s internet address.', 'VPN 需要这台电脑的公网地址。'),
            addressChanged: say(false, 'Devices can’t find this computer.', '设备找不到这台电脑。'), away: say(false, 'Devices can’t reach this computer.', '设备无法连接到这台电脑。'),
          }[st.problem?.kind] ?? say(true, 'The VPN runs on this computer.', 'VPN 正在这台电脑上运行。')
  const names = connectedNames(st)
  const isServer = st.state === 'server' && names.length > 0
  return {
    ...line,
    turnOff: enabled && isServer ? `The VPN ends for every device: ${listText(names, ' and ')}. When you turn it on again, no device needs a new code.` : null,
    turnOffZh: enabled && isServer ? `所有设备的 VPN 都会断开：${listText(names, '、')}。重新打开后，设备无需新的加入码。` : null,
    remove: isServer ? `The VPN ends for every device: ${listText(names, ' and ')}. To use it again, you add each one again.` : st.state === 'joined' ? `This computer leaves the VPN of ${st.server}. To come back, it needs a new code.` : null,
    removeZh: isServer ? `所有设备的 VPN 都会结束：${listText(names, '、')}。以后再使用时，需要重新添加每台设备。` : st.state === 'joined' ? `这台电脑将离开 ${st.server} 的 VPN。要重新加入，需要新的加入码。` : null,
  }
}
/** The addresses at which AutoByteus nodes answer over the VPN now: `[ip, nodeKey, name]`. */
export const nodesOnVpn = (nodeId, N) => {
  const s = readWorld()
  const st = status(nodeId, N)
  if (!st.online) return []
  if (st.state === 'joined' && st.server === 'Cloud server' && s.seed !== 'cloud') return [['10.94.0.1', 'cloud', 'Cloud server'], ['10.94.0.2', 'office-pc', 'Office PC'], [st.ip, keyOfNode(nodeId, N), st.computer]]
  const v = s.server
  if (!v) return []
  return [['10.94.0.1', v.key, v.name], ...v.devices.filter((d) => d.nodeKey && deviceView(s, d).state === 'connected').map((d) => [d.ip, d.nodeKey, d.name])]
}

// ---------------------------------------------------------------- the actions
const ok = (output, delayMs = 150) => ({ status: 200, json: { output }, delayMs })
const refuse = (code, message, delayMs = 400, httpStatus = 409) => ({ status: httpStatus, json: { code, message }, delayMs })
const random = (n) => { let t = ''; const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; for (let i = 0; i < n; i += 1) t += abc[Math.floor(Math.random() * abc.length)]; return t }
const nextIp = (s) => `10.94.0.${s.server.next++}`
const qrTextOf = (s) => `[Interface]\nPrivateKey = SYNTHETIC-${random(24)}\nAddress = 10.94.0.9/32\n[Peer]\nPublicKey = SYNTHETIC-${random(24)}\nEndpoint = ${s.address}:${s.port}\nAllowedIPs = 10.94.0.0/24\n`
/** The code as a drawing (one path in a square): the page's sandboxed frame shows it without loading anything. */
const qrOf = (s) => {
  const { modules } = QRCode.create(qrTextOf(s), { errorCorrectionLevel: 'M' })
  let path = ''
  for (let y = 0; y < modules.size; y += 1) for (let x = 0; x < modules.size; x += 1) if (modules.get(y, x)) path += `M${x} ${y}h1v1h-1z`
  return { size: modules.size, path }
}
const fileNameOf = (label) => `${label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'computer'}.conf`
const FILE_TEXT = '# Synthetic example, not a working file\n[Interface]\nPrivateKey = SYNTHETIC\n'
const IPV4 = /^(\d{1,3}\.){3}\d{1,3}$/
const HOST = /^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i

export const action = (nodeId, N, name, input, context = {}) => {
  const key = keyOfNode(nodeId, N)
  const st = () => status(nodeId, N, context)
  switch (name) {
    case 'status': return ok(st(), 60)
    case 'start': {
      change((s) => {
        s.server = serverOn(key, nameOfKey(s, key), { startingUntil: now() + START_MS, lan: key === 'linux' ? '192.168.2.50' : key === 'docker' ? null : LAN })
        s.member[key] = { role: 'server', ip: '10.94.0.1' }
      })
      return ok(st())
    }
    case 'join': {
      const code = String(input?.code ?? '').trim()
      const example = EXAMPLE_CODES[code]
      if (example === 'cloud') { change((s) => { s.member[key] = { role: 'joined', server: 'Cloud server', ip: '10.94.0.3', answers: true } }); return ok(st(), 1600) }
      const s = readWorld()
      const made = s.codes[code]
      if (!/^abvpn_/.test(code) || (!example && !made)) return refuse('CODE_WRONG', 'That is not a code for this VPN.')
      if (example === 'expired' || (made && now() > made.expiresAt)) return refuse('CODE_EXPIRED', 'This code expired.')
      if (example === 'used' || made?.used) return refuse('CODE_USED', 'This code was used already.', 1200)
      if (made?.server === key) return refuse('CODE_OWN', 'This code is for another computer.')
      if (example === 'noAnswer' || !serverRuns(s)) return { ...refuse('NO_ANSWER', 'The server did not answer.', NO_ANSWER_MS), json: { code: 'NO_ANSWER', message: made ? s.server?.name ?? 'Cloud server' : 'Cloud server' } }
      change((w) => {
        w.codes[code].used = true
        // Joining again, or with a device's new code, keeps the computer's place in the list and its name.
        const place = w.server.devices.findIndex((d) => d.id === w.codes[code].device || d.nodeKey === key)
        const before = w.server.devices[place]
        const ip = before?.ip ?? nextIp(w)
        const joined = { id: before?.id ?? `d-${++w.seq}`, kind: 'computer', nodeKey: key, name: before?.name ?? nameOfKey(w, key), ip, state: 'connected', at: now(), code }
        if (before) w.server.devices[place] = joined; else w.server.devices.push(joined)
        w.server.reached = true
        w.member[key] = { role: 'joined', server: w.server.name, ip }
      })
      return ok(st(), 1600)
    }
    case 'leave': {
      change((s) => { if (s.server) s.server.devices = s.server.devices.filter((d) => d.nodeKey !== key); delete s.member[key] })
      return ok(st(), 700)
    }
    case 'addComputer': {
      const code = `abvpn_${random(8)}${random(24)}${random(20)}`
      const expiresAt = now() + CODE_MS
      change((s) => { s.codes[code] = { server: key, expiresAt, used: false } })
      return ok({ code, expiresAt }, 300)
    }
    /** The one-time code's state while its panel is open: who joined with it. */
    case 'codeState': {
      const s = readWorld()
      const d = s.server?.devices.find((x) => x.code && x.code === input?.code)
      return ok({ joined: d?.name ?? null, expired: now() > (s.codes[input?.code]?.expiresAt ?? 0) }, 60)
    }
    /**
     * A new code for a device that holds the old address or port (REQ-015): it stays in the list under its name, and is back once it has the
     * code. A computer pastes a join code, a phone scans, a WireGuard file is saved again.
     */
    case 'renewDevice': {
      const code = `abvpn_${random(8)}${random(24)}${random(20)}`
      const expiresAt = now() + CODE_MS
      const d = change((s) => {
        const x = s.server.devices.find((y) => y.id === input?.id)
        if (x.kind === 'computer') s.codes[code] = { server: key, expiresAt, used: false, device: x.id }
        // A computer of this world comes back when its own window joins; the others by themselves.
        if (!['home', 'linux', 'docker'].includes(x.nodeKey)) x.back = s.seed === 'phone_waits' || readPhone() ? 0 : now() + BACK_MS
        if (x.kind === 'phone') x.code = code
        return x
      })
      const file = { fileName: fileNameOf(d.name), content: FILE_TEXT }
      return ok({ id: d.id, name: d.name, kind: d.kind, paired: Boolean(d.paired), code, expiresAt, qr: d.kind === 'phone' ? qrOf(st()) : null, file }, 400)
    }
    case 'addPhone': {
      // One phone waits at a time: a new code replaces the one never used.
      const code = random(16)
      const expiresAt = now() + CODE_MS
      const id = change((s) => {
        s.server.devices = s.server.devices.filter((d) => !(d.kind === 'phone' && d.state === 'new'))
        const d = { id: `d-${++s.seq}`, kind: 'phone', name: freeName(s, 'Phone', ''), ip: nextIp(s), state: 'new', at: null, paired: false, code, codeUntil: expiresAt }
        s.server.devices.push(d)
        s.phone = { id: d.id, connectsAt: s.seed === 'phone_waits' || readPhone() ? 0 : now() + PHONE_MS }
        return d.id
      })
      return ok({ id, code, expiresAt, qr: qrOf(st()) }, 400)
    }
    case 'deviceState': {
      const s = readWorld()
      const d = s.server?.devices.find((x) => x.id === input?.id)
      // The page asks this while its code is on the screen, so the camera of the phone stand-in sees that code.
      if (d && input?.code && now() < input.expiresAt) showOnScreen({ kind: 'wireguard', device: d.id, code: input.code, port: s.server.port })
      // An unused code that ran out takes its phone with it.
      return ok({ state: d?.state ?? 'removed', name: d?.name ?? null, old: Boolean(d?.old), paired: Boolean(d?.paired) }, 60)
    }
    case 'addFile': {
      const label = String(input?.name ?? '').trim()
      change((s) => { s.server.devices.push({ id: `d-${++s.seq}`, kind: 'file', name: label, ip: nextIp(s), state: 'new', at: null }) })
      return ok({ fileName: fileNameOf(label), content: FILE_TEXT }, 400)
    }
    case 'removeDevice': {
      change((s) => {
        const d = s.server.devices.find((x) => x.id === input?.id)
        s.server.devices = s.server.devices.filter((x) => x.id !== input?.id)
        if (s.phone?.id === input?.id) s.phone = null
        // Removing a phone also ends its access to this node (the devices list of Phone Setup follows).
        if (d?.kind === 'phone') s.revoked = [...(s.revoked ?? []), d.name]
        // A removed computer of this world stays "joined" there; the server no longer answers it.
        return d
      })
      return ok(st(), 400)
    }
    case 'setAddress': {
      const value = String(input?.address ?? '').trim().replace(/\.$/, '')
      if (!IPV4.test(value) && !HOST.test(value)) return refuse('ADDRESS_INVALID', 'Not an address.', 100, 400)
      const port = Number(input?.port ?? readWorld().server.port)
      if (!Number.isInteger(port) || port < 1024 || port > 65535) return refuse('PORT_INVALID', 'Not a port.', 100, 400)
      if (input?.keep && input.password === 'wrong') return refuse('DOMAIN_REFUSED', 'The provider refused the name or password.', 1400)
      change((s) => {
        const before = s.server.domain?.name ?? s.server.address
        const portBefore = s.server.port
        s.server.port = port
        if (IPV4.test(value)) { s.server.domain = null; s.server.address = value } else { s.server.domain = { name: value, keep: Boolean(input?.keep), user: input?.user ?? '' }; s.server.address ??= PUBLIC }
        if (['domainRefused', 'domainUnreachable'].includes(s.server.problem?.kind)) s.server.problem = null
        // Phones and files hold the address and port they were made with; computers learn the new ones while connected.
        const moved = portBefore !== port
        if ((before && before !== value) || moved) for (const d of s.server.devices) {
          if (d.state === 'new' && d.kind === 'phone') continue
          const connected = deviceView(s, d).state === 'connected'
          if (d.kind !== 'computer' || !connected) d.old = d.old || `${before}:${portBefore}`
          if (!connected && d.state === 'connected') { d.state = 'away'; d.at = now() }
          if (!moved || !connected) continue
          // The new port must be opened first; then the computers are back by themselves.
          d.state = 'away'; d.at = now()
          if (d.kind === 'computer') { d.moving = true; d.back = now() + BACK_MS }
        }
        if (moved) { s.server.reached = false; if (s.server.problem?.kind === 'portInUse') s.server.problem = null }
        if (s.server.problem?.kind === 'addressChanged') s.server.problem = null
      })
      return ok(st(), 1400)
    }
    case 'tryAgain': {
      change((s) => { s.server.problem = null; for (const d of s.server.devices) if (d.kind !== 'file') { d.state = 'connected'; d.at = now() } })
      return ok(st(), 1200)
    }
    case 'look': return ok({ state: 'using', range: null, nodes: [] })
    default: return refuse('UNKNOWN_ACTION', `${AB_VPN} has no action ${name}.`, 60, 404)
  }
}
/** The phones on which AutoByteus was connected since the last call: Phone Setup lists them (REQ-013). */
export const takeJoinedPhones = () => { const s = readWorld(); const names = s.joinedPhones ?? []; if (names.length) { s.joinedPhones = []; write(s) } return names }
/** The phones removed on the VPN's page since the last call: their access to this node ends too. */
export const takeRevoked = () => { const s = readWorld(); const names = s.revoked ?? []; if (names.length) { s.revoked = []; write(s) } return names }
/** AutoByteus on the phone scanned this node's code: the latest phone on the VPN that is not connected yet. `false`: none is. */
export const phonePaired = () => change((s) => { const d = s.server?.devices.filter((x) => x.kind === 'phone' && !x.paired && x.state === 'connected').at(-1); if (d) pair(s, d.id); return Boolean(d) })
export const pairedPhones = () => (readWorld().server?.devices ?? []).filter((d) => d.kind === 'phone' && d.paired).map((d) => d.name)
/** For the phone stand-in: the node that has just added this phone (once, within 30 minutes), and the tap or scan that connects it. */
export const phoneOf = (id) => readWorld().server?.devices.find((d) => d.id === id) ?? null
export const connectPhone = (id) => change((s) => { pair(s, id); return s.server?.name ?? '' })
export const serverName = () => readWorld().server?.name ?? ''
/** Access ended in Phone Setup (Revoke): the phone stays on the VPN and AutoByteus on it can be connected again. */
export const phoneRevoked = (name) => change((s) => { const d = s.server?.devices.find((x) => x.kind === 'phone' && x.name === name); if (d) d.paired = false })
