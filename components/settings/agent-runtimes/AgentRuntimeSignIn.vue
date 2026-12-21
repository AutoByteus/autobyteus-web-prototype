<template>
  <!-- runtime-accounts-redesign-498 (design): signing in to a runtime. The vendor's own login command runs in this terminal and
       opens the vendor's page in the browser; the user logs in there, never here. It closes by itself when he is signed in. -->
  <section :aria-label="`${t('settings.agentRuntimes.signIn.action')}: ${name}`" :data-testid="`runtime-${kind}-sign-in-terminal`">
    <div class="flex items-start justify-between gap-3">
      <p v-if="signIn.state === 'failed'" class="min-w-0 py-1.5 text-sm font-medium text-red-700" role="alert" data-testid="sign-in-failed">{{ t('settings.agentRuntimes.accounts.didNotFinish') }}</p>
      <div v-else class="min-w-0 py-1.5 text-sm" role="status">
        <p class="font-medium text-gray-900" data-testid="sign-in-what-to-do">{{ onNode ? t('settings.agentRuntimes.accounts.logInOnNode') : t('settings.agentRuntimes.accounts.logIn') }}</p>
        <p v-if="kind === 'claude_agent_sdk'" class="mt-0.5 text-gray-500">{{ t('settings.agentRuntimes.accounts.pasteCode') }}</p>
      </div>
      <div class="flex flex-shrink-0 gap-2">
        <button v-if="signIn.state === 'failed'" type="button" :class="secondaryButton" data-testid="sign-in-retry" @click="retry">{{ t('settings.agentRuntimes.update.retry') }}</button>
        <button type="button" :class="secondaryButton" data-testid="sign-in-cancel" @click="endSignIn(kind)">{{ signIn.state === 'failed' ? t('settings.agentRuntimes.accounts.close') : t('settings.agentRuntimes.signIn.cancel') }}</button>
      </div>
    </div>
    <div class="mt-2 overflow-hidden rounded-lg border border-gray-300 px-3 py-2 focus-within:border-blue-400" @click="terminal?.focus()">
      <div ref="screen" class="h-44" data-testid="sign-in-screen"></div>
    </div>
    <p v-if="signIn.state === 'running' && !onNode" class="flex flex-wrap items-center gap-x-3 pt-2 text-sm text-gray-500">
      {{ t('settings.agentRuntimes.accounts.notOpened') }}
      <button type="button" :class="linkButton" data-testid="sign-in-open-page" @click="openPage">{{ t('settings.agentRuntimes.accounts.openPage') }}</button>
      <button type="button" :class="linkButton" data-testid="sign-in-copy-link" @click="copyLink">{{ copied ? t('settings.agentRuntimes.accounts.copied') : t('settings.agentRuntimes.accounts.copyLink') }}</button>
    </p>
  </section>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import { Terminal } from '@xterm/xterm'
import { FitAddon } from '@xterm/addon-fit'
import '@xterm/xterm/css/xterm.css'
import { linkButton, secondaryButton } from '~/components/settings/styles/settingsStyles'
import { endSignIn, failSignIn, finishSignIn, startSignIn, type RowState, type SignIn } from '~/prototype/runtime-accounts/accountsWorld'
import { listenToVendorPage, openVendorPage, signInScriptOf } from '~/prototype/runtime-accounts/signInScript'

const props = defineProps<{ kind: string; name: string; signIn: SignIn; row: RowState; onNode: boolean }>()
const { t } = useLocalization()
const script = signInScriptOf(props.kind)
const screen = ref<HTMLElement | null>(null)
const terminal = shallowRef<Terminal | null>(null)
const copied = ref(false)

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
const fail = () => {
  if (props.signIn.state !== 'running') return
  stopTimers()
  terminal.value?.write(`\r\n\r\n${script.failed}\x1b[?25l`)
  failSignIn(props.kind)
}
const run = () => {
  typed = ''; pageAnswered = false
  terminal.value?.reset()
  terminal.value?.write(`\x1b[?25h$ ${script.command}\r\n`)
  later(350, () => terminal.value?.write(`${script.opening[0]}\r\n`))
  later(900, () => terminal.value?.write(`${script.opening[1]}\r\n${script.url}\r\n\r\n${script.waiting}`))
  // Where the browser lets no tab open, the user's part happens by itself.
  later(8000, () => { if (!pageAnswered) end('alex@company.com') })
}
const openPage = () => { openVendorPage(props.kind) }
const retry = () => { startSignIn(props.kind, props.signIn.accountId); if (!props.onNode) openPage(); run() }
const copyLink = async () => {
  try { await navigator.clipboard.writeText(script.url) } catch { return }
  copied.value = true
  setTimeout(() => { copied.value = false }, 2000)
}

let stopListening = () => {}
let resize: ResizeObserver | null = null
onMounted(() => {
  // The look of the app's own terminal (components/workspace/tools/Terminal.vue).
  const view = new Terminal({
    cursorBlink: true, cursorStyle: 'bar', fontFamily: 'Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace', fontSize: 12, lineHeight: 1.4,
    theme: { background: '#ffffff', foreground: '#000000', cursor: '#000000', selectionBackground: '#b4d5fe' },
  })
  const fit = new FitAddon()
  view.loadAddon(fit)
  view.open(screen.value!)
  fit.fit()
  resize = new ResizeObserver(() => fit.fit())
  resize.observe(screen.value!)
  // Typing and pasting reach the vendor's program: a pasted code and Enter finish the sign-in.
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
