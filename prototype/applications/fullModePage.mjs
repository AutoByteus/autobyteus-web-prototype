// application-full-mode-exit-732 (design): the synthetic application page shown in full mode. Invented content.
//
// Like a real application (the founder's screenshot of his app), the page has its own header row at the top, so the review
// shows that the AutoByteus bar sits above it and never covers it. Its "job" counts from the moment the application's
// backend started (`startedAt`, from the design's running state), so the count keeps going while the user is away and
// after Reload page, as a backend job does. The text box is page-only state: it survives leaving only because the page
// is kept alive (DEC-002), and is empty after Reload page, Stop or a window reload.
//
// The page announces itself to the host with the SDK's ready envelope, as the baseline's page does.

const PAGES = {
  'sample-app': { title: 'Atlas Notebook', mark: 'AN', color: '#0f766e', tagline: 'Notes stay on this node', job: 'Summarising notebook pages…', unit: 'Summarised:', field: 'New note' },
  'tide-planner': { title: 'Tide Planner', mark: 'TP', color: '#0369a1', tagline: 'Plans stay on this node', job: 'Planning the week…', unit: 'Planned:', field: 'Plan note' },
  'signal-desk': { title: 'Signal Desk', mark: 'SD', color: '#7c3aed', tagline: 'Runs on your node · nothing is posted', job: 'Sorting incoming signals…', unit: 'Sorted:', field: 'Reply draft' },
}

export function fullModePageHtml(applicationId, launchSearch = '', startedAt = null) {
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
.hint{color:#64748b;font-size:13px;margin-top:8px}@media (max-width:640px){.tag{display:none}header{padding:0 16px}main{padding:20px 16px}}
</style></head><body>
<header><div class="brand"><span class="mark">${page.mark}</span><span>${page.title}</span></div><span class="tag">${page.tagline}</span></header>
<main>
<section class="card"><div class="row"><span class="job">${page.job}</span><span class="count">${page.unit} <b id="n">0</b></span></div><div class="bar"><i></i></div>
<p class="hint">This keeps going on your node while you use AutoByteus.</p></section>
<section class="card"><label for="t">${page.field}</label><textarea id="t" placeholder="Type something, leave, and come back…"></textarea></section>
</main>
<script>(function(){var s=${started};var n=document.getElementById('n');function tick(){n.textContent=String(Math.max(0,Math.floor((Date.now()-s)/1500)))}tick();setInterval(tick,500);
var q=new URLSearchParams(${JSON.stringify(launchSearch)}||location.search);var id=q.get('autobyteusApplicationId');var launch=q.get('autobyteusIframeLaunchId');if(!id||!launch)return;parent.postMessage({channel:'autobyteus.application.host',contractVersion:'4',eventName:'autobyteus.application.ui.ready',payload:{applicationId:id,iframeLaunchId:launch}},'*');})();</script>
</body></html>`
}
