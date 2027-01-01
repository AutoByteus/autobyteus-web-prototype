// application-full-mode-exit-732 (design): the synthetic application page shown in full mode. Invented content.
//
// Like a real application (the founder's screenshot of his app), the page has its own header row at the top, so the review
// shows that the AutoByteus bar sits above it and never covers it. Its "job" counts from the moment the application's
// backend started (`startedAt`, from the design's running state), so the count keeps going while the user is away and
// after Reload page, as a backend job does. The text box is page-only state: it survives leaving only because the page
// is kept alive (DEC-002), and is empty after Reload page, Stop or a window reload.
//
// The page announces itself to the host with the SDK's ready envelope, as the baseline's page does.
//
// application-link-confirmation-749: Signal Desk is built with the Application SDK that passes link clicks to AutoByteus
// (REQ-005). Its "Latest signals" list has web links (new-tab and plain); a click on one is sent to the host as a link
// request, as the SDK does, and AutoByteus decides (its box, or open at once when trusted). Invented titles and addresses.

import { builtPage } from '../appBuilder/appBuilderWorld.mjs'

const SIGNALS = [
  { title: 'Agents that run on your own machine', href: 'https://x.com/signaldesk_demo/status/1865020418820517', newTab: true },
  { title: 'Show HN: a local-first agent workspace', href: 'https://news.ycombinator.com/item?id=42318807', newTab: false },
  { title: 'Why on-device agents are winning, and what it means for small teams', href: 'https://www.theverge.com/2026/12/6/24310482/on-device-ai-agents-local-first-small-teams?utm_source=signaldesk&utm_medium=app&utm_campaign=weekly-digest', newTab: true },
]

const signalsCard = () => `<section class="card"><div class="job">Latest signals</div><ul class="signals">${SIGNALS.map((s) => {
  const host = new URL(s.href).hostname.replace(/^www\./, '')
  return `<li><a href="${s.href}"${s.newTab ? ' target="_blank" rel="noopener"' : ''}>${s.title}</a><span class="src">${host}</span></li>`
}).join('')}</ul></section>`

const PAGES = {
  'sample-app': { title: 'Atlas Notebook', mark: 'AN', color: '#0f766e', tagline: 'Notes stay on this node', job: 'Summarising notebook pages…', unit: 'Summarised:', field: 'New note' },
  'tide-planner': { title: 'Tide Planner', mark: 'TP', color: '#0369a1', tagline: 'Plans stay on this node', job: 'Planning the week…', unit: 'Planned:', field: 'Plan note' },
  'signal-desk': { title: 'Signal Desk', mark: 'SD', color: '#7c3aed', tagline: 'Runs on your node · nothing is posted', job: 'Sorting incoming signals…', unit: 'Sorted:', field: 'Reply draft', links: true },
}

/** autobyteus-1083 (design): an app the App Builder built: its parts, or the example every new app starts as. Plain, as a first version is. */
const builtPageHtml = ({ title, sections, starter }, launchSearch) => `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>*{box-sizing:border-box}body{margin:0;background:#fff;color:#1f2937;font:16px/1.5 Inter,system-ui,sans-serif}main{max-width:760px;margin:0 auto;padding:40px 24px}
h1{margin:0 0 28px;font-size:30px;line-height:1.2;letter-spacing:-.02em}h2{margin:32px 0 6px;font-size:17px}ul{list-style:none;margin:0;padding:0}
li{display:flex;justify-content:space-between;gap:16px;padding:12px 0;border-bottom:1px solid #e5e7eb}li span+span{color:#6b7280;text-align:right}p{color:#374151;max-width:60ch}form{display:flex;flex-wrap:wrap;gap:10px;align-items:end}label{flex:1;min-width:220px;font-size:14px;color:#4b5563}input{display:block;width:100%;margin-top:4px;padding:9px 12px;border:1px solid #d1d5db;border-radius:8px;font:inherit;font-size:16px;color:#1f2937}button{padding:10px 18px;border:0;border-radius:8px;background:#1f2937;color:#fff;font:inherit;font-size:15px}#text{margin-top:28px;min-height:5em}</style></head><body>
<main><h1>${title}</h1>${starter ? `<form id="f"><label>${starter.topic}<input id="t" autocomplete="off"></label><button>${starter.write}</button></form><p id="text" aria-live="polite"></p>` : sections.map((section) => `<h2>${section.title}</h2><ul>${section.rows.map(([name, more]) => `<li><span>${name}</span><span>${more}</span></li>`).join('')}</ul>`).join('')}</main>
${starter ? `<script>(function(){var w=${JSON.stringify(starter)};var out=document.getElementById('text');document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var topic=document.getElementById('t').value.trim();if(!topic)return;out.textContent=w.writing;setTimeout(function(){out.textContent=w.text.replace('{topic}',topic)},1200)})})()</script>
` : ''}<script>(function(){var q=new URLSearchParams(${JSON.stringify(launchSearch)}||location.search);var id=q.get('autobyteusApplicationId');var launch=q.get('autobyteusIframeLaunchId');if(!id||!launch)return;parent.postMessage({channel:'autobyteus.application.host',contractVersion:'4',eventName:'autobyteus.application.ui.ready',payload:{applicationId:id,iframeLaunchId:launch}},'*');})()</script>
</body></html>`

