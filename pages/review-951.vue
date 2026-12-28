<template>
  <!-- phone-vpn-path-951 (design-only review aid, not part of the product): the computer on the left, a stand-in for the phone on the right.
       The phone's camera sees the code that the computer shows at that moment, so the path can be walked, wrong scans included.
       "WireGuard", "Tailscale", the app store and the home screen are plain stand-ins; only AutoByteus's own screens are the design. -->
  <div class="flex h-screen flex-col bg-slate-200">
    <header class="flex flex-shrink-0 flex-wrap items-center gap-x-4 gap-y-2 bg-slate-800 px-4 py-2 text-sm text-slate-100">
      <label class="flex items-center gap-2">Start
        <select v-model="start" class="rounded border-0 bg-slate-700 py-1 pl-2 pr-8 text-sm text-white" data-testid="walk-start" @change="begin">
          <option v-for="item in STARTS" :key="item.id" :value="item.id">{{ item.title }}</option>
        </select>
      </label>
      <label class="flex items-center gap-2">Phone
        <select v-model="platform" class="rounded border-0 bg-slate-700 py-1 pl-2 pr-8 text-sm text-white" data-testid="walk-platform" @change="begin"><option value="android">Android</option><option value="ios">iPhone</option></select>
      </label>
      <label class="flex items-center gap-2">Language
        <select v-model="lang" class="rounded border-0 bg-slate-700 py-1 pl-2 pr-8 text-sm text-white" data-testid="walk-lang" @change="begin"><option value="en">English</option><option value="zh-CN">中文</option></select>
      </label>
      <button type="button" class="rounded bg-slate-600 px-3 py-1 hover:bg-slate-500" data-testid="walk-again" @click="begin">Start again</button>
      <span class="ml-auto flex items-center gap-2" data-testid="walk-router">Router: UDP port {{ routerOpen ? 'open' : 'closed' }}
        <button type="button" class="rounded bg-slate-600 px-3 py-1 hover:bg-slate-500" data-testid="walk-router-switch" @click="setRouter(!routerOpen)">{{ routerOpen ? 'Close it' : 'Open it' }}</button>
      </span>
    </header>
    <div v-if="ready" :key="round" class="flex min-h-0 flex-1 gap-4 overflow-x-auto p-4">
      <iframe :src="computerUrl" title="The computer" class="h-full min-w-[780px] flex-1 rounded-lg border border-slate-300 bg-white" data-testid="walk-computer" />
      <div class="h-full max-h-[800px] w-[380px] flex-shrink-0 overflow-hidden rounded-[2rem] border-[10px] border-slate-900 bg-white">
        <div class="relative flex h-full flex-col">
          <div class="relative min-h-0 flex-1 overflow-hidden bg-white text-slate-900" data-testid="walk-phone">
            <!-- the home screen -->
            <div v-if="app === 'home'" class="flex h-full flex-col bg-gradient-to-b from-slate-100 to-slate-300 p-6" data-testid="phone-home">
              <div class="grid grid-cols-3 gap-6 pt-8 text-center text-xs font-medium">
                <button v-for="icon in icons" :key="icon.id" type="button" class="flex flex-col items-center gap-2" :data-testid="`phone-icon-${icon.id}`" @click="go(icon.id)">
                  <span class="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-2xl font-semibold text-slate-700 shadow"><img v-if="icon.id === 'autobyteus'" src="/autobyteus-icon.svg" alt="" class="h-10 w-10"><template v-else>{{ icon.letter }}</template></span>{{ icon.title }}
                </button>
              </div>
              <p class="mt-auto text-center text-xs text-slate-500">A stand-in for a phone, for this review</p>
            </div>
            <!-- the app store -->
            <div v-else-if="app === 'store'" class="h-full p-5" data-testid="phone-store">
              <h2 class="text-lg font-semibold">App store</h2>
              <ul class="mt-3 divide-y divide-slate-100">
                <li v-for="item in storeItems" :key="item.id" class="flex items-center justify-between py-3">
                  <span class="font-medium">{{ item.title }}</span>
                  <button type="button" class="rounded-full bg-slate-100 px-4 py-1.5 text-sm font-semibold text-slate-900" :data-testid="`store-${item.id}`" @click="storePress(item.id)">{{ phone.installed[item.id] ? 'Open' : 'Install' }}</button>
                </li>
              </ul>
            </div>
            <!-- the WireGuard app -->
            <div v-else-if="app === 'wireguard'" class="flex h-full flex-col" data-testid="phone-wireguard">
              <template v-if="wg === 'camera'">
                <div class="flex flex-1 flex-col items-center justify-center bg-slate-900 text-white"><div class="h-52 w-52 border-4" :class="wgSeen ? 'border-green-400' : 'border-white'" /><p class="mt-6 px-6 text-center text-sm">{{ wgError || 'Scan QR code' }}</p></div>
                <button type="button" class="h-12 bg-slate-900 text-white" data-testid="wg-cancel" @click="wg = 'list'">Cancel</button>
              </template>
              <div v-else-if="wg === 'name'" class="p-5">
                <h2 class="text-lg font-semibold">Import tunnel</h2>
                <input v-model="wgName" class="mt-4 w-full rounded border border-slate-300 px-3 py-2" placeholder="Tunnel name" aria-label="Tunnel name" data-testid="wg-name">
                <button type="button" class="mt-4 h-11 w-full rounded bg-slate-900 font-semibold text-white disabled:opacity-40" :disabled="!wgName.trim()" data-testid="wg-create" @click="createTunnel">Create tunnel</button>
              </div>
              <template v-else>
                <h2 class="border-b border-slate-200 px-5 py-4 text-lg font-semibold">WireGuard</h2>
                <ul class="flex-1 divide-y divide-slate-100 px-5">
                  <li v-for="(tunnel, index) in phone.tunnels" :key="index" class="flex items-center gap-3 py-4">
                    <span class="flex-1 truncate font-medium">{{ tunnel.name }}</span>
                    <button type="button" class="text-sm text-slate-500" :data-testid="`wg-delete-${index}`" @click="deleteTunnel(index)">Delete</button>
                    <button type="button" role="switch" :aria-checked="tunnel.on" :aria-label="tunnel.name" class="h-7 w-12 rounded-full p-1" :class="tunnel.on ? 'bg-slate-900' : 'bg-slate-300'" :data-testid="`wg-switch-${index}`" @click="pressTunnel(index)"><span class="block h-5 w-5 rounded-full bg-white transition-transform" :class="tunnel.on ? 'translate-x-5' : ''" /></button>
                  </li>
                  <li v-if="!phone.tunnels.length" class="py-10 text-center text-sm text-slate-500">Add a tunnel using the button below</li>
                </ul>
                <button type="button" class="m-5 h-14 w-14 self-end rounded-full bg-slate-900 text-3xl leading-none text-white" aria-label="Add" data-testid="wg-add" @click="scanTunnel">+</button>
              </template>
            </div>
            <!-- the Tailscale app -->
            <div v-else-if="app === 'tailscale'" class="p-5" data-testid="phone-tailscale">
              <h2 class="text-lg font-semibold">Tailscale</h2>
              <button type="button" role="switch" :aria-checked="phone.vpn === 'tailscale'" class="mt-5 flex w-full items-center justify-between font-medium" data-testid="ts-switch" @click="turnOnTailscale(phone.vpn !== 'tailscale'); read()">Connected<span class="h-7 w-12 rounded-full p-1" :class="phone.vpn === 'tailscale' ? 'bg-slate-900' : 'bg-slate-300'"><span class="block h-5 w-5 rounded-full bg-white" :class="phone.vpn === 'tailscale' ? 'translate-x-5' : ''" /></span></button>
            </div>
            <!-- the AutoByteus app: the design -->
            <iframe v-if="opened" v-show="app === 'autobyteus'" ref="appFrame" :name="WALK_PHONE_FRAME" :src="`/${platform}`" title="AutoByteus on the phone" class="h-full w-full border-0" data-testid="walk-app" />
            <div v-if="asksVpn" class="absolute inset-0 flex items-center bg-black/40 p-6" data-testid="phone-vpn-ask">
              <div class="w-full rounded-2xl bg-white p-5"><p>{{ platform === 'ios' ? '“WireGuard” Would Like to Add VPN Configurations' : 'WireGuard wants to set up a VPN connection.' }}</p><div class="mt-4 flex justify-end gap-6 font-semibold"><button type="button" @click="asksVpn = null">Cancel</button><button type="button" data-testid="phone-vpn-ok" @click="allowVpn">{{ platform === 'ios' ? 'Allow' : 'OK' }}</button></div></div>
            </div>
          </div>
          <div class="flex h-9 flex-shrink-0 items-center justify-center gap-3 bg-slate-900 text-xs text-slate-300">
            <span class="absolute left-4" data-testid="phone-vpn-now">{{ phone.vpn ? `VPN: ${phone.vpn === 'tailscale' ? 'Tailscale' : 'WireGuard'}` : '' }}</span>
            <button type="button" class="px-6 py-2" aria-label="Home" data-testid="phone-home-button" @click="go('home')">Home</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { AB_VPN_ID } from '~/prototype/autobyteus-vpn/productName.mjs'
