/**
 * FAQ：手风琴。点击切换（同时只开一个）；桌面端 hover 即展开，
 * 移出后回到第一项；平板/手机上按内容计算 --need 高度避免文字重叠。
 * 与原站 [faq] 模块一致。
 */
export function installFaq(): () => void {
  const grid = document.querySelector<HTMLElement>('.fq-grid')
  if (!grid) return () => {}

  const items = Array.from(grid.querySelectorAll<HTMLElement>('.fq'))
  const hoverMq = window.matchMedia('(hover: hover) and (min-width: 1200px)')
  const smallMq = window.matchMedia('(max-width: 1199px)')

  const setOpen = (el: HTMLElement, open: boolean) => {
    el.classList.toggle('open', open)
    el.querySelector('button')?.setAttribute('aria-expanded', open ? 'true' : 'false')
  }
  const only = (el: HTMLElement) => items.forEach((it) => setOpen(it, it === el))

  const measure = (el: HTMLElement) => {
    const q = el.querySelector<HTMLElement>('.q')!
    const a = el.querySelector<HTMLElement>('.a')!
    if (smallMq.matches) {
      const btn = el.querySelector<HTMLElement>('button')!
      const padTop = parseFloat(getComputedStyle(btn).paddingTop) || 20
      const bottom = parseFloat(getComputedStyle(a).bottom) || 18
      el.style.setProperty('--need', Math.ceil(padTop + q.offsetHeight + 14 + a.offsetHeight + bottom) + 'px')
    } else {
      el.style.removeProperty('--need')
    }
  }
  const measureAll = () => items.forEach(measure)

  measureAll()
  window.addEventListener('resize', measureAll)
  window.addEventListener('load', measureAll)
  document.fonts?.ready?.then(measureAll)

  items.forEach((el) => {
    el.querySelector('button')!.addEventListener('click', () => {
      const next = !el.classList.contains('open')
      items.forEach((it) => setOpen(it, false))
      setOpen(el, next)
    })
    el.addEventListener('mouseenter', () => {
      if (hoverMq.matches) only(el)
    })
  })
  grid.addEventListener('mouseleave', () => {
    if (hoverMq.matches) only(items[0])
  })

  return () => {
    window.removeEventListener('resize', measureAll)
    window.removeEventListener('load', measureAll)
  }
}
