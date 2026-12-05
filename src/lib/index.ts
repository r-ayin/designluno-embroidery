import Lenis from 'lenis'
import { installDesktopZoom } from './theme'
import { installPreloader } from './preloader'
import { installNav } from './nav'
import { installCursor } from './cursor'
import { installPixFx } from './pixfx'
import { installDotMorph } from './dotmorph'
import { installAscii } from './ascii'
import { installReveal } from './reveal'
import { installHeroCat } from './heroCat'
import { installCasesStack } from './casesStack'
import { installServices } from './services'
import { installAdvantages } from './advantages'
import { installStats } from './stats'
import { installAwards } from './awards'
import { installReviews } from './reviews'
import { installProcess } from './process'
import { installFaq } from './faq'
import { installClock } from './clock'
import { installForm } from './form'
import { installCookies } from './cookies'
import { installFooterArt } from './footerArt'
import { installPageFx } from './pagefx'

declare global {
  interface Window {
    lenis?: Lenis
  }
}

/**
 * 全站动效引导：与原站 app.min.js 的模块顺序一致，
 * 每个模块只在对应 DOM 存在时启动（与原站的 if(document.querySelector(...)) 守卫相同）。
 */
export function boot() {
  const cleanups: (() => void)[] = []
  const run = (fn: () => (() => void) | void) => {
    try {
      const off = fn()
      if (typeof off === 'function') cleanups.push(off)
    } catch (err) {
      console.error('[boot]', err)
    }
  }

  run(installDesktopZoom)
  run(installPreloader)

  /* 平滑滚动（Lenis 1.1.20，与原站同版本同参数） */
  const lenis = new Lenis({ duration: 1.2, anchors: true })
  window.lenis = lenis
  let rafId = 0
  const tick = (time: number) => {
    lenis.raf(time)
    rafId = requestAnimationFrame(tick)
  }
  rafId = requestAnimationFrame(tick)
  cleanups.push(() => cancelAnimationFrame(rafId))

  run(installNav)
  run(installCursor)
  run(installDotMorph)
  run(installAscii)
  run(installPixFx)
  run(installReveal)
  run(installHeroCat)
  run(installCasesStack)
  run(installServices)
  run(installAdvantages)
  run(installStats)
  run(installAwards)
  run(installReviews)
  run(installProcess)
  run(installFaq)
  run(installClock)
  run(installForm)
  run(installCookies)
  run(installFooterArt)
  run(installPageFx)

  /* 滚动超过 1px 时给 html 加 .scrolled（顶栏渐隐遮罩） */
  const onScroll = () => {
    document.documentElement.classList.toggle('scrolled', window.scrollY > 1)
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  cleanups.push(() => window.removeEventListener('scroll', onScroll))

  /* 页面离开时清理（cross-document view transition 不会真正卸载，保留即可） */
  window.addEventListener('pagehide', () => cleanups.forEach((fn) => fn()))
}
