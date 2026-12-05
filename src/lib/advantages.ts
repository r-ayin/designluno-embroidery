import { clamp01, reducedMotion } from './theme'

/**
 * Advantages：钉住的舞台。左栏条目逐条点亮，右栏是当前条目的刺绣图标。
 *
 * 与原站一致的部分：滚动进度 q → 当前条目、点击条目滚动到对应位置、
 * 钉住舞台高度与居中计算、入场时整体浮现。
 * 主题差异：右栏不再是 ASCII 粒子 morph，而是五张刺绣图标之间的
 * 交叉淡入 + 轻微缩放 + 丝线流光（.sheen），保持刺绣质感而不是马赛克。
 */
export function installAdvantages(): () => void {
  const root = document.querySelector<HTMLElement>('.adv.av')
  if (!root) return () => {}

  const reduced = reducedMotion()
  const items = Array.from(root.querySelectorAll<HTMLElement>('.av-item'))
  const count = items.length
  const arts = Array.from(root.querySelectorAll<HTMLElement>('.av-art img'))
  if (!arts.length) return () => {}

  let raf = 0
  let lastActive = -1

  function frame() {
    raf = 0
    const rect = root!.getBoundingClientRect()
    const vh = window.innerHeight
    const k = rect.height / (root!.offsetHeight || 1) || 1
    const stage = root!.querySelector<HTMLElement>('.av-stage')
    const stageH = (stage ? stage.offsetHeight : vh) * k
    const travel = Math.max(1, rect.height - stageH)
    const mid = (vh - stageH) / 2
    const q = clamp01((mid - rect.top) / travel) * (count - 1)

    const active = Math.round(q)
    if (active !== lastActive) {
      items[lastActive]?.classList.remove('on')
      items[active]?.classList.add('on')
      arts.forEach((a, i) => a.classList.toggle('on', i === active))
      lastActive = active
    }

    const enter = reduced ? 1 : clamp01((vh - rect.top) / (0.9 * vh))
    arts.forEach((a, i) => {
      const d = q - i
      const near = clamp01(1 - Math.abs(d) * 1.5)
      const o = near * enter
      const s = 0.94 + 0.06 * near
      const y = (1 - near) * 18
      a.style.opacity = o.toFixed(3)
      a.style.transform = `translate3d(0,${y.toFixed(1)}px,0) scale(${s.toFixed(4)})`
    })
  }

  const kick = () => {
    if (!raf) raf = requestAnimationFrame(frame)
  }
  window.addEventListener('scroll', kick, { passive: true })
  window.addEventListener('resize', kick)
  frame()

  items.forEach((item, i) => {
    const go = () => {
      const rect = root!.getBoundingClientRect()
      const k = rect.height / (root!.offsetHeight || 1) || 1
      const stage = root!.querySelector<HTMLElement>('.av-stage')
      const stageH = (stage ? stage.offsetHeight : window.innerHeight) * k
      const travel = Math.max(1, rect.height - stageH)
      const mid = (window.innerHeight - stageH) / 2
      const top = window.scrollY + rect.top - mid + (count > 1 ? i / (count - 1) : 0) * travel + 2
      const lenis = (window as unknown as { lenis?: { scrollTo: (t: number, o?: object) => void } }).lenis
      if (lenis?.scrollTo) lenis.scrollTo(top, { duration: 0.9 })
      else window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
    }
    item.style.cursor = 'pointer'
    if (!item.hasAttribute('tabindex')) item.setAttribute('tabindex', '0')
    item.setAttribute('role', 'button')
    item.addEventListener('click', go)
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        go()
      }
    })
  })

  return () => {
    window.removeEventListener('scroll', kick)
    window.removeEventListener('resize', kick)
    cancelAnimationFrame(raf)
  }
}
