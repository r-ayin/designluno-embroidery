/**
 * 批量生成全站刺绣素材（模型：tt-image-2.6）。
 *
 * 密钥只从环境变量读取：IMG_API_KEY / IMG_API_BASE
 * 用法：
 *   IMG_API_KEY=... node scripts/gen-images.mjs            # 全部
 *   IMG_API_KEY=... node scripts/gen-images.mjs cat cover  # 只生成名字匹配的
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

/* ---------------- 统一风格前缀/后缀 ---------------- */
const STYLE = [
  'hand embroidery on natural cotton linen fabric',
  'long-and-short stitch and satin stitch with clearly visible individual thread direction',
  'dark brown outline running stitches around every shape',
  'thick cotton thread with slight raised relief and soft shadows between stitches',
  'warm cream linen background with subtle woven texture',
  'macro photograph of a real embroidery piece, soft even daylight, sharp focus on the stitches',
].join(', ')

const NEG = 'Not a flat vector illustration, not a 3D render, not a cartoon, no text, no letters, no watermark.'

const PALETTE =
  'Thread palette: deep charcoal brown #2B221E, chestnut #6E4730, golden yellow #E59518, coral pink #E58496, royal blue #1E6FD1, sage blue-green #739896.'

/* ---------------- 素材清单 ---------------- */
const MANIFEST = [
  /* ---- Hero 宠物（需要透明底，生成在纯绿幕上再抠图） ---- */
  {
    name: 'cat',
    file: 'cat/cat-raw.png',
    size: '1024x1024',
    chroma: true,
    prompt: `A hand-embroidered portrait of a white long-haired fluffy cat, head and shoulders, facing the viewer. Its two eyes are plain blank cream-white embroidered ovals with NO pupils and NO irises. A small coral pink ribbon bow sits on top of its head. It wears a coral pink scalloped bib collar with a tiny golden daisy flower in the centre. ${STYLE}. ${PALETTE} The cat is isolated on a completely flat solid pure green #00C853 background with no texture, no fabric, no shadow, no border. ${NEG}`,
  },

  /* ---- Hero 瞳孔（透明底，绿幕抠图） ---- */
  {
    name: 'pupil',
    file: 'cat/pupil-raw.png',
    size: '1024x1024',
    chroma: true,
    prompt: `A single hand-embroidered cat iris seen straight on: a round disc of deep charcoal brown satin stitch with a black stitched pupil in the centre and two small cream-white stitched highlights. ${STYLE}. Isolated on a completely flat solid pure green #00C853 background with no texture, no shadow, no border, perfectly centred in the frame. ${NEG}`,
  },

  /* ---- 案例封面 ---- */
  {
    name: 'cover-set',
    file: 'case-set-cover.png',
    size: '1536x1024',
    out: { file: 'case-set-cover.webp', w: 1600, h: 900 },
    prompt: `An embroidered illustration of an online shop for handmade bags: a canvas tote bag and a small leather pouch stitched in satin stitch, surrounded by small embroidered leaves, a tiny price tag and a stitched button shape. ${STYLE}. ${PALETTE} ${NEG}`,
  },
  {
    name: 'cover-midas',
    file: 'case-midas-cover.png',
    size: '1536x1024',
    out: { file: 'case-midas-cover.webp', w: 1600, h: 900 },
    prompt: `An embroidered illustration of a bold marketing website: a stitched laptop screen made of colourful blocks, embroidered bar charts, a stitched cursor arrow and small embroidered geometric cubes in golden yellow, royal blue and coral thread. Oat twill fabric background. ${STYLE}. ${PALETTE} ${NEG}`,
  },
  {
    name: 'cover-bee',
    file: 'case-bee-cover.png',
    size: '1536x1024',
    out: { file: 'case-bee-cover.webp', w: 1600, h: 900 },
    prompt: `An embroidered illustration of an AI production studio: a stitched honeycomb of hexagons in golden thread, a small embroidered bee, and stitched film-strip frames and play triangles. Deep indigo denim fabric background with cream and gold thread. ${STYLE}. ${PALETTE} ${NEG}`,
  },
  {
    name: 'cover-orta',
    file: 'case-orta-cover.png',
    size: '1536x1024',
    out: { file: 'case-orta-cover.webp', w: 1600, h: 900 },
    prompt: `An embroidered illustration of a lively creative community space: big colourful rounded blocks in golden yellow, royal blue, coral pink and sage, with embroidered circles, arcs, event cards and small flowers. ${STYLE}. ${PALETTE} ${NEG}`,
  },
  {
    name: 'cover-form',
    file: 'case-form-cover.png',
    size: '1536x1024',
    out: { file: 'case-form-cover.webp', w: 1600, h: 900 },
    prompt: `An embroidered illustration of modular autonomous homes: three small house modules with pitched roofs in coral, cream and charcoal, with embroidered windows, a measuring line and a bold rounded square emblem with a diagonal slash. ${STYLE}. ${PALETTE} ${NEG}`,
  },
  {
    name: 'cover-p54',
    file: 'case-p54-cover.png',
    size: '1536x1024',
    out: { file: 'case-p54-cover.webp', w: 1600, h: 900 },
    prompt: `An embroidered illustration of an AI marketing company for energy: an embroidered gauge dial with golden, coral and blue segments, a stitched electricity pylon, and stacked data cards in sage, gold and blue. ${STYLE}. ${PALETTE} ${NEG}`,
  },

  /* ---- 评价头像（宠物脸） ---- */
  {
    name: 'review-anton',
    file: 'review-anton.png',
    size: '1024x1024',
    out: { file: 'review-anton.webp', w: 192, h: 192 },
    prompt: `An embroidered close-up of a calico cat face: cream fur with a golden patch over one eye and a charcoal patch over the other, small pink nose, stitched whiskers. ${STYLE}. ${PALETTE} ${NEG}`,
  },
  {
    name: 'review-sveta',
    file: 'review-sveta.png',
    size: '1024x1024',
    out: { file: 'review-sveta.webp', w: 192, h: 192 },
    prompt: `An embroidered close-up of a white long-haired dog face with floppy ears, a pink bow on its head and a pink scalloped bib collar with a tiny golden daisy. ${STYLE}. ${PALETTE} ${NEG}`,
  },
  {
    name: 'review-danil',
    file: 'review-danil.png',
    size: '1024x1024',
    out: { file: 'review-danil.webp', w: 192, h: 192 },
    prompt: `An embroidered close-up of a red shiba inu dog face: golden orange fur with cream cheeks and muzzle, pointed ears, black nose, happy open mouth with a pink tongue. ${STYLE}. ${PALETTE} ${NEG}`,
  },
  {
    name: 'review-altynai',
    file: 'review-altynai.png',
    size: '1024x1024',
    out: { file: 'review-altynai.webp', w: 192, h: 192 },
    prompt: `An embroidered close-up of a black shiba inu dog face: charcoal black fur with cream cheeks and muzzle, pointed ears, black nose, happy open mouth with a pink tongue. ${STYLE}. ${PALETTE} ${NEG}`,
  },
  {
    name: 'review-alexandra',
    file: 'review-alexandra.png',
    size: '1024x1024',
    out: { file: 'review-alexandra.webp', w: 192, h: 192 },
    prompt: `An embroidered close-up of a grey tabby cat face with striped fur, green stitched eyes, pink nose and stitched whiskers. ${STYLE}. ${PALETTE} ${NEG}`,
  },

  /* ---- 奖项证书 ---- */
  ...[0, 1, 2, 3, 4].map((i) => ({
    name: `award-${i}`,
    file: `awards/award-${i}.png`,
    size: '1024x1280',
    out: { file: `awards/${['wdod','cssda-ui','cssda-ux','cssda-inn','wd'][i]}.webp`, w: 720, h: 995 },
    prompt: `An embroidered award certificate: a rosette ribbon in ${
      ['golden yellow', 'royal blue', 'coral pink', 'sage green', 'chestnut brown'][i]
    } thread with a cream centre, two ribbon tails, stitched horizontal text lines below it, and two small embroidered flowers at the bottom corners. ${STYLE}. ${PALETTE} ${NEG}`,
  })),

  /* ---- About ---- */
  {
    name: 'about-cover',
    file: 'about-cover.png',
    size: '1536x1024',
    out: { file: 'about-cover.webp', w: 2000, h: 872 },
    prompt: `A wide panoramic embroidered landscape: rolling hills stitched in sage and chestnut thread, with a row of small embroidered flowers in coral, gold, blue and sage across the middle, and a few French knots. Pale ice-white cotton fabric background. ${STYLE}. ${PALETTE} ${NEG}`,
  },
  {
    name: 'yana-behind',
    file: 'yana-behind.png',
    size: '1024x1280',
    out: { file: 'yana-behind.webp', w: 306, h: 392 },
    prompt: `An embroidered portrait of a young woman with chestnut brown hair, wearing a royal blue top, calm friendly face, stitched in long-and-short stitch. ${STYLE}. ${PALETTE} ${NEG}`,
  },
  {
    name: 'luna-avatar',
    file: 'luna-avatar.png',
    size: '1024x1024',
    out: { file: 'luna.webp', w: 240, h: 240 },
    prompt: `An embroidered close-up of a white long-haired fluffy cat face with a coral pink ribbon bow on top of its head, black stitched eyes with small white highlights, pink nose. Coral pink fabric background. ${STYLE}. ${PALETTE} ${NEG}`,
  },

  /* ---- 博客封面 ---- */
  ...[
    ['website-first-screen', 'a stitched laptop showing a single bold first screen with a headline block and one button'],
    ['website-looks-like-competitors', 'three almost identical stitched browser windows side by side, one of them standing out in gold thread'],
    ['how-to-explain-to-a-designer-what-you-want', 'a stitched speech bubble next to a small embroidered pencil and a swatch of fabric samples'],
    ['what-is-a-brand-guideline', 'an embroidered brand guideline book opened, with stitched colour swatches, a logo mark and type specimens'],
    ['logo-vs-brand-identity', 'a single embroidered logo mark on the left and a whole stitched identity system of swatches, icons and patterns on the right'],
    ['brand-identity-package', 'an embroidered flat lay of a brand package: logo card, colour swatches, type card and a small stitched envelope'],
    ['freelancer-vs-design-studio-vs-agency', 'three embroidered figures of different sizes standing side by side on a stitched scale'],
    ['how-long-does-it-take-to-design-a-website', 'an embroidered calendar and a stitched hourglass with a small progress line'],
    ['signs-your-website-is-losing-customers', 'an embroidered browser window with stitched warning triangles and small arrows leaving it'],
    ['can-ai-design-your-logo', 'an embroidered robot arm stitching a logo mark onto fabric'],
    ['how-to-write-a-design-brief', 'an embroidered clipboard document with stitched checklist lines and a small pencil'],
    ['why-your-brand-looks-cheap', 'two embroidered tags side by side, one plain and frayed, one rich with gold thread and detail'],
  ].map(([slug, what]) => ({
    name: `post-${slug}`,
    file: `blog/${slug}.png`,
    size: '1536x1024',
    out: { file: `blog/${slug}.webp`, w: 1600, h: 1000 },
    prompt: `An embroidered illustration: ${what}. ${STYLE}. ${PALETTE} ${NEG}`,
  })),
]

