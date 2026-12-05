import { thread, MONO, clamp01, reducedMotion, finePointer } from './theme'

/**
 * 像素/针脚显影系统（对应原站 js/pixfx.js）。
 *  - pxScramble(el, ms)   文字乱码解码
 *  - pxPix(el, dur, delay) 元素上覆盖布面 canvas，逐格「走线」溶解
 *  - .bc / .aw-row hover 时铺满绣线格
 *  - .reveal / .rv / .label / h2.h40 进入视口时触发
 *
 * 覆盖层不再是纯色块：先铺布色，再压一层斜纹与纤维噪点。
 */

const SCRAMBLE = '#%&*+=<>/\\|_~^$@!?01'

declare global {
  interface Window {
    pxScramble?: (el: HTMLElement, ms?: number) => void
    pxPix?: (el: HTMLElement, dur?: number, delay?: number) => void
    DotMorph?: { set: (el: Element, state: string) => void }
  }
}

function makeClothPattern(ctx: CanvasRenderingContext2D, base: string): CanvasPattern | null {
  const c = document.createElement('canvas')
  c.width = 16
  c.height = 16
  const g = c.getContext('2d')!
  g.fillStyle = base
  g.fillRect(0, 0, 16, 16)
  g.strokeStyle = 'rgba(43,34,30,.07)'
  g.lineWidth = 1
  for (let i = -16; i < 32; i += 4) {
    g.beginPath()
    g.moveTo(i, 0)
    g.lineTo(i + 16, 16)
    g.stroke()
  }
  g.strokeStyle = 'rgba(255,255,255,.35)'
  for (let i = -16; i < 32; i += 4) {
    g.beginPath()
    g.moveTo(i + 2, 0)
    g.lineTo(i + 18, 16)
    g.stroke()
  }
  return ctx.createPattern(c, 'repeat')
}

function effectiveBg(el: HTMLElement): string {
  let n: HTMLElement | null = el.parentElement
  while (n && n !== document.documentElement) {
    const bg = getComputedStyle(n).backgroundColor
    if (bg && bg !== 'transparent' && !/rgba\([^)]*,\s*0\)$/.test(bg)) {
      const parts = bg.match(/[\d.]+/g)
      if (!parts || parts.length < 4 || +parts[3] > 0.9) return bg
    }
    n = n.parentElement
  }
  return getComputedStyle(document.body).backgroundColor || thread().cream
}

