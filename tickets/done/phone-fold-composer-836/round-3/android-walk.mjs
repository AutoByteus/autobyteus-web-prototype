// phone-fold-composer-836 round 3: the fold in Android Chrome with its real keyboard (a review aid, not a test suite).
// Real touches through adb; the page is only read through Chrome DevTools. One state line per step, one picture per step.
//   emulator -avd <avd> -no-window -no-audio -no-boot-anim -read-only -no-snapshot; adb reverse tcp:3836 tcp:3836;
//   open http://localhost:3836/mobile in Chrome once; adb forward tcp:9336 localabstract:chrome_devtools_remote;
//   PW_FROM=<worktree>/node_modules/.pnpm/playwright-core@1.62.1/node_modules node android-walk.mjs <outDir>
// Shared helpers for the Android emulator walks (real touches through adb, the page only read through DevTools).
import { execFileSync } from 'node:child_process'; import { writeFileSync } from 'node:fs'; import { createRequire } from 'node:module';
const { chromium } = createRequire(process.env.PW_FROM + '/')('playwright-core');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const adb = (...a) => execFileSync('adb', ['-s', 'emulator-5554', ...a]);
const ACTS = 'a,button,input,textarea,select,summary,label,img,video,[role="button"],[role="link"],[tabindex]:not([tabindex="-1"]),.cursor-pointer,[data-user-action-request]';
const connect = async (out) => {
  const browser = await chromium.connectOverCDP('http://127.0.0.1:9336');
  const pages = browser.contexts()[0].pages(); for (const x of pages.slice(1)) await x.close();
  const page = pages[0]; await page.bringToFront(); let base = null; let n = 0;
  const calibrate = async () => {
    await page.evaluate(() => { window.__c = null; const sw = (e) => { e.preventDefault(); e.stopPropagation(); };
      addEventListener('touchstart', (e) => { window.__c = e.touches[0].clientY; sw(e); }, { capture: true, passive: false, once: true });
      const ts = ['touchend', 'click', 'pointerdown', 'pointerup', 'mousedown', 'mouseup']; for (const t of ts) addEventListener(t, sw, { capture: true, passive: false });
      setTimeout(() => { for (const t of ts) removeEventListener(t, sw, { capture: true }); }, 1500); });
    adb('shell', 'input', 'tap', '540', '1200'); await wait(700);
    const c = await page.evaluate(() => ({ y: window.__c, d: devicePixelRatio })); base = Math.round(1200 - c.y * c.d); await wait(1000); };
  const tap = async (x, y) => { const g = await page.evaluate(() => ({ d: devicePixelRatio, t: visualViewport.offsetTop }));
    adb('shell', 'input', 'tap', String(Math.round(x * g.d)), String(Math.round(base + (y - g.t) * g.d))); await wait(1000); };
  const at = (sel, center = false) => page.evaluate(([s, c]) => { const e = document.querySelector(s); if (!e) return null; if (c) e.scrollIntoView({ block: 'center' }); const b = e.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; }, [sel, center]);
  const tapOn = async (sel, center = false) => { const r = await at(sel, center); if (!r) throw new Error('no ' + sel); await tap(r.x, r.y); };
  const plain = () => page.evaluate((acts) => { const feed = document.querySelector('.conv-feed'); const f = feed.getBoundingClientRect(); const pts = []; const w = document.createTreeWalker(feed, NodeFilter.SHOW_TEXT);
    const fold = document.querySelector('[data-testid=phone-folded-composer]')?.getBoundingClientRect();
    for (let n = w.nextNode(); n; n = w.nextNode()) { if (!n.textContent.trim() || n.parentElement.closest(acts)) continue; const r = document.createRange(); r.selectNodeContents(n);
      for (const b of r.getClientRects()) { const x = b.left + Math.min(b.width / 2, 40), y = b.top + b.height / 2; if (b.width < 12 || b.top < f.top + 8 || b.bottom > Math.min(f.bottom, visualViewport.height + visualViewport.offsetTop) - 8) continue; if (fold && y > fold.top && x > fold.left) continue;
        if ([[0,0],[-12,0],[12,0],[0,-12],[0,12]].every(([a, c]) => { const h = document.elementFromPoint(x + a, y + c); return h && feed.contains(h) && !h.closest(acts); })) pts.push({ x, y }); } }
    return pts[Math.floor(pts.length / 2)] ?? null; }, ACTS);
  /** Two taps in the same place, as fast as adb sends them. */
  const tapTwice = async () => { const p = await plain(); const g = await page.evaluate(() => ({ d: devicePixelRatio, t: visualViewport.offsetTop }));
    const at = `${Math.round(p.x * g.d)} ${Math.round(base + (p.y - g.t) * g.d)}`; adb('shell', `input tap ${at}; input tap ${at}`); await wait(1500); };
  const tapPlain = async () => { const p = await plain(); if (!p) { console.log('   (no plain text on screen)'); return false; } await tap(p.x, p.y); return true; };
  const state = () => page.evaluate(() => { const q = (s) => document.querySelector(s); const box = q('[data-testid=agent-event-monitor-composer]'); const fold = q('[data-testid=phone-folded-composer]'); const r = (e) => e ? Math.round(e.getBoundingClientRect().top) : null;
    return { folded: !!fold, buttons: !!fold && fold.offsetHeight > 0, dot: !!q('[data-testid=phone-folded-composer-waiting]'), stop: !!q('[data-testid=phone-folded-composer-stop]'), focus: document.activeElement?.tagName, inBox: !!box?.contains(document.activeElement),
      vv: Math.round(visualViewport.height), vvTop: Math.round(visualViewport.offsetTop), ih: innerHeight, scrollY: Math.round(scrollY), header: r(q('[data-testid=mobile-run-back]')), feed: r(q('.conv-feed')), box: box?.offsetHeight ? r(box) : null, meta: q('meta[name=viewport]').content.includes('resizes-content') }; });
  const shot = (name) => writeFileSync(`${out}/${String(++n).padStart(2, '0')}-${name}.png`, adb('exec-out', 'screencap', '-p'));
  const step = async (label) => { const s = await state(); console.log(label.padEnd(46), JSON.stringify(s)); shot(label.replace(/[^a-z0-9]+/gi, '-').slice(0, 50)); return s; };
  const open = async (row, seed = {}) => { adb('shell', 'input', 'keyevent', '111'); await page.evaluate((s) => { localStorage.clear(); sessionStorage.clear(); for (const [k, v] of Object.entries(s)) v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); }, seed);
    // Navigated from inside the page: an older Chrome does not always report a navigation over DevTools.
    await page.evaluate((url) => { window.__old = true; location.href = url; }, `/mobile?row=${row}&screen=run`).catch(() => {});
    for (let i = 0; i < 120; i++) { await wait(1000); if (await page.evaluate(() => !window.__old && !!document.querySelector('.conv-feed')).catch(() => false)) break; }
    await wait(3500); if (base === null) await calibrate(); };
  const longPress = async () => { const p = await plain(); const g = await page.evaluate(() => ({ d: devicePixelRatio, t: visualViewport.offsetTop })); const X = String(Math.round(p.x * g.d)), Y = String(Math.round(base + (p.y - g.t) * g.d)); adb('shell', 'input', 'swipe', X, Y, X, Y, '900'); };
  const back = async () => { adb('shell', 'input', 'keyevent', '4'); await wait(1500); };
  const type = async (t) => { adb('shell', 'input', 'text', t.replace(/ /g, '%s')); await wait(900); };
  return { longPress, browser, page, base: () => base, tap, tapOn, tapPlain, tapTwice, state, shot, step, open, back, type, at };
};

