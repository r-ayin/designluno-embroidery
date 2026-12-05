import { reducedMotion } from './theme'

/**
 * Reviews：横向拖拽轮播。按钮 / 方向键按一整张卡宽滚动，
 * 拖拽超过 4px 时拦截点击，到头时禁用对应按钮。
 * 与原站 [reviews] 模块一致。
 */
export function installReviews(): () => void {
  const row = document.getElementById('rqRow')
  if (!row) return () => {}

  const reduced = reducedMotion()
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('.rq-wrap .nt-b'))

  const stepWidth = () => {
    const card = row.querySelector<HTMLElement>('.rq')
    return card ? card.offsetWidth + 10 : 400
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      row.scrollBy({ left: +btn.dataset.d! * stepWidth(), behavior: reduced ? 'auto' : 'smooth' })
    })
  })

  const sync = () => {
    const max = row.scrollWidth - row.clientWidth - 2
    buttons.forEach((btn) => {
      btn.disabled = +btn.dataset.d! < 0 ? row.scrollLeft <= 2 : row.scrollLeft >= max
    })
  }
  row.addEventListener('scroll', sync, { passive: true })
  window.addEventListener('resize', sync)
  sync()

  let dragging = false
  let moved = false
  let startX = 0
  let startLeft = 0

  row.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button) return
    dragging = true
    moved = false
    startX = e.clientX
    startLeft = row.scrollLeft
    row.classList.add('drag')
  })
  const onMove = (e: PointerEvent) => {
    if (!dragging) return
    const dx = e.clientX - startX
    if (Math.abs(dx) > 4) moved = true
    row.scrollLeft = startLeft - dx
  }
  const onUp = () => {
    if (!dragging) return
    dragging = false
    row.classList.remove('drag')
  }
  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp)
  row.addEventListener(
    'click',
    (e) => {
      if (moved) {
        e.preventDefault()
        e.stopPropagation()
      }
    },
    true,
  )
  row.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    row.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * stepWidth(), behavior: reduced ? 'auto' : 'smooth' })
  })

  return () => {
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerup', onUp)
    window.removeEventListener('resize', sync)
  }
}
