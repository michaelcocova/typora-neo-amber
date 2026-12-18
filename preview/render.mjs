import MarkdownIt from 'markdown-it'
import sub from 'markdown-it-sub'
import sup from 'markdown-it-sup'
import mark from 'markdown-it-mark'
import footnote from 'markdown-it-footnote'
import tasks from 'markdown-it-task-lists'
import math from 'markdown-it-texmath'
import katex from 'katex'
import hljs from 'highlight.js/lib/common'

const md = new MarkdownIt({ linkify: true, html: true })
  .use(sub).use(sup).use(mark).use(footnote).use(tasks)
  .use(math, { engine: katex, delimiters: ['dollars','brackets'], katexOptions: { output: 'mathml' } })

md.renderer.rules.fence = (tokens, idx) => {
  const { info, content } = tokens[idx]
  const lang = info.trim().split(/\s/)[0]
  if (lang === 'math') return '<section><eqn>' + katex.renderToString(content, {
    output: 'mathml', displayMode: true, throwOnError: false,
  }) + '</eqn></section>'
  if (['sequence', 'flow', 'mermaid'].includes(lang)) {
    return `<div class="md-fences-advanced"><div class="md-diagram-panel" data-lang="${lang}">${md.utils.escapeHtml(content)}</div></div>`
  }
  const code = hljs.getLanguage(lang)
    ? hljs.highlight(content.trimEnd(), { language: lang }).value
    : md.utils.escapeHtml(content.trimEnd())
  return `<pre class="md-fences"><code>${code}</code></pre>`
}
export const render = source => md.render(source)
