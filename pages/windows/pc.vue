<template>
  <!-- windows-first-run-792 (design): NOT product UI. A simulated Windows 11 PC (1440×900, scaled to fit) around the
       AutoByteus Windows app window. Windows' own surfaces (permission prompt, restart, Settings → Apps and Storage)
       are drawn here so the journey can be walked by clicking. The app window's content is the product. -->
  <div class="fixed inset-0 flex items-center justify-center overflow-hidden bg-black" data-testid="windows-pc">
    <div
      v-if="pc"
      class="win-screen relative overflow-hidden"
      :style="{ width: `${SCREEN_W}px`, height: `${SCREEN_H}px`, transform: `scale(${scale})` }"
      @click="startOpen = false; powerOpen = false"
    >
      <!-- Wallpaper -->
      <div class="win-wallpaper absolute inset-0" aria-hidden="true" />

      <!-- Desktop icons -->
      <div class="absolute left-2 top-2 flex flex-col gap-1">
        <button
          v-for="icon in desktopIcons"
          :key="icon.id"
          type="button"
          class="flex w-[84px] flex-col items-center gap-1 rounded px-1 py-1.5 text-center focus:outline-none"
          :class="selectedIcon === icon.id ? 'bg-white/25 ring-1 ring-white/40' : 'hover:bg-white/15'"
          :data-testid="`win-desktop-${icon.id}`"
          @click.stop="selectedIcon = icon.id"
          @dblclick.stop="icon.open()"
        >
          <span class="relative flex h-11 w-11 items-center justify-center" v-html="icon.svg" />
          <span class="text-[12px] leading-tight text-white [text-shadow:0_1px_2px_rgba(0,0,0,.7)]">{{ icon.label }}</span>
        </button>
      </div>

      <!-- Windows (back to front) -->
      <template v-for="win in openWindows" :key="win.id">
        <!-- AutoByteus app window -->
        <div
          v-if="win.id === 'app'"
          v-show="!appMinimized"
          class="win-window absolute flex flex-col overflow-hidden"
          :style="appMaximized ? { left: '0px', top: '0px', width: `${SCREEN_W}px`, height: `${DESKTOP_H}px`, zIndex: zOf('app'), borderRadius: '0' } : { left: '120px', top: '30px', width: '1200px', height: '780px', zIndex: zOf('app') }"
          data-testid="win-app-window"
          @mousedown="focus('app')"
        >
          <div class="flex h-8 flex-shrink-0 items-center bg-white text-[12px] text-gray-800" @dblclick="appMaximized = !appMaximized">
            <img src="/autobyteus-icon.svg" alt="" class="ml-3 h-4 w-4" aria-hidden="true" />
            <span class="ml-2.5 flex-1">AutoByteus</span>
            <button type="button" class="win-caption" aria-label="Minimize" @click.stop="appMinimized = true"><svg viewBox="0 0 10 10" class="h-2.5 w-2.5"><path d="M0 5h10" stroke="currentColor" /></svg></button>
            <button type="button" class="win-caption" aria-label="Maximize" @click.stop="appMaximized = !appMaximized"><svg viewBox="0 0 10 10" class="h-2.5 w-2.5" fill="none"><rect x=".5" y=".5" width="9" height="9" stroke="currentColor" /></svg></button>
            <button type="button" class="win-caption win-close" aria-label="Close" data-testid="win-app-close" @click.stop="closeApp()"><svg viewBox="0 0 10 10" class="h-2.5 w-2.5"><path d="M0 0l10 10M10 0L0 10" stroke="currentColor" /></svg></button>
          </div>
          <div class="relative min-h-0 flex-1 bg-white">
            <iframe :key="appKey" :name="APP_FRAME_NAME" src="/" class="h-full w-full border-0" title="AutoByteus" data-testid="win-app-frame" />
          </div>
        </div>

        <!-- windows-sr014-792: the app's window on another node (Nodes → Open), as the desktop opens one per node -->
        <div
          v-else-if="win.id === 'node' && nodeWin"
          class="win-window absolute flex flex-col overflow-hidden"
          :style="{ left: '190px', top: '60px', width: '1140px', height: '740px', zIndex: zOf('node') }"
          data-testid="win-node-window"
          @mousedown="focus('node')"
        >
          <div class="flex h-8 flex-shrink-0 items-center bg-white text-[12px] text-gray-800">
            <img src="/autobyteus-icon.svg" alt="" class="ml-3 h-4 w-4" aria-hidden="true" />
            <span class="ml-2.5 flex-1">AutoByteus — {{ nodeWin.name }}</span>
            <button type="button" class="win-caption win-close" aria-label="Close" data-testid="win-node-close" @click.stop="closeWindow('node'); nodeWin = null"><svg viewBox="0 0 10 10" class="h-2.5 w-2.5"><path d="M0 0l10 10M10 0L0 10" stroke="currentColor" /></svg></button>
          </div>
          <div class="relative min-h-0 flex-1 bg-white">
            <iframe :key="nodeWin.entryId" :name="`${NODE_FRAME_PREFIX}${nodeWin.entryId}`" src="/" class="h-full w-full border-0" :title="`AutoByteus — ${nodeWin.name}`" data-testid="win-node-frame" />
          </div>
        </div>

        <!-- AutoByteus Setup (one-click installer) -->
        <div v-else-if="win.id === 'installer'" class="win-window absolute flex w-[440px] flex-col overflow-hidden" :style="{ left: '500px', top: '320px', zIndex: zOf('installer') }" data-testid="win-installer">
          <div class="flex h-8 items-center bg-white px-3 text-[12px]"><img src="/autobyteus-icon.svg" alt="" class="mr-2 h-4 w-4" aria-hidden="true" />AutoByteus Setup</div>
          <div class="flex items-center gap-4 bg-white px-6 pb-7 pt-4">
            <img src="/autobyteus-icon.svg" alt="" class="h-12 w-12" aria-hidden="true" />
            <div class="flex-1">
              <p class="text-[14px] font-semibold text-gray-900">Installing AutoByteus…</p>
              <div class="mt-3 h-1 overflow-hidden rounded-full bg-gray-200"><div class="h-full bg-[#005fb8] transition-[width] duration-100" :style="{ width: `${installPercent}%` }" /></div>
            </div>
          </div>
        </div>

        <!-- Windows Settings -->
        <div v-else-if="win.id === 'settings'" class="win-window absolute flex flex-col overflow-hidden" :style="{ left: '220px', top: '70px', width: '1000px', height: '680px', zIndex: zOf('settings') }" data-testid="win-settings" @mousedown="focus('settings')">
          <div class="flex h-8 flex-shrink-0 items-center bg-[#f3f3f3] text-[12px]">
            <span class="ml-3 flex-1">Settings</span>
            <button type="button" class="win-caption win-close" aria-label="Close" @click.stop="closeWindow('settings')"><svg viewBox="0 0 10 10" class="h-2.5 w-2.5"><path d="M0 0l10 10M10 0L0 10" stroke="currentColor" /></svg></button>
          </div>
          <div class="flex min-h-0 flex-1 bg-[#f3f3f3]">
            <nav class="w-60 px-3 py-2 text-[13px]">
              <div class="mb-3 flex items-center gap-3 px-2 py-2"><span class="flex h-10 w-10 items-center justify-center rounded-full bg-[#d9e6f5] text-[15px] font-semibold text-[#005fb8]">M</span><div><p class="font-semibold">Mia</p><p class="text-[11px] text-gray-500">Local account</p></div></div>
              <button v-for="item in SETTINGS_NAV" :key="item" type="button" class="relative flex w-full items-center rounded px-3 py-2 text-left" :class="item === settingsNavItem ? 'bg-white/80 font-medium' : 'hover:bg-white/50'" @click="settingsPage = item === 'Apps' ? 'apps' : item === 'Windows Update' ? 'update' : item === 'System' ? 'storage' : settingsPage">
                <span v-if="item === settingsNavItem" class="absolute left-0 top-2 h-4 w-[3px] rounded bg-[#005fb8]" />{{ item }}
              </button>
            </nav>
            <div class="min-w-0 flex-1 overflow-auto px-8 py-5">
              <template v-if="settingsPage === 'apps'">
                <h2 class="text-[26px] font-semibold text-gray-900">Apps <span class="font-normal text-gray-400">›</span> Installed apps</h2>
                <div class="mt-5 space-y-1">
                  <div v-for="app in installedApps" :key="app.name" class="flex items-center gap-4 rounded-md bg-white px-4 py-3 text-[13px]" :data-testid="`win-installed-${app.name}`">
                    <span class="flex h-8 w-8 items-center justify-center" v-html="app.icon" />
                    <div class="flex-1"><p class="text-gray-900">{{ app.name }}</p><p class="text-[11px] text-gray-500">{{ app.detail }}</p></div>
                    <span class="text-gray-500">{{ app.size }}</span>
                    <div class="relative">
                      <button type="button" class="rounded px-2 py-1 text-gray-600 hover:bg-gray-100" :aria-label="`More options for ${app.name}`" :data-testid="`win-app-more-${app.name}`" @click.stop="appMenu = appMenu === app.name ? null : app.name">⋯</button>
                      <div v-if="appMenu === app.name" class="absolute right-0 top-8 z-10 w-36 rounded-md border border-gray-200 bg-white py-1 shadow-lg">
                        <button type="button" class="block w-full px-3 py-1.5 text-left text-gray-400" disabled>Modify</button>
                        <button type="button" class="block w-full px-3 py-1.5 text-left hover:bg-gray-100" :data-testid="`win-uninstall-${app.name}`" @click.stop="appMenu = null; uninstallAsk = app.name">Uninstall</button>
                      </div>
                      <div v-if="uninstallAsk === app.name" class="absolute right-0 top-8 z-10 w-72 rounded-md border border-gray-200 bg-white p-4 shadow-lg" @click.stop>
                        <p class="text-[13px]">This app and its related info will be uninstalled.</p>
                        <div class="mt-3 flex justify-end"><button type="button" class="win-btn win-btn-accent" data-testid="win-uninstall-confirm" @click="uninstallAsk = null; openUninstaller()">Uninstall</button></div>
                      </div>
                    </div>
                  </div>
                </div>
              </template>
              <template v-else-if="settingsPage === 'update'">
                <h2 class="text-[26px] font-semibold text-gray-900">Windows Update</h2>
                <div class="mt-5 rounded-md bg-white p-5 text-[13px]"><p class="font-semibold">You’re up to date</p><p class="mt-1 text-gray-500">Last checked: today, 9:12 AM</p><button type="button" class="win-btn mt-4">Check for updates</button></div>
              </template>
              <template v-else>
                <h2 class="text-[26px] font-semibold text-gray-900">System <span class="font-normal text-gray-400">›</span> Storage</h2>
                <div v-for="drive in storageDrives" :key="drive.letter" class="mt-3 rounded-md bg-white p-5 text-[13px] first:mt-5" :data-testid="`win-storage-${drive.letter}`">
                  <p class="font-semibold">{{ drive.name }} ({{ drive.letter }}:) – {{ drive.total }} GB</p>
                  <div class="mt-2 h-2 rounded bg-gray-200"><div class="h-full rounded" :class="drive.low ? 'bg-[#c42b1c]' : 'bg-[#005fb8]'" :style="{ width: `${drive.usedPercent}%` }" /></div>
                  <p class="mt-1 text-gray-500">{{ drive.used }} GB used · {{ drive.free }} GB free</p>
                </div>
                <div class="mt-4 flex items-center gap-3">
                  <button type="button" class="win-btn" :disabled="cleaned" data-testid="win-storage-cleanup" @click="cleanUp()">Clean up temporary files</button>
                  <span v-if="cleaned" class="text-[12px] text-gray-500">14.2 GB freed on C:</span>
                </div>
              </template>
            </div>
          </div>
        </div>

        <!-- Edge (help pages) -->
        <div v-else-if="win.id === 'edge'" class="win-window absolute flex flex-col overflow-hidden" :style="{ left: '260px', top: '50px', width: '980px', height: '700px', zIndex: zOf('edge') }" data-testid="win-edge" @mousedown="focus('edge')">
          <div class="flex h-9 flex-shrink-0 items-center gap-3 bg-[#f7f7f7] px-3 text-[12px]">
            <span class="rounded-t-md bg-white px-3 py-1.5">AutoByteus Help</span>
            <span class="flex-1" />
            <button type="button" class="win-caption win-close -mr-3" aria-label="Close" @click.stop="closeWindow('edge')"><svg viewBox="0 0 10 10" class="h-2.5 w-2.5"><path d="M0 0l10 10M10 0L0 10" stroke="currentColor" /></svg></button>
          </div>
          <div class="border-b border-gray-200 bg-white px-3 py-1.5"><div class="rounded-full bg-[#f1f3f4] px-4 py-1 text-[12px] text-gray-700">{{ edgeUrl }}</div></div>
          <div class="flex-1 overflow-auto bg-white px-16 py-10">
            <p class="text-[13px] text-gray-500">autobyteus.com · Help (example page)</p>
            <h2 class="mt-2 text-[28px] font-semibold text-gray-900">{{ edgeUrl.includes('virtualization') ? 'Turn on virtualization on your PC' : 'AutoByteus on Windows: what your PC needs' }}</h2>
            <div class="mt-6 space-y-3"><div v-for="n in 6" :key="n" class="h-3 rounded bg-gray-100" :style="{ width: `${92 - n * 7}%` }" /></div>
          </div>
        </div>

        <!-- AutoByteus Uninstall -->
        <div v-else-if="win.id === 'uninstaller'" class="win-window absolute flex w-[520px] flex-col overflow-hidden" :style="{ left: '460px', top: '230px', zIndex: zOf('uninstaller') }" data-testid="win-uninstaller" @mousedown="focus('uninstaller')">
          <div class="flex h-8 items-center bg-white px-3 text-[12px]"><img src="/autobyteus-icon.svg" alt="" class="mr-2 h-4 w-4" aria-hidden="true" /><span class="flex-1">AutoByteus Uninstall</span></div>
          <div class="flex items-center gap-4 border-b border-gray-200 bg-white px-6 py-4">
            <div class="flex-1"><p class="text-[14px] font-semibold text-gray-900">Uninstall AutoByteus</p><p class="text-[12px] text-gray-500">Remove AutoByteus from this PC.</p></div>
            <img src="/autobyteus-icon.svg" alt="" class="h-10 w-10" aria-hidden="true" />
          </div>
          <div class="min-h-[170px] bg-[#f9f9f9] px-6 py-5 text-[13px] text-gray-800">
            <template v-if="uninstallStage === 'ask'">
              <p>AutoByteus will be removed from this PC. This frees about {{ deleteData ? '9.2' : '7.4' }} GB.</p>
              <label class="mt-4 flex items-start gap-2.5" data-testid="win-uninstall-delete-data">
                <input v-model="deleteData" type="checkbox" class="mt-0.5 h-4 w-4 accent-[#005fb8]" />
                <span><span class="font-medium">Also delete my AutoByteus data (1.8 GB)</span><br /><span class="text-gray-500">Agents, conversations, settings and API keys.</span></span>
              </label>
              <p class="mt-4 text-[12px] text-gray-500">Your own folders, such as your projects, are never deleted.</p>
            </template>
            <template v-else-if="uninstallStage === 'removing'">
              <p>Removing AutoByteus…</p>
              <div class="mt-4 h-1 overflow-hidden rounded-full bg-gray-200"><div class="h-full bg-[#005fb8] transition-[width] duration-100" :style="{ width: `${uninstallPercent}%` }" /></div>
            </template>
            <template v-else>
              <p>AutoByteus was removed from this PC.</p>
              <p v-if="!deleteData" class="mt-2 text-gray-500">Your AutoByteus data is kept. Install AutoByteus again to use it.</p>
            </template>
          </div>
          <div class="flex justify-end gap-2 border-t border-gray-200 bg-[#f3f3f3] px-4 py-3">
            <template v-if="uninstallStage === 'ask'">
              <button type="button" class="win-btn win-btn-accent" data-testid="win-uninstall-run" @click="runUninstall()">Uninstall</button>
              <button type="button" class="win-btn" @click="closeWindow('uninstaller')">Cancel</button>
            </template>
            <button v-else type="button" class="win-btn win-btn-accent" :disabled="uninstallStage === 'removing'" data-testid="win-uninstall-close" @click="closeWindow('uninstaller')">Close</button>
          </div>
        </div>
      </template>

      <!-- Start menu -->
      <div v-if="startOpen" class="win-flyout absolute bottom-[60px] left-1/2 z-[500] w-[640px] -translate-x-1/2 p-6" data-testid="win-start" @click.stop>
        <div class="rounded-full border border-gray-200 bg-white px-4 py-2 text-[12px] text-gray-400">Search for apps, settings, and documents</div>
        <p class="mt-5 text-[13px] font-semibold text-gray-800">Pinned</p>
        <div class="mt-3 grid grid-cols-6 gap-2">
          <button v-for="tile in startTiles" :key="tile.label" type="button" class="flex flex-col items-center gap-1.5 rounded-md py-3 text-[11px] text-gray-800 hover:bg-white/70" :data-testid="`win-start-${tile.label}`" @click="startOpen = false; tile.open()">
            <span class="flex h-8 w-8 items-center justify-center" v-html="tile.svg" />{{ tile.label }}
          </button>
        </div>
        <div class="mt-24 flex items-center justify-between border-t border-gray-200 pt-4">
          <span class="flex items-center gap-2 text-[12px]"><span class="flex h-8 w-8 items-center justify-center rounded-full bg-[#d9e6f5] text-[13px] font-semibold text-[#005fb8]">M</span>Mia</span>
          <div class="relative">
            <button type="button" class="rounded p-2 hover:bg-white/70" aria-label="Power" data-testid="win-power" @click.stop="powerOpen = !powerOpen">
              <svg viewBox="0 0 16 16" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M8 1.5v6" stroke-linecap="round" /><path d="M4.4 3.6a5.5 5.5 0 1 0 7.2 0" stroke-linecap="round" /></svg>
            </button>
            <div v-if="powerOpen" class="absolute bottom-10 right-0 w-40 rounded-md border border-gray-200 bg-white py-1 text-[12px] shadow-lg">
              <button type="button" class="block w-full px-3 py-1.5 text-left text-gray-400" disabled>Sleep</button>
              <button type="button" class="block w-full px-3 py-1.5 text-left hover:bg-gray-100" @click.stop="leavePc()">Shut down</button>
              <button type="button" class="block w-full px-3 py-1.5 text-left hover:bg-gray-100" data-testid="win-restart" @click.stop="restartPc()">Restart</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Taskbar -->
      <div class="win-taskbar absolute bottom-0 left-0 right-0 z-[400] flex h-12 items-center" @click.stop>
        <div class="flex flex-1 items-center justify-center gap-1">
          <button type="button" class="win-task" :class="startOpen ? 'bg-white/70' : ''" aria-label="Start" data-testid="win-start-button" @click="startOpen = !startOpen; powerOpen = false"><span v-html="ICONS.windows" /></button>
          <button type="button" class="win-task" aria-label="Search"><span v-html="ICONS.search" /></button>
          <button type="button" class="win-task" aria-label="File Explorer"><span v-html="ICONS.explorer" /></button>
          <button type="button" class="win-task" aria-label="Microsoft Edge" @click="openExternal('https://www.msn.com')"><span v-html="ICONS.edge" /></button>
          <button v-if="isOpen('settings')" type="button" class="win-task win-task-open" aria-label="Settings" @click="focus('settings')"><span v-html="ICONS.gear" /></button>
          <button v-if="isOpen('app')" type="button" class="win-task win-task-open" aria-label="AutoByteus" data-testid="win-task-autobyteus" @click="appMinimized = !appMinimized; focus('app')"><img src="/autobyteus-icon.svg" alt="" class="h-6 w-6" /></button>
        </div>
        <div class="absolute right-3 flex items-center gap-4 text-[12px] text-gray-800">
          <span>ENG</span>
          <span v-html="ICONS.tray" />
          <span class="text-right leading-tight">9:41 AM<br />12/12/2026</span>
        </div>
      </div>

      <!-- Windows' permission prompt (User Account Control): the whole screen dims -->
      <div v-if="uac" class="absolute inset-0 z-[900] flex items-center justify-center bg-black/60" data-testid="win-uac">
        <div class="w-[456px] overflow-hidden rounded-lg bg-white shadow-2xl" role="dialog" aria-label="User Account Control">
          <div class="px-6 pb-4 pt-5">
            <p class="text-[12px] text-gray-600">User Account Control</p>
            <p class="mt-3 text-[20px] font-semibold leading-snug text-gray-900">Do you want to allow this app to make changes to your device?</p>
            <div class="mt-5 flex items-center gap-3">
              <span class="flex h-8 w-8 items-center justify-center rounded bg-[#0b5cad] text-white" aria-hidden="true"><svg viewBox="0 0 16 16" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2" y="3" width="12" height="10" rx="1" /><path d="M4.5 7l2 1.5-2 1.5M8 10.5h3" stroke-linecap="round" /></svg></span>
              <p class="text-[15px] font-semibold text-gray-900">Windows Subsystem for Linux</p>
            </div>
            <p class="mt-3 text-[13px] text-gray-700">Verified publisher: Microsoft Corporation</p>
            <p class="text-[13px] text-gray-700">File origin: Hard drive on this computer</p>
            <p class="mt-2 text-[13px] text-[#005fb8]">Show more details</p>
          </div>
          <div class="grid grid-cols-2 gap-2 bg-[#f3f3f3] px-6 py-4">
            <button type="button" class="win-btn win-btn-accent w-full" data-testid="win-uac-yes" @click="answerUac(true)">Yes</button>
            <button type="button" class="win-btn w-full" data-testid="win-uac-no" @click="answerUac(false)">No</button>
          </div>
        </div>
      </div>

      <!-- Restart -->
      <div v-if="restartStage" class="absolute inset-0 z-[1000] flex flex-col items-center justify-center" :class="restartStage === 'welcome' ? 'win-welcome' : 'bg-black'" data-testid="win-restarting">
        <template v-if="restartStage === 'restarting'">
          <span class="win-dots" aria-hidden="true" />
          <p class="mt-8 text-[22px] text-white">Restarting</p>
        </template>
        <template v-else-if="restartStage === 'welcome'">
          <span class="flex h-24 w-24 items-center justify-center rounded-full bg-white/20 text-[40px] text-white">M</span>
          <p class="mt-6 text-[22px] text-white">Mia</p>
          <span class="win-dots mt-6" aria-hidden="true" />
          <p class="mt-4 text-[15px] text-white">Welcome</p>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  APP_FRAME_NAME, NODE_FRAME_PREFIX, USED_GB, readPcState, updatePcState, type PcState, type WindowsPcBridge,
} from '~/prototype/windows-pc/windowsPcWorld'

