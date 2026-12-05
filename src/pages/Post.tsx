import type { ReactNode } from 'react'
import { Shell, Contacts } from '../components/Shell'
import { POST_BY_SLUG, POSTS, type Post, type Block } from '../data/blog'

/** 把带链接的片段渲染出来：{t:'text'} | {t:'link', text, href} */
function rich(parts: (string | { l: string; h: string })[]): ReactNode {
  return parts.map((p, i) =>
    typeof p === 'string' ? (
      <span key={i}>{p}</span>
    ) : (
      <a href={p.h} key={i}>
        {p.l}
      </a>
    ),
  )
}

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case 'p':
      return <p>{rich(b.parts)}</p>
    case 'h3s':
      return <h3 className="s">{b.text}</h3>
    case 'lbl':
      return <p className="lbl">{b.text}</p>
    case 'after':
      return <p className="after">{rich(b.parts)}</p>
    case 'bl':
      return (
        <ul className="bl">
          {b.items.map((it, i) => (
            <li key={i}>{rich(it)}</li>
          ))}
        </ul>
      )
    case 'dash':
      return (
        <ul className="dash">
          {b.items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      )
    case 'nl':
      return (
        <ol className="nl">
          {b.items.map((it, i) => (
            <li key={i}>{rich(it)}</li>
          ))}
        </ol>
      )
    case 'table':
      return (
        <div className="tw">
          <table>
            <thead>
              <tr>
                {b.head.map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'chk':
      return (
        <ul className="chk">
          {b.items.map((it) => (
            <li key={it}>
              <label>
                <input type="checkbox" />
                <span>{it}</span>
              </label>
            </li>
          ))}
        </ul>
      )
    case 'sq':
      return (
        <ul className={b.plain ? 'sq plain' : 'sq'}>
          {b.items.map((it, i) => (
            <li key={i}>
              <h3>{it.h3}</h3>
              {it.p && <p>{rich(it.p)}</p>}
            </li>
          ))}
        </ul>
      )
    case 'items':
      return (
        <div className="pc items">
          {b.its.map((it, i) => (
            <div className="it" key={i}>
              <h3>{it.h3}</h3>
              {it.ps.map((p, j) => (
                <p key={j}>{rich(p)}</p>
              ))}
            </div>
          ))}
        </div>
      )
    case 'pq':
      return (
        <blockquote className="pq">
          {b.paras.map((p, i) => (
            <p key={i}>
              {p.b && <b>{p.b}</b>}
              {p.text}
            </p>
          ))}
        </blockquote>
      )
    case 'cta':
      return (
        <p className="cta">
          {b.b && <b>{b.b}</b>}
          {b.parts.length > 0 && ' '}
          {rich(b.parts)}
        </p>
      )
    case 'code':
      return (
        <div className="code">
          <button type="button" className="copy">
            copy template
          </button>
          <pre>{b.text}</pre>
        </div>
      )
    case 'fig':
      return (
        <figure className="p-fig">
          <img src={b.img} alt={b.alt} width={1800} height={1125} loading="lazy" decoding="async" />
        </figure>
      )
    case 'pair':
      return (
        <div className="p-pair">
          {b.imgs.map((im) => (
            <figure className="p-fig" key={im.alt}>
              <img src={im.img} alt={im.alt} width={1800} height={1125} loading="lazy" decoding="async" />
            </figure>
          ))}
        </div>
      )
  }
}

export default function Post({ slug }: { slug: string }) {
  const post: Post | undefined = POST_BY_SLUG[slug]
  if (!post) return null
  const next = post.next.map((s) => POSTS.find((p) => p.slug === s)!).filter(Boolean)

  return (
    <Shell>
      <main id="content" className="post">
        <a className="back" href="/blog/">
          back to&nbsp;all articles
        </a>

        <div className="p-top">
          <h1>{post.title}</h1>
          <time dateTime={post.iso}>{post.date}</time>
        </div>

        <div className="p-lead">
          {post.lead.map((p, i) => (
            <p key={i}>{rich(p)}</p>
          ))}
        </div>

        <figure className="p-cover" data-icon={post.icon}>
          <img
            src={post.cover}
            alt={post.coverAlt}
            width={1800}
            height={1125}
            {...({ fetchpriority: 'high' } as object)}
            decoding="async"
          />
        </figure>

        <article className="p-body">
          {post.sections.map((s, i) => (
            <section
              className={`pr${i === 0 ? ' first' : ''}${i === post.sections.length - 1 ? ' last' : ''}${s.wide ? ' wide' : ''}`}
              key={s.h2}
            >
              <h2>{s.h2}</h2>
              <div className="pc">
                {s.blocks.map((b, j) => (
                  <BlockView b={b} key={j} />
                ))}
              </div>
            </section>
          ))}
        </article>

        <aside className="p-cta" aria-label="work with lunö">
          <p className="label">#next step</p>
          <h2>want this done for your brand?</h2>
          <p>
            {post.cta.service}, {post.cta.price}. see how it went for{' '}
            <a href={post.cta.caseHref}>{post.cta.caseLabel}</a>, or get a free 15-minute video review of your
            current site or brand.
          </p>
          <div className="p-cta-b">
            <a className="btn btn-pink review-cta" href="#contacts">
              <i />
              get a free review
            </a>
            <a className="lnk" href="/#services">
              see services <span aria-hidden="true">&gt;</span>
            </a>
          </div>
        </aside>

        <section className="p-next" aria-label="read next">
          <div className="p-next-h">
            <h2>read next</h2>
          </div>
          <div className="blog-grid">
            {next.map((p) => (
              <a className="bc" href={`/blog/${p.slug}/`} key={p.slug}>
                <div className="bc-top">
                  <time>{p.date}</time>
                  <h3>{p.title}</h3>
                </div>
                <div className="bc-bot">
                  <p>{p.desc}</p>
                  <span className="pl" aria-hidden="true" />
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>
      <div className="main2 stack" style={{ paddingTop: 0 }}>
        <Contacts />
      </div>
    </Shell>
  )
}
