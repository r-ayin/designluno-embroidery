/**
 * 画布动效引擎统一从这里取色，保证与 CSS token 永远一致。
 * 所有原站硬编码的 #141414 / #F2E7DC / #FFB3AD 都替换为绣线色。
 */

function cssVar(name: string, fallback: string): string {
  if (typeof window === 'undefined') return fallback
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  return v || fallback
}

export type Thread = {
  ink: string
  inkRgb: [number, number, number]
  chestnut: string
  gold: string
  coral: string
  blue: string
  sage: string
  cream: string
  creamRgb: [number, number, number]
  oat: string
}

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  const n = parseInt(h.length === 3 ? h.replace(/(.)/g, '$1$1') : h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

let cache: Thread | null = null

export function thread(): Thread {
  if (cache) return cache
  const ink = cssVar('--thread-ink', '#2B221E')
  const cream = cssVar('--cloth-cream', '#F7F2E3')
  cache = {
    ink,
    inkRgb: hexToRgb(ink),
    chestnut: cssVar('--thread-chestnut', '#6E4730'),
    gold: cssVar('--thread-gold', '#E59518'),
    coral: cssVar('--thread-coral', '#E58496'),
    blue: cssVar('--thread-blue', '#1E6FD1'),
    sage: cssVar('--thread-sage', '#739896'),
    cream,
    creamRgb: hexToRgb(cream),
    oat: cssVar('--cloth-oat', '#EDE4D2'),
  }
  return cache
}

export const MONO = "'Sometype Mono', ui-monospace, monospace"
export const SERIF = "'Fraunces Variable', Georgia, serif"

/** 原站统一的缓出曲线 */
export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)
export const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/** 确定性哈希（与原站相同的两个实现） */
export function hashA(e: number): number {
  let t = (374761393 * e) | 0
  t = Math.imul(t ^ (t >>> 13), 1274126177)
  return ((t ^ (t >>> 16)) >>> 0) / 4294967296
}
export function hashB(e: number): number {
  let t = (2654435761 * e) | 0
  t = Math.imul(t ^ (t >>> 15), 2246822519)
  return ((t ^ (t >>> 13)) >>> 0) / 4294967296
}

export const reducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const finePointer = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches

/** 页面桌面缩放变量（与原站 dz() 完全一致） */
export function installDesktopZoom() {
  const dz = () => {
    const w = window.innerWidth
    document.documentElement.style.setProperty(
      '--dz',
      w >= 1200 && w < 1470 ? (w / 1470).toFixed(4) : '1',
    )
  }
  dz()
  window.addEventListener('resize', dz)
  return () => window.removeEventListener('resize', dz)
}