const e = await connect(process.argv[2]); const B='[data-testid=phone-folded-composer-open]';

await e.open('agent:mx-da-0001', {}); await e.step('opened');
await e.tapPlain(); await e.step('first tap');
await wait(2000); await e.tapPlain(); await wait(1500); await e.step('tap again while folded');
await e.longPress(); await wait(1200); await e.step('long press selects text'); console.log('selected:', await e.page.evaluate(() => getSelection().toString())); await e.tapPlain(); await wait(1200);
await e.tapOn(B); await wait(1500); await e.step('button');
await e.back(); await e.step('back'); await e.tapPlain(); await e.step('tap after back');
await e.tapOn(B); await wait(1200); await e.type('Draft from the phone'); await e.tapPlain(); await e.step('one tap with the keyboard open folds'); await e.tapPlain(); await e.step('second tap changes nothing');
await e.tapOn(B); await wait(1200); await e.tapTwice(); await e.step('two fast taps with the keyboard open');
await e.page.evaluate(()=>{const f=document.querySelector('.conv-feed'); f.scrollTop=f.scrollHeight/3}); await wait(800); await e.step('reading up');
await e.tapOn(B); await wait(1500); await e.step('unfold while reading up');
await e.back(); await e.tapOn('[data-testid=mobile-run-back]'); await wait(2500); console.log('left:', await e.page.evaluate(()=>document.querySelector('meta[name=viewport]').content)); e.shot('list');

const CF='.conv-feed [data-user-action-request] textarea'; const SEND='.conv-feed [data-user-action-request] [data-testid=user-request-send]';
const top=()=>e.page.evaluate(()=>{document.querySelector('.conv-feed').scrollTop=0}).then(()=>wait(600));
const has=(s)=>e.page.evaluate((x)=>!!document.querySelector(x),s);
{
await e.open('agent:mx-rua-thanks',{});
await e.tapOn(CF,true); await wait(1000); await e.type('The boat trip'); await top(); await e.tapPlain(); await e.step('card keyboard: one tap folds');
await e.tapOn(CF,true); await wait(1200); await e.step('folded: typing in card');
await e.back(); await e.step('folded: Back'); await e.tapOn(CF,true); await wait(1200); await e.step('folded: field again');
await e.tapOn(SEND); await wait(600); await e.step('folded: card Send once'); await wait(6000); await e.step('folded: after the answer');
}
{
await e.open('agent:mx-ptm-0001',{}); await e.step('working run'); await e.tapOn('[data-testid=agent-event-monitor-composer] textarea'); await e.type('And tell me when done'); await e.step('draft while working');
await e.tapPlain(); await e.step('folded: working with draft'); await e.tapOn('[data-testid=phone-folded-composer-stop]'); await wait(200); await e.step('folded: Stop'); await wait(5000); await e.step('folded: stopped'); await e.tapOn(B); await wait(1200); await e.step('unfolded: draft still there');
}
{
await e.open('agent:mx-da-0001',{});
const mic=await e.page.evaluate(()=>{const b=[...document.querySelectorAll('[data-testid=agent-event-monitor-composer] button')]; b.forEach((x,i)=>x.setAttribute('data-mic',i)); return b.map(x=>x.getAttribute('aria-label')||x.title)}); console.log(mic);
const i=mic.findIndex(x=>/voice|dictat|record|mic/i.test(x||'')); await e.tapOn(`[data-mic="${i}"]`); await wait(1000); await e.tapPlain(); await e.step('recording: tap on chat');
await e.tapOn(`[data-mic="${i}"]`); await wait(300); await e.tapPlain(); await e.step('transcribing: tap on chat'); await wait(4000); await e.step('text arrived'); await e.tapPlain(); await e.step('tap after dictation'); if(!(await e.state()).folded){await e.tapPlain(); await e.step('next tap');}
}
await e.browser.close();
