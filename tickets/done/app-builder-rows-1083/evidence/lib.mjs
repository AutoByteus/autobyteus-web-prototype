import { createRequire } from 'node:module'
import { readdirSync, existsSync } from 'node:fs'
const require = createRequire('/Users/normy/autobyteus_org/autobyteus-web-design-worktrees/app-builder-rows-1083/package.json')
const { chromium } = require('playwright-core')
const base = process.env.HOME + '/Library/Caches/ms-playwright'
const dir = readdirSync(base).filter((d) => /^chromium-\d+$/.test(d)).sort().at(-1)
const exe = ['chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing', 'chrome-mac/Chromium.app/Contents/MacOS/Chromium'].map((p) => `${base}/${dir}/${p}`).find(existsSync)
export const URL0 = process.env.BASE || 'http://127.0.0.1:3083'
export const open = async (path, size = '1512x862', seed = {}) => {
  const [width, height] = size.split('x').map(Number)
  const browser = await chromium.launch({ executablePath: exe, args: ['--use-mock-keychain', '--password-store=basic'] })
  const ctx = await browser.newContext({ viewport: { width, height } })
  await ctx.addInitScript((s) => { if (!localStorage.getItem('__seeded')) { localStorage.setItem('__seeded', '1'); for (const k in s) localStorage.setItem(k, s[k]) } }, seed)
  const page = await ctx.newPage()
  page.on('pageerror', (e) => console.log('PAGEERROR', String(e).slice(0, 300)))
  page.on('console', (m) => { if (/Vue warn/.test(m.text())) console.log('CONSOLE', m.text().slice(0, 200)) })
  await page.goto(URL0 + path, { waitUntil: 'load' })
  return { browser, page }
}
/** Starts recording the rows under `root` in every painted frame for `ms`; `go` (in the page) is the click. */
export const record = (page, root, target, ms = 450) => page.evaluate(async ({ root, target, ms }) => {
  const box = document.querySelector(root)
  const frames = []
  const snap = () => [...box.querySelectorAll('li > div.group, [role=treeitem]')].filter((e) => e.getClientRects().length).map((e) => {
    const r = e.getBoundingClientRect()
    return { n: (e.querySelector('.truncate')?.textContent || '').trim().slice(0, 28), line: Boolean(e.querySelector('[data-test=workspace-task-worker-task-summary]')), y: +r.top.toFixed(1), h: +r.height.toFixed(1), o: +getComputedStyle(e).opacity, moving: getComputedStyle(e).transform !== 'none' }
  })
  const el = typeof target === 'string' ? document.querySelector(target) : [...document.querySelectorAll(target.sel)][target.nth]
  const before = snap()
  const t0 = performance.now()
  el.click()
  await new Promise((done) => { const f = () => { const t = performance.now() - t0; frames.push({ t: Math.round(t), rows: snap() }); t < ms ? requestAnimationFrame(f) : done() }; requestAnimationFrame(f) })
  return { before, frames }
}, { root, target, ms })
/** Largest distance of every row from its final place, and the frames in which something was not there yet. */
export const judge = ({ frames }) => {
  const end = frames.at(-1).rows
  let worst = 0, off = 0, moving = 0
  for (const f of frames) {
    let bad = f.rows.length !== end.length
    f.rows.forEach((r, i) => { const d = end[i] ? Math.abs(r.y - end[i].y) : 0; if (d > worst) worst = d; if (d > .5 || r.line !== end[i]?.line) bad = true; if (r.moving) moving++ })
    if (bad) off++
  }
  return { frames: frames.length, framesNotFinal: off, largestDistancePx: +worst.toFixed(1), rowsWithTransform: moving }
}
