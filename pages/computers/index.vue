<template>
  <!-- windows-first-run-792 (design, round 2): NOT product UI. The founder's comparison of AutoByteus on a Mac, on Linux and
       on Windows: what runs where, what each system asks of the person, and a way into each simulated computer. -->
  <div class="min-h-screen bg-slate-50 px-6 py-10 font-sans text-gray-900" data-testid="computers-overview">
    <div class="mx-auto max-w-6xl">
      <div class="flex items-center gap-3">
        <img src="/autobyteus-icon.svg" alt="" class="h-9 w-9" aria-hidden="true" />
        <h1 class="text-2xl font-semibold">AutoByteus on a Mac, on Linux and on Windows</h1>
      </div>
      <p class="mt-2 max-w-3xl text-sm leading-6 text-gray-600">
        The same AutoByteus on all three. What differs is where it runs and what the computer asks of you once.
        An <span class="font-medium text-gray-800">agent’s computer</span> is a separate Linux machine an agent works in (a browser, a terminal).
        The <span class="font-medium text-gray-800">Computer Engine</span> is the small Linux that holds those computers.
      </p>
      <p class="mt-1 text-xs text-gray-500">This page and the systems around the app are simulated for the review; they are not part of AutoByteus. A tag after a value says where it comes from or that it is not proven.</p>

      <!-- What runs where -->
      <div class="mt-8 grid gap-5 lg:grid-cols-3">
        <section v-for="col in columns" :key="col.id" class="flex flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm" :data-testid="`computers-${col.id}`">
          <div class="flex items-center justify-between gap-3">
            <h2 class="text-lg font-semibold">{{ col.title }}</h2>
            <span class="whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium" :class="col.statusClass">{{ col.status }}</span>
          </div>

          <div class="mt-4 flex-1 rounded-xl border-2 border-gray-300 p-3" role="img" :aria-label="col.diagramLabel">
            <p class="text-xs font-semibold uppercase tracking-wide text-gray-500">{{ col.computer }}</p>
            <div class="mt-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2">
              <p class="flex items-center gap-2 text-sm font-semibold text-blue-900"><img src="/autobyteus-icon.svg" alt="" class="h-4 w-4" aria-hidden="true" />AutoByteus app</p>
              <div class="mt-1.5 flex flex-wrap gap-1.5">
                <span v-for="thing in col.appHolds" :key="thing" class="rounded-md bg-white px-2 py-0.5 text-xs text-blue-900 ring-1 ring-blue-200">{{ thing }}</span>
              </div>
            </div>
            <div v-if="col.id === 'windows'" class="flex items-center justify-center gap-1.5 py-1.5 text-xs text-gray-500">
              <svg viewBox="0 0 12 16" class="h-3.5 w-3" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 1v14M2.5 4.5 6 1l3.5 3.5M2.5 11.5 6 15l3.5-3.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
              connects by itself
            </div>
            <!-- windows-one-download-792 (DEC-014): on Windows, AutoByteus runs directly in its own Linux; the engine runs in it. -->
            <div v-if="col.own" class="rounded-lg border border-blue-300 bg-white px-3 py-2">
              <p class="text-sm font-semibold text-blue-900">Your AutoByteus <span class="block text-xs font-normal text-blue-900/70">{{ col.own.kind }}</span></p>
              <div class="mt-1.5 flex flex-wrap gap-1.5">
                <span v-for="thing in col.own.holds" :key="thing" class="rounded-md bg-blue-50 px-2 py-0.5 text-xs text-blue-900 ring-1 ring-blue-200">{{ thing }}</span>
              </div>
            </div>
            <div
              class="rounded-lg border px-3 py-2"
              :class="col.id === 'windows' ? 'mt-2 border-emerald-300 bg-emerald-50' : 'mt-2 border-dashed border-emerald-300 bg-emerald-50/50'"
            >
              <p class="flex items-start justify-between gap-2 text-sm font-semibold text-emerald-900">
                <span>Computer Engine <span class="block text-xs font-normal text-emerald-900/70">{{ col.engineKind }}</span></span>
                <span class="whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-emerald-800 ring-1 ring-emerald-200">{{ col.engineTag }}</span>
              </p>
              <div class="mt-1.5 flex flex-wrap gap-1.5">
                <span v-for="thing in col.engineHolds" :key="thing" class="rounded-md bg-white px-2 py-0.5 text-xs text-emerald-900 ring-1 ring-emerald-200">{{ thing }}</span>
              </div>
            </div>
          </div>
          <p class="mt-3 text-sm leading-6 text-gray-700">{{ col.summary }}</p>
        </section>
      </div>

      <!-- Side by side -->
      <section class="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm" data-testid="computers-table">
        <table class="w-full table-fixed text-left text-sm">
          <colgroup><col class="w-[19%]"><col><col><col></colgroup>
          <thead class="bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
            <tr>
              <th scope="col" class="px-4 py-2.5"><span class="sr-only">Topic</span></th>
              <th v-for="col in columns" :key="col.id" scope="col" class="px-4 py-2.5">{{ col.title }}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr v-for="row in rows" :key="row.label" class="align-top">
              <th scope="row" class="px-4 py-3 text-xs font-medium leading-6 text-gray-500">{{ row.label }}</th>
              <td v-for="col in columns" :key="col.id" class="px-4 py-3 leading-6 text-gray-800" :class="row.differs?.includes(col.id) ? 'bg-violet-50/50' : ''">
                {{ row[col.id].value }}
                <span v-if="row[col.id].note" class="ml-1 whitespace-nowrap rounded bg-amber-50 px-1.5 py-0.5 text-[11px] font-medium text-amber-800">{{ row[col.id].note }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <!-- The simulated computers -->
      <section class="mt-8">
        <h2 class="text-sm font-semibold uppercase tracking-wide text-gray-500">Try each computer</h2>
        <p class="mt-1 text-sm text-gray-600">Each opens as that system’s desktop with AutoByteus open. On the Mac and on Linux it opens at Settings → Extensions, where the Computer Engine is.</p>
        <div class="mt-3 grid gap-5 lg:grid-cols-3">
          <div v-for="col in columns" :key="col.id" class="grid content-start gap-2">
            <button
              v-for="pick in col.picks"
              :key="pick.id"
              type="button"
              class="rounded-xl border border-gray-200 bg-white px-4 py-3 text-left shadow-sm transition hover:border-blue-300 hover:bg-blue-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              :data-testid="`computers-pick-${pick.id}`"
              @click="pick.go()"
            >
              <span class="block text-sm font-semibold text-gray-900">{{ pick.title }}</span>
              <span class="block text-xs leading-5 text-gray-500">{{ pick.detail }}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { HOST_PROFILES, initialHostState, writeHostState, type HostProfileId } from '~/prototype/computers/hostComputer'
import { initialPcState, writePcState, type PcProfileId } from '~/prototype/windows-pc/windowsPcWorld'

definePageMeta({ layout: false })

async function openHost(id: HostProfileId) {
  writeHostState(initialHostState(id))
  await navigateTo('/computers/desktop')
}
async function openPc(id: PcProfileId) {
  writePcState(initialPcState(id))
  await navigateTo('/windows/pc')
}
const hostPick = (id: HostProfileId) => {
  const profile = HOST_PROFILES.find(p => p.id === id)!
  return { id, title: profile.title, detail: profile.detail, go: () => openHost(id) }
}

type ColId = 'mac' | 'linux' | 'windows'
const columns = [
  {
    id: 'mac' as ColId, title: 'Mac', status: 'App released · Engine built, not released', statusClass: 'bg-blue-50 text-blue-700',
    computer: 'Your Mac (macOS)', diagramLabel: 'On a Mac, AutoByteus runs on macOS; the Computer Engine holds agents’ computers only.',
    appHolds: ['window', 'AutoByteus itself', 'your data'], own: null,
    engineKind: 'an extension, its own small Linux', engineTag: 'optional', engineHolds: ['agents’ computers'],
    summary: 'AutoByteus is a normal Mac app. Add the Computer Engine when you want agents to have computers.',
    picks: [hostPick('mac_new'), hostPick('mac_engine_on')],
  },
  {
    id: 'linux' as ColId, title: 'Linux', status: 'App released · Engine proposed', statusClass: 'bg-amber-50 text-amber-800',
    computer: 'Your Linux PC (Ubuntu)', diagramLabel: 'On Linux, AutoByteus runs on Linux; the Computer Engine holds agents’ computers only and needs QEMU.',
    appHolds: ['window', 'AutoByteus itself', 'your data'], own: null,
    engineKind: 'an extension, its own small Linux on QEMU', engineTag: 'optional', engineHolds: ['agents’ computers'],
    summary: 'As on the Mac. The Computer Engine needs QEMU on the PC first: one terminal command, once.',
    picks: [hostPick('linux_no_qemu'), hostPick('linux_ready')],
  },
  {
    id: 'windows' as ColId, title: 'Windows', status: 'Being designed (this review)', statusClass: 'bg-violet-50 text-violet-700',
    computer: 'Your Windows PC (Windows 11)', diagramLabel: 'On Windows, the app is only the window; AutoByteus runs directly in its own Linux in WSL, as Your AutoByteus, and its Computer Engine runs there too.',
    appHolds: ['window only'],
    own: { kind: 'its own Linux in WSL, on D: when possible', holds: ['AutoByteus itself', 'your data'] },
    engineKind: 'the Linux build, inside Your AutoByteus', engineTag: 'needed', engineHolds: ['agents’ computers'],
    summary: 'The app is only the window. AutoByteus runs directly in its own Linux, shown as Your AutoByteus in the Computer Engine’s Computers list. It is downloaded and set up at the first opening.',
    picks: [
      { id: 'home_off', title: 'Home PC, drives C: and D: (first time)', detail: 'One permission and one restart; set up on D:', go: () => openPc('home_off') },
      { id: 'set_up', title: 'AutoByteus already set up', detail: 'A later opening (about 13 seconds)', go: () => openPc('set_up') },
      { id: 'all', title: 'All Windows PCs…', detail: 'Small C: drive, only C:, no space, updates', go: () => navigateTo('/windows') },
    ],
  },
]

type Cell = { value: string; note?: string }
type Row = { label: string; differs?: ColId[] } & Record<ColId, Cell>
/** Cells that differ from the other systems are tinted. */
const rows: Row[] = [
  {
    label: 'Where AutoByteus runs', differs: ['windows'],
    mac: { value: 'On macOS, directly.' }, linux: { value: 'On Linux, directly.' },
    windows: { value: 'Directly in its own Linux in WSL, as Your AutoByteus. The app is the window to it.' },
  },
  {
    label: 'The Computer Engine is for',
    mac: { value: 'Agents’ computers only. Without it AutoByteus works fully; agents have no computers.' },
    linux: { value: 'Agents’ computers only.' },
    windows: { value: 'Agents’ computers, as on Linux; it runs inside Your AutoByteus’s Linux and is set up with it.' },
  },
  {
    label: 'How you get it', differs: ['linux', 'windows'],
    mac: { value: 'Settings → Extensions → Install, when you want computers.' },
    linux: { value: 'Settings → Extensions → Install. Without QEMU it names one command; you run it in a terminal, then Install again.' },
    windows: { value: 'Set up at the first opening. Settings → Extensions shows it as “Needed on Windows”: no switch, no Remove.' },
  },
  {
    label: 'Download',
    mac: { value: 'About 1 GB, then about 4 GB of disk.', note: 'its description' },
    linux: { value: 'About 0.9 GB, plus 19 MB for QEMU.', note: 'autobyteus-800' },
    windows: { value: 'About 2.3 GB at the first opening: AutoByteus with its own Linux, one download, then set up in about 30 seconds. About 10 GB of disk, on D: when possible.', note: 'founder’s PC' },
  },
  {
    label: 'Password or permission', differs: ['linux', 'windows'],
    mac: { value: 'None.' },
    linux: { value: 'Your password once, for the QEMU command.', note: 'proposed' },
    windows: { value: 'One Windows permission prompt, only if WSL is off.' },
  },
  {
    label: 'Restart', differs: ['windows'],
    mac: { value: 'None.' }, linux: { value: 'None.' },
    windows: { value: 'Once, only if WSL was off. AutoByteus opens by itself after it and continues.' },
  },
  {
    label: 'Folders computers may see',
    mac: { value: 'AutoByteus-Shared and the folders you add under Shared folders (Settings → Extensions → Computer Engine).', note: 'shared-folders-808' },
    linux: { value: 'The same: AutoByteus-Shared and your Shared folders.', note: 'proposed' },
    windows: { value: 'The same; Your AutoByteus sees every folder in Shared folders. A Windows folder shows its Windows path.' },
  },
  {
    label: 'Disk', differs: ['windows'],
    mac: { value: 'On the Mac’s disk.' }, linux: { value: 'On the PC’s disk.' },
    windows: { value: 'Any drive. D: (or another drive) when it has room; C: only when 10 GB stays free on it for Windows (20 GB free). You can change it before setup starts.' },
  },
  {
    label: 'Opening again', differs: ['windows'],
    mac: { value: 'Opens at once.' }, linux: { value: 'Opens at once.' },
    windows: { value: 'Windows starts Your AutoByteus: its Linux in about 4 seconds, then AutoByteus is ready about 9 seconds later.', note: 'founder’s PC' },
  },
  {
    label: 'Closing the window', differs: ['mac'],
    mac: { value: 'AutoByteus keeps running (its Dock dot stays) until you quit it.' },
    linux: { value: 'Quits AutoByteus.' }, windows: { value: 'Quits AutoByteus. Windows stops its Linux soon after, when nothing uses it.', note: 'founder’s PC' },
  },
]
</script>
