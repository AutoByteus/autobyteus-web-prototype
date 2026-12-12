<template>
  <!-- windows-first-run-792 (design, round 2): NOT product UI. A simulated Mac (macOS) or Linux (Ubuntu) desktop, 1440×900
       scaled to fit, around the AutoByteus desktop app window, for the comparison of the three systems. The system's own
       surfaces (menu bar, Dock, Terminal) are drawn here so it can be walked by clicking. The app window's content is the
       product. -->
  <div class="fixed inset-0 flex items-center justify-center overflow-hidden bg-black" :data-testid="`desktop-${host?.os}`">
    <div
      v-if="host"
      class="dk-screen relative overflow-hidden"
      :class="isMac ? 'dk-mac' : 'dk-linux'"
      :style="{ width: `${SCREEN_W}px`, height: `${SCREEN_H}px`, transform: `scale(${scale})` }"
      @click="menuOpen = null; termMenu = null"
    >
      <div class="absolute inset-0" :class="isMac ? 'mac-wallpaper' : 'ubuntu-wallpaper'" aria-hidden="true" />

      <!-- ===== Mac: menu bar ===== -->
      <div v-if="isMac" class="mac-menubar absolute inset-x-0 top-0 z-50 flex h-[26px] items-center gap-5 px-4 text-[13px] text-black/90">
        <svg viewBox="0 0 17 20" class="h-[15px] w-[13px]" fill="currentColor" aria-label="Apple menu"><path d="M14.1 10.6c0-2.5 2.1-3.7 2.2-3.8-1.2-1.7-3-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.3-.9C3.7 4.9 2.1 5.9 1.2 7.4c-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.2-1.2 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.2zM11.6 3.2c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z" /></svg>
        <div class="relative">
          <button type="button" class="font-semibold" data-testid="mac-app-menu" @click.stop="menuOpen = menuOpen === 'app' ? null : 'app'">{{ host.appRunning ? 'AutoByteus' : 'Finder' }}</button>
          <div v-if="menuOpen === 'app' && host.appRunning" class="mac-menu absolute left-0 top-[22px] w-56 py-1" @click.stop>
            <button type="button" class="mac-menu-item" @click="menuOpen = null">About AutoByteus</button>
            <div class="my-1 border-t border-black/10" />
            <button type="button" class="mac-menu-item" @click="menuOpen = null; openApp()">Show AutoByteus</button>
            <div class="my-1 border-t border-black/10" />
            <button type="button" class="mac-menu-item flex justify-between" data-testid="mac-quit" @click="menuOpen = null; quitApp()"><span>Quit AutoByteus</span><span class="text-black/45">⌘Q</span></button>
          </div>
        </div>
        <span v-for="item in ['File', 'Edit', 'View', 'Window', 'Help']" :key="item">{{ item }}</span>
        <span class="ml-auto flex items-center gap-4">
          <svg viewBox="0 0 20 14" class="h-3.5 w-4" fill="currentColor" aria-hidden="true"><path d="M10 13.5 7.4 10.6a3.6 3.6 0 0 1 5.2 0L10 13.5zM4.8 7.8a7.3 7.3 0 0 1 10.4 0l-1.3 1.4a5.4 5.4 0 0 0-7.8 0L4.8 7.8zM2.2 5a11 11 0 0 1 15.6 0l-1.3 1.4a9.1 9.1 0 0 0-13 0L2.2 5z" /></svg>
          <span class="inline-flex h-[11px] w-[22px] items-center rounded-[3px] border border-black/70 p-[1px]" aria-hidden="true"><span class="h-full w-[70%] rounded-[1px] bg-black/80" /></span>
          <span>Sat 12 Dec&nbsp;&nbsp;10:24</span>
        </span>
      </div>

      <!-- ===== Linux: top bar and dock ===== -->
      <template v-else>
        <div class="absolute inset-x-0 top-0 z-50 flex h-8 items-center bg-black px-3 text-[13px] font-medium text-white">
          <span class="flex items-center gap-1.5" aria-label="Activities"><span class="h-2 w-5 rounded-full bg-white" /><span class="h-2 w-2 rounded-full bg-white/50" /><span class="h-2 w-2 rounded-full bg-white/50" /></span>
          <span class="absolute left-1/2 -translate-x-1/2">Dec 12&nbsp;&nbsp;10:24</span>
          <span class="ml-auto flex items-center gap-3 text-white/90" aria-hidden="true">
            <svg viewBox="0 0 20 14" class="h-3.5 w-4" fill="currentColor"><path d="M10 13.5 7.4 10.6a3.6 3.6 0 0 1 5.2 0L10 13.5zM4.8 7.8a7.3 7.3 0 0 1 10.4 0l-1.3 1.4a5.4 5.4 0 0 0-7.8 0L4.8 7.8zM2.2 5a11 11 0 0 1 15.6 0l-1.3 1.4a9.1 9.1 0 0 0-13 0L2.2 5z" /></svg>
            <svg viewBox="0 0 16 16" class="h-3.5 w-3.5" fill="currentColor"><path d="M2 6h3l4-3v10L5 10H2z" /><path d="M11 5.5a3.5 3.5 0 0 1 0 5" stroke="currentColor" fill="none" stroke-width="1.4" /></svg>
            <svg viewBox="0 0 16 16" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 2v6" /><path d="M4.5 4.5a5 5 0 1 0 7 0" /></svg>
          </span>
        </div>
        <div class="ubuntu-dock absolute bottom-0 left-0 top-8 z-40 flex w-[68px] flex-col items-center gap-2 py-2">
          <button
            v-for="app in linuxDock"
            :key="app.id"
            type="button"
            class="relative flex h-[52px] w-[52px] items-center justify-center rounded-xl hover:bg-white/15"
            :aria-label="app.label"
            :data-testid="`linux-dock-${app.id}`"
            @click.stop="app.open()"
          >
            <span v-if="app.running" class="absolute left-[-7px] top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#e95420]" aria-hidden="true" />
            <span class="flex h-11 w-11 items-center justify-center" v-html="app.svg" />
          </button>
          <span class="mt-auto grid h-[52px] w-[52px] grid-cols-3 place-items-center p-3.5" aria-label="Show Apps">
            <span v-for="n in 9" :key="n" class="h-1.5 w-1.5 rounded-full bg-white/80" />
          </span>
        </div>
      </template>

      <!-- ===== Windows (back to front) ===== -->
      <template v-for="win in openWindows" :key="win.id">
        <!-- AutoByteus app window (kept while AutoByteus runs: on the Mac closing the window keeps it running) -->
        <div
          v-if="win.id === 'app'"
          v-show="host.appOpen"
          class="dk-window absolute flex flex-col overflow-hidden"
          :style="{ ...appFrame, zIndex: zOf('app') }"
          data-testid="desktop-app-window"
          @mousedown="focus('app')"
        >
          <div v-if="isMac" class="relative flex h-7 flex-shrink-0 items-center border-b border-black/10 bg-[#ececec] text-[13px] text-black/80">
            <span class="ml-3 flex items-center gap-2">
              <button type="button" class="mac-light bg-[#ff5f57]" aria-label="Close" data-testid="mac-app-close" @click.stop="closeWindowOfApp()" />
              <button type="button" class="mac-light bg-[#febc2e]" aria-label="Minimize" />
              <button type="button" class="mac-light bg-[#28c840]" aria-label="Zoom" />
            </span>
            <span class="absolute left-1/2 -translate-x-1/2 font-semibold">AutoByteus</span>
          </div>
          <div v-else class="relative flex h-[38px] flex-shrink-0 items-center border-b border-black/10 bg-[#ebebeb] text-[13px] text-black/85">
            <span class="absolute left-1/2 -translate-x-1/2 font-semibold">AutoByteus</span>
            <span class="ml-auto mr-2 flex items-center gap-2">
              <span class="gnome-btn" aria-hidden="true"><svg viewBox="0 0 10 10" class="h-2.5 w-2.5"><path d="M1 7h8" stroke="currentColor" stroke-width="1.5" /></svg></span>
              <span class="gnome-btn" aria-hidden="true"><svg viewBox="0 0 10 10" class="h-2.5 w-2.5" fill="none"><rect x="1.5" y="1.5" width="7" height="7" stroke="currentColor" stroke-width="1.3" /></svg></span>
              <button type="button" class="gnome-btn" aria-label="Close" data-testid="linux-app-close" @click.stop="quitApp()"><svg viewBox="0 0 10 10" class="h-2.5 w-2.5"><path d="M2 2l6 6M8 2L2 8" stroke="currentColor" stroke-width="1.5" /></svg></button>
            </span>
          </div>
          <div class="relative min-h-0 flex-1 bg-white">
            <iframe :key="appKey" :name="DESKTOP_FRAME_NAME" :src="appSrc" class="h-full w-full border-0" title="AutoByteus" data-testid="desktop-app-frame" />
          </div>
        </div>

        <!-- Terminal -->
        <div
          v-else-if="win.id === 'terminal'"
          class="dk-window absolute flex flex-col overflow-hidden"
          :style="{ left: '560px', top: '430px', width: '840px', height: '430px', zIndex: zOf('terminal') }"
          data-testid="linux-terminal"
          @mousedown="focus('terminal')"
        >
          <div class="relative flex h-[38px] flex-shrink-0 items-center bg-[#303030] text-[13px] text-white/90">
            <span class="absolute left-1/2 -translate-x-1/2 font-semibold">mia@ubuntu: ~</span>
            <button type="button" class="gnome-btn gnome-btn-dark ml-auto mr-2" aria-label="Close" @click.stop="closeWindow('terminal')"><svg viewBox="0 0 10 10" class="h-2.5 w-2.5"><path d="M2 2l6 6M8 2L2 8" stroke="currentColor" stroke-width="1.5" /></svg></button>
          </div>
          <div
            :ref="(el) => { termEl = el as HTMLElement | null }"
            class="term relative min-h-0 flex-1 overflow-y-auto px-3 py-2 font-mono text-[13.5px] leading-[1.45] text-[#e8e8e8]"
            @click="termInput?.focus()"
            @contextmenu.prevent.stop="termMenu = { x: $event.offsetX, y: $event.offsetY }"
          >
            <div v-for="(line, i) in termLines" :key="i" class="whitespace-pre-wrap break-all" v-html="line" />
            <!-- the line being typed wraps like a terminal's; the input that takes the keys is invisible -->
            <div class="whitespace-pre-wrap break-all">
              <template v-if="termMode === 'shell'"><span class="text-[#8ae234]">mia@ubuntu</span>:<span class="text-[#729fcf]">~</span>$ </template>
              <template v-else-if="termMode === 'password'">[sudo] password for mia: </template>
              <template v-else-if="termMode === 'confirm'">Do you want to continue? [Y/n] </template>
              <span v-if="termMode !== 'password'">{{ termText }}</span><span v-if="termMode !== 'busy'" class="term-cursor" aria-hidden="true">&nbsp;</span>
              <input
                v-if="termMode !== 'busy'"
                :ref="(el) => { termInput = el as HTMLInputElement | null }"
                v-model="termText"
                type="text"
                class="absolute left-0 top-0 h-px w-px opacity-0"
                spellcheck="false"
                autocomplete="off"
                aria-label="Terminal input"
                data-testid="linux-terminal-input"
                @keydown.enter.prevent="runTerm()"
                @keydown="termKey"
              />
            </div>
            <div v-if="termMenu" class="mac-menu absolute w-40 py-1 text-[13px] font-sans text-black" :style="{ left: `${termMenu.x}px`, top: `${termMenu.y}px` }" @click.stop>
              <button type="button" class="mac-menu-item text-black/40">Copy</button>
              <button type="button" class="mac-menu-item" data-testid="linux-terminal-paste" @click="paste(); termMenu = null">Paste</button>
            </div>
          </div>
        </div>
      </template>

      <!-- ===== Mac: Dock ===== -->
      <div v-if="isMac" class="mac-dock absolute bottom-1.5 left-1/2 z-40 flex -translate-x-1/2 items-end gap-1.5 px-2 pb-1.5 pt-1.5">
        <button
          v-for="app in macDock"
          :key="app.id"
          type="button"
          class="relative flex flex-col items-center"
          :aria-label="app.label"
          :data-testid="`mac-dock-${app.id}`"
          @click.stop="app.open()"
        >
          <span class="flex h-[54px] w-[54px] items-center justify-center" v-html="app.svg" />
          <span class="mt-0.5 h-1 w-1 rounded-full" :class="app.running ? 'bg-black/70' : 'bg-transparent'" aria-hidden="true" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { DESKTOP_FRAME_NAME, HOST_CLIPBOARD_KEY, readHostState, updateHostState, type HostState } from '~/prototype/computers/hostComputer'

