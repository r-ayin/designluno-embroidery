/**
 * 亮色系刺绣素材（v2）—— 全部走生图通道，不使用任何 SVG。
 *
 * 关键约束：
 *  - 鲜艳亮色：粉/黄/蓝/薄荷绿 高饱和，底布亮白
 *  - 印花类素材只做「角落装饰」，不平铺 → 彻底杜绝拼接痕迹
 *  - 布纹用一张大图做固定不重复叠加
 */
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const BASE = process.env.IMG_API_BASE || 'https://api.lk666.ai'
const KEY = process.env.IMG_API_KEY
const OUT = path.join(process.cwd(), 'public/img')
const RAW = path.join(process.cwd(), '.img-cache')

if (!KEY) {
  console.error('缺少 IMG_API_KEY')
  process.exit(1)
}

const STYLE =
  'hand embroidery on bright white cotton linen fabric, long-and-short stitch and satin stitch with clearly visible individual thread direction, dark outline running stitches around every shape, thick cotton thread with slight raised relief, macro photograph of a real embroidery piece, soft even daylight, sharp focus on the stitches'
const NEG =
  'Not a flat vector illustration, not a 3D render, not a cartoon, not a mosaic, not pixel art, no text, no letters, no watermark.'
const PALETTE =
  'Vivid bright thread palette: hot coral pink #FF5A7E, sunny yellow #FFB400, electric blue #2B7BFF, fresh mint green #12C9A0, warm orange #C24A1E, deep plum #2B2140.'

