import { reducedMotion } from './theme'

/**
 * Hero 宠物：真实刺绣猫图 + 眼神跟随。
 *
 * 拼贴痕迹的根治方案：
 *   · 猫是一张**完整单层图**（eyes.webp），不挖任何洞
 *   · 瞳孔画在一张透明 canvas 上，绘制前先按**眼眶椭圆** clip
 *     → 可见边界严格贴合眼睛弧度，不存在方形贴片或硬边
 *   · 瞳孔图本身已做圆形羽化（scripts/build-cat.mjs）
 *
 * 保留原站的全部运动：
 *   · 头部弹簧跟随指针（.cat-pet 的 translate + rotate）
 *   · 瞳孔偏移（±14px / ±8px）
 *   · 呼吸起伏
 *   · 7 秒无操作进入 zzz…，气泡 pop 切换
 *   · 滚动离开时整只猫轻微下沉、淡出
 */

type Socket = { cx: number; cy: number; rx: number; ry: number }

export function installHeroCat(): () => void {
  const hero = document.querySelector<HTMLElement>('.hero-c')
  const cat = document.querySelector<HTMLElement>('.hero-c .cat')
  if (!hero || !cat) return () => {}

  const reduced = reducedMotion()
  const petEl = cat.querySelector<HTMLElement>('.cat-pet')
  const cv = cat.querySelector<HTMLCanvasElement>('.cat-iris-cv')
  const say = cat.querySelector<HTMLElement>('.cat-say')
  const sayText = say?.firstChild as HTMLElement | null
  if (!petEl || !cv) return () => {}
  const pet: HTMLElement = petEl

  const ctx = cv.getContext('2d')!

  /* 眼眶椭圆与瞳孔尺寸由 DOM data 属性提供（与 public/img/cat/manifest.json 一致） */
  let sockets: Socket[] = []
  try {
    sockets = JSON.parse(cat.dataset.sockets || '[]')
  } catch {
    sockets = []
  }
  const IRIS = Number(cat.dataset.iris) || 71
  const VW = Number(cat.dataset.vw) || 418
  const VH = Number(cat.dataset.vh) || 770

  let iris: HTMLImageElement | null = null
  let boxW = 0
  let boxH = 0
  let dpr = 1

  let px = 0
  let py = 0
  let hasPointer = false
  let lastPointer = performance.now()
  let sleeping = false
  let gx = 0
  let gy = 0
  let vx = 0
  let vy = 0
  let pupilX = 0
  let pupilY = 0
  let visible = true
  let raf = 0
  let born = performance.now()
  let dirty = true

  function setSleep(v: boolean) {
    if (sleeping === v || !say || !sayText) return
    sleeping = v
    say.classList.add('pop')
    setTimeout(() => {
      sayText.textContent = v ? 'zzz…' : 'Luna, head of the studio'
      say.classList.remove('pop')
    }, 120)
  }

  function measure() {
    const r = cat!.getBoundingClientRect()
    boxW = r.width
    boxH = r.height
    if (!boxW) return
    dpr = Math.min(2, window.devicePixelRatio || 1)
    cv!.width = Math.round(boxW * dpr)
    cv!.height = Math.round(boxH * dpr)
    dirty = true
  }

  /** 按眼眶椭圆裁剪后绘制瞳孔 —— 这是「无拼贴痕迹」的关键 */
  function paint() {
    if (!iris || !boxW) return
    // x / y 分别换算：容器只要有一轴比例偏差，瞳孔也不会错位
    const kx = boxW / VW
    const ky = boxH / VH
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, boxW, boxH)
    const size = IRIS * Math.min(kx, ky)
    for (const s of sockets) {
      ctx.save()
      ctx.beginPath()
      ctx.ellipse(s.cx * kx, s.cy * ky, s.rx * kx, s.ry * ky, 0, 0, Math.PI * 2)
      ctx.clip()
      ctx.drawImage(
        iris,
        s.cx * kx - size / 2 + pupilX * kx,
        s.cy * ky - size / 2 + pupilY * ky,
        size,
        size,
      )
      ctx.restore()
    }
  }

  function onPointer(e: PointerEvent) {
    px = e.clientX
    py = e.clientY
    hasPointer = true
    lastPointer = performance.now()
    setSleep(false)
  }

  function tick(now: number) {
    raf = 0
    if (document.hidden || !visible) {
      // 保持循环存活，页面恢复可见时无需重新启动
      raf = requestAnimationFrame(tick)
      return
    }

    if (now - lastPointer > 7000) setSleep(true)

    const r = cat!.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + 0.58 * r.height
    let aimX = 0
    let aimY = 0
    let lookX = 0
    let lookY = 0
    if (hasPointer && !sleeping) {
      const dx = px - cx
      const dy = py - cy
      const dist = Math.sqrt(dx * dx + dy * dy) || 1
      const k = Math.min(1, dist / (0.45 * r.width))
      lookX = (dx / dist) * k
      lookY = (dy / dist) * k
      const reach = Math.min(1, dist / (1.6 * r.width))
      const amp = 0.05 * r.width
      aimX = (dx / dist) * reach * amp
      aimY = (dy / dist) * reach * amp * 0.5
    }
    if (reduced) {
      aimX = 0
      aimY = 0
    }
    vx += 0.045 * (aimX - gx)
    vy += 0.045 * (aimY - gy)
    gx += (vx *= 0.86)
    gy += (vy *= 0.86)

    const breath = reduced ? 0 : Math.sin((now - born) / (sleeping ? 1500 : 900))
    const tilt = Math.max(-5, Math.min(5, (gx / r.width) * 26 + 0.5 * vx))

    const hr = hero!.getBoundingClientRect()
    const sp = Math.max(0, Math.min(1, -hr.top / (0.85 * hr.height)))
    const sink = reduced ? 0 : sp * r.height * 0.16
    const fade = reduced ? 1 : 1 - sp * 0.85

    pet.style.transform = `translate(${gx.toFixed(2)}px,${(gy + breath * (sleeping ? 2.5 : 1.2) + sink).toFixed(2)}px) rotate(${tilt.toFixed(2)}deg) scale(${(1 - sp * 0.06).toFixed(4)})`
    pet.style.opacity = fade.toFixed(3)

    const nx = pupilX + 0.22 * ((sleeping ? 0 : 14 * lookX) - pupilX)
    const ny = pupilY + 0.22 * ((sleeping ? 8 : 8 * lookY) - pupilY)
    if (Math.abs(nx - pupilX) > 0.05 || Math.abs(ny - pupilY) > 0.05 || dirty) {
      pupilX = nx
      pupilY = ny
      dirty = false
      paint()
    }
    raf = requestAnimationFrame(tick)
  }

  function start() {
    if (!raf) raf = requestAnimationFrame(tick)
  }

  window.addEventListener('pointermove', onPointer, { passive: true })
  window.addEventListener('pointerdown', onPointer, { passive: true })

  const irisImg = new Image()
  irisImg.onload = () => {
    iris = irisImg
    measure()
    cat.classList.add('asc')
    born = performance.now()
    paint()
    start()
  }
  irisImg.onerror = () => {
    cat.classList.add('asc')
    start()
  }
  irisImg.src = cat.dataset.irisSrc || '/img/cat/iris.webp'

  const onResize = () => {
    measure()
    paint()
  }
  window.addEventListener('resize', onResize)

  let io: IntersectionObserver | null = null
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting
      if (visible) start()
    })
    io.observe(cat)
  }
  const onVis = () => {
    if (!document.hidden) start()
  }
  document.addEventListener('visibilitychange', onVis)

  return () => {
    cancelAnimationFrame(raf)
    window.removeEventListener('pointermove', onPointer)
    window.removeEventListener('pointerdown', onPointer)
    window.removeEventListener('resize', onResize)
    document.removeEventListener('visibilitychange', onVis)
    io?.disconnect()
  }
}