import { PHONE_WALK_KEY, ROUTER_KEY, WALK_PHONE_FRAME, changePhone, codeOnScreen, freshPhone, readPhone, turnOnTailscale, turnOnTunnel } from '~/prototype/phone-walk/phoneWalkWorld.mjs'

definePageMeta({ layout: false })
useHead({ title: 'Review 951: a phone over AutoByteus VPN' })

type App = 'home' | 'store' | 'wireguard' | 'tailscale' | 'autobyteus'
type Installable = 'wireguard' | 'autobyteus' | 'tailscale'
interface Phone { installed: Record<Installable, boolean>; vpn: string | null; tunnels: { name: string; on: boolean }[]; allowed?: boolean }
const VPN_PAGE = `/settings?section=extensions&extension=${AB_VPN_ID}`
const PHONE_SETUP = '/nodes?nodeTab=phoneSetup'
const oldNode = { id: 'n-old', name: 'Home Mac', reachable: false, way: 'tailscale' }
/** Where a person really begins. */
const STARTS = [
  { id: 'nothing', title: 'A phone with nothing on it', url: VPN_PAGE, seed: 'server_new', phones: 'vpn_first', phone: {}, router: 'open' },
  { id: 'old', title: 'Old Tailscale connection, app 1.5.20', url: VPN_PAGE, seed: 'server_new', phones: 'vpn_old_phone', phone: { app: '1.5.20', installed: { wireguard: false, autobyteus: true, tailscale: true }, vpn: 'tailscale' }, nodes: [oldNode], router: 'open' },
  { id: 'old-new-app', title: 'Old Tailscale connection, new app', url: VPN_PAGE, seed: 'server_new', phones: 'vpn_old_phone', phone: { installed: { wireguard: false, autobyteus: true, tailscale: true }, vpn: 'tailscale' }, nodes: [oldNode], router: 'open' },
  { id: 'setup-first', title: 'Phone is on the VPN; Phone Setup opened first', url: PHONE_SETUP, seed: 'phone_on_vpn', phones: 'vpn_phone', phone: { installed: { wireguard: true, autobyteus: true, tailscale: false }, vpn: 'wireguard', allowed: true, tunnels: [{ name: 'home', device: 'd-new', code: 'seed', port: 51820, on: true, onAt: 0 }] }, router: 'open' },
  { id: 'setup-none', title: 'Phone Setup opened first; no phone on the VPN', url: PHONE_SETUP, seed: 'server_new', phones: 'vpn_first', phone: {}, router: 'open' },
  { id: 'mixed', title: 'Three phones: one waits, one has the old address, one is off', url: PHONE_SETUP, seed: 'phones_mixed', phones: 'vpn_mixed', phone: { installed: { wireguard: true, autobyteus: true, tailscale: false }, vpn: 'wireguard', allowed: true, tunnels: [{ name: 'home', device: 'd-new', code: 'seed', port: 51820, on: true, onAt: 0 }] }, router: 'open' },
  { id: 'closed', title: 'The port is still closed', url: VPN_PAGE, seed: 'server_new', phones: 'vpn_first', phone: {}, router: 'closed' },
  { id: 'port-changed', title: 'New code: the address changed', url: VPN_PAGE, seed: 'address_changed', phones: 'vpn_phone', phone: { installed: { wireguard: true, autobyteus: true, tailscale: false }, allowed: true, tunnels: [{ name: 'home', device: 'd-pixel', code: 'old', port: 51820, on: false, onAt: 0 }] }, nodes: [{ id: 'n-vpn', name: 'Home Mac', reachable: true, way: 'vpn' }], router: 'open' },
]
const route = useRoute()
const start = ref(STARTS.some((item) => item.id === route.query.start) ? String(route.query.start) : 'nothing')
const platform = ref(route.query.phone === 'iphone' ? 'ios' : 'android')
const lang = ref(route.query.lang === 'zh' ? 'zh-CN' : 'en')
const current = computed(() => STARTS.find((item) => item.id === start.value)!)
const computerUrl = computed(() => current.value.url)
const ready = ref(false)
const round = ref(0)
const phone = ref<Phone>(freshPhone() as Phone)
const read = (): void => { phone.value = (readPhone() ?? freshPhone()) as Phone }
const routerOpen = ref(true)
const setRouter = (open: boolean): void => { routerOpen.value = open; localStorage.setItem(ROUTER_KEY, open ? 'open' : 'closed') }

