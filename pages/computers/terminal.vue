<template>
  <!-- shared-file-system-834 (design): a terminal on linux-box (an SSH session or its own screen). NOT product UI: the place
       where the one setup command of Shared File System is run, drawn so the step can be walked. Paste puts the command the
       page's Copy took; typing works too. Every line of output is invented. -->
  <div class="term-page" @click="focusInput">
    <div class="term-win" data-testid="linux-box-terminal" @contextmenu.prevent="menu = { x: $event.clientX, y: $event.clientY }">
      <div class="term-bar">
        <span class="term-title">alex@linux-box: ~</span>
        <button type="button" class="term-paste" data-testid="terminal-paste" @click.stop="paste">Paste</button>
      </div>
      <div ref="body" class="term-body">
        <div v-for="(line, i) in lines" :key="i" class="term-line">{{ line }}</div>
        <div class="term-line">
          <template v-if="mode === 'password'">[sudo] password for alex: </template>
          <template v-else-if="mode === 'shell'">alex@linux-box:~$ </template>
          <span v-if="mode === 'shell'">{{ text }}</span><span v-if="mode !== 'busy'" class="term-cursor">&nbsp;</span>
        </div>
        <input
          ref="input"
          v-model="text"
          class="term-input"
          :type="mode === 'password' ? 'password' : 'text'"
          aria-label="Terminal input"
          data-testid="terminal-input"
          autocomplete="off"
          spellcheck="false"
          @keydown.enter.prevent="enter"
          @keydown="onKey"
        >
      </div>
    </div>
    <div v-if="menu" class="term-menu" :style="{ left: `${menu.x}px`, top: `${menu.y}px` }">
      <button type="button" @click.stop="paste(); menu = null">Paste</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onMounted, ref } from 'vue'
import { SETUP_COMMAND, isSetUp, setupRunOn } from '~/prototype/shared-file-system/sharedFileSystemWorld.mjs'

definePageMeta({ layout: false })
useHead({ title: 'alex@linux-box: ~' })

type Mode = 'shell' | 'password' | 'busy'
const lines = ref<string[]>(['Welcome to Ubuntu 24.04 LTS (GNU/Linux 6.8.0-49-generic x86_64)', ''])
const text = ref('')
const mode = ref<Mode>('shell')
const menu = ref<{ x: number, y: number } | null>(null)
const input = ref<HTMLInputElement | null>(null)
const body = ref<HTMLElement | null>(null)
let command = ''

const focusInput = () => { menu.value = null; input.value?.focus() }
const scroll = async () => { await nextTick(); body.value?.scrollTo({ top: body.value.scrollHeight }) }
/** The clipboard holds what the extension page's Copy took (the design's stand-in for the system clipboard). */
function paste() {
  let clip = ''
  try { clip = localStorage.getItem('autobyteus.prototype.hostClipboard') || '' } catch { /* none */ }
  if (mode.value === 'shell') text.value += clip.includes('setup-once.sh') ? clip : SETUP_COMMAND
  focusInput()
}
const onKey = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v' && mode.value === 'shell') { e.preventDefault(); paste() } }
const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

async function enter() {
  if (mode.value === 'busy') return
  if (mode.value === 'password') {
    lines.value.push('[sudo] password for alex: ')
    text.value = ''
    if (!input.value) return
    mode.value = 'busy'
    await run()
    return
  }
  command = text.value.trim()
  lines.value.push(`alex@linux-box:~$ ${text.value}`)
  text.value = ''
  if (!command) return scroll()
  if (/^sudo\s+sh\s+\S*shared-file-system\/setup-once\.sh$/.test(command)) { mode.value = 'password'; return scroll() }
  if (/setup-once\.sh/.test(command)) { lines.value.push('setup-once.sh: run it with sudo: it needs the administrator password once.'); return scroll() }
  lines.value.push(`${command.split(/\s+/)[0]}: command not found`)
  scroll()
}
async function run() {
  const out = isSetUp('linux')
    ? ['Shared File System: /Volumes/autobyteus-shared is already set up for alex. Nothing to do.']
    : [
        'Shared File System: setting up shared folders for alex',
        'Created /Volumes/autobyteus-shared (owner alex)',
        'Allowed alex to attach shared folders there',
        'Done. Shared File System won’t ask for the password again on this computer.',
      ]
  for (const line of out) { await wait(450); lines.value.push(line); scroll() }
  setupRunOn('linux')
  lines.value.push('')
  mode.value = 'shell'
  focusInput()
  scroll()
}
onMounted(() => focusInput())
</script>

<style scoped>
.term-page{position:fixed;inset:0;background:#3b3f45;display:flex;align-items:center;justify-content:center;padding:24px}
.term-win{width:min(880px,100%);height:min(480px,100%);display:flex;flex-direction:column;border-radius:12px;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.45);background:#1f1f1f}
.term-bar{position:relative;display:flex;align-items:center;justify-content:center;height:38px;background:#2d2d2d;color:#e5e5e5;font:600 13px/1 Ubuntu,"Segoe UI",system-ui,sans-serif}
.term-paste{position:absolute;right:10px;top:6px;font:12px Ubuntu,system-ui,sans-serif;color:#e5e5e5;background:#3d3d3d;border:0;border-radius:6px;padding:6px 10px;cursor:pointer}
.term-paste:hover{background:#4a4a4a}
.term-body{flex:1;overflow:auto;padding:10px 12px;color:#e5e5e5;font:13px/1.45 "Ubuntu Mono",ui-monospace,Menlo,monospace;white-space:pre-wrap;word-break:break-all}
.term-cursor{background:#e5e5e5}
.term-input{position:absolute;left:-9999px;opacity:0}
.term-menu{position:fixed;z-index:10;background:#2d2d2d;border-radius:8px;padding:4px;box-shadow:0 8px 24px rgba(0,0,0,.4)}
.term-menu button{display:block;color:#e5e5e5;background:none;border:0;padding:6px 16px;font:13px Ubuntu,system-ui,sans-serif;border-radius:4px;cursor:pointer}
.term-menu button:hover{background:#3d3d3d}
</style>
