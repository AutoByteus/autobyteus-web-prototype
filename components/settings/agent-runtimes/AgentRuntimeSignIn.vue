<template>
  <!-- runtime-accounts-redesign-498 (design): signing in to a runtime. The vendor's own login command runs in this terminal and
       opens the vendor's page in the browser; the user logs in there, never here. It closes by itself when he is signed in. -->
  <section ref="surface" class="relative rounded-lg bg-gray-50 p-4" :aria-label="`${t('settings.agentRuntimes.signIn.action')}: ${name}`" :data-testid="`runtime-${kind}-sign-in-terminal`" @click="terminal?.focus()">
    <div ref="screen" class="sign-in-screen mr-8" data-testid="sign-in-screen"></div>
    <button
      type="button"
      class="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-md text-gray-400 transition-colors after:absolute after:-inset-2 hover:bg-gray-200 hover:text-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      :aria-label="signIn.state === 'failed' ? t('settings.agentRuntimes.accounts.closeTerminal') : t('settings.agentRuntimes.accounts.cancelSignIn')"
      :title="signIn.state === 'failed' ? t('settings.agentRuntimes.accounts.closeTerminal') : t('settings.agentRuntimes.accounts.cancelSignIn')"
      data-testid="sign-in-cancel"
      @click.stop="endSignIn(kind)"
    ><Icon icon="heroicons:x-mark-20-solid" class="h-4 w-4" aria-hidden="true" /></button>
    <p class="sr-only" role="alert" data-testid="sign-in-failed">{{ signIn.state === 'failed' ? t('settings.agentRuntimes.accounts.didNotFinish') : '' }}</p>
  </section>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { Terminal, type ILink } from '@xterm/xterm'
import { FitAddon } from '@xterm/addon-fit'
import '@xterm/xterm/css/xterm.css'
import { useAppFontSizeStore } from '~/stores/appFontSizeStore'
import { endSignIn, failSignIn, finishSignIn, type RowState, type SignIn } from '~/prototype/runtime-accounts/accountsWorld'
import { listenToVendorPage, openVendorPage, signInScriptOf } from '~/prototype/runtime-accounts/signInScript'

const props = defineProps<{ kind: string; name: string; signIn: SignIn; row: RowState; onNode: boolean }>()
const { t } = useLocalization()
const script = signInScriptOf(props.kind)
const surface = ref<HTMLElement | null>(null)
const screen = ref<HTMLElement | null>(null)
const terminal = shallowRef<Terminal | null>(null)
/** What a login command prints; more scrolls. */
const ROWS = 8

let typed = ''
let pageAnswered = false
let timers: ReturnType<typeof setTimeout>[] = []
const later = (ms: number, run: () => void) => { timers.push(setTimeout(run, ms)) }
const stopTimers = () => { timers.forEach(clearTimeout); timers = [] }

/** The program ends: its last line stays readable for a moment, then the terminal closes. */
const end = (email: string) => {
  if (props.signIn.state !== 'running') return
  props.signIn.state = 'finishing'
  stopTimers()
  terminal.value?.write(`\r\n\r\n${script.done}`)
  later(1200, () => finishSignIn(props.kind, props.row, email))
}
/** Its last line says so; the terminal stays to be read, and Sign in or Add account is back in the runtime's cell. */
const fail = () => {
  if (props.signIn.state !== 'running') return
  stopTimers()
  terminal.value?.write(`\r\n\r\n${script.failed}\x1b[?25l`)
  failSignIn(props.kind)
}
/** The vendor's page; on another node it opens in that node's browser. */
const openPage = () => { if (!props.onNode) openVendorPage(props.kind) }
const run = () => {
  typed = ''; pageAnswered = false
  terminal.value?.reset()
  terminal.value?.write(`\x1b[?25h$ ${script.command}\r\n`)
  later(400, () => terminal.value?.write(`${script.opening[0]}\r\n`))
  later(900, () => terminal.value?.write(`${script.opening[1]}\r\n${script.url}\r\n\r\n${script.waiting}`))
  // The terminal is seen first; then the page opens.
  later(1900, openPage)
  // Where the browser lets no window open, the user's part happens by itself.
  later(1900 + 8000, () => { if (!pageAnswered) end('alex@company.com') })
}
// Started again from the runtime's cell.
watch(() => props.signIn, () => { stopTimers(); run(); terminal.value?.focus() })

/** The address the program printed opens on a click, also where it runs over several lines. */
const linksOn = (view: Terminal, row: number): ILink[] => {
  const buffer = view.buffer.active
  let first = row - 1
  while (first > 0 && buffer.getLine(first)?.isWrapped) first--
  let text = ''
  for (let line = first; line === first || buffer.getLine(line)?.isWrapped; line++) text += buffer.getLine(line)?.translateToString(false) ?? ''
  const found = /https:\/\/\S+/.exec(text)
  if (!found) return []
  const at = (index: number) => ({ x: (index % view.cols) + 1, y: first + Math.floor(index / view.cols) + 1 })
  return [{ text: found[0], range: { start: at(found.index), end: at(found.index + found[0].length - 1) }, activate: openPage }]
}

let stopListening = () => {}
let resize: ResizeObserver | null = null
onMounted(() => {
  // The workspace's own terminal (components/workspace/tools/Terminal.vue), on this area's grey.
  const background = getComputedStyle(surface.value!).backgroundColor
  const view = new Terminal({
    cursorBlink: true, cursorStyle: 'bar', cursorInactiveStyle: 'bar', rows: ROWS,
    fontFamily: 'Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace', fontSize: useAppFontSizeStore().resolvedMetrics.terminalFontPx, lineHeight: 1.4,
    theme: { background, foreground: '#000000', cursor: '#000000', selectionBackground: '#b4d5fe' },
  })
  const fit = new FitAddon()
  view.loadAddon(fit)
  view.open(screen.value!)
  const fitWidth = () => { const cols = fit.proposeDimensions()?.cols; if (cols) view.resize(cols, ROWS) }
  fitWidth()
  resize = new ResizeObserver(fitWidth)
  resize.observe(screen.value!)
  if (!props.onNode) view.registerLinkProvider({ provideLinks: (row, found) => found(linksOn(view, row)) })
  // Typing and pasting reach the vendor's program, Escape too: a pasted code and Enter finish the sign-in.
  view.onData((data) => {
    if (props.signIn.state !== 'running') return
    for (const char of data) {
      if (char === '\r') { if (typed.trim()) return end('alex@company.com') } else if (char === '\u007f') { if (typed) { typed = typed.slice(0, -1); view.write('\b \b') } } else if (char >= ' ') { typed += char; view.write(char) }
    }
  })
  terminal.value = view
  stopListening = listenToVendorPage(props.kind, (event, email) => {
    pageAnswered = true
    if (event === 'signed-in') end(email)
    if (event === 'failed') fail()
  })
  run()
  view.focus()
})
onBeforeUnmount(() => { stopTimers(); stopListening(); resize?.disconnect(); terminal.value?.dispose() })
</script>

<style scoped>
/* The scrollbar is only seen when there is more than fits. */
.sign-in-screen :deep(.xterm-viewport) { scrollbar-width: thin; scrollbar-color: rgb(200 200 200) transparent; overflow-y: auto; }
</style>
