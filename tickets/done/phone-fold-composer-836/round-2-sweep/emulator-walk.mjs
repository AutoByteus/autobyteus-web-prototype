// phone-fold-composer-836 round 2: the founder's two phone bugs, walked in Android Chrome with its real keyboard (Gboard).
// A review aid kept with the ticket (not a test suite). Every tap is a real touch (adb shell input tap), so Chrome's own
// keyboard, focus and scrolling behave as on a phone; the page is only read (state, positions) through Chrome DevTools.
//   Bug 2: the first tap on the conversation did not fold (the second did).
//   Bug 3: after unfolding, the keyboard came up but the screen above the box was blank (header and conversation gone).
// Setup used (Android 15 emulator, Pixel-size 1080x2400 at 420 dpi = 411x914 CSS px, Chrome 124):
//   emulator -avd <avd> -no-window -no-audio -no-boot-anim -read-only -no-snapshot -gpu swiftshader_indirect
//   adb reverse tcp:3836 tcp:3836            # the reference at http://localhost:3836/mobile inside the phone
//   adb forward tcp:9336 localabstract:chrome_devtools_remote
//   open http://localhost:3836/mobile in Chrome on the phone once, then:
//   PW_FROM=<worktree>/node_modules/.pnpm/playwright-core@1.62.1/node_modules node emulator-walk.mjs <outPrefix> [runName]
// Output: one state line per step on stdout, and a phone screenshot per step (<outPrefix>-NN-<step>.png).
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const require = createRequire(process.env.PW_FROM + '/');
const { chromium } = require('playwright-core');
const [out, runName = 'campaign_lead'] = process.argv.slice(2);
const adb = (...a) => execFileSync('adb', ['-s', 'emulator-5554', ...a]);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.connectOverCDP('http://127.0.0.1:9336');
// One tab only: the taps go to the tab on screen, so the page read must be that tab.
const pages = browser.contexts()[0].pages();
for (const extra of pages.slice(1)) await extra.close();
const page = pages[0];
await page.bringToFront();
const geo = async () => page.evaluate(() => ({ dpr: devicePixelRatio, ih: innerHeight, vvh: visualViewport.height, vvTop: visualViewport.offsetTop }));
let base = null;
/** Where the page starts on the screen, in screen px: one calibration touch, caught and swallowed by the page (it does
    nothing), compared with where the touch was sent. */
const contentTop = async () => {
  if (base === null) {
    await page.evaluate(() => {
      window.__calib = null;
      const swallow = (e) => { e.preventDefault(); e.stopPropagation(); };
      const onStart = (e) => { window.__calib = e.touches[0].clientY; swallow(e); };
      addEventListener('touchstart', onStart, { capture: true, passive: false, once: true });
      for (const t of ['touchend', 'click', 'pointerdown', 'pointerup', 'mousedown', 'mouseup']) addEventListener(t, swallow, { capture: true, passive: false });
      setTimeout(() => { for (const t of ['touchend', 'click', 'pointerdown', 'pointerup', 'mousedown', 'mouseup']) removeEventListener(t, swallow, { capture: true }); }, 1500);
    });
    adb('shell', 'input', 'tap', '540', '1200'); await sleep(700);
    const { clientY, dpr } = await page.evaluate(() => ({ clientY: window.__calib, dpr: devicePixelRatio }));
    base = Math.round(1200 - clientY * dpr);
    await sleep(1000);
  }
  return base;
};
const tapCss = async (x, y) => {
  const g = await geo();
  const top = await contentTop();
  adb('shell', 'input', 'tap', String(Math.round(x * g.dpr)), String(Math.round(top + (y - g.vvTop) * g.dpr)));
  await sleep(900);
};
const tapEl = async (selector) => {
  const r = await page.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; e.scrollIntoView({ block: 'center' }); const b = e.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; }, selector);
  if (!r) throw new Error('no ' + selector);
  await tapCss(r.x, r.y);
};
const plain = () => page.evaluate(() => {
  const acts = 'a,button,input,textarea,summary,label,img,video,[role="button"],[role="link"],[tabindex]:not([tabindex="-1"]),.cursor-pointer';
  const feed = document.querySelector('.conv-feed'); const f = feed.getBoundingClientRect();
  const walker = document.createTreeWalker(feed, NodeFilter.SHOW_TEXT); const pts = [];
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (!n.textContent.trim() || n.parentElement.closest(acts)) continue;
    const range = document.createRange(); range.selectNodeContents(n);
    for (const r of range.getClientRects()) if (r.width > 12 && r.top > f.top + 8 && r.bottom < Math.min(f.bottom, visualViewport.height) - 8) pts.push({ x: r.left + Math.min(r.width / 2, 40), y: r.top + r.height / 2 });
  }
  return pts[Math.floor(pts.length / 2)] ?? null;
});
const state = () => page.evaluate(() => {
  const header = document.querySelector('[data-testid=mobile-run-back]')?.closest('header') ?? document.querySelector('header');
  const mon = document.querySelector('.phone-conversation');
  const box = document.querySelector('[data-testid=agent-event-monitor-composer]');
  return {
    folded: !!document.querySelector('[data-testid=phone-folded-composer]'),
    dot: !!document.querySelector('[data-testid=phone-folded-composer-waiting]'),
    stop: document.querySelector('[data-testid=phone-folded-composer-stop]') ? (document.querySelector('[data-testid=phone-folded-composer-stop]').getAttribute('aria-busy') === 'true' ? 'stopping' : 'shown') : 'none',
    focus: document.activeElement?.tagName,
    vvh: Math.round(visualViewport.height), ih: innerHeight, scrollY: Math.round(scrollY),
    headerTop: header ? Math.round(header.getBoundingClientRect().top) : null,
    monitorScrollTop: mon?.scrollTop, feedTop: Math.round(document.querySelector('.conv-feed')?.getBoundingClientRect().top ?? -1),
    boxTop: box ? Math.round(box.getBoundingClientRect().top) : null,
    scrollers: [...document.querySelectorAll('*')].filter((e) => e.scrollTop > 0 && !e.classList.contains('conv-feed')).map((e) => `${e.tagName}.${[...e.classList].slice(0, 3).join('.')}:${e.scrollTop}`).slice(0, 5),
  };
});
const shot = (name) => { writeFileSync(`${out}-${name}.png`, adb('exec-out', 'screencap', '-p')); };
const log = async (label) => { const s = await state(); console.log(label.padEnd(34), JSON.stringify(s)); return s; };

