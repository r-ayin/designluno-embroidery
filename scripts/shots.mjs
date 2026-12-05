import { spawn } from 'node:child_process'
import { writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const OUT = process.argv[2] || 'shots'
const URL = process.argv[3] || 'http://127.0.0.1:5173/'
const W = Number(process.argv[4] || 1440)
const H = Number(process.argv[5] || 900)
const TAG = process.argv[6] || 'pc'

mkdirSync(OUT, { recursive: true })

const PORT = 9950 + Math.floor(Math.random() * 40)
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', `--remote-debugging-port=${PORT}`, '--no-first-run', '--hide-scrollbars',
  `--window-size=${W},${H}`, `--user-data-dir=/tmp/cdp-s-${PORT}`, 'about:blank',
], { stdio: 'ignore' })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

let wsUrl
for (let i = 0; i < 60; i++) {
  try {
    const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()
    const p = l.find((t) => t.type === 'page')
    if (p) { wsUrl = p.webSocketDebuggerUrl; break }
  } catch {}
  await sleep(250)
}
const ws = new WebSocket(wsUrl)
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej })
let id = 0
const pend = new Map()
const errors = []
ws.onmessage = (e) => {
  const m = JSON.parse(e.data)
  if (m.id && pend.has(m.id)) { const { resolve } = pend.get(m.id); pend.delete(m.id); resolve(m.result) }
  if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails?.exception?.description || 'exception')
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push(m.params.args.map((a) => a.value || a.description).join(' '))
}
const send = (method, params = {}) => {
  const mid = ++id
  ws.send(JSON.stringify({ id: mid, method, params }))
  return new Promise((r) => { pend.set(mid, { resolve: r }); setTimeout(() => pend.has(mid) && (pend.delete(mid), r({})), 30000) })
}
const ev = async (expression) => {
  const r = await send('Runtime.evaluate', { returnByValue: true, expression, awaitPromise: true })
  return r.result?.value
}

await send('Page.enable'); await send('Runtime.enable')
await send('Page.addScriptToEvaluateOnNewDocument', {
  source: `try{localStorage.setItem('luno_consent',JSON.stringify({necessary:1,preferences:0,analytics:0,marketing:0}))}catch(e){}`,
})
await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false })
await send('Page.navigate', { url: URL })
await sleep(4200)

// full scroll pass so every scroll-driven reveal has fired
await ev(`(async()=>{const H=document.body.scrollHeight;for(let y=0;y<H;y+=500){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,110))}window.scrollTo(0,0);await new Promise(r=>setTimeout(r,900))})()`)
await sleep(900)

const total = await ev('document.documentElement.scrollHeight')
const step = Math.round(H * 0.9)
const n = Math.ceil(total / step)
console.log(JSON.stringify({ total, step, n }))

for (let i = 0; i < n; i++) {
  const y = Math.min(i * step, total - H)
  await ev(`window.scrollTo(0,${y})`)
  await sleep(1100)
  const shot = await send('Page.captureScreenshot', { format: 'png' })
  if (!shot.data) { console.log('no data at', i); continue }
  const name = `${TAG}-${String(i).padStart(2, '0')}.png`
  writeFileSync(join(OUT, name), Buffer.from(shot.data, 'base64'))
  console.log(name, 'y=' + y)
}
console.log('errors:', JSON.stringify(errors.slice(0, 12)))
ws.close(); chrome.kill()
