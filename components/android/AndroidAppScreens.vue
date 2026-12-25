<template>
  <main class="fixed inset-0 flex h-[100dvh] flex-col bg-white text-slate-900" data-testid="android-app" :data-platform="platform">
    <!-- Scanner: the camera view -->
    <section v-if="view === 'scan'" class="absolute inset-0 z-30 flex flex-col bg-slate-900 text-white" data-testid="android-scanner">
      <header class="flex h-14 flex-shrink-0 items-center pl-2 pr-4">
        <button type="button" class="flex h-12 w-12 items-center justify-center rounded-full active:bg-white/10" aria-label="Close scanner" data-testid="android-scan-close" @click="closeScanner">
          <Icon icon="heroicons:arrow-left-20-solid" class="h-6 w-6" aria-hidden="true" />
        </button>
        <h1 class="ml-1 text-lg font-semibold">Scan</h1>
      </header>
      <div class="relative flex min-h-0 flex-1 items-center justify-center bg-gradient-to-b from-slate-800 to-slate-900">
        <div class="relative h-60 w-60" aria-hidden="true">
          <span v-for="corner in corners" :key="corner" class="absolute h-10 w-10 border-4 transition-colors" :class="[corner, scanFound ? 'border-green-400' : 'border-white']" />
        </div>
      </div>
      <p class="flex-shrink-0 px-8 pb-[max(2rem,env(safe-area-inset-bottom))] pt-6 text-center text-[0.9375rem] text-slate-200" role="status" data-testid="android-scan-hint">
        {{ scanFound ? (demoCodeFound ? 'Demo code found' : 'Code found') : 'Point the camera at the QR code on your computer.' }}
      </p>
    </section>

    <!-- Connecting -->
    <section v-else-if="view === 'connecting'" class="flex flex-1 flex-col items-center justify-center px-8 text-center" role="status" data-testid="android-connecting">
      <span class="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" aria-hidden="true" />
      <h1 class="mt-6 text-lg font-semibold">Connecting to {{ target?.name }}</h1>
      <button type="button" class="mt-6 h-12 rounded-xl px-6 text-[0.9375rem] font-semibold text-blue-700 active:bg-blue-50" data-testid="android-connecting-cancel" @click="cancelConnecting">Cancel</button>
    </section>

    <!-- Connected -->
    <section v-else-if="view === 'connected'" class="flex flex-1 flex-col items-center justify-center px-8 text-center" role="status" data-testid="android-connected">
      <span class="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600"><Icon icon="heroicons:check-20-solid" class="h-9 w-9" aria-hidden="true" /></span>
      <h1 class="mt-6 text-lg font-semibold">Connected to {{ target?.name }}</h1>
      <p class="mt-1 text-sm text-slate-500">Opening your runs…</p>
    </section>

    <!-- phone-vpn-path-951 (design, REQ-004): the code of the WireGuard app was scanned here. The app reads only that it is such a code;
         it never shows or keeps what is in it. -->
    <template v-else-if="view === 'wireguard-code'">
      <header class="flex h-14 flex-shrink-0 items-center pl-2 pr-4">
        <button type="button" class="flex h-12 w-12 items-center justify-center rounded-full text-slate-700 active:bg-slate-100" aria-label="Back" data-testid="android-wg-back" @click="view = 'list'">
          <Icon icon="heroicons:arrow-left-20-solid" class="h-6 w-6" aria-hidden="true" />
        </button>
      </header>
      <section class="flex min-h-0 flex-1 flex-col items-center justify-center px-8 pb-10 text-center" data-testid="android-wireguard-code">
        <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600"><Icon icon="heroicons:qr-code-20-solid" class="h-7 w-7" aria-hidden="true" /></span>
        <h1 class="mt-5 text-xl font-semibold">{{ phoneOnVpn ? 'One more code to scan' : 'This code is for the WireGuard app' }}</h1>
        <p class="mt-2 max-w-xs text-[0.9375rem] leading-6 text-slate-600" data-testid="android-wireguard-text">{{ phoneOnVpn ? 'This phone is on your VPN. On your computer, press Next, or open Nodes › Phone Setup, and scan that code.' : 'Scan it there and turn on its switch. Then come back here.' }}</p>
      </section>
      <footer class="flex flex-shrink-0 flex-col gap-2 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
        <button v-if="!phoneOnVpn" type="button" class="flex h-14 items-center justify-center gap-2 rounded-2xl bg-blue-600 text-[1.0625rem] font-semibold text-white active:bg-blue-700" data-testid="android-open-wireguard" @click="leaveFor('wireguard')">{{ wireguardLabel }}<Icon icon="heroicons:arrow-top-right-on-square-20-solid" class="h-5 w-5" aria-hidden="true" /></button>
        <button type="button" class="h-14 rounded-2xl text-[1.0625rem] font-semibold" :class="phoneOnVpn ? 'bg-blue-600 text-white active:bg-blue-700' : 'border border-slate-300 text-slate-700 active:bg-slate-100'" data-testid="android-wg-scan" @click="startScan">{{ phoneOnVpn ? 'Scan' : 'Scan again' }}</button>
      </footer>
    </template>

    <!-- Can't reach -->
    <template v-else-if="view === 'cant-reach'">
      <header class="flex h-14 flex-shrink-0 items-center pl-2 pr-4">
        <button type="button" class="flex h-12 w-12 items-center justify-center rounded-full text-slate-700 active:bg-slate-100" aria-label="Back to nodes" data-testid="android-cant-reach-back" @click="view = 'list'">
          <Icon icon="heroicons:arrow-left-20-solid" class="h-6 w-6" aria-hidden="true" />
        </button>
      </header>
      <section class="flex min-h-0 flex-1 flex-col items-center justify-center px-8 pb-10 text-center" data-testid="android-cant-reach">
        <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600"><Icon icon="heroicons:exclamation-triangle-20-solid" class="h-7 w-7" aria-hidden="true" /></span>
        <h1 class="mt-5 text-xl font-semibold">{{ failure === 'not_autobyteus' ? 'Can’t connect' : `Can’t reach ${target?.name}` }}</h1>
        <p class="mt-2 max-w-xs text-[0.9375rem] leading-6 text-slate-600" data-testid="android-cant-reach-reason">{{ failureText }}</p>
        <button v-if="advisedApp" type="button" class="mt-4 inline-flex h-12 items-center gap-1.5 rounded-xl px-4 text-[0.9375rem] font-semibold text-blue-700 active:bg-blue-50" data-testid="android-open-app" @click="leaveFor(advisedApp === 'Tailscale' ? 'tailscale' : 'wireguard')">
          {{ advisedApp === 'WireGuard' ? wireguardLabel : 'Open Tailscale' }}
          <Icon icon="heroicons:arrow-top-right-on-square-20-solid" class="h-4 w-4" aria-hidden="true" />
        </button>
      </section>
      <footer class="flex flex-shrink-0 flex-col gap-2 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
        <!-- phone-vpn-path-951: Tailscale is off because our VPN is on, so trying again can't help; the computer's code can. -->
        <button v-if="scanHelps" type="button" class="h-14 rounded-2xl bg-blue-600 text-[1.0625rem] font-semibold text-white active:bg-blue-700" data-testid="android-scan-new" @click="startScan">Scan</button>
        <button v-else-if="canRetry" type="button" class="h-14 rounded-2xl bg-blue-600 text-[1.0625rem] font-semibold text-white active:bg-blue-700" data-testid="android-retry" @click="retry">Retry</button>
        <button v-if="scanHelps" type="button" class="h-14 rounded-2xl border border-slate-300 text-[1.0625rem] font-semibold text-slate-700 active:bg-slate-100" data-testid="android-retry" @click="retry">Retry</button>
        <button v-else type="button" class="h-14 rounded-2xl border border-slate-300 text-[1.0625rem] font-semibold text-slate-700 active:bg-slate-100" data-testid="android-scan-again" @click="startScan">Scan again</button>
      </footer>
    </template>

    <!-- Start screen / Switch node (one list) -->
    <template v-else>
      <header class="flex h-14 flex-shrink-0 items-center border-b border-slate-100 pl-2 pr-4" data-testid="android-header">
        <template v-if="switchMode">
          <button type="button" class="flex h-12 w-12 items-center justify-center rounded-full text-slate-700 active:bg-slate-100" aria-label="Back" data-testid="android-switch-back" @click="backToPage">
            <Icon icon="heroicons:arrow-left-20-solid" class="h-6 w-6" aria-hidden="true" />
          </button>
          <h1 class="ml-1 text-lg font-semibold" data-testid="android-title">Switch node</h1>
        </template>
        <template v-else>
          <img src="/autobyteus-icon.svg" alt="" class="ml-2 h-7 w-7" aria-hidden="true" />
          <h1 class="ml-2.5 text-lg font-semibold" data-testid="android-title">AutoByteus</h1>
        </template>
      </header>

      <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain" data-testid="android-scroll">
        <!-- ios-demo-mode-279: on an iPad the start screen is one centered column (448 px), as its buttons are. -->
        <div :class="isIos ? 'mx-auto w-full max-w-md' : ''">
        <!-- First launch -->
        <!-- autobyteus-vpn-945 (design, REQ-013): a phone that is on a VPN looks for the node that added it, for 3 seconds at most. Scan stays usable. -->
        <section v-if="(nodes.length === 0 || asked) && looking" class="flex flex-col items-center px-8 pt-20 text-center" role="status" data-testid="android-vpn-looking">
          <span class="flex h-[72px] w-[72px] items-center justify-center rounded-2xl bg-blue-50"><span class="h-8 w-8 animate-spin rounded-full border-[3px] border-blue-200 border-t-blue-600 motion-reduce:animate-none" aria-hidden="true" /></span>
          <h2 class="mt-6 text-[1.375rem] font-semibold leading-7">Looking for your computer on the VPN…</h2>
        </section>
        <!-- One tap: the person confirms the computer by its name. The app can't check whose computer answers (another network can use the same address). -->
        <section v-else-if="(nodes.length === 0 || asked) && found" class="flex flex-col items-center px-8 pt-20 text-center" data-testid="android-vpn-found">
          <span class="flex h-[72px] w-[72px] items-center justify-center rounded-2xl bg-blue-50 text-blue-600"><Icon icon="heroicons:computer-desktop-20-solid" class="h-9 w-9" aria-hidden="true" /></span>
          <h2 class="mt-6 text-[1.375rem] font-semibold leading-7">{{ found }} is on your VPN</h2>
          <p class="mt-2 max-w-xs text-[0.9375rem] leading-6 text-slate-600">Connect only if this is your computer.</p>
        </section>
        <section v-else-if="nodes.length === 0" class="flex flex-col items-center px-8 pt-20 text-center" data-testid="android-first-launch">
          <span class="flex h-[72px] w-[72px] items-center justify-center rounded-2xl bg-blue-50 text-blue-600"><Icon icon="heroicons:qr-code-20-solid" class="h-9 w-9" aria-hidden="true" /></span>
          <h2 class="mt-6 text-[1.375rem] font-semibold leading-7">Scan the QR code on your computer</h2>
          <p class="mt-2 max-w-xs text-[0.9375rem] leading-6 text-slate-500">On your computer, open Nodes › Phone Setup and press Show QR code.</p>
        </section>

        <!-- Nodes -->
        <section v-else aria-label="Your nodes" data-testid="android-nodes">
          <!-- autobyteus-vpn-945 (design): a phone with nodes never connects by itself; the found computer is a row to tap. -->
          <div v-if="found" data-testid="android-vpn-found-row">
            <h2 class="px-4 pb-1 pt-5 text-xs font-semibold uppercase tracking-wide text-slate-500">Found on your VPN</h2>
            <button type="button" class="flex min-h-[4rem] w-full items-center gap-3 border-b border-slate-100 px-4 py-2 text-left active:bg-slate-50" data-testid="android-vpn-connect" @click="connectFound">
              <span class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-slate-100"><Icon icon="heroicons:computer-desktop-20-solid" class="h-5 w-5 text-slate-600" aria-hidden="true" /></span>
              <span class="min-w-0 flex-1 truncate text-base font-semibold leading-5">{{ found }}</span>
              <span class="flex-shrink-0 text-[0.9375rem] font-semibold text-blue-700">Connect</span>
            </button>
          </div>
          <h2 v-if="!switchMode || found" class="px-4 pb-1 pt-5 text-xs font-semibold uppercase tracking-wide text-slate-500">Your nodes</h2>
          <ul :class="switchMode ? 'pt-1' : ''">
            <li v-for="node in nodes" :key="node.id" class="flex min-h-[4rem] items-center border-b border-slate-100 pl-4 pr-1" :class="isCurrent(node) ? 'bg-blue-50' : ''" data-testid="android-node-row" :data-node-name="node.name">
              <button type="button" class="flex min-h-[4rem] min-w-0 flex-1 items-center gap-3 py-2 text-left" :aria-label="`${node.name}, ${stateLabel(node)}${isCurrent(node) ? ', current node' : ''}`" data-testid="android-node-open" @click="openNode(node)">
                <span class="relative flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full" :class="isCurrent(node) ? 'bg-white' : 'bg-slate-100'">
                  <Icon icon="heroicons:computer-desktop-20-solid" class="h-5 w-5 text-slate-600" aria-hidden="true" />
                  <span class="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full ring-2" :class="[dotClass(node), isCurrent(node) ? 'ring-blue-50' : 'ring-white']" data-testid="android-node-dot" />
                </span>
                <span class="min-w-0 flex-1">
                  <span class="block truncate text-base font-semibold leading-5">{{ node.name }}</span>
                  <span class="block truncate text-[0.8125rem] leading-5" :class="stateTextClass(node)" data-testid="android-node-state">{{ stateLabel(node) }}{{ sameName(node) ? ` · ${WAY_NAME[node.way ?? 'other']}` : '' }}</span>
                </span>
                <Icon v-if="isCurrent(node)" icon="heroicons:check-20-solid" class="h-6 w-6 flex-shrink-0 text-blue-600" aria-hidden="true" />
              </button>
              <button type="button" class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full text-slate-400 active:bg-slate-100" :aria-label="`More for ${node.name}`" aria-haspopup="dialog" data-testid="android-node-more" @click="menuNode = node; removeStep = 'menu'">
                <Icon icon="heroicons:ellipsis-vertical-20-solid" class="h-6 w-6" aria-hidden="true" />
              </button>
            </li>
          </ul>
        </section>

        <!-- Other ways to connect -->
        <section v-if="!asked" class="pb-4" data-testid="android-other-ways" :class="nodes.length === 0 ? 'mt-10' : ''">
          <button type="button" class="flex h-14 w-full items-center justify-between px-4 text-left text-[0.9375rem] font-medium text-slate-600 active:bg-slate-50" :aria-expanded="otherOpen" aria-controls="android-other-ways-list" data-testid="android-other-toggle" @click="otherOpen = !otherOpen">
            Other ways to connect
            <Icon icon="heroicons:chevron-down-20-solid" class="h-5 w-5 text-slate-400 transition-transform" :class="otherOpen ? 'rotate-180' : ''" aria-hidden="true" />
          </button>
          <ul v-if="otherOpen" id="android-other-ways-list" class="border-t border-slate-100">
            <li>
              <button type="button" class="flex min-h-[3.5rem] w-full items-center gap-3 px-4 text-left active:bg-slate-50" data-testid="android-type-address" @click="addressOpen = true">
                <Icon icon="heroicons:link-20-solid" class="h-5 w-5 text-slate-500" aria-hidden="true" />
                <span class="text-[0.9375rem] font-medium">Type an address</span>
              </button>
            </li>
            <li class="border-t border-slate-100">
              <button type="button" class="flex min-h-[3.5rem] w-full items-center gap-3 px-4 text-left active:bg-slate-50" data-testid="android-paste-link" @click="pasteLink">
                <Icon icon="heroicons:clipboard-document-20-solid" class="h-5 w-5 text-slate-500" aria-hidden="true" />
                <span class="text-[0.9375rem] font-medium">Paste a link</span>
              </button>
            </li>
          </ul>
        </section>
        </div>
      </div>

      <footer class="flex-shrink-0 border-t border-slate-100 bg-white px-4 pt-3" :class="isIos ? 'pb-[max(0.5rem,env(safe-area-inset-bottom))]' : 'pb-[max(1rem,env(safe-area-inset-bottom))]'">
        <div class="mx-auto w-full" :class="isIos ? 'max-w-md' : ''">
          <template v-if="(nodes.length === 0 || asked) && found">
            <button type="button" class="min-h-14 w-full rounded-2xl bg-blue-600 px-4 py-3 text-[1.0625rem] font-semibold leading-6 text-white active:bg-blue-700" data-testid="android-vpn-connect" @click="connectFound">Connect to {{ found }}</button>
            <button type="button" class="mt-1 flex h-12 w-full items-center justify-center rounded-2xl text-[1.0625rem] font-semibold text-blue-700 active:bg-blue-50" data-testid="android-vpn-scan" @click="startScan">Scan a code instead</button>
            <button v-if="nodes.length" type="button" class="flex h-12 w-full items-center justify-center rounded-2xl text-[1.0625rem] font-semibold text-slate-600 active:bg-slate-100" data-testid="android-vpn-nodes" @click="asked = false">Your nodes</button>
          </template>
          <button v-else type="button" class="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 text-[1.0625rem] font-semibold text-white active:bg-blue-700" data-testid="android-scan" @click="startScan">
            <Icon icon="heroicons:qr-code-20-solid" class="h-6 w-6" aria-hidden="true" />
            Scan
          </button>
          <!-- ios-demo-mode-279: the demo, for anyone without a node at hand (App Review, a first look). -->
          <button v-if="isIos && !switchMode && !asked && !(nodes.length === 0 && found)" type="button" class="mt-1 flex h-12 w-full items-center justify-center rounded-2xl text-[1.0625rem] font-semibold text-blue-700 active:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" data-testid="ios-try-demo" @click="openDemo">
            Try demo
          </button>
        </div>
      </footer>
    </template>

    <!-- Node menu / remove -->
    <div v-if="menuNode" class="fixed inset-0 z-40 flex flex-col justify-end" data-testid="android-node-sheet">
      <button type="button" class="absolute inset-0 bg-slate-900/40" aria-label="Close" @click="menuNode = null" />
      <section class="relative flex max-h-[85dvh] flex-col rounded-t-2xl bg-white shadow-xl" :class="isIos ? 'md:mx-auto md:mb-6 md:w-full md:max-w-lg md:rounded-2xl' : ''" role="dialog" aria-modal="true" :aria-label="menuNode.name">
        <div class="mx-auto mt-2 h-1 w-10 flex-shrink-0 rounded-full bg-slate-300" aria-hidden="true" />
        <header class="flex h-14 flex-shrink-0 items-center justify-between pl-4 pr-2">
          <h2 class="truncate text-lg font-semibold">{{ menuNode.name }}</h2>
          <button type="button" class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full text-slate-500 active:bg-slate-100" aria-label="Close" @click="menuNode = null">
            <Icon icon="heroicons:x-mark-20-solid" class="h-6 w-6" aria-hidden="true" />
          </button>
        </header>
        <div class="px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <button v-if="removeStep === 'menu'" type="button" class="h-14 w-full rounded-xl text-left text-[0.9375rem] font-semibold text-red-700 active:bg-red-50" data-testid="android-remove" @click="removeStep = 'confirm'">Remove from this phone</button>
          <template v-else>
            <p class="text-[0.9375rem] leading-6 text-slate-600" data-testid="android-remove-text">Remove {{ menuNode.name }} from this phone? Scan its QR code again to add it back.</p>
            <div class="mt-4 flex gap-3">
              <button type="button" class="h-12 flex-1 rounded-xl border border-slate-300 text-[0.9375rem] font-semibold text-slate-700 active:bg-slate-100" @click="menuNode = null">Cancel</button>
              <button type="button" class="h-12 flex-1 rounded-xl bg-red-600 text-[0.9375rem] font-semibold text-white active:bg-red-700" data-testid="android-remove-confirm" @click="removeNode">Remove</button>
            </div>
          </template>
        </div>
      </section>
    </div>

    <!-- Type an address -->
    <div v-if="addressOpen" class="fixed inset-0 z-40 flex flex-col justify-end" data-testid="android-address-sheet">
      <button type="button" class="absolute inset-0 bg-slate-900/40" aria-label="Close" @click="addressOpen = false" />
      <section class="relative flex max-h-[85dvh] flex-col rounded-t-2xl bg-white shadow-xl" :class="isIos ? 'md:mx-auto md:mb-6 md:w-full md:max-w-lg md:rounded-2xl' : ''" role="dialog" aria-modal="true" aria-label="Type an address">
        <div class="mx-auto mt-2 h-1 w-10 flex-shrink-0 rounded-full bg-slate-300" aria-hidden="true" />
        <header class="flex h-14 flex-shrink-0 items-center justify-between pl-4 pr-2">
          <h2 class="text-lg font-semibold">Type an address</h2>
          <button type="button" class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full text-slate-500 active:bg-slate-100" aria-label="Close" @click="addressOpen = false">
            <Icon icon="heroicons:x-mark-20-solid" class="h-6 w-6" aria-hidden="true" />
          </button>
        </header>
        <div class="px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <input v-model="address" type="url" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="https://node.example.com" aria-label="Node address" class="h-12 w-full rounded-xl border border-slate-300 px-3 text-base placeholder:text-slate-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100" data-testid="android-address-input" />
          <label v-if="addressIsHttp" class="mt-3 flex min-h-[3rem] items-center gap-3 text-[0.9375rem] leading-5 text-slate-700" data-testid="android-http-ack">
            <input v-model="httpAck" type="checkbox" class="h-6 w-6 flex-shrink-0 rounded border-slate-300 text-blue-600 focus:ring-blue-200" />
            This address isn’t encrypted. Only use it on a network you trust.
          </label>
          <button type="button" class="mt-4 h-12 w-full rounded-xl bg-blue-600 text-[0.9375rem] font-semibold text-white active:bg-blue-700 disabled:opacity-50" :disabled="!address.trim() || (addressIsHttp && !httpAck)" data-testid="android-address-connect" @click="connectAddress">Connect</button>
        </div>
      </section>
    </div>
  </main>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { enterIosDemo, IOS_START_KEY, iosSeedNodes, sharedKindOf, takeSharedText } from '~/prototype/ios-demo/iosDemo'
