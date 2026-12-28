/**
 * evaluations-927 (design): the files the simulated builder writes. NOT product UI: an agent's own pages, opened as the app
 * opens any file. How they look is the builder's choice and can change with its package.
 */
import MarkdownIt from 'markdown-it'

const markdown = new MarkdownIt({ linkify: false })
const plain = (text) => markdown.utils.escapeHtml(text)

const page = (language, title, body) => `<!doctype html>
<html lang="${language === 'zh' ? 'zh-CN' : 'en'}"><head><meta charset="utf-8"><title>${plain(title)}</title><style>
body{margin:0;padding:24px;font:15px/1.6 system-ui,sans-serif;color:#1f2937;background:#fff}
h1{margin:0 0 24px;font-size:22px;line-height:1.3}
article{margin:0 0 32px;padding-top:20px;border-top:1px solid #e5e7eb}
.task{margin:0;font-size:13px;color:#6b7280}
h2{margin:2px 0 14px;font-size:16px;line-height:1.45}
.outputs{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:28px}
section{min-width:0;overflow-wrap:anywhere}
section>h3{margin:0 0 8px;font-size:13px;color:#4b5563}
section h1{font-size:18px;margin:0 0 8px}section h2{font-size:15px;margin:14px 0 4px}
section p,section ul,section ol{margin:0 0 10px}section ul,section ol{padding-left:20px}
table{border-collapse:collapse;font-size:14px}th,td{padding:5px 8px 5px 0;border-bottom:1px solid #e5e7eb;text-align:left;vertical-align:top}
a{color:#1d4ed8}
.found{max-width:680px}.found>p{margin:-14px 0 28px;color:#4b5563}.found h2{margin:28px 0 8px}.found ul,.found ol{margin:0;padding-left:22px}.found li{margin:0 0 8px}.found li p{margin:0}.found li .task{margin-top:1px}
</style></head><body><h1>${plain(title)}</h1>
${body}
</body></html>`

/** What it found in the earlier chats: what he corrected, where it struggled and what worked in the end, each with the chats; then what it would change. */
export const foundPage = ({ words, language, name, found }) => {
  const seen = (entry) => `<p class="task">${plain(words.seen(entry.seen))}</p>`
  const list = (items) => `<ul>${items.map((item) => (typeof item === 'string' ? `<li>${plain(item)}</li>` : `<li>${plain(item.what)}${item.worked ? `<p>${plain(words.worked(item.worked))}</p>` : ''}${seen(item)}</li>`)).join('')}</ul>`
  return page(language, words.titleFound(name), `<div class="found"><p>${plain(found.from)}</p>
<h2>${plain(words.feedback)}</h2>${list(found.feedback)}
<h2>${plain(words.struggled)}</h2>${list(found.struggled)}
<h2>${plain(words.change)}</h2>${list(found.change)}</div>`)
}

/** What it wrote for each task; for two versions old and new beside each other, below each other where it is narrow. */
export const resultPage = ({ words, language, name, test, content }) => {
  const labels = test.names ?? { before: words.old, now: words.now }
  const output = (text, label) => `<section>${label ? `<h3>${plain(label)}</h3>` : ''}${markdown.render(text)}</section>`
  const title = test.compare ? words.title(name) : words.titleOne(name)
  const tasks = content.runs.map((run, index) => `<article><p class="task">${plain(`${words.task} ${index + 1}`)}</p><h2>${plain(run.request)}</h2>
<div class="outputs">${test.compare ? output(run.before, labels.before) + output(run.output, labels.now) : output(run.output)}</div></article>`).join('\n')
  return page(language, title, tasks)
}

/** The definition of an agent or team it created. */
export const agentFile = ({ name, description, members }) => `---\nname: ${name}\ndescription: ${description}\n---\n\n# ${name}\n\n${description}\n${members?.length ? `\n${members.map((member) => `- ${member}`).join('\n')}\n` : ''}`
