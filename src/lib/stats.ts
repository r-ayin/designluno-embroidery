import { reducedMotion } from './theme'

/** Stats 数字滚动：进入视口时从 0 计数，时长 min(1600, 500+25n)，cubic ease-out。 */
export function installStats(): () => void {
  const nums = Array.from(document.querySelectorAll<HTMLElement>('.stats .st b'))
  const section = document.querySelector('.stats')
  if (!nums.length || !section || reducedMotion()) return () => {}

  nums.forEach((el) => {
    const text = el.firstChild
    if (text && text.nodeType === Node.TEXT_NODE) {
      const m = (text.nodeValue || '').match(/^(\d+)(.*)$/)
      if (m) {
        ;(el as any).__n = +m[1]
        ;(el as any).__s = m[2]
        ;(el as any).__t = text
      }
    }
  })

  const run = (el: HTMLElement) => {
    const node = (el as any).__t as Text | undefined
    if (!node) return
    const target = (el as any).__n as number
    const suffix = (el as any).__s as string
    const dur = Math.min(1600, 500 + 25 * target)
    const start = performance.now()
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / dur)
      const e = 1 - Math.pow(1 - p, 3)
      node.nodeValue = Math.round(target * e) + suffix
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }

  let fired = false
  const onScroll = () => {
    if (fired) return
    const r = section.getBoundingClientRect()
    if (r.top < window.innerHeight && r.bottom > 0) {
      fired = true
      window.removeEventListener('scroll', onScroll)
      nums.forEach((el, i) => {
        const node = (el as any).__t as Text | undefined
        if (node) node.nodeValue = '0' + ((el as any).__s as string)
        setTimeout(() => run(el), 90 * i)
      })
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  return () => window.removeEventListener('scroll', onScroll)
}