import {
  ANDROID_ACTIVE_KEY,
  IN_APP_KEY,
  WAY_NAME,
  cantReachText,
  SCAN_QUEUE,
  loadAndroidNodes,
  readPhoneState,
  reasonText,
  registerPhonePairingIcons,
  saveAndroidNodes,
  type AndroidNode,
  type NodeWay,
} from '~/prototype/phone-pairing/phonePairingFixture'
import * as phone from '~/prototype/phone-walk/phoneApp'

registerPhonePairingIcons()

type View = 'list' | 'wireguard-code' | 'scan' | 'connecting' | 'connected' | 'cant-reach'
type Failure = 'no_network' | 'asleep' | 'expired' | 'used' | 'not_autobyteus'
interface Target { name: string; nodeId?: string; fromScan: boolean; way?: NodeWay }

/** ios-demo-mode-279: the iOS app draws the same start screen (autobyteus-395 FU-001) and adds "Try demo". */
const props = withDefaults(defineProps<{ platform?: 'android' | 'ios' }>(), { platform: 'android' })
const isIos = props.platform === 'ios'

const route = useRoute()
const scenario = readPhoneState()
/** iOS starting state: `ios_first_launch` (default; the next scan finds the demo QR code) or `ios_several`. */
const iosStart = isIos ? (localStorage.getItem(IOS_START_KEY) || 'ios_first_launch') : ''
const switchMode = computed(() => route.query.from === 'node')
const corners = ['left-0 top-0 rounded-tl-xl border-b-0 border-r-0', 'right-0 top-0 rounded-tr-xl border-b-0 border-l-0', 'bottom-0 left-0 rounded-bl-xl border-r-0 border-t-0', 'bottom-0 right-0 rounded-br-xl border-l-0 border-t-0']

