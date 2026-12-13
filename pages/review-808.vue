<template>
  <!-- shared-folders-808 (design-only review aid, not part of the product): one tap opens a starting state of the
       Computer Engine card's Shared folders and Computers, or the Windows first start. -->
  <div class="min-h-screen bg-slate-50 px-4 py-8">
    <div class="mx-auto max-w-xl">
      <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">Review · shared-folders-808</p>
      <h1 class="mt-1 text-2xl font-semibold text-slate-900">Shared folders and Computers</h1>
      <p class="mt-2 text-sm leading-6 text-slate-600">Pick a starting point. Everything after it is real clicks. This page is only for the review.</p>
      <ul class="mt-6 space-y-2">
        <li v-for="entry in entries" :key="entry.id">
          <button type="button" class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-left hover:border-blue-300 hover:bg-blue-50/40" :data-testid="`review-${entry.id}`" @click="open(entry)">
            <span class="block text-sm font-semibold text-slate-900">{{ entry.title }}</span>
            <span class="mt-0.5 block text-xs leading-5 text-slate-500">{{ entry.line }}</span>
          </button>
        </li>
      </ul>
      <p class="mt-6 text-xs text-slate-500">Language: <button type="button" class="font-medium text-blue-700" @click="lang = 'en'">English</button> · <button type="button" class="font-medium text-blue-700" @click="lang = 'zh-CN'">中文</button> (now {{ lang === 'en' ? 'English' : '中文' }})</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

definePageMeta({ layout: false })
const lang = ref('en')
type Entry = { id: string; title: string; line: string; seeds: Record<string, string>; path?: string }
const ENGINE = '/settings?section=extensions&extension=computer-engine'
const entries: Entry[] = [
  { id: 'everyday', title: 'Everyday: folders and computers in use', line: 'AutoByteus-Shared, 3 other folders (one missing), your 2 computers and 2 agents’ computers running. Try Add folder → Restart now / Later, and Open on a computer.', seeds: { computerEngine: 'running', sharedFolders: '', managedComputers: '' } },
  { id: 'first', title: 'Just installed: nothing yet', line: 'AutoByteus-Shared made empty; no computer. Try Add folder (its picker has New Folder), then New computer (its first download).', seeds: { computerEngine: 'installed', sharedFolders: 'empty', managedComputers: 'none' } },
  { id: 'idle', title: 'No computer running', line: 'Your computers are stopped: an added folder is usable at once, no restart.', seeds: { computerEngine: 'installed', sharedFolders: '', managedComputers: 'idle' } },
  { id: 'full', title: 'Limits reached', line: '10 other folders and 4 kept computers.', seeds: { computerEngine: 'installed', sharedFolders: 'full', managedComputers: 'kept_full' } },
  { id: 'update', title: 'Engine update available', line: 'Update asks first; Remove names your kept computers.', seeds: { computerEngine: 'update', sharedFolders: '', managedComputers: '' } },
  { id: 'steps', title: 'An update that could not finish by itself', line: 'The card shows the steps.', seeds: { computerEngine: 'update_steps', sharedFolders: '', managedComputers: 'idle' } },
  { id: 'windows', title: 'Windows: first start', line: 'Setting up your AutoByteus…: Windows’ permission, one restart, download, start. Ends on the Computer Engine card with “Your AutoByteus”.', seeds: { windowsFirstStart: '' }, path: '/windows-first-start' },
  { id: 'windows-on', title: 'Windows: first start, Linux already on', line: 'No permission, no restart: only the progress.', seeds: { windowsFirstStart: 'linux_on' }, path: '/windows-first-start' },
  { id: 'windows-row', title: 'Windows: Your AutoByteus in the Computers list', line: 'Open, no Stop, no Delete. Try Add folder → Later, or Restart now: Your AutoByteus restarts too and this window reconnects.', seeds: { computerEngine: 'windows', sharedFolders: 'empty', managedComputers: 'windows' } },
  { id: 'nodes', title: 'Books on the Nodes page', line: 'A computer you made With AutoByteus is paired and controlled, with the “computer” label. Stopped, its Open starts it, then opens its window; “Open its AutoByteus” in its ⋯ on the Computer Engine card does the same.', seeds: { computerEngine: 'running', sharedFolders: '', managedComputers: '' }, path: '/nodes' },
  { id: 'tab', title: 'A conversation’s Computers tab', line: 'One list: this conversation’s agents’ computers (Temporary) and yours; a stopped one is an off screen with Start. The link at the bottom goes back to managing. Tap Computers on the right.', seeds: { computerEngine: 'running', sharedFolders: '', managedComputers: '' }, path: '/chat?id=run-research-001' },
]

function open(entry: Entry) {
  const keep = ['autobyteus.localization.preference-mode']
  for (const key of Object.keys(localStorage)) if (key.startsWith('autobyteus.prototype.') && !keep.includes(key)) localStorage.removeItem(key)
  localStorage.setItem('autobyteus.localization.preference-mode', lang.value)
  localStorage.setItem('autobyteus.prototype.context', 'electron_internal')
  localStorage.setItem('autobyteus.prototype.scenario', 'populated')
  localStorage.setItem('autobyteus.prototype.computers', 'shared_folders_808')
  for (const [key, value] of Object.entries(entry.seeds)) if (value) localStorage.setItem(`autobyteus.prototype.${key}`, value)
  // Books (With AutoByteus) is a node this app controls wherever the seed has it (DEC-031).
  if (!entry.path?.startsWith('/windows') && ['', 'idle', 'kept_full'].includes(entry.seeds.managedComputers ?? 'none')) localStorage.setItem('autobyteus.prototype.computerNodes', 'books')
  window.location.assign(entry.path ?? ENGINE)
}
</script>