export function fullModePageHtml(applicationId, launchSearch = '', startedAt = null) {
  const built = builtPage(applicationId)
  if (built) return builtPageHtml(built, launchSearch)
  const page = PAGES[applicationId] ?? PAGES['sample-app']
  const started = Number(startedAt) || Date.now()
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>
*{box-sizing:border-box}body{margin:0;background:#f8fafc;color:#0f172a;font:14px/1.5 Inter,system-ui,sans-serif}
header{display:flex;align-items:center;justify-content:space-between;gap:12px;height:60px;padding:0 24px;background:#fff;border-bottom:1px solid #e2e8f0}
.brand{display:flex;align-items:center;gap:12px;font-weight:700;font-size:18px;min-width:0}.mark{display:grid;place-items:center;width:34px;height:34px;border-radius:9px;color:#fff;font-size:13px;background:${page.color}}
.tag{flex-shrink:0;padding:4px 12px;border-radius:999px;background:#f1f5f9;color:#475569;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
main{max-width:880px;margin:0 auto;padding:28px 24px}.card{padding:22px 24px;border:1px solid #e2e8f0;border-radius:14px;background:#fff;margin-bottom:18px}
.row{display:flex;justify-content:space-between;align-items:center;gap:12px}.job{font-weight:600}.count{color:#475569;font-variant-numeric:tabular-nums}
.bar{height:6px;border-radius:9px;background:#ede9fe;margin-top:14px;overflow:hidden}.bar i{display:block;height:100%;width:30%;background:${page.color};border-radius:9px;animation:s 2.4s ease-in-out infinite alternate}
@keyframes s{from{margin-left:0}to{margin-left:70%}}@media (prefers-reduced-motion:reduce){.bar i{animation:none}}
label{display:block;font-weight:600;margin-bottom:8px}textarea{width:100%;min-height:120px;padding:10px 12px;border:1px solid #cbd5e1;border-radius:10px;font:inherit}
.hint{color:#64748b;font-size:13px;margin-top:8px}
.signals{list-style:none;margin:12px 0 0;padding:0}.signals li{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:10px 0;border-top:1px solid #f1f5f9}.signals li:first-child{border-top:0}
.signals a{color:#5b21b6;text-decoration:none;font-weight:500;min-width:0}.signals a:hover{text-decoration:underline}.src{flex-shrink:0;color:#94a3b8;font-size:13px}@media (max-width:640px){.tag{display:none}header{padding:0 16px}main{padding:20px 16px}}
</style></head><body>
<header><div class="brand"><span class="mark">${page.mark}</span><span>${page.title}</span></div><span class="tag">${page.tagline}</span></header>
<main>
<section class="card"><div class="row"><span class="job">${page.job}</span><span class="count">${page.unit} <b id="n">0</b></span></div><div class="bar"><i></i></div>
<p class="hint">This keeps going on your node while you use AutoByteus.</p></section>
${page.links ? signalsCard() : ''}
<section class="card"><label for="t">${page.field}</label><textarea id="t" placeholder="Type something, leave, and come back…"></textarea></section>
</main>
<script>(function(){var s=${started};var n=document.getElementById('n');function tick(){n.textContent=String(Math.max(0,Math.floor((Date.now()-s)/1500)))}tick();setInterval(tick,500);
var q=new URLSearchParams(${JSON.stringify(launchSearch)}||location.search);var id=q.get('autobyteusApplicationId');var launch=q.get('autobyteusIframeLaunchId');if(!id||!launch)return;parent.postMessage({channel:'autobyteus.application.host',contractVersion:'4',eventName:'autobyteus.application.ui.ready',payload:{applicationId:id,iframeLaunchId:launch}},'*');
${page.links ? `document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||!/^https?:/.test(a.href))return;e.preventDefault();parent.postMessage({channel:'autobyteus.application.host',contractVersion:'4',eventName:'autobyteus.application.link.open',payload:{applicationId:id,iframeLaunchId:launch,url:a.href}},'*');});` : ''}})();</script>
</body></html>`
}
