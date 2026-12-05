import { MONO, reducedMotion } from './theme'

/**
 * ASCII 字符画：评论卡与创始人引语里的引号。
 * 与原站一致：把引号形状采样成字符格，每格一个随机符号，
 * 指针靠近时把字符推开，再由弹簧拉回原位；静止时降到约 10fps。
 */

const SYMBOLS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+-/<>=?'
const COLS = 160
const ROWS = 52

type Item = {
  char: string
  x: number
  y: number
  ox: number
  oy: number
  vx: number
  vy: number
  fs: number
}

const rand = () => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]

/** 把 "66" 造型的引号画进 COLS×ROWS 的位图，返回 '@' 与空格组成的字符画 */
function art(closing: boolean): string[] {
  const cv = document.createElement('canvas')
  cv.width = COLS
  cv.height = ROWS
  const g = cv.getContext('2d')
  if (!g) return []

  g.fillStyle = '#000'
  if (closing) {
    g.translate(COLS, 0)
    g.scale(-1, 1)
  }

  const markW = COLS * 0.48
  const gap = COLS * 0.02
  const startX = COLS * 0.01
  const rx = markW * 0.36
  const ry = ROWS * 0.34
  const cy = ROWS * 0.34

  for (let i = 0; i < 2; i++) {
    const x = startX + i * (markW + gap)
    const cx = x + markW * 0.56

    g.beginPath()
    g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2)
    g.fill()

    g.beginPath()
    g.moveTo(cx + rx * 0.5, cy + ry * 0.85)
    g.bezierCurveTo(cx + rx * 0.2, cy + ry * 2.1, x + markW * 0.35, ROWS * 0.92, x, ROWS)
    g.bezierCurveTo(x + markW * 0.25, ROWS * 0.7, cx - rx * 1.15, cy + ry * 1.4, cx - rx * 0.95, cy + ry * 0.1)
    g.closePath()
    g.fill()
  }

  const d = g.getImageData(0, 0, COLS, ROWS).data
  const rows: string[] = []
  for (let r2 = 0; r2 < ROWS; r2++) {
    let line = ''
    for (let c = 0; c < COLS; c++) line += d[(r2 * COLS + c) * 4 + 3] > 110 ? '@' : ' '
    rows.push(line)
  }
  return rows
}

