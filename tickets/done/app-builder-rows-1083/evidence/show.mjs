import { readFileSync } from 'node:fs'
const all = JSON.parse(readFileSync(process.argv[2])); const re = new RegExp(process.argv[3])
for (const [k, v] of Object.entries(all)) if (re.test(k)) { console.log('##', k); let last = ''; for (const f of [{ t: 'before', rows: v.before }, ...v.frames]) { const s = f.rows.map((r) => `${r.n}${r.line ? '+Task' : ''}@${r.y}/${r.h}${r.o < 1 ? ' o' + r.o.toFixed(2) : ''}${r.moving ? ' T' : ''}`).join(' | '); if (s !== last) console.log(String(f.t).padStart(6), s); last = s } }
