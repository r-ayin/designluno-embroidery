/**
 * 顶栏：滑动高亮布章（.nav-ind）与手机端菜单。
 * 与原站 [nav] 模块行为一致：hover/focus 移动指示器、mouseleave 回到当前页、
 * 移动端注入 .menu-btn 与 .mmenu（条目 60+40*i ms 依次入场）。
 */
export function installNav(): () => void {
  const nav = document.querySelector<HTMLElement>('.header .nav')
  if (!nav) return () => {}

  const ind = document.createElement('i')
  ind.className = 'nav-ind'
  nav.insertBefore(ind, nav.firstChild)

  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a'))
  const path = window.location.pathname
  let active: HTMLAnchorElement | null = null
  links.forEach((a) => {
    const href = a.getAttribute('href') || ''
    if (href.charAt(0) === '/' && href.indexOf('#') < 0 && href.length > 1 && path.indexOf(href) === 0) {
      active = a
    }
  })

  const move = (el: HTMLAnchorElement | null, instant = false) => {
    links.forEach((l) => l.classList.toggle('on', l === el))
    if (!el) {
      ind.classList.remove('go')
      return
    }
    if (!instant && ind.classList.contains('go')) {
      /* 保持过渡 */
    } else {
      ind.style.transition = 'none'
    }
    ind.style.width = el.offsetWidth + 'px'
    ind.style.transform = `translateX(${el.offsetLeft}px)`
    void ind.offsetWidth
    ind.style.transition = ''
    ind.classList.add('go')
  }

  links.forEach((a) => {
    a.addEventListener('mouseenter', () => move(a))
    a.addEventListener('focus', () => move(a))
  })
  nav.addEventListener('mouseleave', () => move(active))
  const onResize = () => move(active, true)
  window.addEventListener('resize', onResize)

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(onResize)
  else onResize()

  /* ---------- 手机菜单 ---------- */
  const header = document.querySelector<HTMLElement>('.header')
  const html = document.documentElement
  let btn: HTMLButtonElement | null = null
  let menu: HTMLElement | null = null

  if (header) {
    btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'menu-btn'
    btn.setAttribute('aria-expanded', 'false')
    btn.setAttribute('aria-label', 'menu')
    btn.innerHTML =
      '<i></i><span>menu</span><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 3l12 12M15 3L3 15"/></svg>'
    header.appendChild(btn)

    menu = document.createElement('nav')
    menu.className = 'mmenu'
    menu.setAttribute('aria-label', 'menu')
    const isHome = path === '/' || path === '/index.html'
    const items: [string, string][] = [
      [isHome ? '#top' : '/', 'home'],
      ...links.map(
        (a) => [a.getAttribute('href') || '', a.textContent!.replace('#', '')] as [string, string],
      ),
    ]
    menu.innerHTML =
      '<div class="mm-list">' +
      items
        .map(
          (it, i) =>
            `<a class="mm-i" href="${it[0]}" style="transition-delay:${60 + 40 * i}ms"><span>${it[1]}</span><em>${(
              '0' +
              (i + 1)
            ).slice(-2)}</em></a>`,
        )
        .join('') +
      `</div><div class="mm-foot" style="transition-delay:${60 + 40 * items.length}ms"><a class="btn btn-dark" href="${
        isHome ? '#contacts' : '/#contacts'
      }"><i></i>discuss a project</a><div class="mm-c"><a href="mailto:hey@designluno.com">hey@designluno.com</a><a href="https://wa.me/995599906542" target="_blank" rel="noopener">whatsapp</a><a href="https://t.me/dsgn_luno" target="_blank" rel="noopener">telegram</a><a href="https://www.instagram.com/dsgn.luno/" target="_blank" rel="noopener">instagram</a><a href="https://www.behance.net/dsgn_luno" target="_blank" rel="noopener">behance</a></div></div>`

    const menuLinks = menu.querySelectorAll<HTMLAnchorElement>('.mm-i')
    if (active) {
      const idx = links.indexOf(active) + 1
      menuLinks[idx]?.classList.add('cur')
    } else if (isHome) {
      menuLinks[0]?.classList.add('cur')
    }
    document.body.appendChild(menu)

    const setOpen = (open: boolean) => {
      html.classList.toggle('menu-open', open)
      btn!.setAttribute('aria-expanded', open ? 'true' : 'false')
    }
    btn.addEventListener('click', () => setOpen(!html.classList.contains('menu-open')))
    menu.addEventListener('click', (e) => {
      const target = e.target as HTMLElement
      if (target.closest('a') || target === menu) setOpen(false)
    })
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false)
    })
    window.addEventListener('resize', () => {
      if (window.innerWidth > 809) setOpen(false)
    })
  }

  return () => {
    window.removeEventListener('resize', onResize)
  }
}