function mount(el: HTMLElement, still: boolean): () => void {
  const bits = art(el.dataset.q === 'close')
  const maxCols = bits.reduce((n, r) => Math.max(n, r.length), 0)
  if (!bits.length || !maxCols) return () => {}

  const cv = document.createElement('canvas')
  cv.setAttribute('aria-hidden', 'true')
  el.textContent = ''
  el.appendChild(cv)
  const ctx = cv.getContext('2d')
  if (!ctx) return () => {}

  let width = 0
  let height = 0
  const items: Item[] = []
  const mouse = { x: -9999, y: -9999, radius: 40 }
  let visible = true
  let frame = 0
  let busy = 2
  let raf = 0

  const init = () => {
    const dpr = Math.min(2, (window.devicePixelRatio || 1) * 1.5)
    width = el.clientWidth
    height = el.clientHeight
    if (width < 2 || height < 2) return

    cv.width = Math.round(width * dpr)
    cv.height = Math.round(height * dpr)
    cv.style.width = width + 'px'
    cv.style.height = height + 'px'
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.textBaseline = 'alphabetic'
    ctx.imageSmoothingEnabled = false

    items.length = 0
    const fs0 = Math.min((width / maxCols) * 1.7, (height / bits.length) * 1.1)
    const K = Math.max(1, Math.round(8 / fs0))
    const cols2 = Math.ceil(maxCols / K)
    const rows2 = Math.ceil(bits.length / K)
    const fontSize = Math.min((width / cols2) * 1.7, (height / rows2) * 1.1)
    const stepX = fontSize * 0.58
    const stepY = fontSize * 0.95
    const offX = (width - cols2 * stepX) / 2
    const offY = (height - rows2 * stepY) / 2

    for (let r = 0; r < bits.length; r += K) {
      for (let c = 0; c < bits[r].length; c += K) {
        if (bits[r][c] === ' ') continue
        const x = offX + (c / K) * stepX
        const y = offY + (r / K) * stepY
        items.push({ char: rand(), x, y, ox: x, oy: y, vx: 0, vy: 0, fs: fontSize })
      }
    }
  }

  const draw = () => {
    ctx.clearRect(0, 0, width, height)
    ctx.fillStyle = getComputedStyle(el).color
    let font = 0
    let moving = false
    for (const it of items) {
      const dx = mouse.x - it.x
      const dy = mouse.y - it.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < mouse.radius) {
        const a = Math.atan2(dy, dx)
        const f = (mouse.radius - dist) / mouse.radius
        it.vx -= Math.cos(a) * f * 2
        it.vy -= Math.sin(a) * f * 2
      }
      it.vx += (it.ox - it.x) * 0.14
      it.vy += (it.oy - it.y) * 0.14
      it.vx *= 0.8
      it.vy *= 0.8
      it.x += it.vx
      it.y += it.vy
      if (it.vx > 0.02 || it.vx < -0.02 || it.vy > 0.02 || it.vy < -0.02) moving = true
      if (font !== it.fs) {
        font = it.fs
        ctx.font = `500 ${it.fs}px ${MONO}`
      }
      ctx.fillText(it.char, it.x, it.y)
    }
    busy = moving ? 2 : busy - 1
  }

  const loop = () => {
    raf = requestAnimationFrame(loop)
    if (!visible || document.hidden) return
    frame++
    if (mouse.x < -9000 && busy <= 0 && frame % 6) return
    draw()
  }

  const local = (e: MouseEvent) => {
    const r = cv.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }
  const onMove = (e: MouseEvent) => {
    const p = local(e)
    mouse.x = p.x
    mouse.y = p.y
  }
  const onLeave = () => {
    mouse.x = -9999
    mouse.y = -9999
  }
  const onDown = (e: MouseEvent) => {
    const p = local(e)
    const R = 50
    busy = 2
    for (const it of items) {
      const dx = p.x - it.x
      const dy = p.y - it.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < R) {
        const a = Math.atan2(dy, dx)
        const f = (R - dist) / R
        it.vx -= Math.cos(a) * f * 3
        it.vy -= Math.sin(a) * f * 3
      }
    }
  }

  cv.addEventListener('mousemove', onMove)
  cv.addEventListener('mouseleave', onLeave)
  cv.addEventListener('mousedown', onDown)

  const ro = new ResizeObserver(() => {
    init()
    busy = 2
  })
  ro.observe(el)

  let io: IntersectionObserver | null = null
  try {
    io = new IntersectionObserver((e) => {
      visible = e[0].isIntersecting
    })
    io.observe(cv)
  } catch {
    /* 无 IntersectionObserver 时保持常驻 */
  }

  init()
  draw()
  if (!still) raf = requestAnimationFrame(loop)

  return () => {
    cancelAnimationFrame(raf)
    ro.disconnect()
    io?.disconnect()
    cv.removeEventListener('mousemove', onMove)
    cv.removeEventListener('mouseleave', onLeave)
    cv.removeEventListener('mousedown', onDown)
  }
}

export function installAscii(): () => void {
  const els = Array.from(document.querySelectorAll<HTMLElement>('.ascii'))
  if (!els.length) return () => {}

  const still = reducedMotion()
  const offs: (() => void)[] = []
  let cancelled = false

  const start = () => {
    if (cancelled) return
    for (const el of els) offs.push(mount(el, still))
  }

  /* 字符画依赖衬线体轮廓，字体就绪后再采样 */
  if (document.fonts?.ready) document.fonts.ready.then(start)
  else start()

  return () => {
    cancelled = true
    offs.forEach((fn) => fn())
  }
}
