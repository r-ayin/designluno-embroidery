import { reducedMotion } from './theme'

/**
 * Process：刻度盘。五个步骤绕一个远在左侧的圆心排布，滚动时转盘转动，
 * 正前方的步骤点亮，其余向两端倾斜并淡出。
 * 与原站 [process] 模块的转盘算法完全一致；
 * 主题差异：序号不再用 ASCII 字形绘制，而是模型生成的刺绣数字贴图。
 */
export function installProcess(): () => void {
  const root = document.querySelector<HTMLElement>('.process.pw')
  if (!root) return () => {}

  const reduced = reducedMotion()
  const steps = Array.from(root.querySelectorAll<HTMLElement>('.pw-step'))
  const count = steps.length
  const nums = Array.from(root.querySelectorAll<HTMLElement>('.pw-num'))
  if (!count) return () => {}

  let raf = 0
  let visible = false
  let active = -1
  let pos = 0

  function frame() {
    raf = 0
    if (!visible) return
    const rect = root!.getBoundingClientRect()
    const k = rect.height / (root!.offsetHeight || 1) || 1
    const stage = root!.querySelector<HTMLElement>('.pw-stage')
    const stageH = (stage ? stage.offsetHeight : 600) * k
    const travel = Math.max(1, rect.height - stageH)
    const mid = (window.innerHeight - stageH) / 2
    const target = clamp01((mid - rect.top) / travel) * (count - 1)
    pos += 0.14 * (target - pos)
    if (Math.abs(target - pos) < 0.001) pos = target

    const idx = ((Math.round(pos) % count) + count) % count
    if (idx !== active) {
      if (active >= 0) steps[active].classList.remove('on')
      active = idx
      steps[idx].classList.add('on')
      nums.forEach((n, i) => n.classList.toggle('on', i === idx))
    }

    const radius = window.innerWidth < 810 ? 760 : 1150
    for (let w = 0; w < count; w++) {
      const x = w - pos
      const deg = 10 * x
      const rad = (deg * Math.PI) / 180
      const d = Math.abs(x)
      steps[w].style.transform = `translate(${((Math.cos(rad) - 1) * radius * (window.innerWidth < 810 ? 0.6 : 3)).toFixed(1)}px,${(Math.sin(rad) * radius).toFixed(1)}px) rotate(${deg.toFixed(2)}deg)`
      steps[w].style.opacity = d > 1.5 ? '0' : Math.max(0, 1 - 0.58 * d).toFixed(3)
      steps[w].style.visibility = d > 1.5 ? 'hidden' : 'visible'
      steps[w].style.setProperty('--po', Math.max(0.35, 1 - 0.65 * d).toFixed(3))
    }
    raf = requestAnimationFrame(frame)
  }

  const kick = () => {
    if (!raf && visible) raf = requestAnimationFrame(frame)
  }

  if (reduced) {
    visible = true
    frame()
  } else if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting
      kick()
    }).observe(root)
  } else {
    visible = true
    kick()
  }
  window.addEventListener('resize', kick)

  return () => {
    window.removeEventListener('resize', kick)
    cancelAnimationFrame(raf)
  }
}

function clamp01(v: number) {
  return v < 0 ? 0 : v > 1 ? 1 : v
}
