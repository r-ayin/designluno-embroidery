/**
 * 刺绣素材生成器 —— 纯代码产出全站视觉素材（自包含 SVG）。
 *
 * 为什么是 SVG：
 *   - 图像生成服务不可用时仍能 100% 保证「手工刺绣」视觉语言统一；
 *   - 每一层都是矢量针脚，放大不破图，主题色可由 token 直接驱动；
 *   - 需要位图的动效（hero 点阵采样、案例 ASCII 显影）也能直接 drawImage 采样 SVG。
 *
 * 产出：public/img/**.svg
 * 替换接口：把同名文件换成任意位图/矢量即可，路径保持不变。
 */
import { writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const OUT = join(process.cwd(), 'public/img')
mkdirSync(join(OUT, 'cat'), { recursive: true })
mkdirSync(join(OUT, 'awards'), { recursive: true })

/* ---------------- 绣线色板（与 tokens.css 一致） ---------------- */
const C = {
  ink: '#2B221E',
  chestnut: '#6E4730',
  gold: '#E59518',
  coral: '#E58496',
  blue: '#1E6FD1',
  sage: '#739896',
  cream: '#F7F2E3',
  oat: '#EDE4D2',
  frost: '#F4F8FB',
  white: '#FFFFFF',
}

/* ---------------- 共享 defs：针脚纹理 + 立体滤镜 ---------------- */
let pid = 0
const uid = (p) => `${p}${++pid}`

function grain(id, angle, { w = 7, light = 0.24, dark = 0.18, step = 2.4 } = {}) {
  const lines = []
  let y = 0
  let k = 0
  while (y < w) {
    const isLight = k % 2 === 0
    lines.push(
      `<line x1="0" y1="${y.toFixed(2)}" x2="${w}" y2="${y.toFixed(2)}" stroke="${
        isLight ? '#fff' : '#000'
      }" stroke-opacity="${isLight ? light : dark}" stroke-width="${step / 2}"/>`,
    )
    y += step
    k++
  }
  return `<pattern id="${id}" width="${w}" height="${w}" patternUnits="userSpaceOnUse" patternTransform="rotate(${angle})">${lines.join('')}</pattern>`
}

function breaks(id, angle, { w = 9, opacity = 0.2 } = {}) {
  const lines = []
  for (let x = 0; x < w; x += 3) {
    lines.push(
      `<line x1="${x}" y1="0" x2="${x}" y2="${w}" stroke="#000" stroke-opacity="${
        opacity * (x % 6 === 0 ? 1 : 0.55)
      }" stroke-width="1"/>`,
    )
  }
  return `<pattern id="${id}" width="${w}" height="${w}" patternUnits="userSpaceOnUse" patternTransform="rotate(${angle})">${lines.join('')}</pattern>`
}

function defs() {
  const g = [
    grain('g30', 30),
    grain('g60', 60),
    grain('g90', 90),
    grain('g120', 120),
    grain('g150', 150),
    grain('gm30', -30),
    grain('gm60', -60),
    grain('g0', 0),
    grain('gFur', 78, { w: 6, light: 0.3, dark: 0.14, step: 2 }),
    grain('gFur2', 108, { w: 6, light: 0.3, dark: 0.14, step: 2 }),
    breaks('b30', 30),
    breaks('b90', 90),
    breaks('bFur', 78, { w: 8, opacity: 0.16 }),
  ].join('')

  return `<defs>
${g}
<filter id="thread" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="6" result="n"/>
  <feDisplacementMap in="SourceGraphic" in2="n" scale="1.7" xChannelSelector="R" yChannelSelector="G" result="d"/>
  <feDropShadow dx="0" dy="1.3" stdDeviation="1.1" flood-color="${C.ink}" flood-opacity="0.3"/>
</filter>
<filter id="threadSoft" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="11" result="n"/>
  <feDisplacementMap in="SourceGraphic" in2="n" scale="1.1" xChannelSelector="R" yChannelSelector="G"/>
</filter>
<filter id="puff" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
  <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="${C.ink}" flood-opacity="0.22"/>
</filter>
<filter id="clothNoise" x="0" y="0" width="100%" height="100%">
  <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="3" stitchTiles="stitch"/>
  <feColorMatrix values="0 0 0 0 .17  0 0 0 0 .13  0 0 0 0 .12  0 0 0 .28 0"/>
</filter>
<pattern id="weave" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
  <line x1="0" y1="1" x2="8" y2="1" stroke="#000" stroke-opacity=".07" stroke-width="1"/>
  <line x1="0" y1="5" x2="8" y2="5" stroke="#fff" stroke-opacity=".4" stroke-width="1"/>
</pattern>
</defs>`
}

/** 布底：底色 + 斜纹 + 纤维噪点 */
function cloth(w, h, color = C.cream) {
  return `<rect width="${w}" height="${h}" fill="${color}"/>
<rect width="${w}" height="${h}" fill="url(#weave)"/>
<rect width="${w}" height="${h}" filter="url(#clothNoise)" opacity=".5"/>`
}

/** 一块绣片：底色 + 针脚纹理 + 深色勾边针脚 */
function patch(d, fill, { grainId = 'g30', breakId = 'b30', outline = C.ink, ow = 3, dash = '7 5', extra = '' } = {}) {
  return `<g filter="url(#thread)">
<path d="${d}" fill="${fill}"/>
<path d="${d}" fill="url(#${grainId})"/>
<path d="${d}" fill="url(#${breakId})"/>
<path d="${d}" fill="none" stroke="${outline}" stroke-width="${ow}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${dash}"/>
${extra}
</g>`
}

/** 缎面绣椭圆 */
function satin(cx, cy, rx, ry, fill, { grainId = 'g30', outline = C.ink, ow = 2.4, dash = '5 4', rot = 0 } = {}) {
  const t = rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''
  return `<g filter="url(#thread)"${t}>
<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"/>
<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${grainId})"/>
<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${outline}" stroke-width="${ow}" stroke-linecap="round" stroke-dasharray="${dash}"/>
</g>`
}

/** 法国结粒绣 */
function knot(cx, cy, r = 5, fill = C.gold) {
  return `<g filter="url(#thread)"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.45}" fill="#fff" fill-opacity=".35"/></g>`
}

/** 平针线 */
function run(d, { color = C.chestnut, w = 2.4, dash = '8 6', op = 1 } = {}) {
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${dash}" opacity="${op}"/>`
}

/** 十字绣格 */
function cross(x, y, s = 8, color = C.coral) {
  return `<g stroke="${color}" stroke-width="1.8" stroke-linecap="round"><path d="M${x} ${y}l${s} ${s}M${x + s} ${y}l${-s} ${s}"/></g>`
}

/** 小花 */
function flower(cx, cy, r, petal = C.coral, center = C.gold) {
  const petals = []
  for (let i = 0; i < 5; i++) {
    const a = (i * 72 * Math.PI) / 180
    petals.push(
      `<ellipse cx="${(cx + Math.cos(a) * r).toFixed(1)}" cy="${(cy + Math.sin(a) * r).toFixed(1)}" rx="${(r * 0.62).toFixed(1)}" ry="${(r * 0.42).toFixed(1)}" fill="${petal}" transform="rotate(${i * 72} ${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)})"/>`,
    )
  }
  return `<g filter="url(#thread)">${petals.join('')}<circle cx="${cx}" cy="${cy}" r="${(r * 0.42).toFixed(1)}" fill="${center}"/></g>`
}

/** 叶片 */
function leaf(x, y, s, rot = 0, fill = C.sage) {
  return `<g filter="url(#thread)" transform="rotate(${rot} ${x} ${y})"><path d="M${x} ${y}c${s * 0.6} ${-s * 0.7} ${s * 1.5} ${-s * 0.7} ${s * 2} 0c${-s * 0.5} ${s * 0.7} ${-s * 1.4} ${s * 0.7} ${-s * 2} 0z" fill="${fill}"/><path d="M${x} ${y}h${s * 2}" stroke="${C.ink}" stroke-opacity=".35" stroke-width="1.2"/></g>`
}

function svg(w, h, body, { bg = true, bgColor = C.cream, border = true } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
${defs()}
${bg ? cloth(w, h, bgColor) : ''}
${body}
${
  border
    ? `<rect x="10" y="10" width="${w - 20}" height="${h - 20}" rx="18" fill="none" stroke="${C.chestnut}" stroke-opacity=".45" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="10 8"/>`
    : ''
}
</svg>`
}

function write(name, content) {
  writeFileSync(join(OUT, name), content)
  console.log('  ✓', name, content.length)
}

/* ============================================================
   1. Hero 宠物 Luna —— 三层（eyes / base / pupil）
   眼睛位置与原站一致：pupil 图层 x=192,y=403 与 x=497,y=403，尺寸 103
   ============================================================ */
const EYE = [
  { x: 192, y: 403, cx: 243.5, cy: 454.5 },
  { x: 497, y: 403, cx: 548.5, cy: 454.5 },
]
const EYE_S = 103

function lunaBody() {
  return `
<!-- 围兜 -->
${patch('M214 600c0 46 78 82 176 82s176-36 176-82l26-52c-46 26-118 40-202 40s-156-14-202-40z', C.coral, { grainId: 'g60', breakId: 'b30' })}
${run('M232 566c44 26 108 38 158 38s114-12 158-38', { color: C.cream, w: 3, dash: '6 6', op: 0.7 })}
${flower(390, 668, 26, C.white, C.gold)}
<!-- 身体绒毛 -->
${patch('M120 770c0-92 96-158 270-158s270 66 270 158z', C.white, { grainId: 'gFur', breakId: 'bFur', outline: C.ink, ow: 3 })}
<!-- 耳朵 -->
${patch('M168 318l78-176 86 156z', C.white, { grainId: 'gFur2', breakId: 'bFur', ow: 3.4 })}
${patch('M612 318l-78-176-86 156z', C.white, { grainId: 'gFur2', breakId: 'bFur', ow: 3.4 })}
${patch('M196 296l52-122 56 104z', C.coral, { grainId: 'g30', breakId: 'b30', ow: 2.2 })}
${patch('M584 296l-52-122-56 104z', C.coral, { grainId: 'g30', breakId: 'b30', ow: 2.2 })}
<!-- 头部 -->
${patch('M390 196c140 0 246 96 246 232 0 132-106 226-246 226S144 560 144 428c0-136 106-232 246-232z', C.white, { grainId: 'gFur', breakId: 'bFur', ow: 3.6 })}
<!-- 脸颊绒毛 -->
${patch('M144 452c-30 34-34 84-6 122 26 34 66 46 96 30-34-40-52-92-52-152z', C.white, { grainId: 'gFur2', breakId: 'bFur', ow: 3 })}
${patch('M636 452c30 34 34 84 6 122-26 34-66 46-96 30 34-40 52-92 52-152z', C.white, { grainId: 'gFur2', breakId: 'bFur', ow: 3 })}
<!-- 头顶绒毛 -->
${patch('M300 216c30-24 150-24 180 0-30 22-150 22-180 0z', C.white, { grainId: 'gFur', breakId: 'bFur', ow: 2.6 })}
<!-- 蝴蝶结 -->
${patch('M390 196c-46-56-116-52-118 0 2 52 72 56 118 0z', C.coral, { grainId: 'g30', breakId: 'b30', ow: 3 })}
${patch('M390 196c46-56 116-52 118 0-2 52-72 56-118 0z', C.coral, { grainId: 'g30', breakId: 'b30', ow: 3 })}
${satin(390, 198, 26, 30, C.gold, { grainId: 'g90' })}
<!-- 鼻子 -->
${patch('M366 520h48l-24 30z', C.coral, { grainId: 'g0', breakId: 'b90', ow: 2.6 })}
${run('M390 550v26M390 576c-16 18-42 18-56 2M390 576c16 18 42 18 56 2', { color: C.ink, w: 4, dash: '200 0' })}
<!-- 胡须 -->
${run('M300 566l-92 14M304 588l-88 30M480 566l92 14M476 588l88 30', { color: C.chestnut, w: 2.2, dash: '9 7', op: 0.75 })}
`
}

function lunaEyes() {
  return EYE.map(
    (e) => `
<ellipse cx="${e.cx}" cy="${e.cy}" rx="40" ry="46" fill="${C.cream}"/>
<ellipse cx="${e.cx}" cy="${e.cy}" rx="40" ry="46" fill="url(#g90)"/>
<ellipse cx="${e.cx}" cy="${e.cy}" rx="40" ry="46" fill="none" stroke="${C.ink}" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="6 4"/>`,
  ).join('')
}

function pupilSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${EYE_S}" height="${EYE_S}" viewBox="0 0 ${EYE_S} ${EYE_S}">
${defs()}
<g filter="url(#thread)">
<circle cx="51.5" cy="51.5" r="30" fill="${C.ink}"/>
<circle cx="51.5" cy="51.5" r="30" fill="url(#g90)"/>
<circle cx="51.5" cy="51.5" r="13" fill="#000"/>
<circle cx="63" cy="40" r="7.5" fill="${C.white}"/>
<circle cx="42" cy="62" r="3.6" fill="${C.white}" fill-opacity=".7"/>
</g>
</svg>`
}

function lunaSvg({ withEyes, maskEyes }) {
  const body = lunaBody() + (withEyes ? lunaEyes() : '')
  const mask = maskEyes
    ? `<mask id="eyeHoles"><rect width="780" height="770" fill="#fff"/>${EYE.map(
        (e) => `<rect x="${e.x}" y="${e.y}" width="${EYE_S}" height="${EYE_S}" fill="#000"/>`,
      ).join('')}</mask>`
    : ''
  return `<svg xmlns="http://www.w3.org/2000/svg" width="780" height="770" viewBox="0 0 780 770">
${defs()}
${mask}
<g${maskEyes ? ' mask="url(#eyeHoles)"' : ''}>
${body}
</g>
</svg>`
}

/* ============================================================
   2. 案例封面（1600×900）
   ============================================================ */
function coverSet() {
  return svg(1600, 900, `
<!-- 帆布包 -->
${patch('M560 330h480l-40 430H600z', C.oat, { grainId: 'g90', breakId: 'b30', ow: 4 })}
${patch('M600 330c0-110 80-170 200-170s200 60 200 170h-70c0-70-50-110-130-110s-130 40-130 110z', C.chestnut, { grainId: 'g30', breakId: 'b30', ow: 4 })}
${run('M640 400h320M640 470h320M640 540h200', { color: C.chestnut, w: 3, dash: '10 8', op: 0.5 })}
${flower(800, 640, 34, C.coral, C.gold)}
<!-- 小皮具 -->
${patch('M1060 520h260c22 0 40 18 40 40v150c0 22-18 40-40 40h-260c-22 0-40-18-40-40V560c0-22 18-40 40-40z', C.chestnut, { grainId: 'g60', breakId: 'b30', ow: 4 })}
${run('M1060 600h260', { color: C.cream, w: 3, dash: '8 6', op: 0.6 })}
${knot(1190, 560, 10, C.gold)}
<!-- 价签 -->
${patch('M250 420h190c14 0 26 12 26 26v92c0 14-12 26-26 26H250c-14 0-26-12-26-26v-92c0-14 12-26 26-26z', C.coral, { grainId: 'g30', breakId: 'b30', ow: 3 })}
${run('M260 470h160M260 520h110', { color: C.cream, w: 3, dash: '8 6', op: 0.8 })}
<!-- 购物车按钮 -->
${patch('M1240 240h260c16 0 28 12 28 28v70c0 16-12 28-28 28h-260c-16 0-28-12-28-28v-70c0-16 12-28 28-28z', C.gold, { grainId: 'g30', breakId: 'b30', ow: 3 })}
${run('M1290 303h160', { color: C.ink, w: 4, dash: '10 8' })}
<!-- 枝叶 -->
${leaf(150, 700, 46, -28)}
${leaf(220, 760, 42, 18)}
${leaf(1380, 700, 44, 26)}
${leaf(1440, 770, 40, -20)}
${leaf(330, 250, 38, 40)}
${knot(1400, 180, 9, C.sage)}
${knot(120, 180, 8, C.coral)}
`)
}

function coverMidas() {
  return svg(1600, 900, `
<!-- 笔记本电脑 -->
${patch('M380 260h840c20 0 36 16 36 36v420c0 20-16 36-36 36H380c-20 0-36-16-36-36V296c0-20 16-36 36-36z', C.ink, { grainId: 'g90', breakId: 'b30', ow: 4 })}
${patch('M300 752h1000c18 0 30 14 30 30 0 18-14 32-30 32H300c-16 0-30-14-30-32 0-16 14-30 30-30z', C.chestnut, { grainId: 'g0', breakId: 'b90', ow: 4 })}
<!-- 屏幕里的色块 -->
${patch('M420 300h240v130H420z', C.gold, { grainId: 'g30', breakId: 'b30', ow: 3 })}
${patch('M690 300h240v130H690z', C.blue, { grainId: 'g30', breakId: 'b30', ow: 3 })}
${patch('M960 300h240v130H960z', C.coral, { grainId: 'g30', breakId: 'b30', ow: 3 })}
${patch('M420 460h510v210H420z', C.cream, { grainId: 'g90', breakId: 'b30', ow: 3 })}
${patch('M960 460h240v210H960z', C.sage, { grainId: 'g60', breakId: 'b30', ow: 3 })}
<!-- 柱状图 -->
${patch('M470 640h60v-110h-60z', C.gold, { grainId: 'g90', breakId: 'b30', ow: 2.4 })}
${patch('M550 640h60v-160h-60z', C.coral, { grainId: 'g90', breakId: 'b30', ow: 2.4 })}
${patch('M630 640h60v-90h-60z', C.blue, { grainId: 'g90', breakId: 'b30', ow: 2.4 })}
${patch('M710 640h60v-190h-60z', C.sage, { grainId: 'g90', breakId: 'b30', ow: 2.4 })}
<!-- 光标 -->
${patch('M1020 520l120 40-52 24 30 56-26 14-30-56-44 34z', C.cream, { grainId: 'g30', breakId: 'b30', ow: 3 })}
<!-- 几何立方 -->
${patch('M1320 300l120 60v120l-120 60-120-60V360z', C.gold, { grainId: 'g30', breakId: 'b30', ow: 3 })}
${patch('M1200 360l120 60 120-60', C.chestnut, { grainId: 'g30', breakId: 'b30', ow: 2.4 })}
${patch('M1420 620l100 50v100l-100 50-100-50V670z', C.blue, { grainId: 'g30', breakId: 'b30', ow: 3 })}
${knot(140, 200, 10, C.gold)}
${knot(150, 700, 9, C.coral)}
${leaf(120, 420, 40, -30)}
`, { bgColor: C.oat })
}

function coverBee() {
  const hex = (cx, cy, r) => {
    const pts = []
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i
      pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`)
    }
    return `M${pts.join('L')}z`
  }
  return svg(1600, 900, `
${patch(hex(520, 300, 96), C.gold, { grainId: 'g30', breakId: 'b30', ow: 4 })}
${patch(hex(690, 300, 96), C.gold, { grainId: 'g30', breakId: 'b30', ow: 4 })}
${patch(hex(605, 450, 96), C.gold, { grainId: 'g30', breakId: 'b30', ow: 4 })}
${patch(hex(775, 450, 96), C.cream, { grainId: 'g30', breakId: 'b30', ow: 4 })}
${patch(hex(860, 300, 96), C.cream, { grainId: 'g30', breakId: 'b30', ow: 4 })}
${patch(hex(690, 600, 96), C.gold, { grainId: 'g30', breakId: 'b30', ow: 4 })}
<!-- 蜜蜂 -->
${satin(1180, 330, 74, 52, C.gold, { grainId: 'g0' })}
${patch('M1130 330h100', C.ink, { grainId: 'g90', breakId: 'b30', ow: 2 })}
${run('M1150 300v60M1190 296v68', { color: C.ink, w: 7, dash: '200 0' })}
${patch('M1160 276c-30-60-90-70-110-30 20 40 70 50 110 30z', C.frost, { grainId: 'g30', breakId: 'b30', ow: 2.4 })}
${patch('M1200 276c30-60 90-70 110-30-20 40-70 50-110 30z', C.frost, { grainId: 'g30', breakId: 'b30', ow: 2.4 })}
<!-- 胶片格 -->
${patch('M1040 560h420c18 0 32 14 32 32v140c0 18-14 32-32 32h-420c-18 0-32-14-32-32V592c0-18 14-32 32-32z', C.ink, { grainId: 'g90', breakId: 'b30', ow: 4 })}
${patch('M1090 600h110v124h-110z', C.coral, { grainId: 'g30', breakId: 'b30', ow: 2.4 })}
${patch('M1230 600h110v124h-110z', C.blue, { grainId: 'g30', breakId: 'b30', ow: 2.4 })}
${patch('M1370 600h60v124h-60z', C.gold, { grainId: 'g30', breakId: 'b30', ow: 2.4 })}
<!-- 播放三角 -->
${patch('M180 620l110 60-110 60z', C.coral, { grainId: 'g30', breakId: 'b30', ow: 3 })}
${knot(200, 180, 10, C.gold)}
${knot(1500, 180, 9, C.coral)}
`, { bgColor: '#1F2933' })
}

function coverOrta() {
  return svg(1600, 900, `
<!-- 大色块 -->
${patch('M120 150h620c30 0 54 24 54 54v250c0 30-24 54-54 54H120c-30 0-54-24-54-54V204c0-30 24-54 54-54z', C.gold, { grainId: 'g30', breakId: 'b30', ow: 4 })}
${patch('M840 150h640c30 0 54 24 54 54v250c0 30-24 54-54 54H840c-30 0-54-24-54-54V204c0-30 24-54 54-54z', C.blue, { grainId: 'g30', breakId: 'b30', ow: 4 })}
${patch('M120 560h420c30 0 54 24 54 54v180c0 30-24 54-54 54H120c-30 0-54-24-54-54V614c0-30 24-54 54-54z', C.coral, { grainId: 'g30', breakId: 'b30', ow: 4 })}
${patch('M640 560h840c30 0 54 24 54 54v180c0 30-24 54-54 54H640c-30 0-54-24-54-54V614c0-30 24-54 54-54z', C.sage, { grainId: 'g30', breakId: 'b30', ow: 4 })}
<!-- 圆与弧 -->
${satin(300, 330, 96, 96, C.cream, { grainId: 'g90' })}
${satin(300, 330, 48, 48, C.coral, { grainId: 'g90' })}
${patch('M1100 330c0-70 56-126 126-126s126 56 126 126-56 126-126 126-126-56-126-126z', C.cream, { grainId: 'g60', breakId: 'b30', ow: 3 })}
${patch('M1180 330l90-52v104z', C.gold, { grainId: 'g30', breakId: 'b30', ow: 3 })}
<!-- 活动卡片 -->
${patch('M160 620h340c16 0 28 12 28 28v120c0 16-12 28-28 28H160c-16 0-28-12-28-28V648c0-16 12-28 28-28z', C.cream, { grainId: 'g90', breakId: 'b30', ow: 3 })}
${run('M190 680h260M190 730h180', { color: C.ink, w: 4, dash: '10 8' })}
${patch('M720 620h700c16 0 28 12 28 28v120c0 16-12 28-28 28H720c-16 0-28-12-28-28V648c0-16 12-28 28-28z', C.cream, { grainId: 'g90', breakId: 'b30', ow: 3 })}
${flower(800, 710, 34, C.coral, C.gold)}
${flower(930, 710, 30, C.blue, C.gold)}
${flower(1060, 710, 34, C.gold, C.cream)}
${flower(1190, 710, 30, C.coral, C.gold)}
${knot(1500, 330, 12, C.gold)}
${knot(1440, 300, 8, C.cream)}
`, { bgColor: C.cream })
}

function coverForm() {
  return svg(1600, 900, `
<!-- 模块化住宅 -->
${patch('M240 420h380v230H240z', C.coral, { grainId: 'g90', breakId: 'b30', ow: 4 })}
${patch('M620 420h380v230H620z', C.cream, { grainId: 'g90', breakId: 'b30', ow: 4 })}
${patch('M1000 420h380v230h-380z', C.ink, { grainId: 'g90', breakId: 'b30', ow: 4 })}
${patch('M240 420l190-120 190 120z', C.chestnut, { grainId: 'g30', breakId: 'b30', ow: 4 })}
${patch('M620 420l190-120 190 120z', C.chestnut, { grainId: 'g30', breakId: 'b30', ow: 4 })}
${patch('M1000 420l190-120 190 120z', C.chestnut, { grainId: 'g30', breakId: 'b30', ow: 4 })}
<!-- 窗 -->
${patch('M300 480h110v90H300z', C.frost, { grainId: 'g0', breakId: 'b90', ow: 3 })}
${patch('M700 480h110v90H700z', C.frost, { grainId: 'g0', breakId: 'b90', ow: 3 })}
${patch('M1090 480h110v90h-110z', C.gold, { grainId: 'g0', breakId: 'b90', ow: 3 })}
<!-- ø 标记 -->
${patch('M700 700h200c22 0 40 18 40 40v100c0 22-18 40-40 40H700c-22 0-40-18-40-40V740c0-22 18-40 40-40z', C.coral, { grainId: 'g30', breakId: 'b30', ow: 4 })}
${patch('M720 730h160c16 0 28 12 28 28v64c0 16-12 28-28 28H720c-16 0-28-12-28-28v-64c0-16 12-28 28-28z', C.cream, { grainId: 'g30', breakId: 'b30', ow: 3 })}
${run('M700 880l220-160', { color: C.ink, w: 8, dash: '200 0' })}
<!-- 尺寸标注 -->
${run('M240 700h380M240 690v20M620 690v20', { color: C.chestnut, w: 3, dash: '10 8', op: 0.7 })}
${run('M1000 700h380M1000 690v20M1380 690v20', { color: C.chestnut, w: 3, dash: '10 8', op: 0.7 })}
${knot(160, 220, 10, C.gold)}
${knot(1460, 220, 10, C.blue)}
${leaf(130, 780, 40, -24)}
${leaf(1420, 780, 40, 24)}
`, { bgColor: C.oat })
}

function coverP54() {
  return svg(1600, 900, `
<!-- 仪表 -->
${patch('M560 300h480c26 0 46 20 46 46v180c0 26-20 46-46 46H560c-26 0-46-20-46-46V346c0-26 20-46 46-46z', C.ink, { grainId: 'g90', breakId: 'b30', ow: 4 })}
${patch('M620 500a180 180 0 0 1 360 0z', C.gold, { grainId: 'g30', breakId: 'b30', ow: 3 })}
${patch('M680 500a120 120 0 0 1 240 0z', C.coral, { grainId: 'g30', breakId: 'b30', ow: 3 })}
${patch('M740 500a60 60 0 0 1 120 0z', C.blue, { grainId: 'g30', breakId: 'b30', ow: 3 })}
<!-- 输电塔 -->
${run('M300 800V320M300 320l-90 480M300 320l90 480M210 500h180M230 400h140', { color: C.chestnut, w: 5, dash: '200 0' })}
${run('M180 340h240', { color: C.chestnut, w: 5, dash: '200 0' })}
<!-- 数据块 -->
${patch('M1130 300h300c18 0 32 14 32 32v100c0 18-14 32-32 32h-300c-18 0-32-14-32-32V332c0-18 14-32 32-32z', C.sage, { grainId: 'g30', breakId: 'b30', ow: 3 })}
${patch('M1130 500h300c18 0 32 14 32 32v100c0 18-14 32-32 32h-300c-18 0-32-14-32-32V532c0-18 14-32 32-32z', C.gold, { grainId: 'g30', breakId: 'b30', ow: 3 })}
${patch('M1130 700h300c18 0 32 14 32 32v80c0 18-14 32-32 32h-300c-18 0-32-14-32-32v-80c0-18 14-32 32-32z', C.blue, { grainId: 'g30', breakId: 'b30', ow: 3 })}
${run('M1170 350h200M1170 400h140', { color: C.cream, w: 4, dash: '10 8' })}
${run('M1170 550h200M1170 600h160', { color: C.ink, w: 4, dash: '10 8' })}
${run('M1170 750h200M1170 790h120', { color: C.cream, w: 4, dash: '10 8' })}
${knot(140, 180, 10, C.gold)}
${knot(1480, 820, 10, C.coral)}
`, { bgColor: C.frost })
}

/* ============================================================
   3. 评价头像（96×96）
   ============================================================ */
function petFace(kind) {
  const base = { g0: C.cream, g1: C.coral }
  if (kind === 'shiba') base.g0 = C.gold
  if (kind === 'black') base.g0 = C.ink
  if (kind === 'calico') base.g0 = C.cream
  const eyeFill = kind === 'black' ? C.cream : C.ink
  const body = `
${patch('M48 8c22 0 38 16 38 38 0 22-16 42-38 42S10 68 10 46C10 24 26 8 48 8z', base.g0, { grainId: 'gFur', breakId: 'bFur', ow: 2.6 })}
${patch('M20 26l6-20 14 14z', base.g0, { grainId: 'gFur2', breakId: 'bFur', ow: 2.2 })}
${patch('M76 26l-6-20-14 14z', base.g0, { grainId: 'gFur2', breakId: 'bFur', ow: 2.2 })}
${kind === 'calico' ? patch('M24 26c8-10 20-12 26-6-6 10-18 14-26 6z', C.gold, { grainId: 'g30', breakId: 'b30', ow: 2 }) : ''}
${kind === 'calico' ? patch('M72 26c-8-10-20-12-26-6 6 10 18 14 26 6z', C.ink, { grainId: 'g30', breakId: 'b30', ow: 2 }) : ''}
${satin(36, 46, 5, 6, eyeFill, { grainId: 'g90', ow: 1.6, dash: '3 2' })}
${satin(60, 46, 5, 6, eyeFill, { grainId: 'g90', ow: 1.6, dash: '3 2' })}
${patch('M44 56h8l-4 5z', C.coral, { grainId: 'g0', breakId: 'b90', ow: 1.6, dash: '3 2' })}
${run('M48 61v4M48 65c-4 4-10 4-13 0M48 65c4 4 10 4 13 0', { color: kind === 'black' ? C.cream : C.ink, w: 2, dash: '200 0' })}
`
  return svg(96, 96, body, { bgColor: C.oat, border: false })
}

/* ============================================================
   4. 奖项证书（720×995）
   ============================================================ */
function certificate(kind) {
  const accent = [C.gold, C.blue, C.coral, C.sage, C.chestnut][kind % 5]
  const rosette = []
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180
    rosette.push(
      `<ellipse cx="${(360 + Math.cos(a) * 120).toFixed(1)}" cy="${(330 + Math.sin(a) * 120).toFixed(1)}" rx="54" ry="30" fill="${accent}" transform="rotate(${i * 30} ${(360 + Math.cos(a) * 120).toFixed(1)} ${(330 + Math.sin(a) * 120).toFixed(1)})"/>`,
    )
  }
  return svg(720, 995, `
${patch('M60 60h600v875H60z', C.cream, { grainId: 'g90', breakId: 'b30', ow: 3 })}
${run('M96 96h528v803H96z', { color: accent, w: 3, dash: '12 9' })}
<g filter="url(#thread)">${rosette.join('')}</g>
${satin(360, 330, 96, 96, C.cream, { grainId: 'g90' })}
${satin(360, 330, 60, 60, accent, { grainId: 'g60' })}
${knot(360, 330, 12, C.cream)}
${patch('M300 470l60 130 60-130z', accent, { grainId: 'g30', breakId: 'b30', ow: 2.4 })}
${patch('M420 470l-60 130-60-130z', C.chestnut, { grainId: 'g30', breakId: 'b30', ow: 2.4 })}
${run('M160 660h400M160 710h400M160 760h280', { color: C.chestnut, w: 4, dash: '14 10', op: 0.55 })}
${flower(180, 860, 26, accent, C.gold)}
${flower(540, 860, 26, C.coral, C.gold)}
${run('M300 860h120', { color: C.ink, w: 3, dash: '10 8', op: 0.6 })}
`, { bgColor: C.oat })
}

/* ============================================================
   5. About 页素材
   ============================================================ */
function aboutCover() {
  const items = []
  for (let i = 0; i < 14; i++) {
    const x = 120 + i * 130
    const y = 300 + Math.sin(i * 0.9) * 90
    items.push(flower(x, y, 28, [C.coral, C.gold, C.blue, C.sage][i % 4], C.cream))
    items.push(leaf(x + 30, y + 50, 26, 30 + i * 20))
  }
  return svg(2000, 872, `
${patch('M0 560c260-120 520-120 780 0s520 120 780 0 260-90 440-30v342H0z', C.sage, { grainId: 'g30', breakId: 'b30', ow: 4 })}
${patch('M0 700c300-90 600-90 900 0s600 90 1100 0v172H0z', C.chestnut, { grainId: 'g30', breakId: 'b30', ow: 4 })}
${items.join('')}
${knot(200, 180, 14, C.gold)}
${knot(1800, 200, 12, C.coral)}
${knot(1000, 120, 12, C.blue)}
`, { bgColor: C.frost })
}

function founder() {
  return svg(306, 392, `
${patch('M40 392c0-90 50-140 113-140s113 50 113 140z', C.blue, { grainId: 'g90', breakId: 'b30', ow: 3 })}
${patch('M153 60c48 0 82 36 82 84 0 48-34 86-82 86s-82-38-82-86c0-48 34-84 82-84z', C.oat, { grainId: 'gFur', breakId: 'bFur', ow: 3 })}
${patch('M71 130c0-48 34-84 82-84s82 36 82 84c-18-26-48-40-82-40s-64 14-82 40z', C.chestnut, { grainId: 'gFur2', breakId: 'bFur', ow: 2.6 })}
${satin(122, 150, 7, 8, C.ink, { grainId: 'g90', ow: 1.8, dash: '3 2' })}
${satin(184, 150, 7, 8, C.ink, { grainId: 'g90', ow: 1.8, dash: '3 2' })}
${patch('M143 186h20l-10 12z', C.coral, { grainId: 'g0', breakId: 'b90', ow: 1.8, dash: '3 2' })}
${run('M153 198v8M153 206c-8 8-20 8-26 0M153 206c8 8 20 8 26 0', { color: C.ink, w: 2.4, dash: '200 0' })}
${run('M40 392h226', { color: C.chestnut, w: 2.4, dash: '8 6', op: 0.6 })}
`, { bgColor: C.cream })
}

function lunaAvatar() {
  return svg(120, 120, `
${patch('M60 16c26 0 44 20 44 44 0 26-18 44-44 44S16 86 16 60c0-24 18-44 44-44z', C.white, { grainId: 'gFur', breakId: 'bFur', ow: 3 })}
${patch('M26 32l10-24 18 18z', C.white, { grainId: 'gFur2', breakId: 'bFur', ow: 2.6 })}
${patch('M94 32L84 8 66 26z', C.white, { grainId: 'gFur2', breakId: 'bFur', ow: 2.6 })}
${patch('M60 18c-12-14-30-13-30 0s18 14 30 0z', C.coral, { grainId: 'g30', breakId: 'b30', ow: 2.2 })}
${patch('M60 18c12-14 30-13 30 0s-18 14-30 0z', C.coral, { grainId: 'g30', breakId: 'b30', ow: 2.2 })}
${satin(44, 60, 7, 8, C.ink, { grainId: 'g90', ow: 2, dash: '3 2' })}
${satin(76, 60, 7, 8, C.ink, { grainId: 'g90', ow: 2, dash: '3 2' })}
${patch('M54 76h12l-6 7z', C.coral, { grainId: 'g0', breakId: 'b90', ow: 2, dash: '3 2' })}
${run('M60 83v5M60 88c-5 5-13 5-17 0M60 88c5 5 13 5 17 0', { color: C.ink, w: 2.4, dash: '200 0' })}
`, { bgColor: C.coral, border: false })
}

/* ---------------- 输出 ---------------- */
console.log('生成刺绣素材 → public/img')
write('cat/eyes.svg', lunaSvg({ withEyes: true, maskEyes: false }))
write('cat/base.svg', lunaSvg({ withEyes: false, maskEyes: true }))
write('cat/pupil-0.svg', pupilSvg())
write('cat/pupil-1.svg', pupilSvg())
write('case-set-cover.svg', coverSet())
write('case-midas-cover.svg', coverMidas())
write('case-bee-cover.svg', coverBee())
write('case-orta-cover.svg', coverOrta())
write('case-form-cover.svg', coverForm())
write('case-p54-cover.svg', coverP54())
write('review-anton.svg', petFace('calico'))
write('review-sveta.svg', petFace('white'))
write('review-danil.svg', petFace('shiba'))
write('review-altynai.svg', petFace('black'))
write('review-alexandra.svg', petFace('calico'))
write('awards/wdod.svg', certificate(0))
write('awards/cssda-ui.svg', certificate(1))
write('awards/cssda-ux.svg', certificate(2))
write('awards/cssda-inn.svg', certificate(3))
write('awards/wd.svg', certificate(4))
write('about-cover.svg', aboutCover())
write('yana-behind.svg', founder())
write('luna.svg', lunaAvatar())
console.log('完成')
