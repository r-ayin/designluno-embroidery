/**
 * 通用滚动揭示：
 *  - .reveal  进入视口加 .in（threshold .15，与原站一致）
 *  - #aboutText 逐词点亮（.w.on），进度由滚动位置驱动
 *  - .steps 旧版流程线（保留兼容）
 */
export function installReveal(): () => void {
  const doc = document
  const cleanups: (() => void)[] = []

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in')
          io.unobserve(e.target)
        }
      })
    },
    { threshold: 0.15 },
  )
  doc.querySelectorAll('.reveal').forEach((e) => io.observe(e))
  cleanups.push(() => io.disconnect())

  /* ---------- about 逐词点亮 ---------- */
  const about = doc.getElementById('aboutText')
  if (about) {
    const wrapWords = (node: Node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = doc.createDocumentFragment()
          ;(child.nodeValue || '').split(/(\s+)/).forEach((part) => {
            if (!part) return
            if (/^\s+$/.test(part)) frag.appendChild(doc.createTextNode(part))
            else {
              const span = doc.createElement('span')
              span.className = 'w'
              span.textContent = part
              frag.appendChild(span)
            }
          })
          ;(child.parentNode as Node).replaceChild(frag, child)
        } else if (child.nodeType === Node.ELEMENT_NODE && (child as Element).tagName !== 'IMG') {
          wrapWords(child)
        }
      })
    }
    wrapWords(about)
    const words = Array.from(about.querySelectorAll<HTMLElement>('.w'))
    const update = () => {
      const r = about.getBoundingClientRect()
      const vh = window.innerHeight
      const p = (0.85 * vh - r.top) / (r.height + 0.25 * vh)
      const k = Math.max(0, Math.min(1, p))
      const lit = Math.round(k * words.length * 1.05)
      words.forEach((w, i) => w.classList.toggle('on', i < lit))
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    cleanups.push(() => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    })
  }

  /* ---------- 旧版流程线（.steps） ---------- */
  const steps = doc.querySelector<HTMLElement>('.steps')
  if (steps) {
    const items = Array.from(steps.querySelectorAll<HTMLElement>('.step'))
    let max = 0
    const update = () => {
      const r = steps.getBoundingClientRect()
      const vh = window.innerHeight
      let p =
        window.innerWidth < 1200
          ? (0.8 * vh - r.top) / (r.height + 20)
          : (0.85 * vh - r.top) / (0.45 * vh)
      p = Math.max(max, Math.min(1, p))
      max = p
      steps.style.setProperty('--p', String(p))
      items.forEach((el, i) => {
        if (p >= i / items.length + 0.02) el.classList.add('in')
      })
    }
    window.addEventListener('scroll', update, { passive: true })
    update()
    cleanups.push(() => window.removeEventListener('scroll', update))
  }

  return () => cleanups.forEach((fn) => fn())
}
