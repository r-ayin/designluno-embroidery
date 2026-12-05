import { thread, MONO, clamp01, reducedMotion } from './theme'

/**
 * 案例页 / 博客页专用动效（对应原站 app.min.js 的 [casefx] [case] [zoom] [readbar] 模块）：
 *  - h1.cx-title 逐字入场
 *  - .cx-cover ASCII 显影 + 滚动视差 --cs
 *  - .cx-pg 逐列像素显影
 *  - .cx-num b 数字滚动
 *  - .rv 进入视口加 .in
 *  - .cx-ba before/after 滑块
 *  - .p-fig 图片点击放大
 *  - article.p-body 阅读进度条
 */
export function installPageFx(): () => void {
  const doc = document
  const t = thread()
  const reduced = reducedMotion()
  const cleanups: (() => void)[] = []
  const dpr = Math.min(2, window.devicePixelRatio || 1)

  /* ---------- .rv ---------- */
  const rvs = Array.from(doc.querySelectorAll<HTMLElement>('.rv'))
  if (reduced || !('IntersectionObserver' in window)) {
    rvs.forEach((e) => e.classList.add('in'))
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    rvs.forEach((e) => io.observe(e))
    cleanups.push(() => io.disconnect())
  }

  /* ---------- cx-title 逐字 ---------- */
  const title = doc.querySelector<HTMLElement>('.cx-title')
  if (title && !reduced) {
    const text = title.textContent || ''
    title.setAttribute('aria-label', text)
    title.textContent = ''
    text.split('').forEach((ch, i) => {
      const span = doc.createElement('span')
      span.className = 'ch'
      span.setAttribute('aria-hidden', 'true')
      span.style.setProperty('--d', String(i))
      span.textContent = ch === ' ' ? '\u00a0' : ch
      title.appendChild(span)
    })
    requestAnimationFrame(() => requestAnimationFrame(() => title.classList.add('in')))
  }

  /* ---------- cx-cover ASCII 显影 + 视差 ---------- */
  const cover = doc.querySelector<HTMLElement>('.cx-cover')
  const coverImg = cover?.querySelector<HTMLImageElement>('img')
  if (cover && coverImg && !reduced) {
    const cv = doc.createElement('canvas')
    const ctx = cv.getContext('2d')!
    const RAMP = ' .:-=+*#%@'

    const draw = (size: number) => {
      const w = cover.clientWidth
      const h = cover.clientHeight
      if (!w || !h) return false
      cv.width = Math.round(w * dpr)
      cv.height = Math.round(h * dpr)
      const nw = coverImg.naturalWidth
      const nh = coverImg.naturalHeight
      const k = Math.max(w / nw, h / nh)
      const dw = nw * k
      const dh = nh * k
      const dx = (w - dw) / 2
      const dy = (h - dh) / 2
      const step = size <= 5 ? size : 1.3 * size
      const cols = Math.ceil(w / step)
      const rows = Math.ceil(h / (1.5 * step))
      const probe = doc.createElement('canvas')
      probe.width = cols
      probe.height = rows
      const pctx = probe.getContext('2d', { willReadFrequently: true })!
      pctx.drawImage(coverImg, dx / step, dy / (1.5 * step), dw / step, dh / (1.5 * step))
      const px = pctx.getImageData(0, 0, cols, rows).data
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = t.ink
      ctx.fillRect(0, 0, w, h)
      ctx.font = `${Math.round(0.95 * 1.5 * step)}px ${MONO}`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = 4 * (y * cols + x)
          const col = `rgb(${px[i]},${px[i + 1]},${px[i + 2]})`
          if (size <= 5) {
            ctx.fillStyle = col
            ctx.fillRect(x * step, y * 1.5 * step, step, 1.5 * step)
          } else {
            const lum = (0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]) / 255
            const glyph = RAMP[Math.min(9, Math.floor(10 * lum))]
            if (glyph !== ' ') {
              ctx.fillStyle = size < 15 ? col : `rgba(247,242,227,${(0.25 + 0.7 * lum).toFixed(2)})`
              ctx.fillText(glyph, x * step + step / 2, y * 1.5 * step + (1.5 * step) / 2)
            }
          }
        }
      }
      return true
    }

    const start = async () => {
      if (!coverImg.naturalWidth) {
        cv.remove()
        return
      }
      cv.className = 'cx-dev'
      cv.setAttribute('aria-hidden', 'true')
      cover.appendChild(cv)
      for (const size of [24, 15, 9, 5]) {
        draw(size)
        await new Promise((r) => setTimeout(r, 120))
      }
      cv.classList.add('out')
      setTimeout(() => cv.remove(), 500)
    }

    const ready = coverImg.decode ? coverImg.decode().catch(() => {}) : Promise.resolve()
    const fonts = doc.fonts?.load ? doc.fonts.load(`12px ${MONO}`).catch(() => {}) : Promise.resolve()
    Promise.all([ready, fonts]).then(start)
    const fallback = window.setTimeout(() => {
      if (cv.isConnected && !cv.classList.contains('out')) {
        cv.classList.add('out')
        setTimeout(() => cv.remove(), 500)
      }
    }, 4000)
    cleanups.push(() => window.clearTimeout(fallback))
  }

  /* ---------- cx-pg 逐列像素显影 ---------- */
  const pgs = Array.from(doc.querySelectorAll<HTMLElement>('.cx-pg.rv'))
  if (pgs.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          io.unobserve(e.target)
          const el = e.target as HTMLElement
          Array.from(el.querySelectorAll<HTMLElement>('.pg-c')).forEach((c, i) => {
            window.pxPix?.(c, 620, 220 * i)
          })
          el.classList.add('px-in', 'in')
        })
      },
      { rootMargin: '0px 0px 8% 0px' },
    )
    pgs.forEach((e) => io.observe(e))
    cleanups.push(() => io.disconnect())
  } else {
    pgs.forEach((e) => e.classList.add('px-in', 'in'))
  }

  /* ---------- cx-num 数字滚动 ---------- */
  Array.from(doc.querySelectorAll<HTMLElement>('.cx-num b')).forEach((el) => {
    const m = (el.textContent || '').trim().match(/^(\D*)([\d,]+(?:\.\d+)?)(.*)$/)
    if (!m) return
    const prefix = m[1]
    const raw = m[2]
    const suffix = m[3]
    const target = parseFloat(raw.replace(/,/g, ''))
    const decimals = (raw.split('.')[1] || '').length
    const grouped = raw.indexOf(',') > -1
    const fmt = (v: number) => {
      let s = v.toFixed(decimals)
      if (grouped) {
        const parts = s.split('.')
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',')
        s = parts.join('.')
      }
      return prefix + s + suffix
    }
    el.textContent = fmt(0)
    new IntersectionObserver(
      (entries, obs) => {
        if (!entries[0].isIntersecting) return
        obs.disconnect()
        const start = performance.now()
        const step = (now: number) => {
          const p = Math.min(1, (now - start) / 1300)
          el.textContent = fmt(target * (1 - Math.pow(1 - p, 3)))
          if (p < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      },
      { threshold: 0.4 },
    ).observe(el)
  })

  /* ---------- 视差：cover 缩放 + cx-tall 窗口内滚动 ---------- */
  const talls = Array.from(doc.querySelectorAll<HTMLElement>('.cx-tall'))
  if (cover || talls.length) {
    let queued = false
    const frame = () => {
      queued = false
      const vh = window.innerHeight
      if (cover) {
        const r = cover.getBoundingClientRect()
        const p = clamp01((vh - r.top) / (vh + 0.5 * r.height))
        cover.style.setProperty('--cs', (1.12 - 0.12 * p).toFixed(4))
      }
      talls.forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.bottom < -50 || r.top > vh + 50) return
        const win = el.querySelector<HTMLElement>('.cx-win')
        const inner = win?.firstElementChild as HTMLElement | null
        if (!win || !inner) return
        const range = inner.offsetHeight - win.clientHeight
        if (range <= 0) return
        const p = clamp01((vh - r.top) / (vh + r.height))
        inner.style.transform = `translate3d(0,${(-range * p).toFixed(1)}px,0)`
      })
    }
    const onScroll = () => {
      if (!queued) {
        queued = true
        requestAnimationFrame(frame)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('load', onScroll)
    frame()
    cleanups.push(() => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('load', onScroll)
    })
  }

  /* ---------- before/after 滑块 ---------- */
  doc.querySelectorAll<HTMLInputElement>('.cx-ba input').forEach((input) => {
    const box = input.closest<HTMLElement>('.cx-ba')!
    const sync = () => box.style.setProperty('--x', input.value + '%')
    input.addEventListener('input', sync)
    sync()
  })

  /* ---------- 图片放大 ---------- */
  const figs = Array.from(doc.querySelectorAll<HTMLImageElement>('.p-fig img'))
  if (figs.length) {
    let zoom: HTMLElement | null = null
    const close = () => {
      zoom?.classList.remove('on')
      setTimeout(() => {
        zoom?.remove()
        zoom = null
      }, 250)
    }
    figs.forEach((img) => {
      img.style.cursor = 'zoom-in'
      img.addEventListener('click', () => {
        zoom?.remove()
        zoom = doc.createElement('div')
        zoom.className = 'zoom'
        const clone = doc.createElement('img')
        clone.src = img.currentSrc || img.src
        clone.alt = img.alt
        zoom.appendChild(clone)
        doc.body.appendChild(zoom)
        requestAnimationFrame(() => zoom?.classList.add('on'))
        zoom.addEventListener('click', close)
      })
    })
  }

  /* ---------- 阅读进度条 ---------- */
  const body = doc.querySelector<HTMLElement>('article.p-body')
  if (body) {
    const bar = doc.createElement('div')
    bar.className = 'read-bar'
    doc.body.appendChild(bar)
    let queued = false
    const frame = () => {
      queued = false
      const r = body.getBoundingClientRect()
      const total = r.height - window.innerHeight
      const p = total > 0 ? clamp01(-r.top / total) : 0
      bar.style.transform = `scaleX(${p.toFixed(4)})`
    }
    const onScroll = () => {
      if (!queued) {
        queued = true
        requestAnimationFrame(frame)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    frame()
    cleanups.push(() => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    })
  }

  return () => cleanups.forEach((fn) => fn())
}
