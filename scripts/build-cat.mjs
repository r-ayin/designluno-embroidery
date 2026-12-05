/**
 * Hero 御守图层。
 *
 *   omamori.webp   御守本体（含猫、绳结、挂绳、缝线边），透明底，**不挖任何洞**
 *   iris.webp      瞳孔，圆形 + 边缘羽化
 *   manifest.json  两处眼眶的椭圆参数（渲染坐标系）
 *
 * 运行时由 canvas 按眼眶椭圆裁剪绘制瞳孔 → 可见边界严格贴合眼睛弧度。
 */
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const DIR = path.join(process.cwd(), 'public/img/cat')
const CACHE = path.join(process.cwd(), '.img-cache/cat')
const H = 770

/* 源图（1024×1024）里两处眼眶的椭圆 */
const SRC_EYES = [
  { cx: 456, cy: 587.5, rx: 32, ry: 25.5 },
  { cx: 580.5, cy: 587, rx: 31.5, ry: 25 },
]

const CHROMA = { r: 0, g: 200, b: 83 }
const r2 = (v) => Math.round(v * 100) / 100

async function keyGreen(buf) {
  const { data, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const out = Buffer.alloc(data.length)
  for (let i = 0; i < data.length; i += 4) {
    const d = Math.hypot(data[i] - CHROMA.r, data[i + 1] - CHROMA.g, data[i + 2] - CHROMA.b)
    out[i] = data[i]
    out[i + 1] = data[i + 1]
    out[i + 2] = data[i + 2]
    out[i + 3] = d < 95 ? 0 : d < 165 ? Math.round(((d - 95) / 70) * 255) : 255
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer()
}

function bbox(data, w, h) {
  let minX = w, maxX = 0, minY = h, maxY = 0
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (data[4 * (y * w + x) + 3] > 128) {
        if (x < minX) minX = x
        if (x > maxX) maxX = x
        if (y < minY) minY = y
        if (y > maxY) maxY = y
      }
    }
  }
  return { minX, maxX, minY, maxY }
}

async function circleMask(size, feather) {
  const r = size / 2
  const buf = Buffer.alloc(size * size)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const d = Math.hypot(x + 0.5 - r, y + 0.5 - r)
      buf[y * size + x] = d <= r - feather ? 255 : d >= r ? 0 : Math.round(((r - d) / feather) * 255)
    }
  }
  return sharp(buf, { raw: { width: size, height: size, channels: 1 } }).png().toBuffer()
}

async function main() {
  /* ---------- 御守：抠绿 → 裁到内容外框 → 等比缩放到高度 770 ---------- */
  const keyed = await keyGreen(fs.readFileSync(path.join(CACHE, 'omamori-cat.png')))
  const { data, info } = await sharp(keyed).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const bb = bbox(data, info.width, info.height)
  const cw = bb.maxX - bb.minX + 1
  const ch = bb.maxY - bb.minY + 1
  const W = Math.round((H * cw) / ch)

  await sharp(keyed)
    .extract({ left: bb.minX, top: bb.minY, width: cw, height: ch })
    .resize(W, H, { fit: 'fill' })
    .webp({ quality: 94, alphaQuality: 100 })
    .toFile(path.join(DIR, 'omamori.webp'))

  const k = H / ch
  const sockets = SRC_EYES.map((e) => ({
    cx: r2((e.cx - bb.minX) * k),
    cy: r2((e.cy - bb.minY) * k),
    rx: r2(e.rx * k),
    ry: r2(e.ry * k),
  }))
  const IRIS = Math.round(Math.min(sockets[0].ry, sockets[1].ry) * 2 * 0.92)

  /* ---------- 瞳孔：抠绿 → 裁外接正方形 → 缩放 → 圆形羽化 ---------- */
  const ik = await keyGreen(fs.readFileSync(path.join(CACHE, 'iris-raw.png')))
  const im = await sharp(ik).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const ib = bbox(im.data, im.info.width, im.info.height)
  const side = Math.max(ib.maxX - ib.minX + 1, ib.maxY - ib.minY + 1)
  const left = Math.max(0, Math.round((ib.minX + ib.maxX) / 2 - side / 2))
  const top = Math.max(0, Math.round((ib.minY + ib.maxY) / 2 - side / 2))

  const square = await sharp(ik)
    .extract({ left, top, width: Math.min(side, im.info.width - left), height: Math.min(side, im.info.height - top) })
    .resize(IRIS, IRIS, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer()

  await sharp(square)
    .composite([{ input: await circleMask(IRIS, Math.max(2, Math.round(IRIS * 0.08))), blend: 'dest-in' }])
    .webp({ quality: 96, alphaQuality: 100 })
    .toFile(path.join(DIR, 'iris.webp'))

  for (const f of ['eyes.webp', 'base.webp', 'pupil-0.webp', 'pupil-1.webp']) {
    const p = path.join(DIR, f)
    if (fs.existsSync(p)) fs.unlinkSync(p)
  }

  fs.writeFileSync(
    path.join(DIR, 'manifest.json'),
    JSON.stringify({ viewBox: [W, H], iris: IRIS, sockets }, null, 2),
  )
  console.log('omamori layers rebuilt')
  console.log('  viewBox:', W + 'x' + H)
  console.log('  sockets:', JSON.stringify(sockets))
  console.log('  iris:', IRIS)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
