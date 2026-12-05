import { reducedMotion } from './theme'

/**
 * 案例堆叠：卡片 sticky 叠放，上一张随滚动按 1-.06c 缩小并压暗（--dim = .55c）。
 * 首次进入视口时封面以「针脚走线」方式显影：一条斜向缝线遮罩自左向右扫过，
 * 扫过之处露出刺绣封面（不是 ASCII / 马赛克）。
 * 与原站 [cases] 模块一致：threshold .35、叠放缩放与压暗曲线。
 */
export function installCasesStack(): () => void {
  const stack = document.getElementById('csStack')
  if (!stack) return () => {}

  const cards = Array.from(stack.querySelectorAll<HTMLElement>('.cs-card'))
  const reduced = reducedMotion()
  let ticking = 0

  function layout() {
    ticking = 0
    const box = stack!.getBoundingClientRect()
    if (box.bottom < 0 || box.top > window.innerHeight) return
    for (let i = 0; i < cards.length - 1; i++) {
      const a = cards[i].getBoundingClientRect()
      const b = cards[i + 1].getBoundingClientRect()
      const c = 1 - Math.max(0, Math.min(1, (b.top - a.top) / (a.height || 1)))
      if (!reduced) {
        cards[i].style.transform = `scale(${(1 - 0.06 * c).toFixed(4)})`
        cards[i].style.setProperty('--dim', (0.55 * c).toFixed(3))
      }
    }
  }
  const onScroll = () => {
    if (!ticking) ticking = requestAnimationFrame(layout)
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', layout)
  layout()

  let io: IntersectionObserver | null = null
  if (!reduced && 'IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          io!.unobserve(entry.target)
          const img = (entry.target as HTMLElement).querySelector<HTMLElement>('.cs-img img')
          img?.classList.add('stitched')
        })
      },
      { threshold: 0.35 },
    )
    cards.forEach((card) => {
      if (!card.hasAttribute('data-flow')) io!.observe(card)
    })
  }

  return () => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', layout)
    io?.disconnect()
  }
}