definePageMeta({ layout: false })

const SCREEN_W = 1440
const SCREEN_H = 900
const DESKTOP_H = SCREEN_H - 48

const pc = ref<PcState | null>(null)
const scale = ref(1)
const selectedIcon = ref<string | null>(null)
const startOpen = ref(false)
const powerOpen = ref(false)
const openWindows = ref<{ id: string }[]>([])
const appMinimized = ref(false)
const appMaximized = ref(false)
const appKey = ref(0)
const installPercent = ref(0)
const settingsPage = ref<'apps' | 'update' | 'storage'>('apps')
const appMenu = ref<string | null>(null)
const uninstallAsk = ref<string | null>(null)
const uninstallStage = ref<'ask' | 'removing' | 'done'>('ask')
const uninstallPercent = ref(0)
const deleteData = ref(false)
const edgeUrl = ref('')
const nodeWin = ref<{ entryId: string; name: string } | null>(null)
const uac = ref<{ resolve: (yes: boolean) => void } | null>(null)
const restartStage = ref<'restarting' | 'welcome' | null>(null)
const SETTINGS_NAV = ['Home', 'System', 'Bluetooth & devices', 'Network & internet', 'Personalization', 'Apps', 'Accounts', 'Time & language', 'Windows Update']
/** Windows' Storage page: the PC's drives (sizes illustrative; free space from the PC state). */
const storageDrives = computed(() => (pc.value?.drives ?? []).map((drive) => {
  const total = drive.letter === 'C' ? 237 : 931
  const free = Math.round((drive.freeGb - (pc.value?.setup === 'done' && pc.value.drive === drive.letter ? USED_GB : 0)) * 10) / 10
  return { letter: drive.letter, name: drive.letter === 'C' ? 'Local Disk' : drive.label, total, free, used: Math.round(total - free), usedPercent: Math.round(((total - free) / total) * 100), low: free < 20 }
}))
const settingsNavItem = computed(() => ({ apps: 'Apps', update: 'Windows Update', storage: 'System' }[settingsPage.value]))