definePageMeta({ layout: false })

const SCREEN_W = 1440
const SCREEN_H = 900

const route = useRoute()
const host = ref<HostState | null>(null)
const scale = ref(1)
const menuOpen = ref<string | null>(null)
const openWindows = ref<{ id: string }[]>([])
const appKey = ref(0)
const isMac = computed(() => host.value?.os === 'mac')
/** The app opens where the comparison starts (Settings → Extensions), unless the chooser asked for its home. */
const appSrc = computed(() => (route.query.open === 'home' ? '/' : '/settings?section=extensions'))
const appFrame = computed(() => (isMac.value
  ? { left: '120px', top: '44px', width: '1200px', height: '760px' }
  : { left: '120px', top: '52px', width: '1200px', height: '780px' }))

function fit() { scale.value = Math.min(window.innerWidth / SCREEN_W, window.innerHeight / SCREEN_H) }
function persist(patch: Partial<HostState>) { host.value = updateHostState(patch) ?? host.value }

const zOf = (id: string) => 10 + openWindows.value.findIndex(win => win.id === id)
function focus(id: string) {
  const index = openWindows.value.findIndex(win => win.id === id)
  if (index < 0 || index === openWindows.value.length - 1) return
  const [win] = openWindows.value.splice(index, 1)
  openWindows.value.push(win)
}
function openWindow(id: string) {
  if (openWindows.value.some(win => win.id === id)) return focus(id)
  openWindows.value.push({ id })
}
function closeWindow(id: string) { openWindows.value = openWindows.value.filter(win => win.id !== id) }

