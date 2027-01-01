// extensions-nodes-baseline-refresh-736 (source origin/personal@032c69e8e1, autobyteus-516/661/737): what the nodes of the simulated
// network answer about their extensions, their private network, finding other nodes, pairing and access codes. UI-reference
// simulation only: in the product each node's server, its extension manager and the Tailscale extension's server part answer
// these. Every account, machine, address, node ID, code, version, log line and delay below is invented (most reuse the values of
// the approved designs extensions-ui-516 and private-network-661). Nothing is contacted, downloaded or stored.
//
// `attachPrivateNetwork(world, options)` is called by `createNetworkWorld` (network-world.mjs) and returns
//   - `graphql(nodeId, operationName, variables)` → `{ answer, delayMs }` or `null` (not one of these operations),
//   - `rest(nodeId, method, pathname, body)` → `{ status, json }`, `{ status, extensionPage }` or `null` (`pathname` without `/rest`),
//   - `OPERATIONS`.
// Starting states (options, from the design's existing keys; the runbook lists them):
//   extensions: '' (Voice Input on, Tailscale not installed) · fresh · voice_failed · voice_update · voice_update_newer_contract ·
//     voice_newer_contract · voice_not_available · extension_broken · network_off · network_not_joined · network_approval ·
//     network_joined · network_expired · network_signed_out · network_unreachable · network_blocked · network_shared_unknown ·
//     network_restarting
//   catalog: '' · unverified · offline;  pairing: '' · after_update · address_request;  localDiscovery: list of office, allowed, visible;
//   thisComputerNetwork: '' · off (a window bound to another node: that node is on the private network, this computer's is not).
//   own-vpn-736 (design): ownVpn: '' (Your VPN not installed; this computer is on a VPN, 10.77.0.2 on 10.77.0.0/24) · used ·
//     vpn_off · no_vpn · nothing_found · large · off · switch (Tailscale on and joined, Your VPN installed, two peers paired over
//     Tailscale) · mac_mini (this computer is the VPN's server, 10.77.0.1) · mac_mini_request (the Mac mini using its VPN, visible,
//     a pair request from Sam's PC waiting).
//   computers-baseline-refresh-808 (source origin/personal@a8d348cd22, autobyteus-770; the extension autobyteus-extensions@ac4ed3d):
//     computerEngine: '' (the Computer Engine not installed) · installed (on; its machine stopped) · running · off · failed ·
//     update (1.0.0 installed, 1.1.0 offered) · other_platform (this computer is a Mac with Intel: no build). A window on a node
//     in Docker (context electron_external) shows it not available on that node.
//   shared-folders-808 (design): computerEngine: update_steps (1.1.0 offered; the last Update could not finish by itself) ·
//     windows (a Windows PC: the engine installed by the app at its first start).
//   windows-first-run-792 (design): hostOs: '' (a Mac) · mac · linux (an Ubuntu PC: the engine offered on linux-x64 as
//     autobyteus-800 proposes, after its KVM and QEMU check); qemuPresent(): whether that PC has QEMU now; onEngineChange():
//     tells the simulated computer that the engine was installed or removed (kept across a quit of the app).

// shared-file-system-834 (design): the Shared File System extension (its shares live in their own small world).
import * as sharedFs from '../shared-file-system/sharedFileSystemWorld.mjs'
// autobyteus-vpn-945 (design): our own VPN, run by one of the owner's nodes (it lives in its own small world, as the shares do).
import * as abVpn from '../autobyteus-vpn/autobyteusVpnWorld.mjs'
import { AB_VPN_NAME } from '../autobyteus-vpn/productName.mjs'

const later = (ms) => Date.now() + ms
const iso = (ms = 0) => new Date(Date.now() + ms).toISOString()
const fail = (message, code, extensions = {}) => ({ errors: [{ message, extensions: { code, ...extensions } }] })
const nodeIdOf = (tail) => `srv_${(tail + 'Pn7Wq8Mv5Tn2Bc7Hy4Lp9Gs6Jd1Fa0XeKu').slice(0, 36)}`

import { VOICE_VERSION, voiceNode } from '../voice-input/voiceWorld.mjs'

// ---- The catalog (the extensions' own names, descriptions and platforms)
const VOICE = 'voice-input'
const TAILSCALE = 'private-network-tailscale'
const PRIVATE_NETWORK_ROLE = 'private-network'
// own-vpn-736 (design): the provider for a VPN the person already runs (autobyteus-736 DEC-736-01: "Your VPN").
const OWN_VPN = 'private-network-own-vpn'
const AB_VPN = abVpn.AB_VPN
const PROVIDERS = [TAILSCALE, OWN_VPN, AB_VPN]
const SHARED_FS = sharedFs.SFS
// computers-baseline-refresh-808: the engine computers run in (autobyteus-770); its name, description, platforms and
// translation are the extension's own (computer-engine/extension.json at autobyteus-extensions@ac4ed3d), kept exact.
const COMPUTER_ENGINE = 'computer-engine'
const CATALOG = [
  {
    // voice-input-providers-853 (design): Voice Input 2.0.0, offered on every node, with the design's description.
    id: VOICE, name: 'Voice Input', version: VOICE_VERSION, offeredOn: 'every-node', provides: null,
    description: 'Dictate instead of typing, with built-in transcription (about 1.8 GB, downloaded once) or another server.',
    platforms: ['darwin-arm64', 'darwin-x64', 'linux-x64', 'linux-arm64', 'win32-x64'],
    translations: { 'zh-CN': { name: '语音输入', description: '用说话代替打字。可使用内置转写（需一次性下载约 1.8 GB）或其他服务器。' } },
  },
  {
    id: COMPUTER_ENGINE, name: 'Computer Engine', version: '1.0.0', contractVersion: 3, offeredOn: 'every-node', provides: 'computer-engine',
    description: 'Runs computers for you and your agents in a small Linux virtual machine on this computer, without Docker Desktop. Downloads about 1 GB when installed, then uses about 4 GB of disk; computers\' images grow it, to 100 GB at most, and Remove frees it all. Each kind of computer downloads its image the first time (about 1.2 GB, or 2.3 GB with AutoByteus). No administrator password.',
    platforms: ['darwin-arm64'],
    translations: { 'zh-CN': { name: '计算机引擎', description: '在这台电脑上的一个小型 Linux 虚拟机中为你和你的智能体运行计算机，无需 Docker Desktop。安装时下载约 1 GB，之后占用约 4 GB 磁盘；计算机的镜像会让它增长，最多 100 GB，移除后全部释放。每种计算机第一次使用时下载它的镜像（约 1.2 GB，带 AutoByteus 的为 2.3 GB）。无需管理员密码。' } },
  },
  // shared-file-system-834 (design): one folder of one of your computers, used from your others (autobyteus-834).
  {
    id: SHARED_FS, name: 'Shared File System', version: '1.0.0', offeredOn: 'every-node', provides: null,
    description: 'Use one folder on all your computers, at the same path on each, so agents can work in it. Only your own computers can use it; it is never opened to the internet. Asks for the administrator password once on each computer.',
    platforms: ['darwin-arm64', 'darwin-x64', 'linux-x64', 'linux-arm64'],
    translations: { 'zh-CN': { name: '共享文件系统', description: '在你所有的电脑上使用同一个文件夹，每台电脑上的路径都相同，智能体可以在其中工作。只有你自己的电脑可以使用它；它永远不会暴露到互联网。每台电脑需要输入一次管理员密码。' } },
  },
  {
    id: TAILSCALE, name: 'Tailscale', version: '1.1.0', offeredOn: 'every-node', provides: PRIVATE_NETWORK_ROLE,
    description: 'Connect your AutoByteus nodes through your Tailscale account. This computer needs no Tailscale app: AutoByteus joins as a machine of its own. AutoByteus is never opened to the internet. Needs no administrator password; downloads about 30 MB on install.',
    platforms: ['darwin-arm64', 'darwin-x64', 'linux-x64', 'linux-arm64', 'win32-x64'],
    translations: { 'zh-CN': { name: 'Tailscale', description: '通过你的 Tailscale 账号连接你的 AutoByteus 节点。这台电脑不需要 Tailscale 应用：AutoByteus 以一台独立的机器加入。AutoByteus 永远不会暴露到互联网。无需管理员密码；安装时下载约 30 MB。' } },
  },
  {
    id: OWN_VPN, name: 'Your VPN', version: '1.0.0', offeredOn: 'every-node', provides: PRIVATE_NETWORK_ROLE,
    description: 'Use the VPN this computer is already on, such as WireGuard or OpenVPN. Your VPN app keeps the connection; AutoByteus only uses it and is never opened to the internet. Nothing to download.',
    platforms: ['darwin-arm64', 'darwin-x64', 'linux-x64', 'linux-arm64', 'win32-x64'],
    translations: { 'zh-CN': { name: '你的 VPN', description: '使用这台电脑已经连接的 VPN，例如 WireGuard 或 OpenVPN。连接由你的 VPN 应用保持；AutoByteus 只使用它，永远不会暴露到互联网。无需下载。' } },
  },
  // autobyteus-vpn-945 (design): one node runs the VPN, the others join with a code (autobyteus-945). Its name lives in productName.mjs.
  {
    id: AB_VPN, name: AB_VPN_NAME, version: '1.0.0', offeredOn: 'every-node', provides: PRIVATE_NETWORK_ROLE,
    description: 'Your own VPN between your computers and phones. Start it on one computer; the others join with a code. No other server software and no administrator password. Downloads about 5 MB on install.',
    platforms: ['darwin-arm64', 'darwin-x64', 'linux-x64', 'linux-arm64', 'win32-x64'],
    translations: { 'zh-CN': { name: AB_VPN_NAME, description: '在你的电脑和手机之间建立你自己的 VPN。在一台电脑上启动它，其他电脑用加入码加入。无需其他服务器软件，也无需管理员密码。安装时下载约 5 MB。' } },
  },
]
/** own-vpn-736 (design): Your VPN's own status words (its server part says them; the card shows them in English). */
const VPN_TEXT = {
  starting: 'Starting…',
  off: 'Your VPN is installed but turned off on this node.',
  standby: (other) => `Not in use: ${other} is this node’s network provider.`,
  noVpn: 'No VPN found on this computer. Connect your VPN app.',
  vpnOff: 'Your VPN app is not connected on this computer.',
  found: (address) => `Connected to a VPN at ${address}. Use it in Nodes → Private network.`,
  foundSeveral: (count) => `Connected to ${count} VPNs. Choose one in Nodes → Private network.`,
  changed: (previous, address) => `The VPN this node used (${previous}) is not connected. A different VPN is connected at ${address}: choose it in Nodes → Private network.`,
  using: (address, range) => (range ? `Using your VPN: ${address} on ${range}.` : `Using your VPN: ${address}.`),
}

// The extensions' own status words (each extension's server part says them; the card shows them in English).
/** computers-baseline-refresh-808: the Computer Engine's (computer-engine/server/index.mjs TEXT and its install steps). */
const ENGINE_TEXT = {
  running: 'Running',
  stopped: 'Stopped: starts when an agent creates a computer',
  pins: ['Lima 2.3.1', 'Ubuntu 26.04', 'Docker Engine 29.10.2', 'Docker CLI 29.10.2'],
  creating: 'Creating the virtual machine',
  installingDocker: 'Installing Docker in the virtual machine',
  // windows-first-run-792 (design): Linux (autobyteus-800, proposed) checks the computer before any download.
  checking: 'Checking this computer for KVM and QEMU',
  noQemu: 'QEMU is not installed on this computer. Install it once in a terminal with the command below (it asks for your password), then Install again. Nothing was downloaded.',
  qemuCommand: 'sudo apt install --no-install-recommends qemu-system-x86 qemu-utils',
  // windows-engine-card-792 (DEC-014): on Windows the engine is the Linux build inside Your AutoByteus; AutoByteus,
  // WSL and the Linux belong to the app's setup (first start, Your AutoByteus row), not to the engine.
  windowsDescription: 'Runs computers for you and your agents in a small Linux virtual machine inside Your AutoByteus on this PC. Set up with Your AutoByteus at its first start. Each kind of computer downloads its image the first time (about 1.2 GB, or 2.3 GB with AutoByteus).',
  windowsDescriptionZh: '在这台电脑上你的 AutoByteus 内的一个小型 Linux 虚拟机中为你和你的智能体运行计算机。在第一次启动时随你的 AutoByteus 一起设置。每种计算机第一次使用时下载它的镜像（约 1.2 GB，带 AutoByteus 的为 2.3 GB）。',
}
const VOICE_TEXT = {
  // voice-input-providers-853 (design): the 1.0.0 carry-over at Update (contract C-7).
  keeping: 'Keeping your speech model and language',
}
const NET_TEXT = {
  starting: 'Starting the network program…',
  off: 'Tailscale is installed but turned off on this node.',
  notJoined: 'Not on your Tailscale network yet. Sign in with Tailscale below.',
  waitingApproval: 'Waiting for approval in your Tailscale admin console.',
  expired: 'Your Tailscale sign-in expired. Sign in again.',
  signedOut: 'Signed out of Tailscale. Sign in again.',
  unreachable: 'Tailscale can’t be reached from this computer. Trying again by itself.',
  joined: (name) => `Connected to your Tailscale network as ${name}.`,
  authKeyRefused: 'Tailscale did not accept that auth key: it may be mistyped, used or expired. Make a new one in the admin console under Settings → Keys.',
  notSetUp: 'No private network is set up on this node.',
}

