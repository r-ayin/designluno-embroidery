/**
 * Cookie 同意条：滚动过半或 9 秒后出现；accept all / reject / customize / save choice；
 * 选择写入 localStorage['luno_consent']；window.openCookieSettings 可随时重开。
 * 与原站 [cookies] 模块行为一致（文案一字不改）。
 */
const KEY = 'luno_consent'
const CATEGORIES: [string, string, string, number][] = [
  ['necessary', 'Necessary', 'Keeps the site working, always on', 1],
  ['preferences', 'Preferences', 'Remembers your settings', 0],
  ['analytics', 'Analytics', 'Helps us understand how the site is used', 0],
  ['marketing', 'Marketing', 'Used for ads and remarketing', 0],
]

export function installCookies(): () => void {
  const doc = document

  const style = doc.createElement('style')
  style.textContent = `
  #ck{position:fixed;right:20px;bottom:20px;z-index:900;width:min(420px,calc(100vw - 40px));max-width:360px;padding:16px 16px 14px;border-radius:var(--r);transform:translateY(24px);opacity:0;pointer-events:none;transition:transform .45s cubic-bezier(.2,.8,.2,1),opacity .35s}
  #ck.on{transform:none;opacity:1;pointer-events:auto}
  #ck h3{display:none;margin:0 0 8px;font:400 18px/1.4 "Inter Variable",Inter,sans-serif}
  #ck p{margin:0;font-size:13px;line-height:1.4}
  #ck .row{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}
  #ck button{font:400 14px/1 "Inter Variable",Inter,sans-serif;letter-spacing:-0.01em;height:36px;padding:0 18px;border-radius:var(--r-btn);cursor:pointer;transition:transform .2s,background .2s}
  #ck .pr{display:none;margin-top:14px;flex-direction:column;gap:8px}
  #ck.cu .pr{display:flex}
  #ck.cu .lead{display:none}
  #ck label{display:flex;justify-content:space-between;align-items:center;gap:12px;border-radius:var(--r-in);padding:10px 14px;font-size:14px;line-height:1.4;cursor:pointer}
  #ck label small{display:block;font-size:12px;line-height:1.4;margin-top:2px}
  #ck input{appearance:none;-webkit-appearance:none;flex:none;width:36px;height:20px;border-radius:var(--r-btn);position:relative;transition:background .2s;margin:0;cursor:pointer}
  #ck input:before{content:"";position:absolute;left:2px;top:2px;width:16px;height:16px;border-radius:50%;transition:transform .2s}
  #ck input:checked:before{transform:translateX(16px)}
  #ck input:disabled{opacity:.5;cursor:default}
  #ck .sv{display:none}
  #ck.cu .sv{display:inline-block}
  #ck.cu .cz{display:none}
  @media(max-width:809px){#ck{left:12px;right:12px;bottom:12px;width:auto;max-width:none;padding:12px 14px}#ck .row button{flex:1;padding:0 10px}}
  @media(prefers-reduced-motion:reduce){#ck{transition:none}}
  `
  doc.head.appendChild(style)

  const read = (): Record<string, number> | null => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || 'null')
    } catch {
      return null
    }
  }
  const write = (v: Record<string, number>) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(v))
    } catch {
      /* 隐私模式下忽略 */
    }
  }

  function build() {
    const el = doc.createElement('div')
    el.id = 'ck'
    el.setAttribute('role', 'dialog')
    el.setAttribute('aria-label', 'Cookie preferences')
    el.innerHTML =
      '<h3>we use cookies</h3><p class="lead">we use cookies to make the site work and, with your consent, to understand how it is used, you can change your choice anytime <a href="/cookies/" style="text-decoration:underline;text-underline-offset:2px">cookie policy</a></p><div class="pr">' +
      CATEGORIES.map(
        (c) =>
          `<label><span>${c[1]}<small>${c[2]}</small></span><input type="checkbox" data-c="${c[0]}"${
            c[3] ? ' checked disabled' : ''
          }></label>`,
      ).join('') +
      '</div><div class="row"><button class="ok" data-a="all">accept all</button><button data-a="none">reject</button><button class="cz" data-a="cu">customize</button><button class="sv" data-a="save">save choice</button></div>'
    doc.body.appendChild(el)

    el.addEventListener('click', (e) => {
      const action = (e.target as HTMLElement).getAttribute?.('data-a')
      if (!action) return
      if (action === 'cu') {
        el.classList.add('cu')
        return
      }
      const choice: Record<string, number> = { necessary: 1, preferences: 0, analytics: 0, marketing: 0 }
      if (action === 'all') choice.preferences = choice.analytics = choice.marketing = 1
      if (action === 'save') {
        el.querySelectorAll<HTMLInputElement>('input[data-c]').forEach((inp) => {
          choice[inp.getAttribute('data-c')!] = inp.checked ? 1 : 0
        })
      }
      write(choice)
      el.classList.remove('on')
      setTimeout(() => el.remove(), 500)
    })

    let shown = false
    const show = () => {
      if (shown) return
      shown = true
      window.removeEventListener('scroll', onScroll)
      el.classList.add('on')
    }
    const onScroll = () => {
      if (window.scrollY > 0.5 * window.innerHeight) show()
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    const timer = window.setTimeout(show, 9000)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.clearTimeout(timer)
    }
  }

  let stored = read()
  let cleanup: (() => void) | null = null
  if (!stored) {
    if (doc.body) cleanup = build()
    else doc.addEventListener('DOMContentLoaded', () => (cleanup = build()))
  }

  ;(window as any).openCookieSettings = () => {
    doc.getElementById('ck')?.remove()
    stored = null
    cleanup?.()
    cleanup = build()
  }

  return () => {
    cleanup?.()
    style.remove()
  }
}