const M = [
  /* ---------- 布纹（固定不重复叠加，无拼接） ---------- */
  {
    n: 'fabric',
    f: 'fabric.png',
    s: '1024x1024',
    o: { file: 'fabric.webp', w: 1024, h: 1024 },
    p: `A flat evenly lit close-up of bright white natural cotton linen fabric, fine plain weave, very subtle thread texture, no folds, no wrinkles, no shadows, no pattern, no embroidery, uniform across the whole frame. ${NEG}`,
  },

  /* ---------- 角落印花（不平铺） ---------- */
  {
    n: 'print-floral',
    f: 'print-floral.png',
    s: '1024x1024',
    o: { file: 'print-floral.webp', w: 900, h: 900 },
    p: `A sparse scattered pattern of small vintage watercolour flowers and leaves, coral pink petals, sunny yellow centres, mint green leaves, a few electric blue blossoms, painted on pure white paper, lots of empty white space, soft watercolour bleed, flat top-down scan. ${NEG}`,
  },
  {
    n: 'print-snow',
    f: 'print-snow.png',
    s: '1024x1024',
    o: { file: 'print-snow.webp', w: 900, h: 900 },
    p: `A sparse scattered pattern of small pale blue watercolour snowflakes and tiny ice crystals on pure white paper, lots of empty white space, soft watercolour bleed, flat top-down scan. ${NEG}`,
  },
  {
    n: 'print-botanical',
    f: 'print-botanical.png',
    s: '1024x1024',
    o: { file: 'print-botanical.webp', w: 900, h: 900 },
    p: `A sparse scattered pattern of small mint green watercolour twigs, leaves and a few coral berries on pure white paper, lots of empty white space, soft watercolour bleed, flat top-down scan. ${NEG}`,
  },

  /* ---------- 品牌与图标 ---------- */
  {
    n: 'logo',
    f: 'logo.png',
    s: '1024x512',
    chroma: true,
    o: { file: 'logo.webp', w: 588, h: 128 },
    p: `The word "lunö" hand-embroidered in italic serif lettering, deep plum thread with a sunny yellow dashed running stitch underline beneath it, satin stitch letters with visible thread direction. Isolated on a completely flat solid pure green #00C853 background, no fabric, no shadow, no border. ${NEG}`,
  },
  {
    n: 'icon-star',
    f: 'icon-star.png',
    s: '512x512',
    chroma: true,
    o: { file: 'icon-star.webp', w: 128, h: 128 },
    p: `A single four-pointed sparkle star hand-embroidered in sunny yellow satin stitch with a deep plum running stitch outline, centred and filling most of the frame. Isolated on a completely flat solid pure green #00C853 background. ${NEG}`,
  },
  {
    n: 'icon-star-cream',
    f: 'icon-star-cream.png',
    s: '512x512',
    chroma: true,
    o: { file: 'icon-star-cream.webp', w: 128, h: 128 },
    p: `A single four-pointed sparkle star hand-embroidered in bright white satin stitch with a deep plum running stitch outline, centred and filling most of the frame. Isolated on a completely flat solid pure green #00C853 background. ${NEG}`,
  },
  {
    n: 'icon-eye',
    f: 'icon-eye.png',
    s: '512x512',
    chroma: true,
    o: { file: 'icon-eye.webp', w: 268, h: 168 },
    p: `A single hand-embroidered eye: almond shape filled with bright white satin stitch, a round electric blue iris and a deep plum pupil with a small white highlight, deep plum running stitch outline. Isolated on a completely flat solid pure green #00C853 background. ${NEG}`,
  },
  {
    n: 'icon-stat-1',
    f: 'icon-stat-1.png',
    s: '512x512',
    chroma: true,
    o: { file: 'icon-stat-1.webp', w: 160, h: 160 },
    p: `A hand-embroidered rising arrow chart: a zigzag line going up to the right with an arrowhead, deep plum backstitch thread. Isolated on a completely flat solid pure green #00C853 background. ${NEG}`,
  },
  {
    n: 'icon-stat-2',
    f: 'icon-stat-2.png',
    s: '512x512',
    chroma: true,
    o: { file: 'icon-stat-2.webp', w: 160, h: 160 },
    p: `A hand-embroidered clock face: a circle outline with two hands, sunny yellow satin stitch. Isolated on a completely flat solid pure green #00C853 background. ${NEG}`,
  },
  {
    n: 'icon-stat-3',
    f: 'icon-stat-3.png',
    s: '512x512',
    chroma: true,
    o: { file: 'icon-stat-3.webp', w: 160, h: 160 },
    p: `A hand-embroidered five-pointed star outline, deep plum backstitch thread. Isolated on a completely flat solid pure green #00C853 background. ${NEG}`,
  },

  /* ---------- Advantages 五个刺绣图标 ---------- */
  ...[
    ['adv-1', 'a target with concentric rings and a bullseye, coral pink and deep plum thread'],
    ['adv-2', 'a heart shape, hot coral pink satin stitch with a deep plum outline'],
    ['adv-3', 'two overlapping speech bubbles, electric blue and mint green thread'],
    ['adv-4', 'a magnifying glass, sunny yellow handle and deep plum lens outline'],
    ['adv-5', 'two hands shaking, warm orange and deep plum thread'],
  ].map(([n, what]) => ({
    n: `icon-${n}`,
    f: `icon-${n}.png`,
    s: '512x512',
    chroma: true,
    o: { file: `icon-${n}.webp`, w: 320, h: 320 },
    p: `A single bold hand-embroidered icon: ${what}. Centred, filling most of the frame, thick readable shapes. Isolated on a completely flat solid pure green #00C853 background. ${NEG}`,
  })),

  /* ---------- Process 序号 ---------- */
  ...['01', '02', '03', '04', '05'].map((num) => ({
    n: `num-${num}`,
    f: `num-${num}.png`,
    s: '512x512',
    chroma: true,
    o: { file: `num-${num}.webp`, w: 340, h: 192 },
    p: `The two-digit number "${num}" hand-embroidered in large italic serif numerals, hot coral pink satin stitch with a deep plum running stitch outline. Isolated on a completely flat solid pure green #00C853 background, no fabric, no shadow. ${NEG}`,
  })),

  /* ---------- 页脚装饰带 ---------- */
  {
    n: 'footer-band',
    f: 'footer-band.png',
    s: '1536x512',
    chroma: true,
    o: { file: 'footer-band.webp', w: 1800, h: 400 },
    p: `A wide horizontal hand-embroidered border band: rolling hills stitched in mint green and warm orange thread, with scattered paw prints, small coral and yellow flowers and French knots along the top edge. Isolated on a completely flat solid pure green #00C853 background, no fabric, no shadow. ${NEG}`,
  },

  /* ---------- Hero 宠物与瞳孔 ---------- */
  {
    n: 'cat',
    f: 'cat/cat-raw.png',
    s: '1024x1024',
    chroma: true,
    p: `A hand-embroidered portrait of a white long-haired fluffy cat, head and shoulders, facing the viewer. Its two eyes are plain blank white embroidered ovals with NO pupils and NO irises. A hot coral pink ribbon bow sits on top of its head. It wears a hot coral pink scalloped bib collar with a sunny yellow daisy flower in the centre. ${STYLE}. ${PALETTE} The cat is isolated on a completely flat solid pure green #00C853 background with no texture, no fabric, no shadow, no border. ${NEG}`,
  },
  {
    n: 'pupil',
    f: 'cat/pupil-raw.png',
    s: '1024x1024',
    chroma: true,
    p: `A single hand-embroidered cat iris seen straight on: a round disc of deep plum satin stitch with a black stitched pupil in the centre and two small bright white stitched highlights. ${STYLE}. Isolated on a completely flat solid pure green #00C853 background, perfectly centred in the frame. ${NEG}`,
  },

  /* ---------- 案例封面 ---------- */
  ...[
    ['set', 'an online shop for handmade bags: a canvas tote bag and a small leather pouch, with small embroidered leaves and a price tag'],
    ['midas', 'a bold marketing website: a stitched laptop screen made of colourful blocks, embroidered bar charts, a cursor arrow and small geometric cubes'],
    ['bee', 'an AI production studio: a stitched honeycomb of hexagons in sunny yellow, a small embroidered bee, film-strip frames and play triangles'],
    ['orta', 'a lively creative community space: big colourful rounded blocks with embroidered circles, arcs, event cards and small flowers'],
    ['form', 'modular autonomous homes: three small house modules with pitched roofs in coral, white and plum, embroidered windows and a bold rounded square emblem with a diagonal slash'],
    ['p54', 'an AI marketing company for energy: an embroidered gauge dial with yellow, coral and blue segments, a stitched electricity pylon and stacked data cards'],
  ].map(([k, what]) => ({
    n: `cover-${k}`,
    f: `case-${k}-cover.png`,
    s: '1536x1024',
    o: { file: `case-${k}-cover.webp`, w: 1600, h: 900 },
    p: `An embroidered illustration of ${what}. ${STYLE}. ${PALETTE} ${NEG}`,
  })),

  /* ---------- 评价头像 ---------- */
  ...[
    ['anton', 'a calico cat face: white fur with a sunny yellow patch over one eye and a plum patch over the other, small pink nose, stitched whiskers'],
    ['sveta', 'a white long-haired dog face with floppy ears, a hot coral bow on its head and a coral scalloped bib collar with a tiny yellow daisy'],
    ['danil', 'a red shiba inu dog face: sunny orange fur with white cheeks and muzzle, pointed ears, black nose, happy open mouth with a pink tongue'],
    ['altynai', 'a black shiba inu dog face: deep plum fur with white cheeks and muzzle, pointed ears, black nose, happy open mouth with a pink tongue'],
    ['alexandra', 'a grey tabby cat face with striped fur, mint green stitched eyes, pink nose and stitched whiskers'],
  ].map(([k, what]) => ({
    n: `review-${k}`,
    f: `review-${k}.png`,
    s: '1024x1024',
    o: { file: `review-${k}.webp`, w: 192, h: 192 },
    p: `An embroidered close-up of ${what}. ${STYLE}. ${PALETTE} ${NEG}`,
  })),

  /* ---------- 奖项证书 ---------- */
  ...[0, 1, 2, 3, 4].map((i) => ({
    n: `award-${i}`,
    f: `awards/award-${i}.png`,
    s: '1024x1280',
    o: { file: `awards/${['wdod', 'cssda-ui', 'cssda-ux', 'cssda-inn', 'wd'][i]}.webp`, w: 720, h: 995 },
    p: `An embroidered award certificate: a rosette ribbon in ${
      ['sunny yellow', 'electric blue', 'hot coral pink', 'mint green', 'warm orange'][i]
    } thread with a white centre, two ribbon tails, stitched horizontal lines below it and two small flowers at the bottom corners. ${STYLE}. ${PALETTE} ${NEG}`,
  })),

  /* ---------- About ---------- */
  {
    n: 'about-cover',
    f: 'about-cover.png',
    s: '1536x1024',
    o: { file: 'about-cover.webp', w: 2000, h: 872 },
    p: `A wide panoramic embroidered landscape: rolling hills stitched in mint green and warm orange thread, a row of small embroidered flowers in coral, yellow, blue and mint across the middle, and a few French knots. ${STYLE}. ${PALETTE} ${NEG}`,
  },
  {
    n: 'yana-behind',
    f: 'yana-behind.png',
    s: '1024x1280',
    o: { file: 'yana-behind.webp', w: 306, h: 392 },
    p: `An embroidered portrait of a young woman with warm orange-brown hair, wearing an electric blue top, calm friendly face. ${STYLE}. ${PALETTE} ${NEG}`,
  },
  {
    n: 'luna-avatar',
    f: 'luna-avatar.png',
    s: '1024x1024',
    o: { file: 'luna.webp', w: 240, h: 240 },
    p: `An embroidered close-up of a white long-haired fluffy cat face with a hot coral ribbon bow on top of its head, deep plum stitched eyes with small white highlights, pink nose. ${STYLE}. ${PALETTE} ${NEG}`,
  },

  /* ---------- 博客封面 ---------- */
  ...[
    ['website-first-screen', 'a stitched laptop showing a single bold first screen with a headline block and one button'],
    ['website-looks-like-competitors', 'three almost identical stitched browser windows side by side, one of them standing out in sunny yellow thread'],
    ['how-to-explain-to-a-designer-what-you-want', 'a stitched speech bubble next to a small embroidered pencil and a swatch of fabric samples'],
    ['what-is-a-brand-guideline', 'an embroidered brand guideline book opened, with stitched colour swatches, a logo mark and type specimens'],
    ['logo-vs-brand-identity', 'a single embroidered logo mark on the left and a whole stitched identity system of swatches, icons and patterns on the right'],
    ['brand-identity-package', 'an embroidered flat lay of a brand package: logo card, colour swatches, type card and a small stitched envelope'],
    ['freelancer-vs-design-studio-vs-agency', 'three embroidered figures of different sizes standing side by side on a stitched scale'],
    ['how-long-does-it-take-to-design-a-website', 'an embroidered calendar and a stitched hourglass with a small progress line'],
    ['signs-your-website-is-losing-customers', 'an embroidered browser window with stitched warning triangles and small arrows leaving it'],
    ['can-ai-design-your-logo', 'an embroidered robot arm stitching a logo mark onto fabric'],
    ['how-to-write-a-design-brief', 'an embroidered clipboard document with stitched checklist lines and a small pencil'],
    ['why-your-brand-looks-cheap', 'two embroidered tags side by side, one plain and frayed, one rich with yellow thread and detail'],
  ].map(([slug, what]) => ({
    n: `post-${slug}`,
    f: `blog/${slug}.png`,
    s: '1536x1024',
    o: { file: `blog/${slug}.webp`, w: 1600, h: 1000 },
    p: `An embroidered illustration: ${what}. ${STYLE}. ${PALETTE} ${NEG}`,
  })),
]