// ---- The owner's tailnet (invented accounts, machines and addresses in 100.88.0.0/16)
const OWNER = 'alex@example.com'
const BOB = 'bob@example.com'
const CAROL = 'carol@example.com'
const DANA = 'dana@other.example'
const machinesFor = (seed) => [
  { id: 'nHm3cT0kCNTRL', name: 'home-mac', ip: '100.88.10.10', account: OWNER, sharedBy: null, online: true },
  { id: 'nL1nxB0xCNTRL', name: 'linux-box', ip: '100.88.30.30', account: OWNER, sharedBy: null, online: true },
  { id: 'n0ff1c3MCNTRL', name: 'office-mac', ip: '100.88.20.20', account: OWNER, sharedBy: null, online: false },
  { id: 'nR4spb3rCNTRL', name: 'raspberrypi', ip: '100.88.60.60', account: OWNER, sharedBy: null, online: true },
  { id: 'nPr1nt3rCNTRL', name: 'hall-printer', ip: '100.88.50.50', account: OWNER, sharedBy: null, online: true },
  { id: 'nB0bL4ptCNTRL', name: 'bob-laptop', ip: '100.88.40.40', account: BOB, sharedBy: null, online: true },
  { id: 'nC4r0lSvCNTRL', name: 'carol-server', ip: '100.88.70.70', account: CAROL, sharedBy: null, online: true },
  // A machine added with a tagged key belongs to the tag (no account); a machine shared from another tailnet.
  { id: 'nC1Rnn3rCNTRL', name: 'ci-runner', ip: '100.88.80.80', account: null, sharedBy: null, online: true },
  { id: 'nD4n4DskCNTRL', name: 'dana-desktop', ip: '100.88.90.90', account: DANA, sharedBy: seed === 'network_shared_unknown' ? '' : DANA, online: true },
]
const MACHINE = Object.fromEntries(machinesFor('').map((m) => [m.name, m.id]))
const HOME = { name: 'home-mac', ip: '100.88.10.10', id: MACHINE['home-mac'], account: OWNER }
const LINUX_MACHINE = { name: 'linux-box', ip: '100.88.30.30', id: MACHINE['linux-box'], account: OWNER }
/** `thisComputerNetwork: off`: the window's node (Docker 8001 on another computer) is on the tailnet as a machine of its own. */
const DOCKER_MACHINE = { name: 'docker-8001', ip: '100.88.31.31', id: 'nD0ck8001CNTRL', account: OWNER }

// Nodes the private and the local network find (their node IDs; linux-box is NODE_IDS.LINUX of network-world.mjs).
export const PRIVATE_NODE_IDS = {
  BOB: nodeIdOf('b0bL4pt0pPriv'), PI: nodeIdOf('r4spb3rryPriv'), DANA_DESKTOP: nodeIdOf('d4n4D3skt0pSh'), CAROL: nodeIdOf('c4r0lS3rvPriv'),
  DANA_MAC: nodeIdOf('d4n4M4cAddr'), EVE: nodeIdOf('3v3B0xAddr'), FRANK: nodeIdOf('fr4nkPcAddr'), STUDIO_MAC: nodeIdOf('stud10M4cL4n'),
  BOB_OLD: nodeIdOf('b0bL4pt0pL4n'), BUILD: 'srv_bu1ldS3rv3rN0deC0deQx7Rf2Lm9PdZt4Wn',
  // own-vpn-736 (design): nodes on the VPN
  MAC_MINI: nodeIdOf('m4cM1n1Vpn0'), SAM: nodeIdOf('s4mPcVpnN0de'),
  // autobyteus-vpn-945 (design)
  CLOUD: nodeIdOf('cl0udS3rv3rAb'), OFFICE_PC: nodeIdOf('0ff1c3PcAbVpn'),
}
const P = PRIVATE_NODE_IDS
/** Pairing took well under a second on one Mac; a few scripted seconds here, as in the approved designs. */
const ACCEPTS_MS = 7000
const DECLINES_MS = 6000
const SIGN_IN_MS = 3200
const AUTH_KEY_MS = 1600
const APPROVAL_MS = 10_000
const BACK_ONLINE_MS = 12_000
const RESTART_MS = 8000
const WARMING_MS = 4500

const LOG_DAY = '2026-11-21T18:4'
const seededLog = (id, seed) => id === VOICE ? [
  '2026-11-20T08:14:02.120Z install: voice-input 2.0.0 from https://downloads.example.com/extensions/voice-input-2.0.0.tar.gz',
  '2026-11-20T08:14:02.480Z package verified: its SHA-256 matches the signed list of extensions',
  '2026-11-20T08:14:03.010Z install: voice-input 2.0.0 installed',
  '2026-11-20T08:14:03.020Z start: starting',
  '2026-11-20T08:14:03.400Z start: started',
  '2026-11-22T09:02:41.300Z transcribe: 4.8 s of audio, language en, 1.9 s',
  '2026-11-22T09:05:10.800Z transcribe: 2.1 s of audio, no speech',
  ...(seed === 'voice_failed' ? ['2026-11-22T09:33:02.000Z install failed: The download stopped before it finished: its checksum did not match. Nothing was changed; install again to retry.'] : []),
] : [
  `${LOG_DAY}0:11.000Z install: private-network-tailscale 1.1.0 from https://downloads.example.com/extensions/private-network-tailscale-1.1.0.tar.gz`,
  `${LOG_DAY}0:11.900Z package verified: its SHA-256 matches the signed list of extensions`,
  `${LOG_DAY}1:02.000Z install: private-network-tailscale 1.1.0 installed`,
  `${LOG_DAY}1:02.010Z start: starting`,
  `${LOG_DAY}1:04.200Z start: started`,
  `${LOG_DAY}1:09.000Z joined the tailnet as home-mac (100.88.10.10)`,
]

/**
 * @param world the network world (`nodes`, `boundNodeId`, `extraListeners`, `reach`, `NODE_IDS`, `peerOf`, `listenAt`)
 * @param options the starting states (see above)
 */
