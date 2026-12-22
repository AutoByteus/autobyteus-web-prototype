/**
 * runtime-accounts-redesign-498 (design): what the vendor's own login command shows in the terminal, simulated.
 * Claude and Antigravity: the text up to the browser step is what the real programs print (Claude Code 2.1.353, Antigravity
 * 1.6.1; read by the Solution Designer, addresses cut short). Codex and Grok, and every line after the browser step, are illustrative.
 */
interface SignInScript { command: string; opening: string[]; url: string; waiting: string; done: string; failed: string }

const SCRIPTS: Record<string, SignInScript> = {
  claude_agent_sdk: {
    command: 'claude auth login',
    opening: ['Opening browser to sign in…', "If the browser didn't open, visit:"],
    url: 'https://claude.ai/oauth/authorize?code=true&client_id=00000000-0000-0000-0000-000000000000&response_type=code&scope=example&state=example',
    waiting: 'Paste code here if prompted > ',
    done: 'Login successful.',
    failed: 'Login failed.',
  },
  antigravity_cli: {
    command: 'agy login',
    opening: ['Opening your browser to sign in with Google...', "If the browser doesn't open automatically, visit:"],
    url: 'https://accounts.google.com/o/oauth2/auth?client_id=example&response_type=code&scope=example&state=example',
    waiting: 'Waiting for sign-in to complete...',
    done: 'Signed in.',
    failed: 'Sign-in failed.',
  },
  codex_app_server: {
    command: 'codex login',
    opening: ['Opening your browser to sign in.', 'If your browser did not open, visit:'],
    url: 'https://auth.openai.com/oauth/authorize?response_type=code&client_id=example&scope=example&state=example',
    waiting: 'Waiting for sign-in...',
    done: 'Successfully logged in',
    failed: 'Login failed.',
  },
  grok_build: {
    command: 'grok login',
    opening: ['Opening your browser to sign in.', 'If your browser did not open, visit:'],
    url: 'https://accounts.x.ai/oauth2/authorize?response_type=code&client_id=example&scope=example&state=example',
    waiting: 'Waiting for sign-in...',
    done: 'Signed in.',
    failed: 'Sign-in failed.',
  },
}
export const signInScriptOf = (kind: string): SignInScript => SCRIPTS[kind]!

const CHANNEL = 'autobyteus.prototype.vendorSignIn'
/** Opens the page that stands for the vendor's. Simulated: in the app the program opens the browser, when and how it likes. Soon after the user's click, or the browser blocks it. */
export const openVendorPage = (kind: string): boolean => {
  const site = new URL(SCRIPTS[kind]!.url).host
  const width = 460
  const height = 520
  const left = Math.min(window.screenX + window.outerWidth - 60, window.screen.availWidth - width)
  const top = window.screenY + Math.max(80, window.outerHeight - height)
  return Boolean(window.open(`/prototype-assets/vendor-sign-in.html?kind=${kind}&site=${site}`, `vendor-sign-in-${kind}`, `popup,width=${width},height=${height},left=${left},top=${top}`))
}
/** The address in the terminal opens the same page on a click: the vendor's site is never contacted. */
export const catchVendorLinks = () => {
  const open = window.open.bind(window)
  window.open = (url?: string | URL, ...rest: any[]) => {
    const kind = Object.keys(SCRIPTS).find((one) => SCRIPTS[one]!.url === String(url ?? ''))
    if (!kind) return open(url, ...rest)
    openVendorPage(kind)
    return null
  }
}
/** Tells when that page is open and what the user did there. */
export const listenToVendorPage = (on: (kind: string, event: 'opened' | 'signed-in' | 'failed', result: { email: string; organization?: string; unconfirmed?: boolean }) => void) => {
  new BroadcastChannel(CHANNEL).onmessage = ({ data }) => { if (data?.kind) on(data.kind, data.event, { email: data.email ?? '', organization: data.organization, unconfirmed: data.unconfirmed }) }
}
