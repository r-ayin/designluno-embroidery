import { reducedMotion } from './theme'

/**
 * 预加载器：一条针脚走线从左到右缝满，同时百分比递增。
 * 与原站 #pre-js 的进度模型一致（600/500ms、fonts.ready 前最高 90%、
 * 完成后 420ms 移除、sessionStorage 只播一次），
 * 主题差异：进度不再用像素网格，而是一条平针缝线。
 */
export function installPreloader(): () => void {
  const doc = document
  const html = doc.documentElement
  const pre = doc.getElementById('pre')
  if (!pre) return () => {}
  const node: HTMLElement = pre

  let fresh = true
  try {
    fresh = !sessionStorage.getItem('luno_pre')
    sessionStorage.setItem('luno_pre', '1')
  } catch {
    /* storage 不可用时按首次访问处理 */
  }

  if (!fresh || reducedMotion()) {
    node.remove()
    return () => {}
  }

  html.classList.add('pre-lock')

  const pc = doc.createElement('div')
  pc.className = 'pc'
  pc.innerHTML = '<i class="pi"><b></b><b></b><b></b><b></b></i><span>0%</span>'
  node.appendChild(pc)
  const label = pc.querySelector('span')!
  const thread = node.querySelector<HTMLElement>('.pre-thread')

  const start = performance.now()
  const dur = window.innerWidth < 810 ? 500 : 600
  let fontsReady = false
  let shown = 0
  let done = false

  if (document.readyState === 'loading') doc.addEventListener('DOMContentLoaded', onReady)
  else onReady()
  function onReady() {
    const p = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()
    p.then(() => {
      fontsReady = true
    })
  }

  let raf = 0
  function frame(now: number) {
    const elapsed = now - start
    let target = Math.min(1, elapsed / dur)
    target = 1 - Math.pow(1 - target, 2.2)
    if (!fontsReady && elapsed < 2500) target = Math.min(target, 0.9)
    shown += 0.25 * (target - shown)
    if (target >= 1 && shown > 0.995) shown = 1

    label.textContent = Math.round(100 * shown) + '%'
    pc.setAttribute('data-n', String(Math.floor(elapsed / 180) % 4))
    if (thread) thread.style.transform = `scaleX(${shown.toFixed(4)})`

    if (shown >= 1 && !done) {
      done = true
      setTimeout(() => {
        node.classList.add('done')
        html.classList.remove('pre-lock')
        setTimeout(() => node.remove(), 420)
      }, 60)
    }
    if (!done || node.isConnected) raf = requestAnimationFrame(frame)
  }
  raf = requestAnimationFrame(frame)

  return () => cancelAnimationFrame(raf)
}