const nodes = ref<AndroidNode[]>([])
const view = ref<View>('list')
const checking = ref(true)
/**
 * autobyteus-vpn-945 (design, REQ-013): the node that has just added this phone to its VPN. Starting state `autobyteus.prototype.phoneVpn`:
 * `found` (the person confirms the name with one tap), `late` (nobody answers: today's scan).
 */
const vpnStart = localStorage.getItem('autobyteus.prototype.phoneVpn') || ''
/**
 * phone-vpn-path-951 (design, REQ-004, REQ-005): the app knows by its own address whether this phone is on our VPN, and asks that VPN's
 * computer whether it has just added this phone. `asked`: this answer takes the whole screen, because the person scanned the WireGuard
 * code here or the last used computer could not be reached.
 */
const asked = ref(false)
const phoneOnVpn = ref(phone.onVpn())
const wireguardLabel = isIos ? 'Get WireGuard' : phone.hasWireGuard() ? 'Open WireGuard' : 'Install WireGuard'
const leaveFor = (app: 'wireguard' | 'tailscale') => phone.leaveFor(app)
function askVpn(otherwise: () => void): void {
  phoneOnVpn.value = phone.onVpn()
  if (phone.isOld() || !phoneOnVpn.value) { otherwise(); return }
  asked.value = true
  found.value = ''
  looking.value = true
  view.value = 'list'
  later(1600, () => {
    looking.value = false
    found.value = phone.offers()
    if (!found.value) { asked.value = false; otherwise() }
  })
}
const looking = ref(false)
const found = ref('')
function look(): void {
  if (phone.isOld() || !phone.onVpn() || looking.value || found.value || nodes.value.some((node) => node.way === 'vpn' && node.reachable)) return
  looking.value = true
  later(vpnStart === 'late' ? 3000 : 1600, () => {
    looking.value = false
    if (vpnStart !== 'late') found.value = phone.offers()
  })
}
const connectFound = () => { const name = found.value; found.value = ''; asked.value = false; phone.connected(); connectTo({ name, fromScan: true, way: 'vpn' }) }
/** Back from the WireGuard app with the VPN on: it looks again. */
const onShow = () => {
  if (document.visibilityState !== 'visible' || phone.isOld()) return
  const before = phoneOnVpn.value
  phoneOnVpn.value = phone.onVpn()
  if (view.value === 'list') look()
  // Back from WireGuard or Tailscale: the app tries again by itself.
  else if (view.value === 'wireguard-code' && phoneOnVpn.value) askVpn(() => { view.value = 'wireguard-code' })
  else if (view.value === 'cant-reach' && canRetry.value && (phoneOnVpn.value !== before || phone.tailscaleOn())) retry()
}
/** /walk: the app comes to the front of the phone beside the computer. */
const onMessage = (event: MessageEvent) => { if (event.source === window.parent && event.data?.phoneShown) onShow() }
const target = ref<Target | null>(null)
const failure = ref<Failure>('no_network')
const scanFound = ref(false)
/** ios-demo-mode-279: the code in front of the camera is the demo QR code (`autobyteus://demo`). */
const demoCodeFound = ref(false)
const otherOpen = ref(false)
const menuNode = ref<AndroidNode | null>(null)
const removeStep = ref<'menu' | 'confirm'>('menu')
const addressOpen = ref(false)
const address = ref('')
const httpAck = ref(false)
const currentId = ref<string | null>(null)
const timers: ReturnType<typeof setTimeout>[] = []
let checkTimer: ReturnType<typeof setTimeout> | null = null

