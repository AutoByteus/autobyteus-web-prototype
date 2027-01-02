import { writeFileSync } from 'node:fs'
import { open, record, judge } from './lib.mjs'
const label = process.argv[2]; const all = {}
const run = async (name, page, root, target, ms) => { const r = await record(page, root, target, ms); all[name] = { summary: judge(r), ...r }; console.log(name.padEnd(46), JSON.stringify(all[name].summary)); await page.waitForTimeout(700) }
const A = '[data-test=app-builder-work-rows]', B = '[data-test=builder-work-rows]'
{
  const { browser, page } = await open('/app-builder'); await page.waitForSelector(A + ' [data-test=app-builder-work-arrow]'); await page.waitForTimeout(4000)
  await run('App Builder: unfold by arrow, first time', page, A, A + ' [data-test=app-builder-work-arrow]')
  const team = A + ' [role=tree] [data-test=workspace-team-transient-disclosure]'
  await run('App Builder: unfold the team', page, A, team)
  await run('App Builder: fold the team', page, A, team)
  await run('App Builder: unfold the team again', page, A, team)
  await run('App Builder: fold by arrow', page, A, A + ' [data-test=app-builder-work-arrow]')
  await run('App Builder: unfold by arrow, members shown', page, A, A + ' [data-test=app-builder-work-arrow]')
  await browser.close()
}
{
  const { browser, page } = await open('/app-builder'); const row = A + ' [data-test=app-builder-work-row][data-work=a-reading]'; await page.waitForSelector(row); await page.waitForTimeout(4000)
  for (const n of ['opens and unfolds', 'of the open one: folds', 'of the open one: unfolds']) await run('App Builder: click on the row, ' + n, page, A, row)
  await browser.close()
}
{
  const { browser, page } = await open('/agent-builder'); await page.waitForSelector(B + ' [data-test=builder-work-arrow]'); await page.waitForTimeout(4000)
  for (const n of ['unfold by arrow, first time', 'fold by arrow', 'unfold by arrow, again']) await run('Agent Builder: ' + n, page, B, B + ' [data-test=builder-work-arrow]')
  await browser.close()
}
writeFileSync(`${label}.json`, JSON.stringify(all))