export const attachPrivateNetwork = (world, options = {}) => {
  const { nodes, boundNodeId, N } = world
  // own-vpn-736 (design): `ownVpn: switch` starts with Tailscale on and joined.
  const vpnSeed = String(options.ownVpn || '')
  // `switch_two`: as `switch`, with two VPNs connected (the switch dialog asks which one); `switch_no_vpn`: with none.
  const switchSeed = ['switch', 'switch_two', 'switch_no_vpn'].includes(vpnSeed)
  const seed = String(options.extensions || (switchSeed ? 'network_joined' : ''))
  // voice-input-providers-853 (design): Voice Input's starting state (prototype/voice-input/voiceWorld.mjs).
  const voiceSeed = (() => { try { return globalThis.localStorage?.getItem('autobyteus.prototype.voice') || '' } catch { return '' } })()
  const catalogSeed = String(options.catalog || '')
  const pairingSeed = String(options.pairing || '')
  const localSeed = String(options.localDiscovery || '').split(',').map((s) => s.trim()).filter(Boolean)
  const thisComputerOff = options.thisComputerNetwork === 'off'
  const engineSeed = String(options.computerEngine || '')
  const abVpnSeed = String(options.abVpn || '')
  // windows-first-run-792 (design): the computer this window's app runs on.
  const hostOs = String(options.hostOs || '')
  const qemuPresent = () => { try { return Boolean(options.qemuPresent?.()) } catch { return false } }
  const embedded = N.E
  // own-vpn-736 (design): the node whose VPN and Your VPN the starting state describes: this window's node (this computer's own
  // node in its own window; another node in that node's window, e.g. `ownVpn: switch` with `electron_external`).
  const vpnHost = boundNodeId || embedded
  /** Starting states with Your VPN installed and on; those with a network in use (chosen by its range). */
  // `back`: Your VPN in use and Tailscale installed off (switching back); with `phone: remote_vpn` the window reaches its node
  // (Office Mac) at its VPN address 10.8.0.20.
  const remoteOverVpn = options.phone === 'remote_vpn'
  const VPN_INSTALLED_ON = ['used', 'vpn_off', 'large', 'mac_mini_request', 'vpn_changed', 'no_range', 'two_vpns', 'nothing_found', 'back']
  const VPN_CHOSEN = { used: '10.77.0.0/24', vpn_off: '10.77.0.0/24', large: '10.8.0.0/16', mac_mini_request: '10.77.0.0/24', vpn_changed: '10.77.0.0/24', nothing_found: '10.77.0.0/24', back: remoteOverVpn ? '10.8.0.0/24' : '10.77.0.0/24' }
  /** A node running in a container (Docker) has its own network namespace: it never sees the computer's VPN interface. */
  const runsInContainer = (nodeId) => Boolean(nodes[nodeId]?.docker)

  // ---------------------------------------------------------------- extensions (each node's extension manager)
  const platformOf = (nodeId) => (nodeId === embedded && seed === 'voice_not_available' ? 'linux-arm64'
    : nodeId === embedded && engineSeed === 'other_platform' ? 'darwin-x64'
      : nodeId === embedded && engineSeed === 'windows' ? 'win32-x64' : nodeId === embedded && hostOs === 'linux' ? 'linux-x64'
        : nodeId === embedded ? 'darwin-arm64' : 'linux-x64')
  const catalogOf = () => CATALOG.map((entry) => {
    if (entry.id === COMPUTER_ENGINE && (engineSeed === 'update' || engineSeed === 'update_steps')) return { ...entry, version: '1.1.0' }
    if (entry.id === COMPUTER_ENGINE && engineSeed === 'windows') return { ...entry, platforms: [...entry.platforms, 'win32-x64'] }
    if (entry.id === COMPUTER_ENGINE && hostOs === 'linux') return { ...entry, platforms: [...entry.platforms, 'linux-x64'] }
    if (entry.id !== VOICE) return entry
    if (seed === 'voice_update') return { ...entry, version: '2.1.0' }
    if (seed === 'voice_update_newer_contract' || seed === 'voice_newer_contract') return { ...entry, version: '3.0.0', contractVersion: 4 }
    return entry
  })
  /** One extension on one node: installed (version, on), a running Install or Update, a failure, the start running. */
  const record = (installed = null) => ({ installed, op: null, failure: null, startingUntil: 0, updateFailure: null })
  const tailscaleOn = (nodeId) => {
    if (switchSeed && nodeId === vpnHost) return true
    // The window's other node is on the private network while this computer's is not (`thisComputerNetwork: off`).
    if (thisComputerOff) return nodeId !== embedded && seed.startsWith('network_')
    return nodeId === embedded && seed.startsWith('network_')
  }
  const extensionsOf = {}
  const logs = {}
  /** voice-input-providers-853 (design): a node's Voice Input (its settings, server and status; prototype/voice-input/). A
   *  node in Docker on this Mac runs Linux on ARM, where the transcription server has no build. */
  const voiceOf = (nodeId) => voiceNode(nodeId, {
    isThisComputer: nodeId === embedded,
    platform: runsInContainer(nodeId) || (nodeId === embedded && (seed === 'voice_not_available' || voiceSeed === 'no_build')) ? 'linux-arm64' : platformOf(nodeId),
  })
  const ensureNode = (nodeId) => {
    if (extensionsOf[nodeId]) return extensionsOf[nodeId]
    const isEmbedded = nodeId === embedded
    let voice = isEmbedded || voiceOf(nodeId).state.installed ? record({ version: VOICE_VERSION, enabled: true }) : record()
    if (isEmbedded && ['fresh', 'voice_newer_contract', 'voice_not_available'].includes(seed)) voice = record()
    if (isEmbedded && options.legacyScenario === 'extension_missing') voice = record()
    if (isEmbedded && (seed === 'voice_failed' || options.legacyScenario === 'extension_error')) {
      voice = record()
      voice.failure = 'The download stopped before it finished: its checksum did not match. Nothing was changed; install again to retry.'
    }
    let network = record()
    if (tailscaleOn(nodeId)) network = record({ version: '1.1.0', enabled: seed !== 'network_off' })
    if (isEmbedded && seed === 'network_off') network = record({ version: '1.1.0', enabled: false })
    if (isEmbedded && seed === 'extension_broken') { network = record({ version: '1.1.0', enabled: true }); network.unreadable = 'package/extension.json: "platforms" must be a list' }
    if (isEmbedded && seed === 'network_restarting') network.startingUntil = later(RESTART_MS)
    // own-vpn-736 (design): Your VPN on this computer's node, by the `ownVpn` starting state.
    let ownVpn = record()
    if (nodeId === vpnHost && VPN_INSTALLED_ON.includes(vpnSeed)) ownVpn = record({ version: '1.0.0', enabled: true })
    if (nodeId === vpnHost && vpnSeed === 'off') ownVpn = record({ version: '1.0.0', enabled: false })
    if (nodeId === vpnHost && switchSeed) ownVpn = record({ version: '1.0.0', enabled: false })
    if (nodeId === vpnHost && vpnSeed === 'back') network = record({ version: '1.1.0', enabled: false })
    if (runsInContainer(nodeId)) ownVpn = record() // never on a node in Docker (it cannot see the computer's VPN)
    // computers-baseline-refresh-808: the Computer Engine on this computer's node, by the `computerEngine` starting state.
    let engine = record()
    if (isEmbedded && ['installed', 'running', 'update', 'update_steps', 'windows'].includes(engineSeed)) engine = record({ version: '1.0.0', enabled: true })
    if (isEmbedded && engineSeed === 'off') engine = record({ version: '1.0.0', enabled: false })
    if (isEmbedded && engineSeed === 'failed') engine.failure = 'Could not download Ubuntu 26.04: the download stopped before it finished. Nothing was changed; install again to retry.'
    if (runsInContainer(nodeId)) engine = record() // no virtual machine runs on a node in Docker
    // shared-file-system-834 (design): installed where its world says (this computer's node, linux-box, Office Mac).
    const sfs = !runsInContainer(nodeId) && !platformOf(nodeId).startsWith('win32') && sharedFs.installedOn(nodeId, N) ? record({ version: '1.0.0', enabled: sharedFs.enabledOn(nodeId, N) }) : record()
    // autobyteus-vpn-945 (design): installed and on where its world says (this computer's node, linux-box).
    const ab = abVpn.installedOn(nodeId, N) ? record({ version: '1.0.0', enabled: abVpn.enabledOn(nodeId, N) }) : record()
    if (nodeId === embedded && ab.installed && !network.installed && abVpnSeed === 'server_and_tailscale') network = record({ version: '1.1.0', enabled: false })
    extensionsOf[nodeId] = { [VOICE]: voice, [COMPUTER_ENGINE]: engine, [TAILSCALE]: network, [OWN_VPN]: ownVpn, [SHARED_FS]: sfs, [AB_VPN]: ab }
    logs[nodeId] = {
      [VOICE]: voice.installed || voice.failure ? seededLog(VOICE, seed) : [],
      [TAILSCALE]: network.installed ? seededLog(TAILSCALE, seed) : [],
      [COMPUTER_ENGINE]: engine.installed || engine.failure ? [
        `${LOG_DAY}3:00.000Z install: ${COMPUTER_ENGINE} 1.0.0 from https://downloads.example.com/extensions/${COMPUTER_ENGINE}-1.0.0.tar.gz`,
        `${LOG_DAY}3:00.400Z package verified: its SHA-256 matches the signed list of extensions`,
        `${LOG_DAY}3:00.500Z install: downloading Lima 2.3.1 from https://downloads.example.com/lima-2.3.1-Darwin-arm64.tar.gz`,
        `${LOG_DAY}3:09.000Z install: downloading Ubuntu 26.04 from https://downloads.example.com/ubuntu-26.04-server-cloudimg-arm64.img`,
        ...(engine.failure ? [`${LOG_DAY}5:41.000Z install failed: ${engine.failure}`] : [
          `${LOG_DAY}5:41.000Z install: creating the virtual machine`,
          `${LOG_DAY}6:30.000Z install: installing Docker in the virtual machine`,
          `${LOG_DAY}6:58.000Z install: the virtual machine is set up and stopped`,
          `${LOG_DAY}6:58.100Z install: ${COMPUTER_ENGINE} 1.0.0 installed`,
          `${LOG_DAY}6:58.110Z start: started`,
          ...(engineSeed === 'running' ? [`${LOG_DAY}8:12.000Z machine: started for a computer`] : []),
          ...(engineSeed === 'off' ? [`${LOG_DAY}9:00.000Z turned off`] : []),
        ]),
      ] : [],
      [OWN_VPN]: ownVpn.installed ? [`${LOG_DAY}2:00.000Z install: ${OWN_VPN} 1.0.0 installed`, `${LOG_DAY}2:00.010Z start: started`] : [],
      [AB_VPN]: ab.installed ? [`2026-12-24T07:50:00.000Z install: ${AB_VPN} 1.0.0 installed`, '2026-12-24T07:50:00.010Z start: started'] : [],
      [SHARED_FS]: sfs.installed ? [`2026-12-14T07:5${nodeId === N.E ? 5 : 0}:00.000Z install: ${SHARED_FS} 1.0.0 installed`, `2026-12-14T07:5${nodeId === N.E ? 5 : 0}:00.010Z start: started`] : [],
    }
    return extensionsOf[nodeId]
  }
  const log = (nodeId, id, line) => { ensureNode(nodeId); logs[nodeId][id].push(`${new Date().toISOString()} ${line}`) }

  // ---------------------------------------------------------------- the private network (the Tailscale extension's server part)
  /** Each node's membership: its state, its machine while it has one, until when a scripted change waits. */
  const membership = {}
  const membershipOf = (nodeId) => {
    if (membership[nodeId]) return membership[nodeId]
    const stateOfSeed = {
      network_not_joined: 'notJoined', network_approval: 'waitingApproval', network_expired: 'expired', network_signed_out: 'signedOut',
      network_unreachable: 'unreachable',
    }[seed] ?? 'joined'
    const onNetwork = tailscaleOn(nodeId) || (nodeId === embedded && ['network_off', 'extension_broken'].includes(seed))
    const machine = nodeId === embedded ? HOME : nodeId === N.LINUX ? LINUX_MACHINE : DOCKER_MACHINE
    membership[nodeId] = {
      state: onNetwork ? (nodeId === embedded || thisComputerOff ? stateOfSeed : 'joined') : 'notJoined',
      machine: onNetwork && stateOfSeed !== 'notJoined' && stateOfSeed !== 'waitingApproval' ? machine : null,
      lastMachine: machine,
      until: 0, next: null,
      machines: thisComputerOff ? [...machinesFor(seed).map((m) => (m.name === 'home-mac' ? { ...m, online: false } : m)), { ...DOCKER_MACHINE, sharedBy: null, online: true }] : machinesFor(seed),
    }
    // linux-box is on the owner's tailnet whenever this computer's node is (it was set up earlier).
    if (nodeId === N.LINUX && seed.startsWith('network_')) membership[nodeId] = { ...membership[nodeId], state: 'joined', machine: LINUX_MACHINE }
    return membership[nodeId]
  }
  /** The scripted actors: the admin approves, Tailscale comes back, a sign-in finishes in the browser. */
  const tickNetwork = (nodeId) => {
    const m = membershipOf(nodeId)
    if (m.state === 'waitingApproval' && !m.until) { m.until = later(APPROVAL_MS); m.next = 'joined' }
    if (m.state === 'unreachable' && !m.until) { m.until = later(BACK_ONLINE_MS); m.next = 'joined' }
    if (m.until && Date.now() >= m.until) {
      m.state = m.next; m.until = 0; m.next = null
      if (m.state === 'joined') { m.machine = m.lastMachine; log(nodeId, TAILSCALE, `joined the tailnet as ${m.machine.name} (${m.machine.ip})`) }
    }
    return m
  }
  // ---------------------------------------------------------------- own-vpn-736 (design): the VPN this computer is on
  // What the node sees of its network interfaces: VPN interfaces (no hardware address), each with this computer's VPN address
  // and range (the VPN app made them; AutoByteus never connects them) and whether it is connected now; and the network the
  // owner chose with "Use this network", stored by its range (macOS renumbers utun interfaces), so the node uses it again by
  // itself when the same VPN comes back, and offers a different one instead of using it silently. The range comes from the
  // interface's netmask, else from the VPN's routes (macOS WireGuard often gives a /32 address); `null` when neither says it.
  const vpnState = {}
  const keyOfVpn = (v) => v.range ?? `${v.address}/32`
  const vpnStateOf = (nodeId) => {
    if (vpnState[nodeId]) return vpnState[nodeId]
    if (nodeId !== vpnHost || vpnSeed === 'no_vpn' || vpnSeed === 'switch_no_vpn' || runsInContainer(nodeId)) return (vpnState[nodeId] = { vpns: [], chosen: null })
    const macMini = vpnSeed === 'mac_mini' || vpnSeed === 'mac_mini_request'
    const main = {
      address: vpnSeed === 'large' ? '10.8.14.2' : macMini ? '10.77.0.1' : remoteOverVpn ? '10.8.0.20' : '10.77.0.2',
      range: vpnSeed === 'large' ? '10.8.0.0/16' : vpnSeed === 'no_range' ? null : remoteOverVpn ? '10.8.0.0/24' : '10.77.0.0/24',
      interface: macMini ? 'utun6' : 'utun4', connected: vpnSeed !== 'vpn_off',
    }
    const vpns = vpnSeed === 'vpn_changed' ? [{ address: '10.9.0.4', range: '10.9.0.0/24', interface: 'utun4', connected: true }]
      : vpnSeed === 'two_vpns' || vpnSeed === 'switch_two' ? [main, { address: '172.20.4.17', range: '172.20.0.0/16', interface: 'utun6', connected: true }]
        : [main]
    return (vpnState[nodeId] = { vpns, chosen: VPN_CHOSEN[vpnSeed] ?? null })
  }
  const factsOfVpn = (v) => ({ address: v.address, range: v.range, interface: v.interface, searchable: vpnSearchable(v) })
  /** The node's VPN now: the chosen one while connected, else what it is offered (the connected ones). */
  const vpnOf = (nodeId) => {
    const st = vpnStateOf(nodeId)
    const connected = st.vpns.filter((v) => v.connected)
    const chosenVpn = st.chosen ? st.vpns.find((v) => keyOfVpn(v) === st.chosen) ?? null : null
    const current = (chosenVpn?.connected ? chosenVpn : null) ?? connected[0] ?? chosenVpn ?? st.vpns[0] ?? null
    return {
      present: st.vpns.length > 0, connected: Boolean(current?.connected), used: Boolean(st.chosen), chosen: st.chosen,
      inUse: Boolean(chosenVpn?.connected), offers: connected, address: current?.address ?? null, range: current?.range ?? null,
      interface: current?.interface ?? null,
    }
  }
  /** A range this node can look through by asking each address (up to /24; a larger or unknown one is added to by access code only). */
  const vpnSearchable = (vpn) => Boolean(vpn.range) && Number(String(vpn.range).split('/')[1]) >= 24
  const providerNameOf = (id) => CATALOG.find((entry) => entry.id === id)?.name ?? id
  /** The provider that is on (the role allows one), else the first installed one, else none. */
  /** autobyteus-vpn-945: our VPN's status on a node; and its nodes answer at their VPN addresses while they are on it. */
  const abVpnOf = (nodeId) => abVpn.status(nodeId, N, { container: runsInContainer(nodeId) })
  const AB_NODE = { home: embedded, linux: N.LINUX, cloud: P.CLOUD, 'office-pc': P.OFFICE_PC }
  const abVpnNodes = (nodeId) => {
    if (activeProviderId(nodeId) !== AB_VPN || !ensureNode(nodeId)[AB_VPN].installed.enabled) return []
    return abVpn.nodesOnVpn(nodeId, N).map(([ip, key, name]) => ({ nodeId: AB_NODE[key], name, ip }))
  }
  const listenOnAbVpn = (nodeId) => { for (const n of abVpnNodes(nodeId)) world.answerAt(`${n.ip}:29695`, n.nodeId) }
  const activeProviderId = (nodeId) => {
    const all = ensureNode(nodeId)
    const usable = PROVIDERS.filter((id) => all[id].installed && !all[id].unreadable && !all[id].op)
    return usable.find((id) => all[id].installed.enabled) ?? usable[0] ?? null
  }
  const networkProviderOf = (nodeId) => {
    const id = activeProviderId(nodeId)
    return id ? ensureNode(nodeId)[id] : null
  }
  const providerRunning = (nodeId) => {
    const rec = networkProviderOf(nodeId)
    return Boolean(rec?.installed.enabled && Date.now() >= rec.startingUntil)
  }
  /** Your VPN's own status: what its card and the Private network card say. */
  const ownVpnStatus = (nodeId) => {
    const rec = ensureNode(nodeId)[OWN_VPN]
    const vpn = vpnOf(nodeId)
    const other = PROVIDERS.find((id) => id !== OWN_VPN && ensureNode(nodeId)[id].installed?.enabled)
    const facts = vpn.present ? factsOfVpn(vpn) : null
    const offers = vpn.offers.map(factsOfVpn)
    const base = { vpn: facts, used: vpn.used, offers: [], previous: null }
    if (!rec.installed) return { ...base, state: 'notInstalled', ready: false, message: '', used: false }
    if (!rec.installed.enabled) return { ...base, state: other ? 'standby' : 'off', ready: false, message: other ? VPN_TEXT.standby(providerNameOf(other)) : VPN_TEXT.off, other: other ?? null }
    if (Date.now() < rec.startingUntil) return { ...base, state: 'starting', ready: false, message: VPN_TEXT.starting }
    if (vpn.inUse) return { ...base, state: 'using', ready: true, message: VPN_TEXT.using(vpn.address, vpn.range), used: true, alsoConnected: offers.filter((o) => o.address !== vpn.address) }
    // The chosen VPN is gone and a different one is connected: offered again, never used silently.
    if (vpn.used && offers.length) return { ...base, state: 'changed', ready: false, message: VPN_TEXT.changed(vpn.chosen, offers[0].address), offers, previous: vpn.chosen }
    if (vpn.used) return { ...base, state: 'vpnOff', ready: false, message: VPN_TEXT.vpnOff, previous: vpn.chosen }
    if (!offers.length) return { ...base, state: 'noVpn', ready: false, message: VPN_TEXT.noVpn, vpn: null, used: false }
    return { ...base, state: 'found', ready: false, message: offers.length > 1 ? VPN_TEXT.foundSeveral(offers.length) : VPN_TEXT.found(offers[0].address), offers, used: false }
  }
  /** As the private network's overview (GraphQL `privateNetwork`) sees Your VPN: joined while it uses a connected VPN. */
  const ownVpnOverview = (nodeId) => {
    const s = ownVpnStatus(nodeId)
    const vpn = vpnOf(nodeId)
    if (s.state === 'using') return { state: 'joined', message: s.message, machine: { name: nodes[nodeId]?.selfName ?? 'this node', ip: vpn.address, id: `vpn-${vpn.interface}`, account: null }, machines: [], possiblyBlocked: [] }
    return { state: s.state === 'vpnOff' ? 'unreachable' : 'notJoined', message: s.message, machine: null, machines: [], possiblyBlocked: [] }
  }
  /** The extension's `status` action (and its card's status line). */
  const networkStatus = (nodeId) => {
    const rec = networkProviderOf(nodeId)
    if (!rec) return null
    if (activeProviderId(nodeId) === AB_VPN) { const s = abVpnOf(nodeId); return { state: s.online ? 'joined' : 'notJoined', ready: Boolean(s.online), message: abVpn.cardStatus(nodeId, N).message, machine: null } }
    if (activeProviderId(nodeId) === OWN_VPN) { const s = ownVpnStatus(nodeId); return { state: s.ready ? 'joined' : 'notJoined', ready: s.ready, message: s.message, machine: null } }
    if (!rec.installed.enabled) return { state: 'notJoined', ready: false, message: NET_TEXT.off, machine: null }
    if (Date.now() < rec.startingUntil) return { state: 'notJoined', ready: false, message: NET_TEXT.starting, machine: null }
    const m = tickNetwork(nodeId)
    const message = m.state === 'joined' ? NET_TEXT.joined(m.machine.name) : NET_TEXT[m.state]
    return { state: m.state, ready: m.state === 'joined', message, machine: m.state === 'joined' ? m.machine : null, lastMachine: m.lastMachine }
  }
  /** The node's private network now (GraphQL `privateNetwork`): `notSetUp` without a provider that is on. */
  const overviewOf = (nodeId) => {
    if (activeProviderId(nodeId) === AB_VPN && networkProviderOf(nodeId)?.installed.enabled) {
      const s = abVpnOf(nodeId)
      return { state: s.online ? 'joined' : 'notJoined', message: abVpn.cardStatus(nodeId, N).message, machine: s.online ? { name: s.computer, ip: s.ip, id: 'ab-vpn', account: null } : null, machines: [], possiblyBlocked: [] }
    }
    if (!providerRunning(nodeId)) {
      const rec = networkProviderOf(nodeId)
      if (rec?.installed.enabled) return { state: 'unreachable', message: activeProviderId(nodeId) === OWN_VPN ? VPN_TEXT.starting : NET_TEXT.starting, machine: null, machines: [], possiblyBlocked: [] }
      return { state: 'notSetUp', message: NET_TEXT.notSetUp, machine: null, machines: [], possiblyBlocked: [] }
    }
    if (activeProviderId(nodeId) === OWN_VPN) return ownVpnOverview(nodeId)
    const status = networkStatus(nodeId)
    const m = membershipOf(nodeId)
    const joined = status.state === 'joined'
    return {
      state: status.state, message: status.message, machine: status.machine,
      machines: joined ? m.machines.map((machine) => ({ ...machine, sharedBy: machine.sharedBy || null })) : [],
      // autobyteus-661 REQ-017: online on the network, but not answering AutoByteus when last asked (network_blocked: linux-box).
      possiblyBlocked: joined && seed === 'network_blocked' && nodeId === embedded ? [{ nodeId: N.LINUX, name: 'linux-box' }] : [],
    }
  }
  const actionFailed = (message, code = 'ACTION_FAILED', status = 500) => ({ status, json: { code, message } })
  /** The Tailscale extension's actions (its page calls them through AutoByteus's bridge). */
  const tailscaleAction = (nodeId, action, input) => {
    const m = membershipOf(nodeId)
    const status = () => { const s = networkStatus(nodeId); return { state: s.state, message: s.message, machine: s.machine, ...(s.machine ? {} : { lastMachine: s.lastMachine }) } }
    switch (action) {
      case 'status': return { status: 200, json: { output: status() } }
      case 'machines': return { status: 200, json: { output: m.state === 'joined' ? structuredClone(m.machines).map((machine) => ({ ...machine, sharedBy: machine.sharedBy || null })) : [] }, delayMs: 200 }
      case 'relay': return { status: 200, json: { output: { port: 41641, credential: 'relay-credential-invented' } } }
      case 'signIn': {
        // The login link opens in the owner's browser; the sign-in finishes there (scripted, a few seconds later).
        if (m.state !== 'joined') { m.until = later(SIGN_IN_MS); m.next = 'joined' }
        log(nodeId, TAILSCALE, 'sign-in: the login link was opened')
        return { status: 200, json: { output: { loginUrl: 'https://login.tailscale.example/a/5f0c2b7e9d41' } }, delayMs: 400 }
      }
      case 'useAuthKey': {
        const key = String(input?.key ?? '').trim()
        if (!/^tskey-auth-[A-Za-z0-9-]{12,}$/.test(key)) return { ...actionFailed(NET_TEXT.authKeyRefused), delayMs: AUTH_KEY_MS }
        m.state = 'joined'; m.machine = m.lastMachine; m.until = 0; m.next = null
        log(nodeId, TAILSCALE, `joined the tailnet with an auth key as ${m.machine.name} (${m.machine.ip})`)
        return { status: 200, json: { output: status() }, delayMs: AUTH_KEY_MS }
      }
      case 'leave': {
        m.state = 'notJoined'; m.machine = null; m.until = 0; m.next = null
        visibility[nodeId] = { ...visibilityOf(nodeId), privateNetwork: false }
        log(nodeId, TAILSCALE, 'left the tailnet')
        return { status: 200, json: { output: status() }, delayMs: 1200 }
      }
      default: return actionFailed(`${TAILSCALE} has no action ${action}.`, 'UNKNOWN_ACTION', 404)
    }
  }
  const voiceAction = (nodeId, action, input) => {
    const voice = voiceOf(nodeId)
    if (action === 'transcribe') {
      const current = voice.status()
      if (!current.ready) return actionFailed(current.message)
      return { status: 200, json: { output: { text: 'This is a synthetic transcription.', noSpeech: false, detectedLanguage: 'en' } }, delayMs: 900 }
    }
    const answer = voice.action(action, input)
    if (answer.error === null) return actionFailed(`${VOICE} has no action ${action}.`, 'UNKNOWN_ACTION', 404)
    if (answer.error) return actionFailed(answer.error)
    if (action !== 'getSettings' && action !== 'revealApiKey') log(nodeId, VOICE, `settings: ${action}`)
    return { status: 200, json: { output: answer.output }, delayMs: action === 'getSettings' ? 60 : 350 }
  }

  // own-vpn-736 (design): Your VPN's actions (the Nodes page's Private network card and its own page call them).
  const VPN_LOOK_MS = 1600
  /** Chooses a connected VPN (by its address; the only one when none is named) and stores it by its range. */
  const chooseVpn = (nodeId, address) => {
    const st = vpnStateOf(nodeId)
    const connected = st.vpns.filter((v) => v.connected)
    const v = address ? connected.find((c) => c.address === address) : connected.length === 1 ? connected[0] : null
    if (!v) return null
    st.chosen = keyOfVpn(v)
    log(nodeId, OWN_VPN, v.range ? `use network: accepting connections from ${v.range} (${v.interface})` : `use network: accepting connections over ${v.interface} (its range is not known)`)
    return v
  }
  const ownVpnAction = (nodeId, action, input) => {
    const vpn = vpnOf(nodeId)
    const status = () => ({ status: 200, json: { output: ownVpnStatus(nodeId) } })
    switch (action) {
      case 'status': return status()
      case 'useNetwork': {
        if (!vpn.offers.length) return actionFailed(VPN_TEXT.noVpn, 'VPN_NOT_CONNECTED', 409)
        if (!chooseVpn(nodeId, input?.address ?? null)) return actionFailed('Choose one of the connected VPNs.', 'VPN_NOT_CHOSEN', 400)
        return { ...status(), delayMs: 700 }
      }
      case 'stopUsing': {
        vpnStateOf(nodeId).chosen = null
        visibility[nodeId] = { ...visibilityOf(nodeId), privateNetwork: false }
        log(nodeId, OWN_VPN, `stopped using ${vpn.chosen}`)
        return { ...status(), delayMs: 500 }
      }
      case 'look': {
        // Asks every address of the range "who are you?"; only nodes switched to "Visible on my VPN" answer (1.6 s for a /24).
        const s = ownVpnStatus(nodeId)
        if (s.state !== 'using') return { status: 200, json: { output: { state: s.state, nodes: [] } } }
        if (!vpn.range) return { status: 200, json: { output: { state: 'rangeUnknown', range: null, nodes: [] } } }
        if (!vpnSearchable(vpn)) return { status: 200, json: { output: { state: 'tooLarge', range: vpn.range, nodes: [] } } }
        const known = new Set((nodes[nodeId]?.peers ?? []).map((p) => p.nodeId))
        const found = VPN_VISIBLE.filter((n) => n.nodeId !== nodeId && !known.has(n.nodeId)).map((n) => ({ nodeId: n.nodeId, name: n.name, address: `http://${n.address}` }))
        return { status: 200, json: { output: { state: 'using', range: vpn.range, nodes: found } }, delayMs: VPN_LOOK_MS }
      }
      default: return actionFailed(`${OWN_VPN} has no action ${action}.`, 'UNKNOWN_ACTION', 404)
    }
  }

  // ---------------------------------------------------------------- the extension list as the node's GraphQL answers it
  // computers-baseline-refresh-808: the source's node supports contracts 1 to 3 (the Computer Engine is 3).
  const SUPPORTED_CONTRACTS = [1, 2, 3]
  const supported = (entry) => SUPPORTED_CONTRACTS.includes(entry.contractVersion ?? 1)
  const compare = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i += 1) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) - (y[i] ?? 0); return 0 }
  const catalogStatus = () => (catalogSeed === 'unverified' ? 'unverified' : catalogSeed === 'offline' ? 'unreachable' : 'verified')
  /** Finishes the scripted steps whose time has come (an install, an update, a start). */
  const tickExtensions = (nodeId) => {
    const all = ensureNode(nodeId)
    for (const [id, rec] of Object.entries(all)) {
      if (!rec.op) continue
      const step = rec.op.steps.find((s) => Date.now() < s.until)
      if (step) { rec.op.progress = { message: step.message, percent: step.percent }; continue }
      const entry = catalogOf().find((e) => e.id === id)
      // windows-first-run-792 (design): the engine's check found no QEMU (Linux): nothing was downloaded.
      if (rec.op.failWith) { rec.failure = rec.op.failWith; rec.failureCommand = ENGINE_TEXT.qemuCommand; log(nodeId, id, `install failed: ${rec.op.failWith}`); rec.op = null; continue }
      if (rec.op.kind === 'install') {
        // autobyteus-736: one network provider is on per node; a second one installs turned off (it waits for a switch).
        const roleTaken = PROVIDERS.includes(id) && PROVIDERS.some((other) => other !== id && all[other].installed?.enabled)
        rec.installed = { version: entry.version, enabled: !roleTaken }
        if (id === VOICE) voiceOf(nodeId).setInstalled(true)
        if (id === AB_VPN) abVpn.setInstalled(nodeId, N, !roleTaken)
        if (roleTaken) { log(nodeId, id, `install: ${id} ${entry.version} installed (turned off: another network provider is on)`); rec.op = null; continue }
        log(nodeId, id, `install: ${id} ${entry.version} installed`)
        log(nodeId, id, 'start: starting')
        // voice-input-providers-853 (design): a fresh Voice Input has no provider yet, so nothing starts.
        rec.startingUntil = id === VOICE ? 0 : later([OWN_VPN, SHARED_FS, AB_VPN].includes(id) ? 1000 : 2500)
        if (id === AB_VPN) abVpn.setInstalled(nodeId, N, true)
        if (id === SHARED_FS) sharedFs.setInstalled(nodeId, N)
        if (id === TAILSCALE) { const m = membershipOf(nodeId); m.state = 'notJoined'; m.machine = null }
        if (id === COMPUTER_ENGINE && nodeId === embedded) options.onEngineChange?.(true)
      } else {
        rec.installed = { ...rec.installed, version: entry.version }
        log(nodeId, id, `update: ${id} ${entry.version} installed`)
      }
      rec.op = null
    }
    return all
  }
  const itemOf = (nodeId, entry) => {
    const rec = tickExtensions(nodeId)[entry.id]
    const platform = platformOf(nodeId)
    const shown = entry.id === COMPUTER_ENGINE && platform.startsWith('win32')
      ? { ...entry, description: ENGINE_TEXT.windowsDescription, translations: { 'zh-CN': { name: entry.translations['zh-CN'].name, description: ENGINE_TEXT.windowsDescriptionZh } } }
      : entry
    const base = {
      __typename: 'ExtensionItemGql', id: entry.id, name: shown.name, description: shown.description, translations: shown.translations ?? null,
      platforms: shown.platforms, provides: shown.provides ?? null, networkKind: entry.id === OWN_VPN ? 'routed' : null, catalogVersion: entry.version, notAvailableReason: null, progress: null,
      installedVersion: rec.installed?.version ?? null, enabled: null, ready: null, message: null, starting: false, update: null, failureMessage: null,
      hostCommand: null,
    }
    if (rec.op) return { ...base, state: rec.op.kind === 'install' ? 'installing' : 'updating', progress: { __typename: 'ExtensionProgressGql', ...rec.op.progress } }
    if (rec.failure) return { ...base, state: 'failed', enabled: rec.installed ? rec.installed.enabled : null, failureMessage: rec.failure, hostCommand: rec.failureCommand ?? null }
    if (rec.unreadable) return { ...base, state: 'failed', enabled: true, failureMessage: `Its installed files cannot be read: ${rec.unreadable}` }
    if (!rec.installed) {
      if (!supported(entry)) return { ...base, state: 'notAvailableHere', notAvailableReason: 'newerAutoByteus' }
      // The node's order (autobyteus-770): newer AutoByteus, then container, then platform. A node in a container never sees
      // the computer's VPN (Your VPN), and runs no virtual machine (the Computer Engine).
      if ((entry.id === OWN_VPN || entry.id === COMPUTER_ENGINE || entry.id === SHARED_FS) && runsInContainer(nodeId)) return { ...base, state: 'notAvailableHere', notAvailableReason: 'container' }
      if (!entry.platforms.includes(platform)) return { ...base, state: 'notAvailableHere', notAvailableReason: 'platform' }
      return { ...base, state: 'notInstalled' }
    }
    const starting = Date.now() < rec.startingUntil
    if (!starting && rec.startingUntil) { rec.startingUntil = 0; log(nodeId, entry.id, 'start: started') }
    let status
    // voice-input-providers-853 (design): the card shows Voice Input's own status, on or off.
    if (entry.id === VOICE) status = voiceOf(nodeId).status()
    // The node asks the engine's status on or off: its machine runs only while an agent has a computer.
    else if (entry.id === COMPUTER_ENGINE) status = { ready: true, message: engineSeed === 'running' && rec.installed.enabled ? ENGINE_TEXT.running : ENGINE_TEXT.stopped }
    else if (entry.id === OWN_VPN) { const s = ownVpnStatus(nodeId); status = { ready: s.ready, message: s.message } }
    // shared-file-system-834 (design): its server part's line: sharing, connected, or a share that can't be reached.
    else if (entry.id === SHARED_FS) status = sharedFs.cardStatus(nodeId, N)
    // autobyteus-vpn-945 (design): its own line, on or off, and what turning it off or removing it ends.
    else if (entry.id === AB_VPN) { const other = PROVIDERS.find((id) => id !== AB_VPN && ensureNode(nodeId)[id].installed?.enabled); status = abVpn.cardStatus(nodeId, N, { other: other ? providerNameOf(other) : null, enabled: rec.installed.enabled }) }
    else if (!rec.installed.enabled) status = { ready: false, message: NET_TEXT.off }
    else { const s = networkStatus(nodeId); status = { ready: s.ready, message: s.message } }
    const newer = compare(entry.version, rec.installed.version) > 0 && entry.platforms.includes(platform)
    return {
      ...base, state: 'installed', enabled: rec.installed.enabled, ready: status.ready, message: rec.updateFailure ?? status.message, starting,
      // shared-file-system-834 (design, DC-006, DC-007): the status line in other languages, and what turning it off stops.
      turnOffWarning: status.turnOff ?? null,
      // autobyteus-vpn-945 (design, proposed): what Remove ends, in the extension's own words; and that it is not set up yet:
      // nothing is wrong, so every network provider then looks neutral.
      removeWarning: status.remove ?? null,
      needsSetup: rec.installed.enabled && ((entry.id === AB_VPN && abVpnOf(nodeId).state === 'new') || (entry.id === TAILSCALE && membershipOf(nodeId).state === 'notJoined')
        || (entry.id === OWN_VPN && !ownVpnStatus(nodeId).used && !status.ready)),
      statusTranslations: status.zh && !rec.updateFailure ? { 'zh-CN': { message: status.zh, turnOffWarning: status.turnOffZh ?? null, removeWarning: status.removeZh ?? null } } : null,
      update: !newer ? 'none' : supported(entry) ? 'available' : 'needsNewerAutoByteus',
    }
  }
  const offeredHere = (nodeId) => catalogOf().filter((entry) => entry.offeredOn === 'every-node' || nodeId === embedded)
  const listOf = (nodeId) => ({
    __typename: 'ExtensionListGql', catalog: catalogStatus(), platform: platformOf(nodeId),
    extensions: offeredHere(nodeId).map((entry) => itemOf(nodeId, entry)),
  })
  const extensionError = (message, code) => fail(message, code)
  const lifecycle = (nodeId, id, kind, enabled) => {
    const entry = offeredHere(nodeId).find((e) => e.id === id)
    if (!entry) return extensionError(`${id} is not offered on this node.`, 'EXTENSION_NOT_OFFERED')
    const rec = tickExtensions(nodeId)[id]
    if (rec.op) return extensionError(`${id} is being installed, updated or removed.`, 'EXTENSION_BUSY')
    if (kind === 'install' || kind === 'update') {
      if (catalogStatus() !== 'verified') return extensionError('The list of extensions could not be verified or reached; nothing can be installed or updated now.', 'EXTENSION_CATALOG_NOT_VERIFIED')
      const voice = id === VOICE
      const steps = voice
        // voice-input-providers-853 (design, REQ-001): Install fetches only the small extension; no model.
        ? [[`Downloading ${entry.name} ${entry.version}`, null, 1400], ...(kind === 'update' ? [[VOICE_TEXT.keeping, null, 1600]] : [])]
        : id === OWN_VPN || id === SHARED_FS ? [[`Installing ${entry.name} ${entry.version}`, null, 1400]]
        : id === AB_VPN ? [[`Downloading ${entry.name} ${entry.version}`, null, 1800]]
        // computers-baseline-refresh-808: the engine downloads its four pinned files, then sets up its machine (scripted, seconds).
        // shared-folders-808 (design, REQ-026): an Update replaces the programs in place and keeps the machine and its computers.
        : id === COMPUTER_ENGINE && kind === 'update' ? [[`Downloading ${entry.name} ${entry.version}`, null, 900],
          ['Stopping the virtual machine', null, 1800], ['Replacing Lima (2.3.1 → 2.3.2)', null, 700],
          ['Starting the virtual machine', null, 1600], ['Updating Docker in the virtual machine (29.10.2 → 29.10.3)', null, 1200]]
        // windows-first-run-792 (design): on Linux the engine first checks the computer; without QEMU it stops there.
        : id === COMPUTER_ENGINE && platformOf(nodeId).startsWith('linux') && !qemuPresent() ? [[ENGINE_TEXT.checking, null, 1400]]
        : id === COMPUTER_ENGINE ? [...(platformOf(nodeId).startsWith('linux') ? [[ENGINE_TEXT.checking, null, 900]] : []), [`Downloading ${entry.name} ${entry.version}`, null, 900],
          ...ENGINE_TEXT.pins.flatMap((label, index) => [[`Downloading ${label} (${index + 1} of 4)`, null, 400],
            ...[25, 60, 100].map((p) => [`Downloading ${label} (${index + 1} of 4)`, p, 500])]),
          [ENGINE_TEXT.creating, null, 2500], [ENGINE_TEXT.installingDocker, null, 2000]]
        : [[`Downloading ${entry.name} ${entry.version}`, null, 1000], ...[0, 35, 70, 100].map((p) => [`Downloading the network program · ${Math.round(31 * p / 100)} of 31 MB`, p, 700]), ['Checking the network program', null, 1200]]
      let at = Date.now()
      rec.op = { kind, progress: { message: steps[0][0], percent: steps[0][1] }, steps: steps.map(([message, percent, ms]) => ({ message, percent, until: (at += ms) })) }
      rec.failure = null; rec.unreadable = null; rec.failureCommand = null
      if (id === COMPUTER_ENGINE && kind === 'install' && platformOf(nodeId).startsWith('linux') && !qemuPresent()) rec.op.failWith = ENGINE_TEXT.noQemu
      log(nodeId, id, `${kind}: ${kind === 'install' ? `${id} ${entry.version}` : `to ${entry.version}`} from https://downloads.example.com/extensions/${id}-${entry.version}.tar.gz`)
      log(nodeId, id, 'package verified: its SHA-256 matches the signed list of extensions')
    } else if (kind === 'remove') {
      if (!rec.installed && !rec.failure && !rec.unreadable) return extensionError(`${id} is not installed.`, 'EXTENSION_NOT_INSTALLED')
      Object.assign(rec, record())
      logs[nodeId][id] = []
      if (id === TAILSCALE) { membership[nodeId] = null; delete membership[nodeId]; visibility[nodeId] = { ...visibilityOf(nodeId), privateNetwork: false } }
      if (id === VOICE) voiceOf(nodeId).removed()
      if (id === COMPUTER_ENGINE && nodeId === embedded) options.onEngineChange?.(false)
      if (id === SHARED_FS) sharedFs.removeFrom(nodeId, N)
      if (id === AB_VPN) { abVpn.removeFrom(nodeId, N); delete visibility[nodeId] }
      if (id === OWN_VPN) { vpnStateOf(nodeId).chosen = null; visibility[nodeId] = { ...visibilityOf(nodeId), privateNetwork: false } }
    } else {
      if (!rec.installed) return extensionError(`${id} is not installed.`, 'EXTENSION_NOT_INSTALLED')
      const taken = enabled && PROVIDERS.includes(id) ? PROVIDERS.find((other) => other !== id && ensureNode(nodeId)[other].installed?.enabled) : null
      if (taken) return extensionError(`${providerNameOf(taken)} already provides this node’s private network. Switch providers instead.`, 'EXTENSION_ROLE_TAKEN')
      rec.installed = { ...rec.installed, enabled }
      if (id === SHARED_FS) sharedFs.setEnabled(nodeId, N, enabled)
      if (id === AB_VPN) abVpn.setEnabled(nodeId, N, enabled)
      log(nodeId, id, enabled ? 'turned on' : 'turned off')
      if (enabled) {
        // voice-input-providers-853 (design): only the built-in server has something to load when turned on.
        const loads = id !== VOICE || voiceOf(nodeId).state.provider?.kind === 'built-in'
        if (id === VOICE) voiceOf(nodeId).started()
        rec.startingUntil = loads ? later(id === VOICE ? WARMING_MS : 1500) : 0
        log(nodeId, id, 'start: starting')
      } else rec.startingUntil = 0
    }
    return { data: { [{ install: 'installExtension', update: 'updateExtension', remove: 'removeExtension', switch: 'setExtensionEnabled' }[kind]]: itemOf(nodeId, entry) } }
  }

  // ---------------------------------------------------------------- finding nodes, visibility, pairing
  const visibility = {}
  const visibilityOf = (nodeId) => visibility[nodeId] ?? (visibility[nodeId] = {
    privateNetwork: (nodeId === embedded && seed.startsWith('network_') && !['network_off', 'network_not_joined', 'network_approval'].includes(seed)) || (nodeId === vpnHost && ['used', 'vpn_off', 'mac_mini_request', 'back'].includes(vpnSeed))
      // autobyteus-vpn-945 (design): on our own VPN only the owner's added devices are there, so a node is visible from the start.
      || Boolean(ensureNode(nodeId)[AB_VPN].installed?.enabled),
    localNetwork: nodeId === embedded && localSeed.includes('visible'),
  })
  if (localSeed.includes('allowed') || localSeed.includes('visible')) {
    const facts = world.networkOf(embedded)
    if (facts.localNetwork) world.setNetworkAllowed(embedded, facts.localNetwork.networkId, true)
  }
  const localAllowed = (nodeId) => world.networkOf(nodeId).localNetwork?.allowed === true

  // Who answers a pair request, and how (by node ID): the other owner accepts or declines after a few seconds; an older
  // AutoByteus does not take the request. Any other node's owner has not answered yet.
  const ANSWER = { [P.BOB]: 'accept', [P.BOB_OLD]: 'accept', [P.DANA_MAC]: 'accept', [P.PI]: 'decline', [P.EVE]: 'decline', [P.DANA_DESKTOP]: 'accept', [P.STUDIO_MAC]: 'decline' }
  const FOUND_ON_PRIVATE = [
    { nodeId: N.LINUX, name: 'linux-box', machine: 'linux-box' },
    { nodeId: P.BOB, name: 'bob-laptop', machine: 'bob-laptop' },
    { nodeId: P.PI, name: 'raspberrypi', machine: 'raspberrypi' },
    { nodeId: P.DANA_DESKTOP, name: 'dana-desktop', machine: 'dana-desktop' },
  ]
  const LOCAL_ANNOUNCED = [
    { nodeId: P.DANA_MAC, name: 'dana-mac', address: '192.168.1.30:29695' },
    // Also on the tailnet (the same node as under Found on your private network): shown once, under the private network.
    { nodeId: P.BOB, name: 'bob-laptop', address: '192.168.1.20:29695' },
    { nodeId: P.EVE, name: 'eve-box', address: '192.168.1.40:29695' },
    { nodeId: P.STUDIO_MAC, name: 'studio-mac', address: '192.168.1.60:29695' },
  ]
  // These nodes answer on the simulated network at their addresses (their identity), as found nodes and pairing need.
  const otherNodes = [
    { nodeId: P.BOB, name: 'bob-laptop', addresses: ['100.88.40.40:29695', '192.168.1.20:29695'] },
    { nodeId: P.PI, name: 'raspberrypi', addresses: ['100.88.60.60:29695'] },
    { nodeId: P.DANA_DESKTOP, name: 'dana-desktop', addresses: ['100.88.90.90:29695'] },
    { nodeId: P.CAROL, name: 'carol-server', addresses: ['100.88.70.70:29695'] },
    { nodeId: P.DANA_MAC, name: 'dana-mac', addresses: ['192.168.1.30:29695'] },
    { nodeId: P.EVE, name: 'eve-box', addresses: ['192.168.1.40:29695'] },
    { nodeId: P.FRANK, name: 'frank-pc', addresses: ['192.168.1.50:29695'], older: true },
    { nodeId: P.STUDIO_MAC, name: 'studio-mac', addresses: ['192.168.1.60:29695'] },
    { nodeId: P.BUILD, name: 'build-server', addresses: ['100.88.75.75:29695'] },
  ]
  // own-vpn-736 (design): AutoByteus nodes on the VPN (10.77.0.0/24). Visible ones answer "who are you?" to a look through the
  // range; the Mac mini is Alex's own (Control with its access code), Sam's PC is someone else's (Pair; Sam accepts).
  const macMiniSeed = vpnSeed === 'mac_mini' || vpnSeed === 'mac_mini_request'
  const VPN_NODES = [
    { nodeId: P.MAC_MINI, name: 'Alex’s Mac mini', address: '10.77.0.1:29695' },
    { nodeId: P.SAM, name: 'Sam’s PC', address: '10.77.0.5:29695' },
  ]
  const VPN_VISIBLE = vpnSeed === 'nothing_found' ? [] : macMiniSeed ? VPN_NODES.filter((n) => n.nodeId === P.SAM) : VPN_NODES
  if (!macMiniSeed) otherNodes.push({ nodeId: P.MAC_MINI, name: 'Alex’s Mac mini', addresses: ['10.77.0.1:29695'] })
  otherNodes.push({ nodeId: P.SAM, name: 'Sam’s PC', addresses: ['10.77.0.5:29695'] })
  ANSWER[P.SAM] = 'accept'
  // autobyteus-vpn-945 (design): two computers outside the windows, on our VPN in some starting states (their addresses follow it).
  otherNodes.push({ nodeId: P.CLOUD, name: 'Cloud server', addresses: ['203.0.113.24:9'] }, { nodeId: P.OFFICE_PC, name: 'Office PC', addresses: ['203.0.113.24:9'] })
  ANSWER[P.CLOUD] = 'accept'; ANSWER[P.OFFICE_PC] = 'accept'
  for (const other of otherNodes) world.addOtherNode({ nodeId: other.nodeId, name: other.name, address: `http://${other.addresses[0]}`, also: other.addresses.slice(1), older: other.older })
  // linux-box answers on the tailnet too.
  world.listenAt('100.88.30.30:29695', N.LINUX)

  const machineOfName = (name, nodeId) => membershipOf(nodeId).machines.find((m) => m.name === name)
  const foundOf = (nodeId) => {
    const overview = overviewOf(nodeId)
    const joined = overview.state === 'joined'
    const known = new Set((nodes[nodeId]?.peers ?? []).map((p) => p.nodeId))
    const privateNodes = joined && activeProviderId(nodeId) === TAILSCALE ? FOUND_ON_PRIVATE.filter((f) => f.nodeId !== nodeId && !known.has(f.nodeId)).map((f) => {
      const machine = machineOfName(f.machine, nodeId)
      return {
        __typename: 'FoundOnPrivateNetworkGql', nodeId: f.nodeId, name: f.name, address: `http://${machine.ip}:29695`,
        mine: machine.account === OWNER && !machine.sharedBy,
        machine: { __typename: 'FoundMachineGql', id: machine.id, name: machine.name, account: machine.account, sharedBy: machine.sharedBy === undefined ? null : machine.sharedBy },
      }
    }) : []
    const localNodes = nodeId === embedded && localSeed.includes('office')
      ? LOCAL_ANNOUNCED.filter((n) => !known.has(n.nodeId)).map((n) => ({ __typename: 'FoundOnLocalNetworkGql', ...n, address: `http://${n.address}` }))
      : []
    return {
      __typename: 'FoundNodesGql',
      privateNetwork: { __typename: 'FoundOnPrivateNetworkListGql', state: overview.state, message: overview.message, nodes: privateNodes },
      localNetwork: localNodes,
    }
  }

  // Pair requests: waiting for this node's owner (pending, by node), and this node's own (outstanding, by node).
  const pending = {}
  const outstanding = {}
  let requestSeq = 0
  const pendingOf = (nodeId) => {
    if (pending[nodeId]) return pending[nodeId]
    pending[nodeId] = []
    if (nodeId === embedded) {
      const ready = seed.startsWith('network_') && !['network_off', 'network_not_joined', 'network_approval', 'network_unreachable', 'network_restarting'].includes(seed) && !thisComputerOff
      if (ready) pending[nodeId].push({ __typename: 'PendingPairRequestGql', id: 'pr-carol-1', nodeId: P.CAROL, name: 'carol-server', address: 'http://100.88.70.70:29695', machine: MACHINE['carol-server'], account: CAROL, receivedAt: '2026-12-07T08:12:00.000Z' })
      // own-vpn-736 (design): Sam found the Mac mini on the VPN and asks to pair (by address: the VPN says nobody's account).
      if (vpnSeed === 'mac_mini_request') pending[nodeId].push({ __typename: 'PendingPairRequestGql', id: 'pr-sam-1', nodeId: P.SAM, name: 'Sam’s PC', address: 'http://10.77.0.5:29695', machine: null, account: null, receivedAt: '2026-12-07T09:40:00.000Z' })
      if (pairingSeed === 'address_request') pending[nodeId].push({ __typename: 'PendingPairRequestGql', id: 'pr-dana-1', nodeId: P.DANA_MAC, name: 'dana-mac', address: 'http://192.168.1.30:29695', machine: null, account: null, receivedAt: '2026-12-07T08:20:00.000Z' })
    }
    return pending[nodeId]
  }
  const outstandingOf = (nodeId) => (outstanding[nodeId] ??= [])
  const peerView = (p) => ({
    __typename: 'PeerNodeGql', nodeId: p.nodeId, name: p.name, address: p.baseUrl, machine: p.machine ?? null, account: p.account ?? null,
    provider: p.provider ?? null, relation: p.paired === false ? (p.relation ?? null) : (p.relation ?? 'own'), sandbox: Boolean(p.sandbox), addedAt: p.addedAt, paired: p.paired !== false,
  })
  /** own-vpn-736 (design): the provider a pair is made over: Tailscale with a machine; Your VPN (no machine) while it is in use. */
  const pairProviderOf = (nodeId, machine) => (machine ? TAILSCALE : activeProviderId(nodeId) === OWN_VPN && ownVpnStatus(nodeId).state === 'using' ? OWN_VPN : activeProviderId(nodeId) === AB_VPN && abVpnOf(nodeId).online ? AB_VPN : null)
  /** Both nodes hold each other: this node's record of `other`, and (when `other` is in the world) the other's of this one. */
  const registerPair = (nodeId, other, { name, address, relation, machine = null, account = null, provider = null, backAddress = null }) => {
    const self = nodes[nodeId]
    const now = new Date().toISOString()
    self.peers = [...self.peers.filter((p) => p.nodeId !== other.nodeId), { nodeId: other.nodeId, name, baseUrl: address, addedAt: now, paired: true, relation, machine, account, provider }]
    const there = nodes[other.nodeId]
    if (there) {
      const back = backAddress ?? self.candidates.find((url) => world.reach(url, other.nodeId).ok) ?? self.candidates[0] ?? 'http://100.88.10.10:29695'
      there.peers = [...there.peers.filter((p) => p.nodeId !== nodeId), { nodeId, name: self.selfName, baseUrl: back, addedAt: now, paired: true, relation, machine: machine ? MACHINE['home-mac'] : null, account: machine ? OWNER : null, provider }]
    }
    return self.peers.find((p) => p.nodeId === other.nodeId)
  }
  // own-vpn-736 (design, `ownVpn: switch`): two nodes paired over Tailscale before the switch.
  if (switchSeed && nodes[vpnHost]) {
    registerPair(vpnHost, { nodeId: P.BOB }, { name: 'bob-laptop', address: 'http://100.88.40.40:29695', relation: 'teammate', machine: MACHINE['bob-laptop'], account: BOB, provider: TAILSCALE })
    registerPair(vpnHost, { nodeId: N.LINUX }, { name: 'linux-box', address: 'http://100.88.30.30:29695', relation: 'own', machine: MACHINE['linux-box'], account: OWNER, provider: TAILSCALE })
  }
  // own-vpn-736 (design, `ownVpn: back`): Sam's PC paired over Your VPN before switching back.
  if (vpnSeed === 'back' && nodes[vpnHost]) registerPair(vpnHost, { nodeId: P.SAM }, { name: 'Sam’s PC', address: remoteOverVpn ? 'http://10.8.0.5:29695' : 'http://10.77.0.5:29695', relation: 'teammate', provider: OWN_VPN })
  /** Lets due answers of the other owners happen (accept: both register; decline: the request says so). */
  const tickRequests = (nodeId) => {
    for (const request of outstandingOf(nodeId)) {
      if (request.state !== 'waiting' || !request.answerAt || Date.now() < request.answerAt) continue
      if (request.answer === 'decline') { request.state = 'declined'; continue }
      request.done = true
      registerPair(nodeId, { nodeId: request.nodeId }, { name: request.name, address: request.address, relation: 'teammate', machine: request.machine, account: request.account, provider: pairProviderOf(nodeId, request.machine) })
    }
    outstanding[nodeId] = outstandingOf(nodeId).filter((request) => !request.done)
  }
  const sameAddress = (a, b) => String(a).replace(/^https?:\/\//i, '').replace(/\/+$/, '').toLowerCase() === String(b).replace(/^https?:\/\//i, '').replace(/\/+$/, '').toLowerCase()

  const grants = new Map()
  let grantSeq = 0
  const pairWith = (nodeId, variables) => {
    const self = nodes[nodeId]
    const address = String(variables.address || '')
    const tried = [address, ...(variables.addresses || [])].filter(Boolean)
    // With the other node's grant (a node the same app controls): at once, both ways.
    if (variables.grant) {
      const grant = grants.get(variables.grant)
      if (!grant || grant.used || grant.forNodeId !== nodeId) return { answer: fail('The grant is not valid any more: pair again.', 'PEER_PAIRING_REFUSED', { address }), delayMs: 300 }
      let reached = null
      let delay = 0
      for (const url of tried) { const r = world.reach(url, nodeId); delay += Math.min(r.delayMs, 700); if (r.ok && r.nodeId === grant.nodeId) { reached = url; break } }
      if (!reached) {
        const first = world.reach(tried[0] ?? '', nodeId)
        return { answer: fail(`That node answers at none of its addresses from this node; the first tried was ${tried[0]}.`, 'PEER_UNREACHABLE', { reason: first.ok ? 'unreachable' : ({ refused: 'refused', timeout: 'timeout', dns: 'not_found', notAutobyteus: 'unreachable' })[first.cause], address: tried[0], ...(first.loopbackInContainer ? { loopbackInContainer: true } : {}) }), delayMs: delay }
      }
      grant.used = true
      const machine = variables.machine ?? null
      const peer = registerPair(nodeId, { nodeId: grant.nodeId }, { name: String(variables.name || nodes[grant.nodeId]?.selfName || 'node'), address: reached, relation: 'own', machine, account: machine ? OWNER : null, provider: pairProviderOf(nodeId, machine), backAddress: grant.backAddress })
      if (nodes[grant.nodeId] && grant.nameForAsker) { const back = nodes[grant.nodeId].peers.find((p) => p.nodeId === nodeId); if (back) back.name = grant.nameForAsker }
      return { answer: { data: { pairWithNode: { __typename: 'PairOutcomeGql', state: 'paired', requestId: null, peer: peerView(peer) } } }, delayMs: delay + 600 }
    }
    // A request its owner accepts: the node at the address (or the found node's machine) must answer.
    const r = world.reach(address, nodeId)
    if (!r.ok) {
      return { answer: fail(`That node answers at none of its addresses from this node; the first tried was ${address}.`, 'PEER_UNREACHABLE', { reason: ({ refused: 'refused', timeout: 'timeout', dns: 'not_found', notAutobyteus: 'unreachable' })[r.cause], address }), delayMs: Math.min(r.delayMs, 2500) }
    }
    if (variables.nodeId && r.nodeId !== variables.nodeId) return { answer: fail(`A different node answered at ${address}.`, 'PEER_IDENTITY_MISMATCH', { address }), delayMs: r.delayMs }
    if (r.nodeId === nodeId) return { answer: fail('That is this node.', 'PEER_IS_THIS_NODE', { address }), delayMs: r.delayMs }
    const target = nodes[r.nodeId]
    if (target?.older) return { answer: fail(`The node at ${address.replace(/^https?:\/\//, '')} did not take the pair request.`, 'PEER_PAIRING_REFUSED', { address }), delayMs: r.delayMs + 300 }
    if (outstandingOf(nodeId).filter((o) => o.state === 'waiting').length >= 20) return { answer: fail('Too many pair requests wait for an answer; cancel one first.', 'PEER_PAIRING_REFUSED'), delayMs: 200 }
    const requestId = `req-${++requestSeq}`
    const answer = ANSWER[r.nodeId]
    const machine = variables.machine ?? null
    const found = machine ? membershipOf(nodeId).machines.find((m) => m.id === machine) : null
    outstandingOf(nodeId).push({
      __typename: 'OutstandingPairRequestGql', requestId, address, state: 'waiting', createdAt: new Date().toISOString(),
      nodeId: r.nodeId, name: String(variables.name || target?.selfName || 'node'), machine, account: found ? (found.sharedBy || found.account) : null,
      answer, answerAt: answer ? later(answer === 'accept' ? ACCEPTS_MS : DECLINES_MS) : 0,
    })
    // The other node, when it is one of this world's nodes, now has the request waiting for its owner.
    if (target && !answer) pendingOf(r.nodeId).push({ __typename: 'PendingPairRequestGql', id: requestId, nodeId, name: self.selfName, address: self.candidates[self.candidates.length - 1] ?? '', machine: null, account: null, receivedAt: new Date().toISOString() })
    return { answer: { data: { pairWithNode: { __typename: 'PairOutcomeGql', state: 'waiting', requestId, peer: null } } }, delayMs: r.delayMs + 400 }
  }

  // ---------------------------------------------------------------- access codes and owner credentials (REST, this node's owner)
  const controllers = {}
  const controllersOf = (nodeId) => (controllers[nodeId] ??= nodeId === embedded
    ? [
      { credentialId: 'cred-home-mac', desktopName: 'home-mac', createdAt: '2026-10-20T09:00:00.000Z', lastSeenAt: '2026-12-07T08:00:00.000Z', current: true },
      { credentialId: 'cred-work-laptop', desktopName: 'work-laptop', createdAt: '2026-11-18T10:30:00.000Z', lastSeenAt: '2026-11-25T16:12:00.000Z', current: false },
      { credentialId: 'cred-studio-mac', desktopName: 'studio-mac', createdAt: '2026-11-02T14:05:00.000Z', lastSeenAt: null, current: false },
    ]
    : [
      { credentialId: 'cred-home-mac', desktopName: 'home-mac', createdAt: '2026-11-20T09:00:00.000Z', lastSeenAt: '2026-12-07T08:00:00.000Z', current: true },
      { credentialId: 'cred-work-laptop', desktopName: 'work-laptop', createdAt: '2026-11-22T11:00:00.000Z', lastSeenAt: null, current: false },
    ])
  /** Where an access code of this node points: its private address while joined, else its local-network address when it accepts that network. */
  const codeAddressOf = (nodeId) => {
    // own-vpn-736 (design): while this node uses Your VPN, its access code carries its VPN address.
    if (activeProviderId(nodeId) === OWN_VPN && ownVpnStatus(nodeId).state === 'using') return `${vpnOf(nodeId).address}:29695`
    const overview = overviewOf(nodeId)
    if (overview.state === 'joined' && overview.machine) return `${overview.machine.ip}:29695`
    if (activeProviderId(nodeId) === AB_VPN) { const s = abVpnOf(nodeId); if (s.online) return `${s.ip}:29695` }
    if (nodeId === embedded) return localAllowed(nodeId) ? '192.168.2.10:29695' : null
    const lan = nodes[nodeId]?.candidates.find((url) => /^http:\/\/192\.168\./.test(url))
    return lan ? lan.replace(/^http:\/\//, '') : null
  }
  const b64url = (text) => (typeof btoa === 'function' ? btoa(text) : Buffer.from(text, 'utf8').toString('base64')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  let codeSeq = 0
  const accessCode = (nodeId) => {
    const address = codeAddressOf(nodeId)
    if (!address) return { status: 409, json: { code: 'NODE_NO_REACHABLE_ADDRESS', message: 'No other computer can reach this node now.' } }
    codeSeq += 1
    const setupCode = `K7QM-X2PD-R9T${codeSeq % 10}`
    const expiresAt = iso(30 * 60_000)
    return { status: 200, json: { accessCode: `abps_${b64url(JSON.stringify({ nodeId, address, setupCode, expiresAt }))}`, expiresAt, address }, delayMs: 400 }
  }

  // ---------------------------------------------------------------- the two surfaces: GraphQL and REST
  const OPERATIONS = new Set(['GetExtensions', 'GetExtensionLog', 'InstallExtension', 'UpdateExtension', 'RemoveExtension', 'SetExtensionEnabled',
    'GetPrivateNetworkOverview', 'GetPrivateNetworkMachines', 'GetNodeVisibility', 'SetNodeVisibility', 'GetFoundNodes', 'GetPairRequests',
    'AcceptPairRequest', 'RejectPairRequest', 'CancelPairRequest', 'PairWithNode', 'CreatePairingGrant', 'UnpairPeerNode', 'GetRemoteCollaborationSettings',
    'RenamePeerNode', 'ChangePeerAddress', 'AnonymousPrivateNetwork'])

  const graphql = (nodeId, operationName, variables = {}) => {
    const self = nodes[nodeId]
    if (!self) return null
    const done = (answer, delayMs = 150) => ({ answer, delayMs })
    tickRequests(nodeId)
    listenOnAbVpn(nodeId)
    switch (operationName) {
      case 'GetExtensions': return done({ data: { extensions: listOf(nodeId) } }, variables.refreshCatalog ? 500 : 150)
      case 'GetExtensionLog': return done({ data: { extensionLog: [...(ensureNode(nodeId), logs[nodeId][variables.id] ?? []), ...(variables.id === SHARED_FS ? sharedFs.logOf(nodeId, N) : [])].slice(-200) } })
      case 'InstallExtension': return done(lifecycle(nodeId, variables.id, 'install'), 300)
      case 'UpdateExtension': return done(lifecycle(nodeId, variables.id, 'update'), 300)
      case 'RemoveExtension': return done(lifecycle(nodeId, variables.id, 'remove'), 1200)
      case 'SetExtensionEnabled': return done(lifecycle(nodeId, variables.id, 'switch', Boolean(variables.enabled)), 400)
      case 'AnonymousPrivateNetwork':
      case 'GetPrivateNetworkOverview': {
        const o = overviewOf(nodeId)
        return done({ data: { privateNetwork: {
          __typename: 'PrivateNetworkOverviewGql', state: o.state, message: o.message,
          machine: o.machine ? { __typename: 'PrivateNetworkThisMachineGql', ...o.machine } : null,
          machines: o.machines.map((m) => ({ __typename: 'PrivateNetworkMachineGql', ...m })),
          possiblyBlocked: o.possiblyBlocked.map((b) => ({ __typename: 'PossiblyBlockedNodeGql', ...b })),
        } } }, 250)
      }
      case 'GetPrivateNetworkMachines': {
        const o = overviewOf(nodeId)
        return done({ data: { privateNetwork: { __typename: 'PrivateNetworkOverviewGql', state: o.state, machine: o.machine ? { __typename: 'PrivateNetworkThisMachineGql', id: o.machine.id } : null, machines: o.machines.map((m) => ({ __typename: 'PrivateNetworkMachineGql', id: m.id })) } } })
      }
      case 'GetNodeVisibility': return done({ data: { nodeVisibility: { __typename: 'NodeVisibilityGql', ...visibilityOf(nodeId) } } })
      case 'SetNodeVisibility': {
        if (variables.localNetwork === true && !localAllowed(nodeId)) {
          return done(fail('To be visible on the local network, this node must accept connections from this local network first.', 'LOCAL_NETWORK_NOT_ALLOWED'))
        }
        const next = { ...visibilityOf(nodeId) }
        if (typeof variables.privateNetwork === 'boolean') next.privateNetwork = variables.privateNetwork
        if (typeof variables.localNetwork === 'boolean') next.localNetwork = variables.localNetwork
        visibility[nodeId] = next
        return done({ data: { setNodeVisibility: { __typename: 'NodeVisibilityGql', ...next } } }, 300)
      }
      case 'GetFoundNodes': return done({ data: { foundNodes: foundOf(nodeId) } }, 600)
      case 'GetPairRequests': return done({ data: {
        pendingPairRequests: structuredClone(pendingOf(nodeId)),
        outstandingPairRequests: outstandingOf(nodeId).map((o) => ({ __typename: 'OutstandingPairRequestGql', requestId: o.requestId, address: o.address, state: o.state, createdAt: o.createdAt })),
      } })
      case 'AcceptPairRequest': {
        const request = pendingOf(nodeId).find((r) => r.id === variables.id)
        if (!request) return done(fail('That pair request no longer waits here.', 'PAIR_REQUEST_NOT_FOUND'))
        pending[nodeId] = pendingOf(nodeId).filter((r) => r.id !== variables.id)
        const peer = registerPair(nodeId, { nodeId: request.nodeId }, {
          name: String(variables.name || request.name), address: request.address, relation: nodes[request.nodeId] && !request.account ? 'own' : 'teammate',
          machine: request.machine, account: request.account, provider: pairProviderOf(nodeId, request.machine),
        })
        // The asking node (in this world) sees its request answered.
        for (const asked of outstanding[request.nodeId] ?? []) if (asked.requestId === request.id) asked.done = true
        return done({ data: { acceptPairRequest: peerView(peer) } }, 900)
      }
      case 'RejectPairRequest': {
        pending[nodeId] = pendingOf(nodeId).filter((r) => r.id !== variables.id)
        return done({ data: { rejectPairRequest: true } }, 300)
      }
      case 'CancelPairRequest': {
        outstanding[nodeId] = outstandingOf(nodeId).filter((o) => o.requestId !== variables.requestId)
        return done({ data: { cancelPairRequest: true } }, 200)
      }
      case 'PairWithNode': return pairWith(nodeId, variables)
      case 'CreatePairingGrant': {
        // On node B, for a node the same app controls: one pair, a few minutes; B's own addresses go with it.
        const grant = `abgr_${nodeId.slice(4, 12)}${++grantSeq}`
        grants.set(grant, { nodeId, forNodeId: variables.forNodeId, nameForAsker: variables.nameForAsker ?? null, used: false })
        const o = overviewOf(nodeId)
        const addresses = [...(o.state === 'joined' && o.machine && variables.forMachine ? [`http://${o.machine.ip}:29695`] : []), ...self.candidates]
        return done({ data: { createPairingGrant: { __typename: 'PairingGrantGql', grant, expiresAt: iso(5 * 60_000), addresses } } }, 300)
      }
      case 'UnpairPeerNode': {
        const found = self.peers.find((p) => p.nodeId === variables.nodeId)
        if (!found) return done(fail(`No peer node '${variables.nodeId}' is paired.`, 'PEER_NOT_FOUND'))
        self.peers = self.peers.filter((p) => p.nodeId !== variables.nodeId)
        // The other node is told when it can be reached.
        const there = nodes[variables.nodeId]
        if (there && world.reach(found.baseUrl, nodeId).ok) there.peers = there.peers.filter((p) => p.nodeId !== nodeId)
        return done({ data: { unpairPeerNode: true } }, 500)
      }
      default: return null
    }
  }

  const switchPreview = (nodeId) => {
    const from = PROVIDERS.find((id) => ensureNode(nodeId)[id].installed?.enabled) ?? null
    const vpn = vpnOf(nodeId)
    const pairedOver = (nodes[nodeId]?.peers ?? []).filter((p) => p.paired !== false && p.provider && p.provider === from).map((p) => ({ nodeId: p.nodeId, name: p.name }))
    // The VPN the switch uses: the chosen one while connected, else the only connected one; with several, none (the card offers them).
    const uses = vpn.inUse ? vpn : vpn.offers.length === 1 ? vpn.offers[0] : null
    const vpnView = !vpn.present ? null : uses ? { connected: true, address: uses.address, range: uses.range, several: 0 }
      : { connected: vpn.offers.length > 0, address: null, range: null, several: vpn.offers.length, offers: vpn.offers.map((o) => ({ address: o.address, range: o.range })) }
    // autobyteus-vpn-945 (design): switching away from a VPN this node runs ends it for these devices.
    const ab = from === AB_VPN ? abVpnOf(nodeId) : null
    return { from, vpn: vpnView, pairedOver, endsFor: (ab?.devices ?? []).filter((d) => d.state !== 'new').map((d) => d.name), runsVpn: ab?.state === 'server' }
  }
  const switchProvider = (nodeId, to, address = null) => {
    if (!PROVIDERS.includes(to)) return actionFailed(`${to} is not a network provider.`, 'NOT_A_PROVIDER', 400)
    const all = ensureNode(nodeId)
    if (!all[to].installed) return actionFailed(`${providerNameOf(to)} is not installed on this node.`, 'EXTENSION_NOT_INSTALLED', 404)
    const vpn = vpnOf(nodeId)
    if (to === OWN_VPN && !vpn.offers.length) return actionFailed(VPN_TEXT.noVpn, 'VPN_NOT_CONNECTED', 409)
    // Solution Designer C9 (DEC-737-11): with several VPNs the switch needs the one to use, or a node far away is stranded.
    if (to === OWN_VPN && !vpn.inUse && vpn.offers.length > 1 && !vpn.offers.some((o) => o.address === address)) return actionFailed('Choose which VPN to use.', 'VPN_NOT_CHOSEN', 400)
    for (const id of PROVIDERS) if (id !== to && all[id].installed?.enabled) { all[id].installed = { ...all[id].installed, enabled: false }; log(nodeId, id, 'turned off: switched to another network provider') }
    all[to].installed = { ...all[to].installed, enabled: true }
    abVpn.setEnabled(nodeId, N, to === AB_VPN)
    if (to === OWN_VPN) { log(nodeId, OWN_VPN, 'turned on: switched from another network provider'); if (!vpn.inUse) chooseVpn(nodeId, address ?? vpn.offers[0].address) }
    visibility[nodeId] = { ...visibilityOf(nodeId), privateNetwork: to === AB_VPN }
    return { status: 200, json: { output: ownVpnStatus(nodeId) }, delayMs: 1800 }
  }

  const rest = (nodeId, method, pathname, body) => {
    if (!nodes[nodeId]) return null
    listenOnAbVpn(nodeId)
    const verb = String(method || 'GET').toUpperCase()
    const page = pathname.match(/^\/extensions\/([^/]+)\/ui\/index\.html$/)
    if (page) {
      const id = decodeURIComponent(page[1])
      const rec = ensureNode(nodeId)[id]
      return rec?.installed ? { status: 200, extensionPage: id === COMPUTER_ENGINE && platformOf(nodeId).startsWith('win32') ? `${id}-windows` : id } : { status: 404, json: { code: 'EXTENSION_NOT_INSTALLED', message: `${id} is not installed on this node.` } }
    }
    // autobyteus-848: the node's own dictation routes (what the microphone buttons ask).
    if (pathname === '/voice-input' && verb === 'GET') {
      const rec = tickExtensions(nodeId)[VOICE]
      return { status: 200, json: { available: Boolean(rec?.installed?.enabled && !rec.op && voiceOf(nodeId).status().ready) } }
    }
    if (pathname === '/voice-input/transcribe' && verb === 'POST') {
      const rec = tickExtensions(nodeId)[VOICE]
      if (!rec?.installed) return actionFailed(`${VOICE} is not installed on this node.`, 'EXTENSION_NOT_INSTALLED', 404)
      if (rec.op) return actionFailed(`${VOICE} is being installed, updated or removed.`, 'EXTENSION_BUSY', 409)
      if (!rec.installed.enabled) return actionFailed(`${VOICE} is turned off on this node.`, 'EXTENSION_OFF', 409)
      return voiceAction(nodeId, 'transcribe')
    }
    const action = pathname.match(/^\/extensions\/([^/]+)\/actions\/([^/]+)$/)
    if (action && verb === 'POST') {
      const id = decodeURIComponent(action[1])
      const rec = tickExtensions(nodeId)[id]
      if (!rec?.installed) return actionFailed(`${id} is not installed on this node.`, 'EXTENSION_NOT_INSTALLED', 404)
      if (rec.op) return actionFailed(`${id} is being installed, updated or removed.`, 'EXTENSION_BUSY', 409)
      if (!rec.installed.enabled) return actionFailed(`${id} is turned off on this node.`, 'EXTENSION_OFF', 409)
      let input = body
      if (typeof input === 'string') { try { input = JSON.parse(input) } catch { input = null } }
      if (id === AB_VPN) {
        const name = decodeURIComponent(action[2])
        if (name !== 'look') return abVpn.action(nodeId, N, name, input, { container: runsInContainer(nodeId) })
        // The VPN's other AutoByteus nodes (the server knows its devices; nothing is searched).
        const known = new Set((nodes[nodeId]?.peers ?? []).map((p) => p.nodeId))
        listenOnAbVpn(nodeId)
        return { status: 200, json: { output: { state: 'using', range: null, nodes: abVpnNodes(nodeId).filter((n) => n.nodeId !== nodeId && !known.has(n.nodeId)).map((n) => ({ nodeId: n.nodeId, name: n.name, address: `http://${n.ip}:29695` })) } }, delayMs: 500 }
      }
      if (id === OWN_VPN) return ownVpnAction(nodeId, decodeURIComponent(action[2]), input)
      if (id === SHARED_FS) return sharedFs.action(nodeId, N, decodeURIComponent(action[2]), input)
      return id === TAILSCALE ? tailscaleAction(nodeId, decodeURIComponent(action[2]), input) : voiceAction(nodeId, decodeURIComponent(action[2]), input)
    }
    // own-vpn-736 (design): what switching providers would change, and the switch itself (one step on the node: the new
    // provider is on and its network in use before the old one stops, so a node far away keeps a way in).
    if (pathname === '/private-network/provider-switch' && verb === 'GET') return { status: 200, json: switchPreview(nodeId) }
    if (pathname === '/private-network/provider-switch' && verb === 'POST') {
      let input = body
      if (typeof input === 'string') { try { input = JSON.parse(input) } catch { input = null } }
      return switchProvider(nodeId, String(input?.to ?? ''), input?.address ?? null)
    }
    if (pathname === '/node-access/access-codes/address') {
      const address = codeAddressOf(nodeId)
      return { status: 200, json: { address } }
    }
    if (pathname === '/node-access/access-codes' && verb === 'POST') return accessCode(nodeId)
    if (pathname === '/node-access/owner-credentials') return { status: 200, json: { credentials: structuredClone(controllersOf(nodeId)) } }
    const revoke = pathname.match(/^\/node-access\/owner-credentials\/([^/]+)$/)
    if (revoke && verb === 'DELETE') {
      const id = decodeURIComponent(revoke[1])
      if (controllersOf(nodeId).find((c) => c.credentialId === id)?.current) return { status: 409, json: { code: 'NODE_CREDENTIAL_CURRENT', message: 'This AutoByteus gives up control with Remove in its own list.' } }
      controllers[nodeId] = controllersOf(nodeId).filter((c) => c.credentialId !== id)
      return { status: 204, json: null, delayMs: 600 }
    }
    return null
  }

  /** autobyteus-vpn-945 (design): this node's address on our VPN while it is on it (the network report Phone Setup reads). */
  const abVpnAddress = (nodeId) => abVpnNodes(nodeId).find((n) => n.nodeId === nodeId)?.ip ?? null
  return { graphql, rest, OPERATIONS, peerView, abVpnAddress }
}
