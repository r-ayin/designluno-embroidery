import { reducedMotion, finePointer } from './theme'

/**
 * Awards：hover 某一行时，证书预览图跟随光标（弹簧插值 + 轻微倾斜）。
 * 与原站 [awards] 模块一致：lerp .16、最大倾角 ±6°、translate(32px,-50%)。
 */
export function installAwards(): () => void {
  const list = document.querySelector<HTMLElement>('.aw-list')
  const prev = document.querySelector<HTMLElement>('.aw-prev')
  if (!list || !prev || !finePointer()) return () => {}

  const reduced = reducedMotion()
  let tx = 0
  let ty = 0
  let x = 0
  let y = 0
  let raf = 0
  let active = false
  let current: HTMLImageElement | null = null

  Array.from(list.querySelectorAll<HTMLElement>('.aw-row')).forEach((row) => {
    if (row.dataset.img) {
      const img = new Image()
      img.decoding = 'async'
      img.alt = ''
      img.src = row.dataset.img
      prev.appendChild(img)
      row.addEventListener('mouseenter', () => {
        current?.classList.remove('on')
        current = img
        img.classList.add('on')
        active = true
        prev.classList.add('on')
        kick()
      })
    } else {
      row.addEventListener('mouseenter', () => {
        active = false
        prev.classList.remove('on')
      })
    }
  })
  list.addEventListener('mouseleave', () => {
    active = false
    prev.classList.remove('on')
  })

  const onMove = (e: MouseEvent) => {
    tx = e.clientX
    ty = e.clientY
    if (!x && !y) {
      x = tx
      y = ty
    }
    if (active) kick()
  }
  window.addEventListener('mousemove', onMove, { passive: true })

  function frame() {
    raf = 0
    const k = reduced ? 1 : 0.16
    x += (tx - x) * k
    y += (ty - y) * k
    const rot = Math.max(-6, Math.min(6, 0.04 * (tx - x)))
    prev!.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(32px,-50%) rotate(${rot.toFixed(2)}deg)`
    if (active && (Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3)) kick()
  }
  function kick() {
    if (!raf) raf = requestAnimationFrame(frame)
  }

  return () => {
    window.removeEventListener('mousemove', onMove)
    cancelAnimationFrame(raf)
  }
}