const addressIsHttp = computed(() => /^http:\/\//i.test(address.value.trim()))
/** The kind of address that failed; `null`: today's one text (app 1.5.20, and the older starting states). */
const failedWay = computed<NodeWay | null>(() => (failure.value === 'no_network' && !phone.isOld() ? target.value?.way ?? null : null))
const failureText = computed(() => (failedWay.value ? cantReachText(target.value?.name ?? 'this node', failedWay.value, phoneOnVpn.value) : reasonText({ name: target.value?.name ?? 'this node' }, failure.value)))
const advisedApp = computed(() => {
  if (failure.value !== 'no_network') return null
  if (!failedWay.value) return 'Tailscale'
  if (phoneOnVpn.value) return null
  return failedWay.value === 'tailscale' ? 'Tailscale' : failedWay.value === 'vpn' && !isIos ? 'WireGuard' : null // no app can open WireGuard on an iPhone
})
const scanHelps = computed(() => failedWay.value === 'tailscale' && phoneOnVpn.value)
/** Two connections of one computer: the way tells them apart (REQ-007). */
const sameName = (node: AndroidNode): boolean => Boolean(node.way) && nodes.value.some((other) => other !== node && other.name === node.name)
const canRetry = computed(() => Boolean(target.value && (failure.value === 'no_network' || failure.value === 'asleep')))

const isCurrent = (node: AndroidNode): boolean => switchMode.value && node.id === currentId.value
const stateLabel = (node: AndroidNode): string => (checking.value ? 'Checking…' : node.reachable ? 'Online' : 'Not reachable')
const dotClass = (node: AndroidNode): string => (checking.value ? 'bg-slate-300' : node.reachable ? 'bg-green-500' : 'bg-amber-500')
const stateTextClass = (node: AndroidNode): string => (!checking.value && !node.reachable ? 'font-medium text-amber-700' : 'text-slate-500')

function later(ms: number, fn: () => void): void {
  timers.push(setTimeout(fn, ms))
}
function clearTimers(): void {
  while (timers.length) clearTimeout(timers.pop())
}

function nextScanName(): string {
  return SCAN_QUEUE.find((name) => !nodes.value.some((node) => node.name === name)) ?? SCAN_QUEUE[0]
}

/** The page opens inside the app after "connected": the app now hosts that node's page. */
function openPage(node: AndroidNode): void {
  localStorage.setItem(ANDROID_ACTIVE_KEY, node.id)
  sessionStorage.setItem(IN_APP_KEY, '1')
  window.location.assign('/mobile')
}

function connectTo(next: Target): void {
  clearTimers()
  target.value = next
  view.value = 'connecting'
  later(1500, () => {
    const known = next.nodeId ? nodes.value.find((node) => node.id === next.nodeId) : undefined
    const scanFails = next.fromScan && (scenario === 'android_scan_cant_reach' || (phone.walking() && !phone.reaches(next.way)))
    if (scanFails || (known && (phone.walking() ? !phone.reaches(known.way) : !known.reachable))) {
      failure.value = known?.reason ?? 'no_network'
      if (known?.way) target.value = { ...next, way: known.way }
      phoneOnVpn.value = phone.onVpn()
      // On our VPN, the computer that has just added this phone offers itself instead of the address that failed.
      if (known?.way && known.way !== 'vpn') askVpn(() => { view.value = 'cant-reach' })
      else view.value = 'cant-reach'
      return
    }
    if (next.fromScan) phone.connected()
    let node = known
    if (!node) {
      node = { id: `n-${next.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}${next.way ? `-${next.way}` : ''}`, name: next.name, reachable: true, ...(next.way ? { way: next.way } : {}) }
      nodes.value = [...nodes.value.filter((existing) => existing.id !== node!.id), node]
      saveAndroidNodes(nodes.value)
    }
    view.value = 'connected'
    later(1000, () => openPage(node!))
  })
}

const openNodeAtStart = (node: AndroidNode) => connectTo({ name: node.name, nodeId: node.id, fromScan: false, way: node.way })
function openNode(node: AndroidNode): void {
  if (isCurrent(node)) {
    backToPage()
    return
  }
  connectTo({ name: node.name, nodeId: node.id, fromScan: false, way: node.way })
}

function startScan(): void {
  clearTimers()
  looking.value = false
  found.value = ''
  asked.value = false
  scanFound.value = false
  view.value = 'scan'
  if (phone.walking() || phone.scannedSeed()) { watchCamera(); return }
  // The camera finds a code on its own after a moment (a scripted timeline stands in for the lens). On iOS the code in
  // front of it is the demo QR code from the App Review notes (`autobyteus://demo`), unless the phone already has nodes.
  demoCodeFound.value = false
  later(2200, () => {
    scanFound.value = true
    demoCodeFound.value = isIos && iosStart === 'ios_first_launch'
    if (demoCodeFound.value) later(700, openDemo)
    else later(500, () => connectTo({ name: nextScanName(), fromScan: true }))
  })
}

/** phone-vpn-path-951: the camera sees the code that is on the computer's screen now. */
function watchCamera(): void {
  later(700, () => {
    const code = phone.codeInView()
    if (!code) { watchCamera(); return }
    scanFound.value = true
    later(600, () => {
      if (code.kind === 'autobyteus') { connectTo({ name: code.node, fromScan: true, way: code.way }); return }
      if (phone.isOld()) { target.value = null; failure.value = 'not_autobyteus'; view.value = 'cant-reach'; return }
      askVpn(() => { view.value = 'wireguard-code' })
    })
  })
}

/** "Try demo" or the demo QR code: the app's own screens on its built-in sample world. Nothing is connected. */
function openDemo(): void {
  clearTimers()
  enterIosDemo()
}

function closeScanner(): void {
  clearTimers()
  view.value = 'list'
}

function cancelConnecting(): void {
  clearTimers()
  view.value = 'list'
}

function retry(): void {
  if (target.value) connectTo(target.value)
}

function pasteLink(): void {
  otherOpen.value = false
  connectTo({ name: nextScanName(), fromScan: true })
}

function connectAddress(): void {
  addressOpen.value = false
  connectTo({ name: nextScanName(), fromScan: true })
}

function removeNode(): void {
  if (!menuNode.value) return
  const removed = menuNode.value
  nodes.value = nodes.value.filter((node) => node.id !== removed.id)
  saveAndroidNodes(nodes.value)
  menuNode.value = null
}

function backToPage(): void {
  window.location.assign('/mobile')
}

onMounted(() => {
  nodes.value = isIos && !phone.walking() && !/^android_(way|two)_/.test(scenario) ? iosSeedNodes(iosStart) : loadAndroidNodes()
  // ios-demo-mode-279 (D6): what the share extension kept is handled as Android handles a share (NodeConnectionFlow):
  // a pairing link connects at once, the demo link opens the demo, other text opens "Type an address" with it.
  const shared = isIos ? takeSharedText() : null
  if (shared) {
    const kind = sharedKindOf(shared)
    if (kind === 'demo') { openDemo(); return }
    if (kind === 'pairing') connectTo({ name: nextScanName(), fromScan: true })
    else if (kind === 'text') { address.value = shared.trim(); addressOpen.value = true }
  }
  currentId.value = localStorage.getItem(ANDROID_ACTIVE_KEY)
  if (phone.walking() && currentId.value === null) currentId.value = nodes.value[0]?.id ?? null
  const last = nodes.value.find((node) => node.id === currentId.value)
  // At its start the app opens the computer used last.
  if ((phone.walking() || scenario.startsWith('android_way_')) && last) openNodeAtStart(last)
  else if (scenario.startsWith('android_way_') && nodes.value[0]) openNodeAtStart(nodes.value[0])
  else look()
  window.addEventListener('message', onMessage)
  document.addEventListener('visibilitychange', onShow)
  // The app looks at each node as the list opens.
  checkTimer = setTimeout(() => (checking.value = false), 900)
})

onBeforeUnmount(() => {
  document.removeEventListener('visibilitychange', onShow)
  window.removeEventListener('message', onMessage)
  clearTimers()
  if (checkTimer) clearTimeout(checkTimer)
})
</script>