import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
const run = promisify(execFile)

/**
 * 走 curl 传输：Node 的 fetch（undici）在本机透明代理下会被重置，
 * curl 能稳定连通同一接口与同一鉴权。
 */
async function generate(item, tries = 8) {
  const body = JSON.stringify({ model: 'tt-image-2.6', prompt: item.p, size: item.s, n: 1 })
  let lastErr
  for (let i = 0; i < tries; i++) {
    try {
      const { stdout } = await run(
        '/usr/bin/curl',
        [
          '-s', '-m', '180',
          '-X', 'POST', `${BASE}/v1/images/generations`,
          '-H', `Authorization: Bearer ${KEY}`,
          '-H', 'Content-Type: application/json',
          '-d', body,
        ],
        { maxBuffer: 1024 * 1024 * 64 },
      )
      const json = JSON.parse(stdout)
      const b64 = json?.data?.[0]?.b64_json
      if (!b64) throw new Error('响应里没有 b64_json')
      return Buffer.from(b64, 'base64')
    } catch (err) {
      lastErr = err
      if (i < tries - 1) await new Promise((r) => setTimeout(r, 5000 * (i + 1)))
    }
  }
  throw lastErr
}

const CHROMA = { r: 0, g: 200, b: 83 }
async function chromaKey(buf) {
  const { data, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const out = Buffer.alloc(data.length)
  for (let i = 0; i < data.length; i += 4) {
    const d = Math.hypot(data[i] - CHROMA.r, data[i + 1] - CHROMA.g, data[i + 2] - CHROMA.b)
    out[i] = data[i]
    out[i + 1] = data[i + 1]
    out[i + 2] = data[i + 2]
    out[i + 3] = d < 90 ? 0 : d < 150 ? Math.round(((d - 90) / 60) * 255) : 255
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer()
}

async function finalize(item, raw) {
  const src = item.chroma ? await chromaKey(raw) : raw
  if (!item.o) {
    const p = path.join(OUT, item.f)
    fs.mkdirSync(path.dirname(p), { recursive: true })
    fs.writeFileSync(p, src)
    return
  }
  const p = path.join(OUT, item.o.file)
  fs.mkdirSync(path.dirname(p), { recursive: true })
  const { w, h } = item.o
  const img = sharp(src)
  if (item.chroma) await img.resize(w, h, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: 92, alphaQuality: 100 }).toFile(p)
  else await img.resize(w, h, { fit: 'cover', position: 'centre' }).webp({ quality: 90 }).toFile(p)
}

const filter = process.argv.slice(2)
const jobs = M.filter((m) => !filter.length || filter.some((f) => m.n.includes(f)))
fs.mkdirSync(RAW, { recursive: true })

let done = 0
const failed = []
async function worker(queue) {
  while (queue.length) {
    const item = queue.shift()
    try {
      const rawPath = path.join(RAW, item.f)
      let raw
      if (fs.existsSync(rawPath) && process.env.REUSE_RAW) raw = fs.readFileSync(rawPath)
      else {
        raw = await generate(item)
        fs.mkdirSync(path.dirname(rawPath), { recursive: true })
        fs.writeFileSync(rawPath, raw)
      }
      await finalize(item, raw)
      done++
      console.log(`  ✓ ${item.n} (${done}/${jobs.length})`)
    } catch (err) {
      failed.push(item.n)
      console.error(`  ✗ ${item.n}: ${err.message}`)
    }
  }
}
const queue = [...jobs]
await Promise.all(Array.from({ length: 4 }, () => worker(queue)))
console.log(`\n完成 ${done}/${jobs.length}`)
if (failed.length) {
  console.log('失败：', failed.join(', '))
  process.exitCode = 1
}
