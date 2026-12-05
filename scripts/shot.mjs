/**
 * 零依赖 CDP 截图器：启动系统 Chrome（headless），按指定视口截首屏与整页。
 * 用法：node scripts/shot.mjs <url> <outDir> [width] [height]
 */
import { spawn } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const CHROME = process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const url = process.argv[2] || 'http://127.0.0.1:5173/'
const outDir = process.argv[3] || 'shots'
const W = +(process.argv[4] || 1440)
const H = +(process.argv[5] || 900)
const PORT = 9333 + Math.floor(Math.random() * 400)

mkdirSync(outDir, { recursive: true })

const chrome = spawn(
  CHROME,
  [
    '--headless=new',
    `--remote-debugging-port=${PORT}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    `--window-size=${W},${H}`,
    '--user-data-dir=' + join(process.env.TMPDIR || '/tmp', 'cdp-shot-' + PORT),
    'about:blank',
  ],
  { stdio: 'ignore' },
)

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function getWs() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`)
      const list = await res.json()
      const page = list.find((t) => t.type === 'page')
      if (page) return page.webSocketDebuggerUrl
    } catch {
      /* 还没起来 */
    }
    await sleep(250)
  }
  throw new Error('Chrome 未能启动')
}

let id = 0
const pending = new Map()
let ws

function send(method, params = {}) {
  const mid = ++id
  ws.send(JSON.stringify({ id: mid, method, params }))
  return new Promise((resolve, reject) => {
    pending.set(mid, { resolve, reject })
    setTimeout(() => pending.has(mid) && (pending.delete(mid), reject(new Error('timeout ' + method))), 60000)
  })
}

try {
  ws = new WebSocket(await getWs())
  await new Promise((res, rej) => {
    ws.onopen = res
    ws.onerror = rej
  })
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data)
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id)
      pending.delete(msg.id)
      msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result)
    }
  }

  await send('Page.enable')
  await send('Runtime.enable')
  await send('Emulation.setDeviceMetricsOverride', {
    width: W,
    height: H,
    deviceScaleFactor: 2,
    mobile: false,
  })

  await send('Page.navigate', { url })
  // 等页面与字体、图片都稳定
  for (let i = 0; i < 80; i++) {
    const r = await send('Runtime.evaluate', {
      expression: `document.readyState === 'complete' && !document.getElementById('pre') && Array.from(document.images).every(i => i.complete)`,
      returnByValue: true,
    })
    if (r.result.value) break
    await sleep(250)
  }
  await sleep(1200)

  /* 先完整滚一遍，触发所有滚动驱动的揭示动效，再回到顶部截图 */
  const H0 = await send('Runtime.evaluate', { expression: 'document.documentElement.scrollHeight', returnByValue: true })
  const total = H0.result.value
  for (let y = 0; y <= total; y += 600) {
    await send('Runtime.evaluate', { expression: `window.scrollTo(0, ${y})` })
    await sleep(120)
  }
  await sleep(900)
  await send('Runtime.evaluate', { expression: 'window.scrollTo(0, 0)' })
  await sleep(1200)

  const metrics = await send('Page.getLayoutMetrics')
  const fullH = Math.ceil(metrics.cssContentSize.height)

  /* 首屏 */
  const fold = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: W, height: H, scale: 1 } })
  writeFileSync(join(outDir, `fold-${W}x${H}.png`), Buffer.from(fold.data, 'base64'))

  /* 整页 */
  const full = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: true,
    clip: { x: 0, y: 0, width: W, height: fullH, scale: 1 },
  })
  writeFileSync(join(outDir, `full-${W}x${H}.png`), Buffer.from(full.data, 'base64'))

  console.log(JSON.stringify({ ok: true, url, viewport: [W, H], pageHeight: fullH, out: outDir }))
} catch (err) {
  console.error('FAILED', err.message)
  process.exitCode = 1
} finally {
  try { ws?.close() } catch {}
  chrome.kill()
}
