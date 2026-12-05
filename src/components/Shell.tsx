import type { ReactNode } from 'react'
import { Star } from './Ornaments'

const NAV = [
  { href: '/about/', label: '#about' },
  { href: '/#services', label: '#services' },
  { href: '/cases/', label: '#cases' },
  { href: '/blog/', label: '#blog' },
  { href: '/#contacts', label: '#contact' },
]

export function Header({ home = false }: { home?: boolean }) {
  const prefix = home ? '' : '/'
  return (
    <header className="header">
      <a className="logo" href={home ? '#top' : '/'} aria-label="lunö home">
<img className="logo-mark" src="/img/logo.webp" alt="lunö" decoding="async" />
      </a>
      <nav className="nav">
        {NAV.map((n) => (
          <a key={n.label} href={home ? n.href.replace('/#', '#').replace(/^\/$/, '#top') : n.href}>
            {n.label}
          </a>
        ))}
      </nav>
      <a className="btn btn-pink" href={`${prefix}#contacts`}>
        <i />
        discuss a&nbsp;project
      </a>
    </header>
  )
}

export function Contacts() {
  return (
    <section id="contacts" className="contacts">
      <h2 className="sr">contact lunö studio</h2>
      <p className="wordmark wm-t" aria-hidden="true">
        cöntact us
      </p>
      <div className="c-card">
        <div className="c-inner">
          <div className="luna">
            <img src="/img/luna.webp" alt="Luna, the studio founder’s cat" loading="lazy" decoding="async" />
            <div>
              <span>Luna, founder’s cat</span>
              <p>
                tell us what you’re building and when you’d like to launch
                <br />
                we reply within 24 hours
              </p>
            </div>
          </div>
          <button type="button" className="c-offer">
            <i />
            not sure where to&nbsp;start? get a&nbsp;free 15-minute video review of&nbsp;your site or&nbsp;brand
          </button>
          <form id="form" action="#" method="post">
            <input type="text" name="name" placeholder="name" autoComplete="name" maxLength={80} aria-label="name" />
            <input
              type="text"
              name="phone"
              placeholder="phone (whatsapp or telegram)*"
              autoComplete="tel"
              maxLength={30}
              required
              aria-label="whatsapp or telegram"
            />
            <input
              type="email"
              name="email"
              placeholder="email"
              autoComplete="email"
              maxLength={120}
              aria-label="email"
            />
            <input type="text" name="message" placeholder="message" maxLength={1000} aria-label="message" />
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, width: 0 }}
            />
            <button className="btn btn-pink wide" type="submit">
              <i />
              send request
            </button>
            <p className="form-note" id="formNote" hidden />
          </form>
        </div>
      </div>
    </section>
  )
}

export function Footer({ home = false }: { home?: boolean }) {
  const p = home ? '' : '/'
  return (
    <footer className="footer">
      <div className="f-cols">
        <div>
          <p className="f-h">main</p>
          <a href={`${p}#services`}>services</a>
          <a href={`${p}#faq`}>faq</a>
          <a href={`${p}#contacts`}>contact</a>
        </div>
        <div className="f-pages">
          <p className="f-h">pages</p>
          <a href="/about/">about</a>
          <a href="/cases/">cases</a>
          <a href="/blog/">blog</a>
        </div>
        <div>
          <p className="f-h">contact</p>
          <a href="mailto:hey@designluno.com">hey@designluno.com</a>
          <a href="https://www.instagram.com/dsgn.luno/" target="_blank" rel="noopener">
            instagram
          </a>
          <a href="https://t.me/dsgn_luno" target="_blank" rel="noopener">
            telegram
          </a>
          <a href="https://wa.me/995599906542" target="_blank" rel="noopener">
            whatsapp
          </a>
          <a href="https://www.behance.net/dsgn_luno" target="_blank" rel="noopener">
            behance
          </a>
        </div>
        <div className="f-legal">
          <p className="f-h">legal</p>
          <a href="/privacy/">privacy policy</a>
          <a href="/cookies/">cookie policy</a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              const w = window as unknown as { openCookieSettings?: () => void }
              w.openCookieSettings?.()
            }}
          >
            cookie settings
          </a>
        </div>
      </div>
      <div className="clock">
        <svg className="analog" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="50" fill="#E3E3E3" />
          <g id="ticks" fill="#8a8a8a">
            <circle cx="50" cy="6" r="2" />
            <circle cx="94" cy="50" r="2" />
            <circle cx="50" cy="94" r="2" />
            <circle cx="6" cy="50" r="2" />
          </g>
          <line id="hh" x1="50" y1="50" x2="50" y2="26" stroke="#222" strokeWidth="3.2" strokeLinecap="round" />
          <line id="mm" x1="50" y1="50" x2="50" y2="12" stroke="#222" strokeWidth="2.4" strokeLinecap="round" />
          <line id="ss" x1="50" y1="50" x2="50" y2="14" stroke="#FFB3AD" strokeWidth="2" strokeLinecap="round" />
          <circle cx="50" cy="50" r="3.2" fill="#222" />
        </svg>
        <div className="digital">
          <canvas className="time" id="time" width={200} height={56} style={{ width: 100, height: 28 }} />
          <div className="date" id="date" />
        </div>
      </div>
      <div className="f-art" id="fArt" aria-hidden="true">
        <img src="/img/footer-band.webp" alt="" decoding="async" />
      </div>
    </footer>
  )
}

export function Shell({
  home = false,
  skip = true,
  children,
}: {
  home?: boolean
  skip?: boolean
  children: ReactNode
}) {
  return (
    <>
      {skip && (
        <a className="skip" href="#content">
          skip to&nbsp;content
        </a>
      )}
      <div id="pre" aria-hidden="true" />
      <canvas id="dots" />
      <Header home={home} />
      {children}
      <Footer home={home} />
    </>
  )
}

export { Star }