// ---- AutoByteus: on the Mac closing its window keeps it running (its Dock dot stays); Quit stops it. On Linux (and
// Windows) closing the last window quits it (Electron's window-all-closed).
function openApp() {
  host.value = readHostState()
  if (!host.value) return
  if (!host.value.appRunning) appKey.value += 1
  persist({ appOpen: true, appRunning: true })
  openWindow('app')
  focus('app')
}
function closeWindowOfApp() { persist({ appOpen: false }) }
function quitApp() {
  persist({ appOpen: false, appRunning: false })
  closeWindow('app')
}

// ---- Terminal (Linux): the one step the Computer Engine names when QEMU is missing.
type TermMode = 'shell' | 'password' | 'confirm' | 'busy'
const termLines = ref<string[]>([])
const termText = ref('')
const termMode = ref<TermMode>('shell')
const termMenu = ref<{ x: number; y: number } | null>(null)
const termInput = ref<HTMLInputElement | null>(null)
const termEl = ref<HTMLElement | null>(null)
const pendingCommand = ref('')
const esc = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const PROMPT = '<span style="color:#8ae234">mia@ubuntu</span>:<span style="color:#729fcf">~</span>$ '

async function scrollTerm() {
  await nextTick()
  if (termEl.value) termEl.value.scrollTop = termEl.value.scrollHeight
  termInput.value?.focus()
}
function openTerminal() {
  openWindow('terminal')
  void scrollTerm()
}
function paste() {
  const text = localStorage.getItem(HOST_CLIPBOARD_KEY) ?? ''
  termText.value += text
  termInput.value?.focus()
}
function termKey(event: KeyboardEvent) {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'v') { event.preventDefault(); paste() }
}
const wait = (ms: number) => new Promise(done => setTimeout(done, ms))
const APT_PLAN = [
  'Reading package lists... Done',
  'Building dependency tree... Done',
  'Reading state information... Done',
  'The following additional packages will be installed:',
  '  ipxe-qemu ipxe-qemu-256k-compat-efi-roms libfdt1 libslirp0 qemu-system-common qemu-system-data seabios',
  'The following NEW packages will be installed:',
  '  ipxe-qemu ipxe-qemu-256k-compat-efi-roms libfdt1 libslirp0 qemu-system-common qemu-system-data',
  '  qemu-system-x86 qemu-utils seabios',
  '0 upgraded, 9 newly installed, 0 to remove and 0 not upgraded.',
  'Need to get 18.9 MB of archives.',
  'After this operation, 97.4 MB of additional disk space will be used.',
]
const APT_RUN = [
  'Get:1 http://archive.ubuntu.com/ubuntu resolute/main amd64 qemu-system-x86 amd64 1:10.2.1+ds-1ubuntu1 [11.2 MB]',
  'Get:2 http://archive.ubuntu.com/ubuntu resolute/main amd64 qemu-utils amd64 1:10.2.1+ds-1ubuntu1 [2,140 kB]',
  'Fetched 18.9 MB in 3s (6,310 kB/s)',
  'Selecting previously unselected package qemu-system-x86.',
  'Unpacking qemu-system-x86 (1:10.2.1+ds-1ubuntu1) ...',
  'Setting up qemu-utils (1:10.2.1+ds-1ubuntu1) ...',
  'Setting up qemu-system-x86 (1:10.2.1+ds-1ubuntu1) ...',
  'Processing triggers for man-db (2.13.1-1) ...',
]
async function runTerm() {
  const text = termText.value
  termText.value = ''
  if (termMode.value === 'password') {
    termLines.value.push('[sudo] password for mia: ')
    termMode.value = 'busy'
    await wait(500)
    for (const line of APT_PLAN) termLines.value.push(esc(line))
    termMode.value = 'confirm'
    return scrollTerm()
  }
  if (termMode.value === 'confirm') {
    termLines.value.push(`Do you want to continue? [Y/n] ${esc(text)}`)
    if (text.trim() && !/^y/i.test(text.trim())) { termLines.value.push('Abort.'); termMode.value = 'shell'; return scrollTerm() }
    termMode.value = 'busy'
    for (const line of APT_RUN) { await wait(260); termLines.value.push(esc(line)); void scrollTerm() }
    persist({ qemu: true })
    termMode.value = 'shell'
    return scrollTerm()
  }
  termLines.value.push(PROMPT + esc(text))
  const command = text.trim()
  if (!command) return scrollTerm()
  if (command === 'clear') { termLines.value = []; return scrollTerm() }
  if (/^sudo\s+apt(-get)?\s+(-y\s+)?install\b.*qemu/.test(command)) {
    if (host.value?.qemu) {
      termLines.value.push('Reading package lists... Done', 'Building dependency tree... Done', 'Reading state information... Done',
        'qemu-system-x86 is already the newest version (1:10.2.1+ds-1ubuntu1).', 'qemu-utils is already the newest version (1:10.2.1+ds-1ubuntu1).',
        '0 upgraded, 0 newly installed, 0 to remove and 0 not upgraded.')
      return scrollTerm()
    }
    pendingCommand.value = command
    termMode.value = 'password'
    return scrollTerm()
  }
  if (/^apt(-get)?\s+install\b/.test(command)) {
    termLines.value.push('E: Could not open lock file /var/lib/dpkg/lock-frontend - open (13: Permission denied)',
      'E: Unable to acquire the dpkg frontend lock (/var/lib/dpkg/lock-frontend), are you root?')
    return scrollTerm()
  }
  if (command === 'ls') { termLines.value.push(esc('Desktop  Documents  Downloads  Music  Pictures  Projects  Videos')); return scrollTerm() }
  termLines.value.push(esc(`${command.split(/\s+/)[0]}: command not found`))
  return scrollTerm()
}