export function installPixFx(): () => void {
  const doc = document
  const t = thread()
  if (reducedMotion()) return () => {}
  doc.documentElement.classList.add('pxfx')
  const dpr = Math.min(2, window.devicePixelRatio || 1)

  /* ---------- pxScramble ---------- */
  function pxScramble(el: HTMLElement, ms = 380) {
    if ((el as any).__busy) return
    ;(el as any).__busy = 1
    ;(el as any).__sc = 0
    runScramble(el, ms)
    setTimeout(() => {
      ;(el as any).__busy = 0
    }, ms + 60)
  }

  function runScramble(el: HTMLElement, ms: number, delay = 0) {
    if (!el || (el as any).__sc) return
    ;(el as any).__sc = 1
    if (!el.querySelector(':scope > .scr-v')) {
      const text = (el.textContent || '').replace(/\s+/g, ' ').trim()
      const sr = doc.createElement('span')
      sr.className = 'sr'
      sr.textContent = text
      const vis = doc.createElement('span')
      vis.className = 'scr-v'
      vis.setAttribute('aria-hidden', 'true')
      while (el.firstChild) vis.appendChild(el.firstChild)
      el.appendChild(sr)
      el.appendChild(vis)
    }
    const walker = doc.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const v = node.nodeValue || ''
        if (!v.trim()) return NodeFilter.FILTER_REJECT
        const p = node.parentNode as Element | null
        if (p && p.closest && p.closest('.ascii,svg,script,style,.sr')) return NodeFilter.FILTER_REJECT
        return NodeFilter.FILTER_ACCEPT
      },
    })
    const nodes: { n: Text; o: string; t: number[] }[] = []
    let total = 0
    let cur: Node | null
    while ((cur = walker.nextNode())) {
      nodes.push({ n: cur as Text, o: cur.nodeValue || '', t: [] })
      total += (cur.nodeValue || '').length
    }
    if (!total) return
    let idx = 0
    nodes.forEach((entry) => {
      for (let i = 0; i < entry.o.length; i++, idx++) {
        entry.t.push(delay + (idx / total) * ms * 0.55 + Math.random() * ms * 0.45)
      }
    })
    const start = performance.now()
    let last = 0
    const step = (now: number) => {
      const elapsed = now - start
      let settled = true
      if (now - last < 32 && elapsed < delay + ms) {
        requestAnimationFrame(step)
        return
      }
      last = now
      nodes.forEach((entry) => {
        let out = ''
        for (let i = 0; i < entry.o.length; i++) {
          const ch = entry.o[i]
          if (elapsed >= entry.t[i] || ch === ' ' || ch === '\n') out += ch
          else {
            settled = false
            out += SCRAMBLE[(20 * Math.random()) | 0]
          }
        }
        entry.n.nodeValue = out
      })
      if (settled) nodes.forEach((entry) => (entry.n.nodeValue = entry.o))
      else requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }

  /* ---------- pxPix ---------- */
  function pxPix(el: HTMLElement, dur = 520, delay = 0) {
    const rect = el.getBoundingClientRect()
    const color = effectiveBg(el)
    el.classList.add('px-in')
    if (rect.width < 4 || rect.height < 4 || rect.bottom < -200 || rect.top > window.innerHeight + 200) return
    const cv = doc.createElement('canvas')
    const ctx = cv.getContext('2d')!
    const w = rect.width
    const h = rect.height
    const p = w < 500 ? 8 : 10
    const cols = Math.ceil(w / p)
    const rows = Math.ceil(h / p)
    const threshold = new Float32Array(cols * rows)
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) threshold[r * cols + c] = (r / rows) * 0.42 + 0.58 * Math.random()
    cv.width = Math.ceil(w * dpr)
    cv.height = Math.ceil(h * dpr)
    cv.className = 'px-cv'
    cv.style.cssText = `left:${rect.left + window.scrollX}px;top:${rect.top + window.scrollY}px;width:${w}px;height:${h}px`
    doc.body.appendChild(cv)
    ctx.scale(dpr, dpr)
    const pattern = makeClothPattern(ctx, color)
    ctx.fillStyle = pattern || color
    ctx.fillRect(0, 0, w, h)
    const start = performance.now() + delay
    const step = (now: number) => {
      let k = (now - start) / dur
      if (k < 0) {
        requestAnimationFrame(step)
        return
      }
      if (k >= 1) {
        cv.remove()
        return
      }
      k = 1.1 * (1 - Math.pow(1 - k, 2.2)) - 0.02
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = pattern || color
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const th = threshold[r * cols + c]
          if (th > k) {
            ctx.fillStyle = pattern || color
            ctx.fillRect(c * p, r * p, p, p)
          } else if (th > k - 0.08) {
            ctx.fillStyle = (c + r) % 3 ? t.coral : t.gold
            ctx.globalAlpha = 0.4
            ctx.fillRect(c * p + 1, r * p + 1, p - 2, p - 2)
            ctx.globalAlpha = 1
          }
        }
      }
      requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }

  window.pxScramble = pxScramble
  window.pxPix = pxPix

  /* ---------- hover 铺线（.bc / .aw-row） ---------- */
  const cleanups: (() => void)[] = []
  if (finePointer()) {
    Array.from(doc.querySelectorAll<HTMLElement>('.bc,.aw-row')).forEach((row) => {
      row.classList.add('px')
      let cv: HTMLCanvasElement | null = null
      let ctx: CanvasRenderingContext2D | null = null
      let w = 0
      let h = 0
      let cols = 0
      let rows = 0
      let th: Float32Array
      let fill = 0
      let dir = 0
      let raf = 0
      let last = 0
      const m = 10

      const measure = () => {
        w = row.offsetWidth
        h = row.offsetHeight
        cv!.width = Math.ceil(w * dpr)
        cv!.height = Math.ceil(h * dpr)
        cols = Math.ceil(w / m)
        rows = Math.ceil(h / m)
        th = new Float32Array(cols * rows)
        for (let r = 0; r < rows; r++)
          for (let c = 0; c < cols; c++) th[r * cols + c] = (r / rows) * 0.45 + 0.55 * Math.random()
      }
      const paint = () => {
        if (!ctx) return
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.clearRect(0, 0, w, h)
        if (fill <= 0) return
        if (fill >= 1) {
          ctx.fillStyle = t.coral
          ctx.fillRect(0, 0, w, h)
          return
        }
        const edge = 1.12 * fill
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const v = th[r * cols + c]
            if (v < edge - 0.12) {
              ctx.fillStyle = t.coral
              ctx.fillRect(c * m, r * m, m, m)
            } else if (v < edge) {
              ctx.fillStyle = t.gold
              ctx.globalAlpha = 0.45
              ctx.fillRect(c * m + 2, r * m + 2, 6, 6)
              ctx.globalAlpha = 1
            }
          }
        }
      }
      const tick = (now: number) => {
        const dt = Math.min(50, now - (last || now))
        last = now
        fill += (dir ? 1 : -1) * dt / (dir ? 380 : 300)
        fill = Math.max(0, Math.min(1, fill))
        paint()
        if ((dir && fill < 1) || (!dir && fill > 0)) raf = requestAnimationFrame(tick)
        else {
          raf = 0
          last = 0
        }
      }
      const set = (on: number) => {
        if (!cv) {
          cv = doc.createElement('canvas')
          ctx = cv.getContext('2d')
          cv.className = 'px-hv'
          cv.setAttribute('aria-hidden', 'true')
          row.insertBefore(cv, row.firstChild)
        }
        dir = on
        if (on && fill === 0) measure()
        if (!raf) raf = requestAnimationFrame(tick)
      }
      row.addEventListener('mouseenter', () => set(1))
      row.addEventListener('mouseleave', () => set(0))
      const onRz = () => {
        if (cv && fill > 0) {
          measure()
          paint()
        }
      }
      window.addEventListener('resize', onRz)
      cleanups.push(() => window.removeEventListener('resize', onRz))
    })
  }

  /* ---------- 进入视口触发 ---------- */
  const TEXTY = /^(H1|H2|H3|P|BLOCKQUOTE|SPAN)$/

  function boot() {
    const hero = doc.querySelector('.hero')
    if (hero) {
      const h1 = hero.querySelector('h1')
      if (h1) (h1 as any).__px = 1
      Array.from(hero.querySelectorAll('.hero-sub')).forEach((e) => ((e as any).__px = 1))
      Array.from(hero.querySelectorAll('.hero-art,.hero-btns .btn')).forEach((e, i) => {
        ;(e as any).__px = 1
        pxPix(e as HTMLElement, 600, 100 + 100 * i)
      })
    }
    let targets = Array.from(
      doc.querySelectorAll<HTMLElement>('.reveal,.rv,.label,h2.h40'),
    ).filter((e) => !e.closest('.hero') && !e.closest('.cx-title'))
    targets = targets.filter((e) => {
      const p = e.parentElement && e.parentElement.closest('.reveal,.rv')
      return !(p && !TEXTY.test(p.tagName))
    })
    if (!('IntersectionObserver' in window)) {
      targets.forEach((e) => e.classList.add('px-in'))
      return
    }
    let timer = 0
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          io.unobserve(entry.target)
          const el = entry.target as HTMLElement
          if ((el as any).__px) return
          ;(el as any).__px = 1
          const r = el.getBoundingClientRect()
          if (r.top < 0.55 * window.innerHeight || r.bottom < 0) {
            el.classList.add('px-in')
          } else if (TEXTY.test(el.tagName)) {
            el.classList.add('px-in')
            runScramble(el, 450)
          } else {
            pxPix(el, 400, 0)
            Array.from(el.querySelectorAll<HTMLElement>('.label,h2:not(.sr),h3.h40')).forEach((c, i) =>
              runScramble(c, 450, 40 + 50 * i),
            )
          }
        })
      },
      { rootMargin: '0px 0px 12% 0px' },
    )
    targets.forEach((e) => io.observe(e))
    const onScroll = () => {
      clearTimeout(timer)
      timer = window.setTimeout(() => {
        targets.forEach((e) => {
          if (!(e as any).__px && e.getBoundingClientRect().top < window.innerHeight) {
            ;(e as any).__px = 1
            io.unobserve(e)
            e.classList.add('px-in')
          }
        })
      }, 90)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    cleanups.push(() => window.removeEventListener('scroll', onScroll))
  }

  const html = doc.documentElement
  if (html.classList.contains('pre-lock')) {
    const mo = new MutationObserver(() => {
      if (!html.classList.contains('pre-lock')) {
        mo.disconnect()
        setTimeout(boot, 150)
      }
    })
    mo.observe(html, { attributes: true, attributeFilter: ['class'] })
  } else {
    boot()
  }

  return () => cleanups.forEach((fn) => fn())
}

export { clamp01, MONO }