const app = ref<App>('home')
const opened = ref(false)
const appFrame = ref<HTMLIFrameElement | null>(null)
const TITLE = { wireguard: 'WireGuard', autobyteus: 'AutoByteus', tailscale: 'Tailscale' }
const icons = computed(() => [{ id: 'store' as App, title: 'App store', letter: '↓' }, ...(['wireguard', 'tailscale', 'autobyteus'] as const).filter((id) => phone.value.installed[id]).map((id) => ({ id: id as App, title: TITLE[id], letter: TITLE[id][0] }))])
const storeItems = [{ id: 'wireguard' as const, title: 'WireGuard' }, { id: 'autobyteus' as const, title: 'AutoByteus' }]

/** Everything starts over: this browser's prototype state, the computer, the phone. */
async function begin(): Promise<void> {
  ready.value = false
  await nextTick()
  for (const key of Object.keys(localStorage)) if (key.startsWith('autobyteus.')) localStorage.removeItem(key)
  sessionStorage.clear()
  const from = current.value
  const put = (key: string, value: string) => localStorage.setItem(`autobyteus.prototype.${key}`, value)
  put('scenario', 'nodes_user'); put('context', 'electron_internal'); put('abVpn', from.seed); put('phonePairing', from.phones)
  localStorage.setItem('autobyteus.localization.preference-mode', lang.value)
  localStorage.setItem(PHONE_WALK_KEY, JSON.stringify(freshPhone({ platform: platform.value, ...from.phone })))
  put('androidNodes', JSON.stringify(from.nodes ?? [])); put('androidSeededFor', from.phones)
  setRouter(from.router === 'open')
  read()
  app.value = 'home'; opened.value = false; wg.value = 'list'; asksVpn.value = null
  round.value += 1
  ready.value = true
}
function go(next: App): void {
  read()
  app.value = next
  wg.value = 'list'
  if (next !== 'autobyteus') return
  if (opened.value) appFrame.value?.contentWindow?.postMessage({ phoneShown: true }, window.location.origin)
  opened.value = true
}
function storePress(id: Installable): void {
  if (phone.value.installed[id]) { go(id); return }
  changePhone((value: Phone) => { value.installed[id] = true })
  read()
}