// ---- Docks
const ICONS = {
  autobyteus: '<span class="flex h-full w-full items-center justify-center rounded-[22%] bg-white shadow-sm"><img src="/autobyteus-icon.svg" class="h-[70%] w-[70%]" alt="" /></span>',
  finder: '<svg viewBox="0 0 54 54" class="h-full w-full"><rect width="54" height="54" rx="12" fill="#2d9bf0"/><path d="M27 0h15a12 12 0 0 1 12 12v30a12 12 0 0 1-12 12H27z" fill="#e8f3fb"/><path d="M30 4c-4 9-5 19-3 30" stroke="#1d2a3a" stroke-width="2" fill="none"/><circle cx="17" cy="20" r="2.4" fill="#1d2a3a"/><circle cx="38" cy="20" r="2.4" fill="#1d2a3a"/><path d="M13 36c8 6 20 6 28 0" stroke="#1d2a3a" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
  safari: '<svg viewBox="0 0 54 54" class="h-full w-full"><rect width="54" height="54" rx="12" fill="#fff"/><circle cx="27" cy="27" r="21" fill="#1a8cff"/><circle cx="27" cy="27" r="18" fill="#3fa9ff"/><path d="M27 27l9-12-12 9z" fill="#ff3b30"/><path d="M27 27l-9 12 12-9z" fill="#fff"/></svg>',
  settings: '<svg viewBox="0 0 54 54" class="h-full w-full"><rect width="54" height="54" rx="12" fill="#8e8e93"/><circle cx="27" cy="27" r="14" fill="none" stroke="#e5e5ea" stroke-width="5" stroke-dasharray="4 3"/><circle cx="27" cy="27" r="7" fill="#e5e5ea"/></svg>',
  trash: '<svg viewBox="0 0 54 54" class="h-full w-full"><path d="M14 12h26l-3 38H17z" fill="#d1d5db" stroke="#9ca3af"/><path d="M11 12h32" stroke="#9ca3af" stroke-width="2"/></svg>',
  files: '<svg viewBox="0 0 44 44" class="h-full w-full"><rect x="3" y="8" width="38" height="30" rx="4" fill="#5e8fd6"/><rect x="3" y="12" width="38" height="26" rx="4" fill="#7aa7e8"/><path d="M3 12h14l3-4h21" stroke="#5e8fd6" fill="none"/></svg>',
  terminal: '<svg viewBox="0 0 44 44" class="h-full w-full"><rect x="3" y="5" width="38" height="34" rx="5" fill="#2e2e2e"/><rect x="3" y="5" width="38" height="7" rx="3" fill="#4a4a4a"/><path d="M10 19l6 5-6 5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 30h12" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>',
  firefox: '<svg viewBox="0 0 44 44" class="h-full w-full"><circle cx="22" cy="22" r="18" fill="#ff7139"/><circle cx="22" cy="22" r="11" fill="#9059ff"/><path d="M8 16c6-9 22-10 28 2-6-4-14-3-18 2" fill="#ffbd4f"/></svg>',
}
const macDock = computed(() => [
  { id: 'finder', label: 'Finder', svg: ICONS.finder, running: true, open: () => {} },
  { id: 'safari', label: 'Safari', svg: ICONS.safari, running: false, open: () => {} },
  { id: 'settings', label: 'System Settings', svg: ICONS.settings, running: false, open: () => {} },
  { id: 'autobyteus', label: 'AutoByteus', svg: ICONS.autobyteus, running: Boolean(host.value?.appRunning), open: openApp },
  { id: 'trash', label: 'Trash', svg: ICONS.trash, running: false, open: () => {} },
])
const linuxDock = computed(() => [
  { id: 'autobyteus', label: 'AutoByteus', svg: ICONS.autobyteus, running: Boolean(host.value?.appRunning), open: openApp },
  { id: 'firefox', label: 'Firefox', svg: ICONS.firefox, running: false, open: () => {} },
  { id: 'files', label: 'Files', svg: ICONS.files, running: false, open: () => {} },
  { id: 'terminal', label: 'Terminal', svg: ICONS.terminal, running: openWindows.value.some(win => win.id === 'terminal'), open: openTerminal },
])

