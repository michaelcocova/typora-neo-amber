import { readFileSync, watch } from 'node:fs'
import { createServer } from 'node:http'
import { render } from './render.mjs'
import { rolldown } from 'rolldown'
import { build } from 'tsdown'

const read = path => readFileSync(path, 'utf8')
const flow = await rolldown({ input: 'node_modules/flowchart.js/index.js', platform: 'browser' })
const { output } = await flow.generate({ format: 'iife', name: 'Flowchart' })
await flow.close()
const assets = new Map([
  ['/flow.js', ['text/javascript', output[0].code]],
  ['/mermaid.js', ['text/javascript', read('node_modules/mermaid/dist/mermaid.min.js')]],
  ['/preview.png', ['image/png', readFileSync('docs/preview.png')]],
  ['/neo-amber/700.woff2', ['font/woff2', readFileSync('node_modules/@fontsource/baloo-2/files/baloo-2-latin-700-normal.woff2')]],
])
const clients = new Set()
const notify = event => clients.forEach(res => res.write(`data: ${event}\n\n`))
async function compile() {
  await build()
  return read('dist/neo-amber.css')
}
let css = await compile()
let queue = Promise.resolve()
let timer
watch('src', () => {
  clearTimeout(timer)
  timer = setTimeout(() => {
    queue = queue.then(async () => {
      css = await compile()
      notify('css')
    }).catch(console.error)
  }, 80)
})
watch('docs', (_, name) => { if (name?.endsWith('.md')) notify('reload') })
watch('preview', (_, name) => { if (name === 'index.html') notify('reload') })

const server = createServer((req, res) => {
  res.setHeader('Cache-Control', 'no-store')
  const path = req.url.split('?')[0]
  if (assets.has(path)) {
    const [type, data] = assets.get(path)
    res.setHeader('Content-Type', type)
    res.end(data)
  } else if (path === '/events') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream' })
    res.write(': connected\n\n')
    clients.add(res)
    res.once('close', () => clients.delete(res))
  } else if (path === '/theme.css') {
    res.setHeader('Content-Type', 'text/css')
    res.end(css)
  } else if (path === '/' || path === '/extensions') {
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    const sample = render(read(path === '/' ? 'docs/Amber.md' : 'docs/Extensions.md'))
    res.end(read('preview/index.html').replace('<!-- sample -->', () => sample))
  } else {
    res.writeHead(404).end()
  }
})
server.listen(Number(process.env.PORT || 5173), '127.0.0.1', () => {
  console.log(`Neo Amber → http://127.0.0.1:${server.address().port}/`)
})