function fit() {
  scale.value = Math.min(window.innerWidth / SCREEN_W, window.innerHeight / SCREEN_H)
}

function refresh() { pc.value = readPcState() }
function persist(patch: Partial<PcState>) { pc.value = updatePcState(patch) ?? pc.value }

const isOpen = (id: string) => openWindows.value.some(win => win.id === id)
const zOf = (id: string) => 10 + openWindows.value.findIndex(win => win.id === id)
function focus(id: string) {
  const index = openWindows.value.findIndex(win => win.id === id)
  if (index < 0 || index === openWindows.value.length - 1) return
  const [win] = openWindows.value.splice(index, 1)
  openWindows.value.push(win)
}
function openWindow(id: string) {
  if (isOpen(id)) return focus(id)
  openWindows.value.push({ id })
}
function closeWindow(id: string) {
  openWindows.value = openWindows.value.filter(win => win.id !== id)
}

function openApp() {
  refresh()
  if (!pc.value?.installed) return
  appMinimized.value = false
  if (!isOpen('app')) appKey.value += 1
  openWindow('app')
}
function closeApp() {
  closeWindow('app')
  appMaximized.value = false
}

function runInstaller() {
  if (isOpen('installer')) return
  installPercent.value = 0
  openWindow('installer')
  const timer = setInterval(() => {
    installPercent.value = Math.min(100, installPercent.value + 5)
    if (installPercent.value >= 100) {
      clearInterval(timer)
      persist({ installed: true, installerPresent: false })
      setTimeout(() => { closeWindow('installer'); openApp() }, 300)
    }
  }, 110)
}

