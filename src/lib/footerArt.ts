import { reducedMotion } from './theme'

/**
 * 页脚装饰带：模型生成的刺绣花边图（不平铺），配合一道缓慢掠过的丝线流光。
 * 原站这里是一个 ASCII 画布 embed；主题版改为真实刺绣。
 */
export function installFooterArt(): () => void {
  const host = document.getElementById('fArt')
  if (!host) return () => {}
  if (reducedMotion()) return () => {}


  let raf = 0
  let visible = false
  const loop = (now: number) => {
    raf = 0
    if (!visible) return
    const p = ((now / 5200) % 1) * 180 - 40
    host.style.setProperty('--sheen', `${p.toFixed(2)}%`)
    raf = requestAnimationFrame(loop)
  }
  const kick = () => {
    if (!raf && visible) raf = requestAnimationFrame(loop)
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting
      kick()
    }).observe(host)
  } else {
    visible = true
    kick()
  }

  return () => cancelAnimationFrame(raf)
}
