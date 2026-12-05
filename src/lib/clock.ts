import { thread } from './theme'

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
const DIGITS: Record<string, string> = {
  '0': '01110 10001 10011 10101 11001 10001 01110',
  '1': '00100 01100 00100 00100 00100 00100 01110',
  '2': '01110 10001 00001 00010 00100 01000 11111',
  '3': '11110 00001 00001 01110 00001 00001 11110',
  '4': '00010 00110 01010 10010 11111 00010 00010',
  '5': '11111 10000 11110 00001 00001 10001 01110',
  '6': '00110 01000 10000 11110 10001 10001 01110',
  '7': '11111 00001 00010 00100 01000 01000 01000',
  '8': '01110 10001 10001 01110 10001 10001 01110',
  '9': '01110 10001 10001 01111 00001 00010 01100',
}

/**
 * 页脚时钟：点阵数字（小时用金线、分钟用奶白线）+ 指针钟 + 日期，
 * 时区 Asia/Ho_Chi_Minh。与原站实现一致，仅换色。
 */
export function installClock(): () => void {
  const canvas = document.getElementById('time') as HTMLCanvasElement | null
  const dateEl = document.getElementById('date')
  const hh = document.getElementById('hh')
  const mm = document.getElementById('mm')
  const ss = document.getElementById('ss')
  if (!canvas || !dateEl || !hh || !mm || !ss) return () => {}

  const t = thread()
  const ctx = canvas.getContext('2d')!
  const pad = (n: number) => (n < 10 ? '0' : '') + n

  const drawDigit = (d: string, color: string, x: number) => {
    DIGITS[d].split(' ').forEach((row, r) => {
      for (let a = 0; a < 5; a++) {
        if (row[a] !== '1') continue
        ctx.fillStyle = color
        ctx.beginPath()
        ctx.arc(x + 8 * a + 2.8, 3 + 8 * r + 2.8, 2.8, 0, 7)
        ctx.fill()
      }
    })
  }

  const tick = () => {
    const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Ho_Chi_Minh' }))
    const h = now.getHours()
    const m = now.getMinutes()
    const s = now.getSeconds()

    ctx.clearRect(0, 0, 200, 56)
    const hs = pad(h)
    const ms = pad(m)
    drawDigit(hs[0], t.gold, 3)
    drawDigit(hs[1], t.gold, 47)
    ctx.fillStyle = t.gold
    ;[2, 4].forEach((r) => {
      ctx.beginPath()
      ctx.arc(96, 3 + 8 * r + 2.8, 2.8, 0, 7)
      ctx.fill()
    })
    drawDigit(ms[0], t.cream, 107)
    drawDigit(ms[1], t.cream, 151)

    dateEl.textContent = `${now.getDate()} ${MONTHS[now.getMonth()]} · ho chi minh`
    hh.setAttribute('transform', `rotate(${(h % 12) * 30 + m / 2} 50 50)`)
    mm.setAttribute('transform', `rotate(${6 * m + s / 10} 50 50)`)
    ss.setAttribute('transform', `rotate(${6 * s} 50 50)`)
  }

  tick()
  const id = window.setInterval(tick, 1000)
  return () => window.clearInterval(id)
}