function openSettings(page: 'apps' | 'update' | 'storage') {
  settingsPage.value = page
  appMenu.value = null
  uninstallAsk.value = null
  openWindow('settings')
}

function openExternal(target: string) {
  if (target.startsWith('ms-settings:')) return openSettings(target.includes('windowsupdate') ? 'update' : 'storage')
  edgeUrl.value = target
  openWindow('edge')
}

function openUninstaller() {
  uninstallStage.value = 'ask'
  deleteData.value = false
  openWindow('uninstaller')
}
function runUninstall() {
  closeApp()
  uninstallStage.value = 'removing'
  uninstallPercent.value = 0
  const timer = setInterval(() => {
    uninstallPercent.value = Math.min(100, uninstallPercent.value + 8)
    if (uninstallPercent.value >= 100) {
      clearInterval(timer)
      // Windows' Linux support stays on (other apps may use it). Kept data: setup keeps it at the next install.
      persist({
        installed: false, installerPresent: true, setup: 'none', pendingUpdate: null, notAnswerOnce: false, continueSetup: false,
        dataKept: !deleteData.value, drive: deleteData.value ? null : pc.value?.drive ?? null, freshInstall: deleteData.value,
      })
      uninstallStage.value = 'done'
    }
  }, 120)
}

const installedApps = computed(() => [
  ...(pc.value?.installed ? [{ name: 'AutoByteus', detail: `${pc.value.version} | AutoByteus | 12/12/2026`, size: `${USED_GB} GB`, icon: '<img src="/autobyteus-icon.svg" class="h-7 w-7" alt="" />' }] : []),
  { name: 'Microsoft Edge', detail: '131.0.2903.86 | Microsoft Corporation | 12/2/2026', size: '612 MB', icon: ICONS.edge },
  { name: 'Spotify', detail: '1.2.52 | Spotify AB | 11/20/2026', size: '388 MB', icon: '<span class="block h-6 w-6 rounded-full bg-[#1db954]"></span>' },
  { name: 'Windows Subsystem for Linux', detail: pc.value?.featureOn ? '2.4.8.0 | Microsoft Corporation | 12/12/2026' : '', size: '7.4 MB', icon: '<span class="flex h-6 w-6 items-center justify-center rounded bg-[#0b5cad] text-[10px] text-white">&gt;_</span>', hidden: !pc.value?.featureOn },
].filter(app => !('hidden' in app && app.hidden)))

