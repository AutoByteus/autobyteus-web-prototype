// shared-file-system-834 (design): macOS's own windows on this computer (the Mac): the password for the Shared File System's one
// setup step, and the question whether AutoByteus may use an external disk or a folder from another computer. NOT product UI:
// the operating system's windows, drawn here so the steps can be walked; AutoByteus never sees the password. One appears while the extension waits for it (prototype/shared-file-system/sharedFileSystemWorld.mjs)
// and only in this computer's own window (a window on another node has its own computer and screen).
import { SHARED_ROOT, answerPrompt, openPrompt } from '~/prototype/shared-file-system/sharedFileSystemWorld.mjs'

const CSS = `
.sfs-mac{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-start;justify-content:center;padding-top:18vh;pointer-events:none}
.sfs-mac-win{pointer-events:auto;width:272px;border-radius:16px;background:rgba(236,236,236,.97);box-shadow:0 0 0 .5px rgba(0,0,0,.25),0 24px 60px rgba(0,0,0,.35);padding:22px 18px 16px;
  font:13px/1.35 -apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Arial,sans-serif;color:#1d1d1f;text-align:center;-webkit-font-smoothing:antialiased}
.sfs-mac-icon{position:relative;width:64px;height:64px;margin:0 auto 10px}
.sfs-mac-icon img{width:64px;height:64px;border-radius:14px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.2)}
.sfs-mac-lock{position:absolute;right:-6px;bottom:-4px;width:28px;height:28px}
.sfs-mac-title{font-weight:700;font-size:13px;margin:0 0 6px}
.sfs-mac-text{font-size:11px;line-height:1.4;margin:0 0 14px;color:#1d1d1f}
.sfs-mac input{display:block;width:100%;box-sizing:border-box;margin:0 0 8px;font:13px -apple-system,BlinkMacSystemFont,sans-serif;padding:5px 8px;border-radius:6px;border:.5px solid rgba(0,0,0,.2);background:#fff;color:#1d1d1f;outline:none}
.sfs-mac input:focus{box-shadow:0 0 0 3px rgba(0,122,255,.45)}
.sfs-mac-btns{display:flex;gap:8px;margin-top:14px}
.sfs-mac-btns button{flex:1;font:13px -apple-system,BlinkMacSystemFont,sans-serif;padding:5px 0;border-radius:7px;border:0;cursor:default}
.sfs-mac-cancel{background:#fff;color:#1d1d1f;box-shadow:0 0 0 .5px rgba(0,0,0,.2),0 1px 1px rgba(0,0,0,.08)}
.sfs-mac-ok{background:#007aff;color:#fff;font-weight:500}
.sfs-mac-ok:disabled{background:#9cc8ff}
`
const LOCK = '<svg class="sfs-mac-lock" viewBox="0 0 28 28" aria-hidden="true"><rect x="5" y="12" width="18" height="13" rx="3" fill="#8e8e93"/><path d="M9 12V9a5 5 0 0 1 10 0v3" fill="none" stroke="#8e8e93" stroke-width="2.6"/><circle cx="14" cy="18.5" r="2" fill="#fff"/></svg>'

export default defineNuxtPlugin(() => {
  const ownWindow = () => { try { return localStorage.getItem('autobyteus.prototype.context') === 'electron_internal' } catch { return false } }
  let el: HTMLElement | null = null
  const close = () => { el?.remove(); el = null }
  const open = (kind: 'password' | 'disk' | 'folder') => {
    if (!document.getElementById('sfs-mac-css')) { const st = document.createElement('style'); st.id = 'sfs-mac-css'; st.textContent = CSS; document.head.appendChild(st) }
    el = document.createElement('div')
    el.className = 'sfs-mac'
    el.dataset.kind = kind
    el.setAttribute('data-testid', kind === 'password' ? 'macos-password-window' : 'macos-permission-window')
    el.innerHTML = kind === 'password' ? `<div class="sfs-mac-win" role="dialog" aria-modal="true" aria-labelledby="sfs-mac-title">
      <div class="sfs-mac-icon"><img src="/autobyteus-icon.svg" alt="">${LOCK}</div>
      <p id="sfs-mac-title" class="sfs-mac-title">AutoByteus wants to make changes.</p>
      <p class="sfs-mac-text">Shared File System wants to create ${SHARED_ROOT} for your shared folders. Enter your password to allow this.</p>
      <input type="text" value="Alex" aria-label="User Name">
      <input type="password" placeholder="Password" aria-label="Password" data-testid="macos-password">
      <div class="sfs-mac-btns"><button type="button" class="sfs-mac-cancel" data-testid="macos-cancel">Cancel</button><button type="button" class="sfs-mac-ok" data-testid="macos-ok" disabled>OK</button></div></div>`
      : `<div class="sfs-mac-win" role="alertdialog" aria-modal="true" aria-labelledby="sfs-mac-title">
      <div class="sfs-mac-icon"><img src="/autobyteus-icon.svg" alt=""></div>
      <p id="sfs-mac-title" class="sfs-mac-title">“AutoByteus” would like to access files on a ${kind === 'disk' ? 'removable' : 'network'} volume.</p>
      <div class="sfs-mac-btns"><button type="button" class="sfs-mac-cancel" data-testid="macos-dont-allow">Don’t Allow</button><button type="button" class="sfs-mac-cancel" data-testid="macos-allow">Allow</button></div></div>`
    document.body.appendChild(el)
    const answer = (accepted: boolean) => { close(); answerPrompt(accepted) }
    if (kind !== 'password') {
      el.querySelector('[data-testid=macos-dont-allow]')!.addEventListener('click', () => answer(false))
      el.querySelector('[data-testid=macos-allow]')!.addEventListener('click', () => answer(true))
      return
    }
    const pw = el.querySelector<HTMLInputElement>('input[type=password]')!
    const okBtn = el.querySelector<HTMLButtonElement>('.sfs-mac-ok')!
    pw.addEventListener('input', () => { okBtn.disabled = !pw.value })
    okBtn.addEventListener('click', () => answer(true))
    el.querySelector('.sfs-mac-cancel')!.addEventListener('click', () => answer(false))
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); answer(false) }
      if (e.key === 'Enter' && pw.value) { e.preventDefault(); answer(true) }
    })
    setTimeout(() => pw.focus(), 50)
  }
  setInterval(() => {
    const prompt = ownWindow() ? openPrompt() : null
    const wanted = prompt?.nodeKey === 'home' ? prompt.kind : null
    if (el && el.dataset.kind !== wanted) close()
    if (wanted && !el) open(wanted)
  }, 300)
})
