import { clamp01, reducedMotion } from './theme'

/**
 * Services：钉住的舞台。背景是衬线体跑马灯（逐字升起成波浪），
 * 三张布贴卡依次从下方滑入。算法与原站 [services] 模块一致。
 */
export function installServices(): () => void {
  const root = document.getElementById('services')
  const track = document.getElementById('svTrack')
  const mq = document.getElementById('svMq')
  if (!root || !track || !mq) return () => {}

  const reduced = reducedMotion()
  const cards = Array.from(root.querySelectorAll<HTMLElement>('.sv-card'))
  const chars: HTMLElement[] = []

  Array.from(mq.querySelectorAll<HTMLElement>('.sv-w')).forEach((word) => {
    const star = word.querySelector('.sv-st')
    let text = ''
    Array.from(word.childNodes).forEach((n) => {
      if (n.nodeType === Node.TEXT_NODE) {
        text += n.textContent
        word.removeChild(n)
      }
    })
    text.split('').forEach((ch) => {
      const span = document.createElement('span')
      span.setAttribute('aria-hidden', 'true')
      span.textContent = ch
      if (ch === ' ') span.style.width = '.25em'
      word.insertBefore(span, star)
      chars.push(span)
    })
    if (star) chars.push(star as HTMLElement)
  })

  let offsets: number[] = []
  let queued = false
  let lastW = window.innerWidth

  const zoom = () => {
    const z = parseFloat(getComputedStyle(document.querySelector('main')!).zoom)
    return z > 0 ? z : 1
  }
  const easeOut = (v: number) => 1 - Math.pow(1 - v, 3)

  function measure() {
    const base = mq!.getBoundingClientRect().left
    offsets = chars.map((c) => {
      const prev = c.style.transform
      c.style.transform = ''
      const left = c.getBoundingClientRect().left - base
      c.style.transform = prev
      return left / zoom()
    })
    const mobile = window.innerWidth < 810
    track!.style.height = (window.innerHeight / zoom()) * (1 + (mobile ? 2.2 : 1.7)) + 'px'
  }

  function frame() {
    queued = false
    const box = track!.getBoundingClientRect()
    const vh = window.innerHeight
    const span = box.height - vh
    const u = span > 0 ? clamp01(-box.top / span) : 0
    const f = clamp01((vh - box.top) / vh)
    const z = zoom()
    const total = mq!.scrollWidth * z
    const shift = -((0.55 * u + 0.08 * f) * total) / 3
    mq!.style.transform = `translate3d(${shift.toFixed(1)}px,0,0)`

    const mobile = window.innerWidth < 810
    const v = mq!.offsetHeight * (mobile ? 0.6 : 0.95)
    const g = shift
    const y = window.innerWidth
    const b = z
    const w = 1 - easeOut(clamp01((u - 0.04) / 0.32))
    chars.forEach((c, i) => {
      let n = clamp01(((offsets[i] || 0) * b + g - 0.18 * y) / (0.8 * y))
      if (reduced) n = 0
      const dy = (1.7 * Math.pow(n, 1.35) + 0.18 * Math.sin(n * Math.PI) * n) * w * v
      c.style.transform = `translate3d(0,${dy.toFixed(1)}px,0)`
    })

    cards.forEach((card, i) => {
      const n = reduced
        ? 1
        : easeOut(clamp01(mobile ? (u + 0.02 - 0.27 * i) / 0.26 : (u - 0.05 - 0.13 * i) / 0.42))
      card.style.transform = `translate3d(0,${((1 - n) * (vh / z) * (mobile && i === 0 ? 0.42 : 0.95)).toFixed(1)}px,0)`
    })
  }

  const onScroll = () => {
    if (!queued) {
      queued = true
      requestAnimationFrame(frame)
    }
  }
  const onResize = () => {
    if (window.innerWidth < 810 && window.innerWidth === lastW) return
    lastW = window.innerWidth
    measure()
    frame()
  }
  const onLoad = () => {
    measure()
    frame()
  }

  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize)
  window.addEventListener('load', onLoad)
  measure()
  frame()
  const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()
  fonts.then(onLoad)

  return () => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onResize)
    window.removeEventListener('load', onLoad)
  }
}
