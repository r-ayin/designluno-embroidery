import { useEffect } from 'react'
import { Shell, Contacts } from '../components/Shell'
import { POSTS, CATEGORIES } from '../data/blog'

export default function Blog() {
  useEffect(() => {
    const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('.blog-filter button'))
    const cards = Array.from(document.querySelectorAll<HTMLElement>('.blog-grid .bc'))
    const cleanups: (() => void)[] = []
    buttons.forEach((b) => {
      const on = () => {
        const f = b.getAttribute('data-f')
        buttons.forEach((o) => {
          const active = o === b
          o.classList.toggle('on', active)
          o.setAttribute('aria-pressed', active ? 'true' : 'false')
        })
        cards.forEach((c) => {
          c.hidden = !!f && c.getAttribute('data-cat') !== f
        })
      }
      b.addEventListener('click', on)
      cleanups.push(() => b.removeEventListener('click', on))
    })
    return () => cleanups.forEach((fn) => fn())
  }, [])

  return (
    <Shell>
      <main id="content" className="blog">
        <h1>our blog</h1>
        <div className="blog-filter">
          {CATEGORIES.map((c, i) => (
            <button type="button" data-f={c === 'all' ? '' : c} className={i === 0 ? 'on' : undefined} aria-pressed={i === 0} key={c}>
              {c}
            </button>
          ))}
        </div>
        <div className="blog-grid">
          {POSTS.map((p) => (
            <a className="bc" href={`/blog/${p.slug}/`} data-cat={p.cat} key={p.slug}>
              <div className="bc-top">
                <time>{p.date}</time>
                <span className="bc-meta">
                  {p.read} · {p.cat} · {p.author}
                </span>
              </div>
              <h2>{p.title}</h2>
              <div className="bc-bot">
                <p>{p.desc}</p>
                <i className="bl-dot" aria-hidden="true" />
              </div>
            </a>
          ))}
        </div>
      </main>
      <div className="main2 stack">
        <Contacts />
      </div>
    </Shell>
  )
}