// Start on the run list.
adb('shell', 'input', 'keyevent', '111'); // Esc: no keyboard
await page.goto('http://localhost:3836/mobile'); await sleep(6000);
if (!(await page.getByTestId('mobile-run-list').count())) { await page.reload(); await sleep(8000); }
console.log("page starts at screen px", await contentTop());
// Find the run row by name, expanding Teams.
for (let i = 0; i < 4; i++) {
  if (await page.locator(`[data-testid=mobile-run-name]:text-is("${runName}")`).count()) break;
  const t = page.locator('[data-testid=mobile-run-toggle][aria-expanded=false]');
  if (!(await t.count())) break;
  await t.first().click(); await sleep(400);
}
await page.evaluate((n) => { const e = [...document.querySelectorAll('[data-testid=mobile-run-name]')].find((x) => x.innerText === n); e.setAttribute('data-emu-target', '1'); }, runName);
await tapEl('[data-emu-target="1"]');
await sleep(2500);
await log('opened'); shot('01-opened');
let p = await plain(); await tapCss(p.x, p.y);
await log('1st tap on conversation'); shot('02-first-tap');
await tapEl('[data-testid=phone-folded-composer-open]'); await sleep(1500);
await log('tap keyboard button'); shot('03-unfolded-keyboard');
// Keyboard put away with Back; the field keeps focus.
adb('shell', 'input', 'keyevent', '4'); await sleep(1500);
await log('Back: keyboard away');
p = await plain(); await tapCss(p.x, p.y);
await log('1st tap after Back'); shot('04-after-back-tap');
// Keyboard up, typed text: the first tap closes it, the second folds.
await tapEl('[data-testid=phone-folded-composer-open]'); await sleep(1500);
adb('shell', 'input', 'text', 'Draft%sfrom%sthe%semulator'); await sleep(800);
await log('typed with keyboard'); shot('05-typed');
p = await plain(); await tapCss(p.x, p.y);
await log('1st tap with keyboard up'); shot('06-first-tap-keyboard');
p = await plain(); await tapCss(p.x, p.y);
await log('2nd tap'); shot('07-second-tap');
// The open box tapped directly (today's path), for comparison.
await tapEl('[data-testid=phone-folded-composer-open]'); await sleep(1200);
adb('shell', 'input', 'keyevent', '4'); await sleep(800);
await page.evaluate(() => document.activeElement?.blur()); await sleep(500);
await tapEl('[data-testid=agent-event-monitor-composer] textarea'); await sleep(1500);
await log('tap the open box (today)'); shot('08-open-box-tapped');
// Stop while folded: clear the draft, send a message, fold, Stop.
await page.evaluate(() => { const t = document.querySelector('[data-testid=agent-event-monitor-composer] textarea'); t.select(); });
adb('shell', 'input', 'keyevent', '67'); await sleep(400);
adb('shell', 'input', 'text', 'Please%sstart'); await sleep(600);
await page.evaluate(() => { const b = [...document.querySelectorAll('[data-testid=agent-event-monitor-composer] button')].find((x) => x.classList.contains('bottom-2') && x.classList.contains('right-2')); b?.setAttribute('data-emu-send', '1'); });
await tapEl('[data-emu-send="1"]'); await sleep(1500);
await log('sent'); shot('09-sent');
for (let i = 0; i < 2 && !(await state()).folded; i++) { p = await plain(); await tapCss(p.x, p.y); }
await log('folded while working'); shot('10-folded-working');
if ((await state()).stop !== 'none') {
  await tapEl('[data-testid=phone-folded-composer-stop]'); await sleep(300);
  await log('tap Stop'); shot('11-stop-tapped');
  await sleep(4000);
  await log('after stopping'); shot('12-stopped');
}
await browser.close();
