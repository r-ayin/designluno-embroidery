/**
 * 印花贴图校对 —— 去掉模型生成的纸纹网格，把底色归一到纯白。
 *
 * 印花只作为角落装饰使用（不平铺），所以不需要做无缝；
 * 但模型给的「纸面」带有可见的网格与轻微偏色，叠在页面上会变成脏底。
 * 这里按背景众数做色阶：接近背景的像素一律推成纯白，只保留花纹本身。
 */
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const DIR = path.join(process.cwd(), 'public/img')
const PRINTS = ['print-floral.webp', 'print-snow.webp', 'print-botanical.webp']
const THRESH = 14 // 距背景 ≤14 视为纸面

async function refine(file) {
  const p = path.join(DIR, file)
  const { data, info } = await sharp(p).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const ch = info.channels
  const n = info.width * info.height

  /* 背景众数：取最亮的一档 */
  const hist = new Uint32Array(256)
  for (let i = 0; i < n; i++) {
    const l = Math.round((data[i * ch] * 0.299 + data[i * ch + 1] * 0.587 + data[i * ch + 2] * 0.114))
    hist[Math.min(255, l)]++
  }
  let bg = 255
  for (let v = 255; v > 200; v--) {
    if (hist[v] > n * 0.02) {
      bg = v
      break
    }
  }

  const out = Buffer.alloc(data.length)
  let cleared = 0
  for (let i = 0; i < n; i++) {
    const r = data[i * ch]
    const g = data[i * ch + 1]
    const b = data[i * ch + 2]
    const l = r * 0.299 + g * 0.587 + b * 0.114
    const d = bg - l
    if (d <= THRESH) {
      out[i * ch] = out[i * ch + 1] = out[i * ch + 2] = 255
      cleared++
    } else {
      /* 保留花纹，但把靠近背景的过渡带拉开，避免半透明脏边 */
      const k = Math.min(1, (d - THRESH) / 26)
      out[i * ch] = Math.round(255 - (255 - r) * (0.35 + 0.65 * k))
      out[i * ch + 1] = Math.round(255 - (255 - g) * (0.35 + 0.65 * k))
      out[i * ch + 2] = Math.round(255 - (255 - b) * (0.35 + 0.65 * k))
    }
  }

  await sharp(out, { raw: { width: info.width, height: info.height, channels: ch } })
    .webp({ quality: 92 })
    .toFile(p)

  console.log(
    `${file}  背景亮度 ${bg}  推白 ${((cleared / n) * 100).toFixed(1)}%`,
  )
}

for (const f of PRINTS) {
  if (!fs.existsSync(path.join(DIR, f))) {
    console.log('跳过（不存在）：', f)
    continue
  }
  await refine(f)
}
