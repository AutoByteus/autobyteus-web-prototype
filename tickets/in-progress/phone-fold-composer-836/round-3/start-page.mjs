// phone-fold-composer-836, round 3: the review's start page (outside the product) in front of the built UI reference.
// Run: NUXT_IGNORE_LOCK=1 corepack pnpm build; PORT=3841 HOST=127.0.0.1 node .output/server/index.mjs &
//      node tickets/in-progress/phone-fold-composer-836/round-3/start-page.mjs 3836 3841
// "/" is the start page; every other address is passed to the build. A choice sets `autobyteus.design.foldIcon` on that
// device and opens the chat. Goes away with the founder's choice.
import http from 'node:http';
const [port = 3836, app = 3841] = process.argv.slice(2).map(Number);
const KEYBOARD = `<path fill="currentColor" d="M224 48H32a16 16 0 0 0-16 16v128a16 16 0 0 0 16 16h192a16 16 0 0 0 16-16V64a16 16 0 0 0-16-16m0 144H32V64h192zm-16-64a8 8 0 0 1-8 8H56a8 8 0 0 1 0-16h144a8 8 0 0 1 8 8m0-32a8 8 0 0 1-8 8H56a8 8 0 0 1 0-16h144a8 8 0 0 1 8 8M72 160a8 8 0 0 1-8 8h-8a8 8 0 0 1 0-16h8a8 8 0 0 1 8 8m96 0a8 8 0 0 1-8 8H96a8 8 0 0 1 0-16h64a8 8 0 0 1 8 8m40 0a8 8 0 0 1-8 8h-8a8 8 0 0 1 0-16h8a8 8 0 0 1 8 8"/>`;
const PENCIL = `<path fill="currentColor" d="m227.31 73.37l-44.68-44.69a16 16 0 0 0-22.63 0L36.69 152A15.86 15.86 0 0 0 32 163.31V208a16 16 0 0 0 16 16h44.69a15.86 15.86 0 0 0 11.31-4.69L227.31 96a16 16 0 0 0 0-22.63M92.69 208H48v-44.69l88-88L180.69 120ZM192 108.68L147.31 64l24-24L216 84.68Z"/>`;
const svg = (body) => `<svg viewBox="0 0 256 256" width="24" height="24" aria-hidden="true">${body}</svg>`;
const choice = (id, body, name, note) => `<button onclick="go('${id}')"><span class="round">${svg(body)}</span><span><b>${name}</b>${note ? `<small>${note}</small>` : ''}</span></button>`;
const page = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Which icon?</title>
<style>*{box-sizing:border-box}body{margin:0;padding:32px 20px;font:17px/1.5 system-ui,sans-serif;color:#0f172a;background:#f8fafc}main{max-width:26rem;margin:0 auto}h1{font-size:1.4rem;margin:0 0 8px}p{margin:0 0 24px;color:#475569}
button{display:flex;align-items:center;gap:16px;width:100%;padding:16px;margin:0 0 12px;border:1px solid #e2e8f0;border-radius:16px;background:#fff;font:inherit;color:inherit;text-align:left}button:active{background:#f1f5f9}small{display:block;color:#475569}
.round{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;border:1px solid #e2e8f0;box-shadow:0 2px 6px #0002;color:#334155}</style>
<main><h1>Which icon do you like?</h1><p>In the chat, tap the text: the message box folds into the icon. Tap the icon to type again.</p>
${choice('keyboard', KEYBOARD, 'Keyboard', 'Recommended')}${choice('pencil', PENCIL, 'Pencil', '')}</main>
<script>function go(icon){localStorage.setItem('autobyteus.design.foldIcon',icon);location.href='/mobile?row=agent:mx-da-0001&screen=run'}</script></html>`;
http.createServer((req, res) => {
  if (req.url === '/' || req.url.startsWith('/?')) { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' }); res.end(page); return; }
  const up = http.request({ host: '127.0.0.1', port: app, path: req.url, method: req.method, headers: req.headers }, (r) => { res.writeHead(r.statusCode, r.headers); r.pipe(res); });
  up.on('error', () => { res.writeHead(502); res.end('The UI reference is not running.'); });
  req.pipe(up);
}).listen(port, '127.0.0.1', () => console.log(`start page on http://127.0.0.1:${port}/`));
