// phone-vpn-path-951 (design): the phone beside the computer on /walk. It is a stand-in for a real phone, so that the whole path can be
// walked as a person walks it: what the phone's camera sees is the code that the computer's page shows at that moment, so a wrong scan is
// possible and gets its real answer. UI-reference simulation only: no camera, tunnel, store or phone exists.
//
// State (localStorage): `autobyteus.prototype.phoneWalk` is the phone; without it the older timeline of the VPN's world plays.
// `autobyteus.prototype.codeOnScreen` is the code the computer's page shows now, `autobyteus.prototype.routerPort` = `closed` is the router.

export const PHONE_WALK_KEY = 'autobyteus.prototype.phoneWalk'
export const CODE_KEY = 'autobyteus.prototype.codeOnScreen'
export const ROUTER_KEY = 'autobyteus.prototype.routerPort'
/** `on`: nobody scans Phone Setup's code (for a picture of the waiting page). */
export const NEVER_SCANS_KEY = 'autobyteus.prototype.nobodyScans'

const storage = () => { try { return globalThis.localStorage ?? null } catch { return null } }
const read = (key) => { try { return JSON.parse(storage()?.getItem(key) || 'null') } catch { return null } }

/**
 * `app`: 'new' or '1.5.20' (no search for the computer); `installed`: the apps on it; `vpn`: the one VPN that is on; `tunnels`: the entries in
 * the WireGuard app; `nodes`: what AutoByteus has saved, with the way each is reached.
 */
export const freshPhone = (extra = {}) => ({ app: 'new', platform: 'android', installed: { wireguard: false, autobyteus: false, tailscale: false }, vpn: null, tunnels: [], nodes: [], last: '', ...extra })
export const readPhone = () => read(PHONE_WALK_KEY)
export const changePhone = (fn) => { const phone = readPhone(); if (!phone) return; fn(phone); storage()?.setItem(PHONE_WALK_KEY, JSON.stringify(phone)) }
export const portIsOpen = () => storage()?.getItem(ROUTER_KEY) !== 'closed'
export const neverScans = () => storage()?.getItem(NEVER_SCANS_KEY) === 'on'

const ACCESS_KEY = 'autobyteus.prototype.phoneAccessNow'
/** Phone access of the computer's node: off, the computer offers itself to no phone. It stays over a reload while the stand-in is used. */
export const sayPhoneAccess = (on) => { if (readPhone()) storage()?.setItem(ACCESS_KEY, on ? 'on' : 'off') }
export const phoneAccessNow = () => (readPhone() ? storage()?.getItem(ACCESS_KEY) : null)

/**
 * The computer's page says every second which code it shows: `{ kind: 'wireguard', device, code, port }` or
 * `{ kind: 'autobyteus', node, way }`. A code that was not said for 2.5 s is no longer on the screen.
 */
export const showOnScreen = (code) => storage()?.setItem(CODE_KEY, JSON.stringify({ ...code, until: Date.now() + 2500 }))
export const codeOnScreen = () => { const code = read(CODE_KEY); return code && Date.now() < code.until ? code : null }

/** One VPN at a time: turning one on turns the other off. */
export const turnOnTunnel = (index, on) => changePhone((phone) => {
  phone.tunnels.forEach((tunnel, i) => { tunnel.on = i === index && on; if (tunnel.on) tunnel.onAt = Date.now() })
  phone.vpn = on ? 'wireguard' : phone.vpn === 'wireguard' ? null : phone.vpn
})
export const turnOnTailscale = (on) => changePhone((phone) => { phone.vpn = on ? 'tailscale' : null; if (on) phone.tunnels.forEach((tunnel) => { tunnel.on = false }) })
/** The phone has an address of our VPN: its tunnel is on. Whether the computer answers is another matter. */
export const onOurVpn = (phone = readPhone()) => Boolean(phone && phone.vpn === 'wireguard' && phone.tunnels.some((tunnel) => tunnel.on))
/** The name of the frame in which /review-951 shows the AutoByteus app of the phone. */
export const WALK_PHONE_FRAME = 'autobyteus-walk-phone'