// Windows' own surfaces, offered to the app window (same origin).
function askPermission(): Promise<boolean> {
  return new Promise(resolve => { uac.value = { resolve } })
}
function answerUac(yes: boolean) {
  const pending = uac.value
  uac.value = null
  pending?.resolve(yes)
}

function restartPc() {
  startOpen.value = false
  powerOpen.value = false
  refresh()
  // "Restart now" in the app: it opens by itself after sign-in and continues setup.
  const continueSetup = Boolean(pc.value?.continueSetup && pc.value.setup !== 'done')
  restartStage.value = 'restarting'
  setTimeout(() => {
    openWindows.value = []
    appMaximized.value = false
    if (pc.value?.restartPending) persist({ featureOn: true, restartPending: false })
    restartStage.value = 'welcome'
    setTimeout(() => {
      restartStage.value = null
      if (continueSetup) setTimeout(() => openApp(), 1200)
    }, 1800)
  }, 2600)
}

/** Windows' storage cleanup: frees space on C: (so a PC without room can check again). */
const cleaned = ref(false)
function cleanUp() {
  const drives = (pc.value?.drives ?? []).map((drive) => (drive.letter === 'C' ? { ...drive, freeGb: Math.round((drive.freeGb + 14.2) * 10) / 10 } : drive))
  persist({ drives })
  cleaned.value = true
}