onMounted(() => {
  host.value = readHostState()
  if (!host.value) { navigateTo('/computers'); return }
  persist({ appOpen: true, appRunning: true })
  openWindows.value = [{ id: 'app' }]
  fit()
  window.addEventListener('resize', fit)
})
onBeforeUnmount(() => window.removeEventListener('resize', fit))
</script>

<style scoped>
.dk-screen { transform-origin: center center; flex-shrink: 0; }
.dk-mac { font-family: -apple-system, 'SF Pro Text', 'Helvetica Neue', system-ui, sans-serif; }
.dk-linux { font-family: 'Ubuntu', 'Cantarell', system-ui, sans-serif; }
.mac-wallpaper {
  background:
    radial-gradient(ellipse 60% 50% at 30% 70%, rgba(255, 140, 90, 0.75) 0%, rgba(255, 140, 90, 0) 70%),
    radial-gradient(ellipse 55% 55% at 75% 35%, rgba(120, 90, 220, 0.8) 0%, rgba(120, 90, 220, 0) 70%),
    linear-gradient(170deg, #2b3f8f 0%, #6a4bb8 45%, #e07a5f 100%);
}
.ubuntu-wallpaper {
  background:
    radial-gradient(ellipse 45% 55% at 70% 60%, rgba(233, 84, 32, 0.85) 0%, rgba(233, 84, 32, 0) 70%),
    radial-gradient(ellipse 50% 50% at 30% 40%, rgba(119, 33, 111, 0.9) 0%, rgba(119, 33, 111, 0) 70%),
    linear-gradient(160deg, #2c001e 0%, #4a1037 50%, #7a1e3c 100%);
}
.mac-menubar { background: rgba(246, 246, 246, 0.72); backdrop-filter: blur(20px); }
.mac-menu {
  background: rgba(246, 246, 246, 0.96);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(0, 0, 0, 0.12);
  border-radius: 7px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.22);
  z-index: 60;
}
.mac-menu-item { display: flex; width: calc(100% - 10px); margin: 0 5px; border-radius: 4px; padding: 2px 9px; text-align: left; }
.mac-menu-item:hover { background: #0a64d8; color: #fff; }
.mac-dock {
  background: rgba(255, 255, 255, 0.32);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 20px;
}
.mac-light { display: block; height: 12px; width: 12px; border-radius: 9999px; border: 0.5px solid rgba(0, 0, 0, 0.18); }
.ubuntu-dock { background: rgba(20, 20, 20, 0.62); backdrop-filter: blur(16px); }
.dk-window {
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.22);
  border-radius: 10px;
  box-shadow: 0 22px 60px rgba(0, 0, 0, 0.35), 0 2px 8px rgba(0, 0, 0, 0.15);
}
.gnome-btn {
  display: flex;
  height: 24px;
  width: 24px;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background: rgba(0, 0, 0, 0.08);
  color: #2e2e2e;
}
.gnome-btn:hover { background: rgba(0, 0, 0, 0.15); }
.gnome-btn-dark { background: rgba(255, 255, 255, 0.1); color: #fff; }
.term { background: #300a24; }
.term-cursor { display: inline-block; width: 0.6em; background: #e8e8e8; animation: term-blink 1.1s steps(1) infinite; }
@keyframes term-blink { 50% { background: transparent; } }
</style>
