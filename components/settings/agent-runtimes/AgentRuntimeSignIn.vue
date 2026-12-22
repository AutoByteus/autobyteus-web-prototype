<template>
  <!-- runtime-accounts-redesign-498 (design): signing in to a runtime. The vendor's own login command runs in this terminal and
       opens the vendor's page in the browser; the user logs in there, never here. It closes by itself when he is signed in.
       The command runs on the node: leaving the page doesn't stop it, and every window shows the same terminal. -->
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
import { openVendorPage } from '~/prototype/runtime-accounts/signInScript'
import { endSignIn, printedBy, typeInto, type SignIn } from '~/prototype/runtime-accounts/signIns'

const props = defineProps<{ kind: string; name: string; signIn: SignIn; onNode: boolean }>()
const { t } = useLocalization()
const surface = ref<HTMLElement | null>(null)
const screen = ref<HTMLElement | null>(null)
const terminal = shallowRef<Terminal | null>(null)
/** What a login command prints; more scrolls. */
const ROWS = 8

/** The terminal shows all that was printed so far, also when it is opened again. */
let shown = ''
const show = (printed: string) => {
  if (!terminal.value || printed === shown || !printed) return
  if (!printed.startsWith(shown)) { terminal.value.reset(); shown = '' }
  terminal.value.write(printed.slice(shown.length))
  shown = printed
}
watch(() => printedBy(props.kind), show)
/** Only a sign-in the user just started takes the keyboard, not one he comes back to. */
const focusNew = () => { if (Date.now() - props.signIn.startedAt < 1000) terminal.value?.focus() }
watch(() => props.signIn.startedAt, focusNew)
/** The vendor's page; on another node it opens in that node's browser. */
const openPage = () => { if (!props.onNode) openVendorPage(props.kind) }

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
  // Escape goes to the vendor's program too.
  view.onData((data) => typeInto(props.kind, data))
  terminal.value = view
  show(printedBy(props.kind))
  focusNew()
})
onBeforeUnmount(() => { resize?.disconnect(); terminal.value?.dispose() })
</script>

<style scoped>
/* The scrollbar is only seen when there is more than fits. */
.sign-in-screen :deep(.xterm-viewport) { scrollbar-width: thin; scrollbar-color: rgb(200 200 200) transparent; overflow-y: auto; }
</style>
