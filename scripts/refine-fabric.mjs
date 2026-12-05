/**
 * 布纹贴图后处理 —— 让纹理「精细到完全看不出来」。
 *
 * 模型生成的布纹在 cover 放大后会变成可见的粗网格，且带有光照不均的色块。
 * 这里做四件事：
 *   1. 高通滤波：减去大半径模糊版，去掉低频色块，只留纱线级细节
 *   2. 压低对比：细节幅度压到 ±6/255，肉眼不可辨
 *   3. 归一化到纯白底：不改变页面底色
 *   4. 做成可无缝平铺：与自身偏移 50% 的副本交叉混合，边缘完全连续
 * 产出 512×512，按 1:1 平铺显示（不放大），因此没有任何可见纹理或接缝。
 */
import path from 'node:path'
import sharp from 'sharp'

const SRC = path.join(process.cwd(), '.img-cache/fabric.png')
const OUT = path.join(process.cwd(), 'public/img/fabric.webp')
const SIZE = 512
const AMPLITUDE = 6 // 细节幅度（0-255）

async function main() {
  const base = await sharp(SRC).removeAlpha().greyscale().resize(SIZE, SIZE, { fit: 'cover' }).raw().toBuffer()

  /* 1. 高通：原图 - 大半径模糊 */
  const blurred = await sharp(base, { raw: { width: SIZE, height: SIZE, channels: 1 } })
    .blur(18)
    .toColourspace('b-w')
    .raw()
    .toBuffer({ resolveWithObject: true })
  const blur = blurred.data
  const bc = blurred.info.channels

  const hp = new Int16Array(SIZE * SIZE) // 负值不能存进 Buffer
  let min = Infinity
  let max = -Infinity
  for (let i = 0; i < hp.length; i++) {
    const v = base[i] - blur[i * bc]
    hp[i] = v
    if (v < min) min = v
    if (v > max) max = v
  }
  const span = Math.max(1, max - min)

  /* 2+3. 归一化并压到 ±AMPLITUDE，白底 */
  const norm = Buffer.alloc(SIZE * SIZE)
  for (let i = 0; i < norm.length; i++) {
    const t = (hp[i] - min) / span // 0..1
    norm[i] = Math.round(255 - (1 - t) * AMPLITUDE * 2)
  }

  /* 4. 可无缝平铺：与偏移 50% 的副本做交叉混合 */
  const out = Buffer.alloc(SIZE * SIZE)
  const H = SIZE / 2
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      // 到最近边缘的距离（0 在边缘，1 在中心）
      const dx = Math.min(x, SIZE - 1 - x) / H
      const dy = Math.min(y, SIZE - 1 - y) / H
      const w = Math.min(1, Math.min(dx, dy)) // 边缘权重 0 → 中心 1
      const a = norm[y * SIZE + x]
      const b = norm[((y + H) % SIZE) * SIZE + ((x + H) % SIZE)]
      out[y * SIZE + x] = Math.round(a * w + b * (1 - w))
    }
  }

  await sharp(out, { raw: { width: SIZE, height: SIZE, channels: 1 } })
    .toColourspace('srgb')
    .webp({ quality: 96, effort: 6 })
    .toFile(OUT)

  /* 自检：接缝处与中心的亮度差必须极小 */
  let seamDiff = 0
  let centerDiff = 0
  for (let i = 0; i < SIZE; i++) {
    seamDiff = Math.max(seamDiff, Math.abs(out[i] - out[(SIZE - 1) * SIZE + i]))
    centerDiff = Math.max(centerDiff, Math.abs(out[H * SIZE + i] - out[(H + 1) * SIZE + i]))
  }
  let lo = 255
  let hi = 0
  for (let i = 0; i < out.length; i++) {
    if (out[i] < lo) lo = out[i]
    if (out[i] > hi) hi = out[i]
  }
  console.log('fabric.webp', SIZE + 'x' + SIZE)
  console.log('  亮度范围', lo, '-', hi, '（幅度', hi - lo, '/255）')
  console.log('  上下接缝最大差', seamDiff, ' 中心相邻行最大差', centerDiff)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