function leavePc() { navigateTo('/windows') }

const ICONS = {
  windows: '<svg viewBox="0 0 24 24" class="h-6 w-6"><defs><linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3ab0ff"/><stop offset="1" stop-color="#0067c0"/></linearGradient></defs><rect x="2" y="2" width="9.5" height="9.5" rx="1" fill="url(#wl)"/><rect x="12.5" y="2" width="9.5" height="9.5" rx="1" fill="url(#wl)"/><rect x="2" y="12.5" width="9.5" height="9.5" rx="1" fill="url(#wl)"/><rect x="12.5" y="12.5" width="9.5" height="9.5" rx="1" fill="url(#wl)"/></svg>',
  search: '<svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="#333" stroke-width="1.8"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5" stroke-linecap="round"/></svg>',
  explorer: '<svg viewBox="0 0 24 24" class="h-6 w-6"><path d="M2 6.5A1.5 1.5 0 0 1 3.5 5h5l2 2h10A1.5 1.5 0 0 1 22 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5Z" fill="#f8c13a"/><path d="M2 9h20v9.5a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5Z" fill="#ffd55a"/></svg>',
  edge: '<svg viewBox="0 0 24 24" class="h-6 w-6"><defs><linearGradient id="eg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#35c1f1"/><stop offset=".6" stop-color="#1b8fd6"/><stop offset="1" stop-color="#36c752"/></linearGradient></defs><circle cx="12" cy="12" r="10" fill="url(#eg)"/><path d="M7 13.5c0-3 2.4-5 5.3-5 2.6 0 4.7 1.6 4.7 3.8 0 1.4-1.1 2.2-2.6 2.2H9.6c.3 2 2.2 3.2 4.6 3.2 1 0 2-.2 2.8-.6" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>',
  gear: '<svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="#555" stroke-width="1.6"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg>',
  tray: '<svg viewBox="0 0 60 16" class="h-4 w-14" fill="none" stroke="#333" stroke-width="1.3"><path d="M2 6a9 9 0 0 1 12 0M4.5 8.5a5.5 5.5 0 0 1 7 0M7 11a2 2 0 0 1 2 0"/><path d="M24 6v4h2.5l3 3V3l-3 3Z"/><path d="M32 5.5a3.5 3.5 0 0 1 0 5"/><rect x="42" y="4.5" width="14" height="7" rx="1.5"/><rect x="43.5" y="6" width="9" height="4" fill="#333" stroke="none"/></svg>',
}
const SHORTCUT = '<svg viewBox="0 0 12 12" class="absolute bottom-0 left-0 h-3.5 w-3.5"><rect width="12" height="12" fill="#fff" stroke="#999"/><path d="M3 9l5-5M5 4h3v3" stroke="#0067c0" stroke-width="1.4" fill="none"/></svg>'
const BIN = '<svg viewBox="0 0 40 40" class="h-10 w-10"><path d="M10 11h20l-2 24H12Z" fill="#dfe9f5" stroke="#7d93ad"/><path d="M8 11h24" stroke="#7d93ad" stroke-width="2"/><path d="M16 8h8" stroke="#7d93ad" stroke-width="2"/></svg>'
const INSTALLER = '<img src="/autobyteus-icon.svg" class="h-10 w-10" alt="" /><svg viewBox="0 0 16 16" class="absolute -bottom-0.5 -right-0.5 h-5 w-5"><rect x="1" y="4" width="14" height="11" rx="1.5" fill="#f3f3f3" stroke="#8a8a8a"/><path d="M8 1v8M5 6.5L8 9.5 11 6.5" stroke="#0067c0" stroke-width="1.6" fill="none"/></svg>'