/* ---------------- API ---------------- */
async function generate(item, tries = 6) {
  let lastErr
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(`${BASE}/v1/images/generations`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'tt-image-2.6', prompt: item.prompt, size: item.size, n: 1 }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status} ${(await res.text()).slice(0, 160)}`)
      const json = await res.json()
      const b64 = json?.data?.[0]?.b64_json
      if (!b64) throw new Error('响应里没有 b64_json')
      return Buffer.from(b64, 'base64')
    } catch (err) {
      lastErr = err
      if (i < tries - 1) {
        const wait = 4000 * (i + 1)
        console.log(`    … ${item.name} 第 ${i + 1} 次失败（${err.message}），${wait}ms 后重试`)
        await new Promise((r) => setTimeout(r, wait))
      }
    }
  }
  throw lastErr
}

/* ---------------- 后处理 ---------------- */
const CHROMA = { r: 0, g: 200, b: 83 }

async function chromaKey(buf) {
  const { data, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const out = Buffer.alloc(data.length)
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    const d = Math.hypot(r - CHROMA.r, g - CHROMA.g, b - CHROMA.b)
    let a = 255
    if (d < 90) a = 0
    else if (d < 150) a = Math.round(((d - 90) / 60) * 255)
    out[i] = r
    out[i + 1] = g
    out[i + 2] = b
    out[i + 3] = a
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer()
}

async function finalize(item, raw) {
  const src = item.chroma ? await chromaKey(raw) : raw
  const target = item.out
  if (!target) {
    fs.mkdirSync(path.dirname(path.join(OUT, item.file)), { recursive: true })
    fs.writeFileSync(path.join(OUT, item.file), src)
    return
  }
  const { w, h } = target
  fs.mkdirSync(path.dirname(path.join(OUT, target.file)), { recursive: true })
  let img = sharp(src)
  if (item.chroma) {
    img = img.resize(w, h, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  } else {
    img = img.resize(w, h, { fit: 'cover', position: 'centre' })
  }
  await img.webp({ quality: 88 }).toFile(path.join(OUT, target.file))
}

/* ---------------- 执行 ---------------- */
const filter = process.argv.slice(2)
const jobs = MANIFEST.filter((m) => !filter.length || filter.some((f) => m.name.includes(f)))

fs.mkdirSync(RAW, { recursive: true })
const CONCURRENCY = 4
let done = 0
let failed = []

async function worker(queue) {
  while (queue.length) {
    const item = queue.shift()
    try {
      const rawPath = path.join(RAW, item.file)
      let raw
      if (fs.existsSync(rawPath) && process.env.REUSE_RAW) {
        raw = fs.readFileSync(rawPath)
      } else {
        raw = await generate(item)
        fs.mkdirSync(path.dirname(rawPath), { recursive: true })
        fs.writeFileSync(rawPath, raw)
      }
      await finalize(item, raw)
      done++
      console.log(`  ✓ ${item.name} (${done}/${jobs.length})`)
    } catch (err) {
      failed.push(item.name)
      console.error(`  ✗ ${item.name}: ${err.message}`)
    }
  }
}

const queue = [...jobs]
await Promise.all(Array.from({ length: CONCURRENCY }, () => worker(queue)))
console.log(`\n完成 ${done}/${jobs.length}`)
if (failed.length) {
  console.log('失败：', failed.join(', '))
  process.exitCode = 1
}