const wg = ref<'list' | 'camera' | 'name'>('list')
const wgSeen = ref(false)
const wgError = ref('')
const wgName = ref('')
let wgCode: { device: string; code: string; port: number } | null = null
let timer: ReturnType<typeof setTimeout> | null = null
function scanTunnel(): void {
  wg.value = 'camera'; wgSeen.value = false; wgError.value = ''; wgName.value = ''
  const look = () => {
    if (wg.value !== 'camera') return
    const code = codeOnScreen()
    if (code && code.kind !== 'wireguard') wgError.value = 'Invalid QR code'
    if (code?.kind !== 'wireguard') { timer = setTimeout(look, 600); return }
    wgSeen.value = true; wgCode = code
    timer = setTimeout(() => { if (wg.value === 'camera') wg.value = 'name' }, 600)
  }
  timer = setTimeout(look, 900)
}
function createTunnel(): void {
  changePhone((value: Phone) => { value.tunnels.push({ name: wgName.value.trim(), on: false, ...wgCode! }) })
  read(); wg.value = 'list'
}
function deleteTunnel(index: number): void { turnOnTunnel(index, false); changePhone((value: Phone) => { value.tunnels.splice(index, 1) }); read() }
const asksVpn = ref<number | null | true>(null)
function pressTunnel(index: number): void {
  if (!phone.value.allowed && !phone.value.tunnels[index]!.on) { asksVpn.value = index + 1; return }
  turnOnTunnel(index, !phone.value.tunnels[index]!.on); read()
}
function allowVpn(): void { const index = Number(asksVpn.value) - 1; asksVpn.value = null; changePhone((value: Phone) => { value.allowed = true }); turnOnTunnel(index, true); read() }

function onMessage(event: MessageEvent): void {
  if (event.origin !== window.location.origin || !event.data?.openApp) return
  const wanted = event.data.openApp as 'wireguard' | 'tailscale'
  read()
  go(phone.value.installed[wanted] ? wanted : 'store')
}
onMounted(() => { window.addEventListener('message', onMessage); void begin() })
onBeforeUnmount(() => { window.removeEventListener('message', onMessage); if (timer) clearTimeout(timer) })
</script>