const desktopIcons = computed(() => [
  { id: 'bin', label: 'Recycle Bin', svg: BIN, open: () => {} },
  ...(pc.value?.installerPresent ? [{ id: 'installer', label: 'AutoByteus Setup', svg: INSTALLER, open: runInstaller }] : []),
  ...(pc.value?.installed ? [{ id: 'autobyteus', label: 'AutoByteus', svg: `<img src="/autobyteus-icon.svg" class="h-10 w-10" alt="" />${SHORTCUT}`, open: openApp }] : []),
])

const startTiles = computed(() => [
  { label: 'Edge', svg: ICONS.edge, open: () => openExternal('https://www.msn.com') },
  { label: 'Settings', svg: ICONS.gear, open: () => openSettings('apps') },
  { label: 'File Explorer', svg: ICONS.explorer, open: () => {} },
  ...(pc.value?.installed ? [{ label: 'AutoByteus', svg: '<img src="/autobyteus-icon.svg" class="h-7 w-7" alt="" />', open: openApp }] : []),
])

function openNodeWindow(entryId: string, name: string) {
  if (nodeWin.value?.entryId !== entryId) { closeWindow('node'); nodeWin.value = { entryId, name } }
  openWindow('node')
}

// windows-sr014-792 (DS-B12): Restart WSL and AutoByteus, as the desktop does it: a clean stop, `wsl --shutdown` (WSL's
// VM stops, so `.wslconfig` applies at the next start), then Your AutoByteus starts again (about 13 s). Windows applies
// mirrored networking when it was asked for, unless this PC can't use it (it stays NAT).
const wslListeners = new Set<(stage: 'stopping' | 'started') => void>()
const tell = (stage: 'stopping' | 'started') => wslListeners.forEach((listener) => { try { listener(stage) } catch { wslListeners.delete(listener) } })
async function restartWsl() {
  tell('stopping')
  await new Promise((resolve) => setTimeout(resolve, 2500))
  refresh()
  const asked = pc.value?.wslNetworkingRequested === 'mirrored'
  persist(asked && !pc.value?.mirroredUnsupported ? { wslNetworking: 'mirrored', wslRestartTried: false } : { wslRestartTried: asked })
  await new Promise((resolve) => setTimeout(resolve, 13000))
  tell('started')
}
function onWslRestart(listener: (stage: 'stopping' | 'started') => void) {
  wslListeners.add(listener)
  return () => { wslListeners.delete(listener) }
}

