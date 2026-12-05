import { reducedMotion } from './theme'

/**
 * 自定义光标：小绣线点，悬停交互元素时放大成「放大镜」布片，
 * 悬停带 data-cursor 的元素时显示文字（view / drag）。
 * 与原站 [cursor] 模块的插值与状态机一致。
 */
export function installCursor(): () => void {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {}

  const doc = document
  const cur = doc.createElement('div')
  cur.id = 'cur'
  cur.className = 'hide'
  doc.body.appendChild(cur)
  doc.documentElement.classList.add('cur-on')

  const rm = reducedMotion()
  let tx = -100
  let ty = -100
  let x = -100
  let y = -100
  let targetScale = 0.2
  let scale = 0.2
  let started = false
  let raf = 0

  const onMove = (e: MouseEvent) => {
    tx = e.clientX
    ty = e.clientY
    if (!started) {
      x = tx
      y = ty
      started = true
    }
    inspect(e.target as Element)
  }

  const onScroll = () => {
    if (!started) return
    const el = doc.elementFromPoint(tx, ty)
    if (el) inspect(el)
  }

  function inspect(el: Element) {
    const field = el.closest(
      'input:not([type=checkbox]):not([type=radio]):not([type=submit]),textarea',
    )
    const labelled = !field && el.closest('[data-cursor]')
    const interactive =
      !field &&
      el.closest(
        labelled
          ? '[data-cursor]'
          : 'a,button,[role=button],label,select,summary,.folder,input[type=checkbox],input[type=submit]',
      )
    targetScale = labelled ? 1.5 : interactive ? 1 : 0.2
    cur.classList.toggle('big', !!interactive)
    cur.classList.toggle('lab', !!labelled)
    cur.setAttribute('data-label', labelled ? labelled.getAttribute('data-cursor') || '' : '')
    cur.classList.toggle('hide', !!field)
  }

  const loop = () => {
    const k = rm ? 1 : 0.28
    x += (tx - x) * k
    y += (ty - y) * k
    scale += (targetScale - scale) * (rm ? 1 : 0.18)
    cur.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${scale.toFixed(3)})`
    const moving = Math.abs(tx - x) + Math.abs(ty - y) + 40 * Math.abs(targetScale - scale) > 0.15
    raf = moving ? requestAnimationFrame(loop) : 0
  }
  const kick = () => {
    if (!raf) raf = requestAnimationFrame(loop)
  }

  doc.addEventListener('mousemove', onMove, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })
  doc.addEventListener('mouseleave', () => cur.classList.add('hide'))
  doc.documentElement.addEventListener('mouseenter', () => cur.classList.remove('hide'))
  doc.addEventListener('mousedown', () => {
    targetScale *= 0.8
  })
  doc.addEventListener('mouseup', () => {
    targetScale = targetScale < 0.5 ? 0.2 : 1
  })
  ;['mousemove', 'mousedown', 'mouseup'].forEach((ev) =>
    window.addEventListener(ev, kick, { passive: true }),
  )
  kick()

  return () => {
    cancelAnimationFrame(raf)
    doc.removeEventListener('mousemove', onMove)
    window.removeEventListener('scroll', onScroll)
    cur.remove()
    doc.documentElement.classList.remove('cur-on')
  }
}