const bridge: WindowsPcBridge = {
  askPermission,
  restart: restartPc,
  openExternal,
  openNodeWindow,
  restartWsl,
  onWslRestart,
}

onMounted(() => {
  refresh()
  if (!pc.value) { navigateTo('/windows'); return }
  ;(window as unknown as { __windowsPc?: WindowsPcBridge }).__windowsPc = bridge
  fit()
  window.addEventListener('resize', fit)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', fit)
  delete (window as unknown as { __windowsPc?: WindowsPcBridge }).__windowsPc
})
</script>

<style scoped>
.win-screen {
  font-family: 'Segoe UI Variable Text', 'Segoe UI', system-ui, -apple-system, sans-serif;
  transform-origin: center center;
  flex-shrink: 0;
}
.win-wallpaper {
  background:
    radial-gradient(ellipse 38% 46% at 58% 62%, rgba(0, 84, 200, 0.95) 0%, rgba(30, 110, 230, 0.75) 35%, rgba(120, 175, 245, 0) 70%),
    radial-gradient(ellipse 30% 36% at 46% 50%, rgba(70, 150, 255, 0.85) 0%, rgba(150, 200, 255, 0) 70%),
    radial-gradient(ellipse 26% 30% at 68% 42%, rgba(110, 175, 255, 0.8) 0%, rgba(170, 210, 255, 0) 70%),
    linear-gradient(160deg, #e3eefb 0%, #b9d3f2 55%, #8fb6e8 100%);
}
.win-window {
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.18);
  border-radius: 8px;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.28), 0 2px 6px rgba(0, 0, 0, 0.12);
}
.win-caption {
  display: flex;
  height: 32px;
  width: 46px;
  align-items: center;
  justify-content: center;
  color: #1f1f1f;
}
.win-caption:hover { background: rgba(0, 0, 0, 0.06); }
.win-close:hover { background: #c42b1c; color: #fff; }
.win-btn {
  border-radius: 4px;
  border: 1px solid #d1d1d1;
  background: #fbfbfb;
  padding: 5px 18px;
  font-size: 13px;
  color: #1f1f1f;
}
.win-btn:hover { background: #f5f5f5; }
.win-btn-accent { background: #005fb8; border-color: #005fb8; color: #fff; }
.win-btn-accent:hover { background: #1a6fc0; }
.win-btn:disabled { opacity: 0.45; }
.win-taskbar {
  background: rgba(238, 242, 248, 0.86);
  backdrop-filter: blur(24px);
  border-top: 1px solid rgba(0, 0, 0, 0.08);
}
.win-task {
  position: relative;
  display: flex;
  height: 40px;
  width: 44px;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
}
.win-task:hover { background: rgba(255, 255, 255, 0.7); }
.win-task-open::after {
  content: '';
  position: absolute;
  bottom: 2px;
  left: 50%;
  height: 3px;
  width: 16px;
  transform: translateX(-50%);
  border-radius: 2px;
  background: #005fb8;
}
.win-flyout {
  background: rgba(242, 245, 250, 0.96);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.25);
}
.win-welcome { background: linear-gradient(160deg, #0b3a75, #1c5fae); }
.win-dots {
  display: block;
  height: 34px;
  width: 34px;
  border-radius: 9999px;
  border: 3px solid rgba(255, 255, 255, 0.25);
  border-top-color: #fff;
  animation: win-spin 1s linear infinite;
}
@keyframes win-spin { to { transform: rotate(360deg); } }
</style>
