import { Shell, Contacts } from '../components/Shell'
import { CASE_BY_SLUG, CASE_CARDS, type CaseBlock, type CaseData } from '../data/cases'

function Block({ b }: { b: CaseBlock }) {
  switch (b.t) {
    case 'ch':
      return (
        <section className="cx-ch rv">
          <h2>
            <em>{b.em}</em>
            {b.h.slice(b.em.length)}
          </h2>
          <div className="cs-body">
            {b.body.map((p, i) => (
              <p className={i === 0 ? 'cs-intro' : undefined} key={i}>
                {p.split('\n').map((line, j) => (
                  <span key={j}>
                    {j > 0 && <br />}
                    {line}
                  </span>
                ))}
              </p>
            ))}
            {b.list && (
              <ul>
                {b.list.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            )}
            {b.tools && (
              <div className="cs-tools">
                {b.tools.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            )}
          </div>
        </section>
      )
    case 'pg':
      return (
        <div className="cx-full">
          <figure className="cx-pg rv" style={{ ['--n' as string]: b.n, ['--ar' as string]: b.ar }}>
            {Array.from({ length: b.n }).map((_, k) => (
              <div className="pg-c" style={{ ['--k' as string]: k }} key={k}>
                <img
                  src={b.img}
                  alt={k === 0 ? b.alt : ''}
                  aria-hidden={k === 0 ? undefined : 'true'}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </figure>
        </div>
      )
    case 'one':
      return (
        <div className="cx-full">
          <figure className="cx-img cx-one rv">
            <img src={b.img} alt={b.alt} loading="lazy" decoding="async" />
          </figure>
        </div>
      )
    case 'pair':
      return (
        <div className="cx-full">
          <div className="cx-pair rv">
            {b.imgs.map((im) => (
              <figure className="cx-img" key={im.alt}>
                <img src={im.img} alt={im.alt} loading="lazy" decoding="async" />
              </figure>
            ))}
          </div>
        </div>
      )
    case 'm':
      return (
        <div className="cx-m">
          <figure className="cx-img rv">
            <img src={b.img} alt={b.alt} loading="lazy" decoding="async" />
          </figure>
        </div>
      )
    case 'nums':
      return (
        <>
          <div className="cx-nums rv">
            {b.nums.map((n) => (
              <div className="cx-num" key={n.s}>
                <b>{n.b}</b>
                <span>{n.s}</span>
                {n.e && <em>{n.e}</em>}
              </div>
            ))}
          </div>
          {b.note && <p className="cx-nums-note">{b.note}</p>}
        </>
      )
    case 'quote':
      return (
        <figure className="cx-quote rv">
          <blockquote>
            {b.text.split('\n').map((line, i) => (
              <span key={i}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </blockquote>
          <figcaption>
            <img src={b.img} width={56} height={56} alt={b.alt} loading="lazy" decoding="async" />
            <div>
              <b>{b.name}</b>
              <span>{b.role}</span>
            </div>
          </figcaption>
        </figure>
      )
  }
}

export default function CaseDetail({ slug }: { slug: string }) {
  const data: CaseData | undefined = CASE_BY_SLUG[slug]
  if (!data) return null
  const more = data.more.map((s) => CASE_CARDS.find((c) => c.slug === s)!).filter(Boolean)

  return (
    <Shell>
      <main id="content" className="cx">
        <section className="cx-hero">
          <div className="cx-top">
            <a className="cx-back" href="/cases/">
              [&lt;] all cases
            </a>
            <div className="cx-tags">
              {data.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
          <h1 className="cx-title">{data.name}</h1>
          <div className="cx-row">
            <p className="cx-lead">{data.lead}</p>
          </div>
        </section>

        <figure className="cx-cover">
          <img
            src={data.cover}
            alt={data.coverAlt}
            width={2000}
            height={1125}
            {...({ fetchpriority: "high" } as any)}
            loading="eager"
            style={{ viewTransitionName: 'case-cover' } as React.CSSProperties}
          />
        </figure>

        {data.blocks.map((b, i) => (
          <Block b={b} key={i} />
        ))}

        <div className="cx-bh">
          <a className="lnk" href={data.behance} target="_blank" rel="noopener">
            see the full project on behance <span aria-hidden="true">&gt;</span>
          </a>
        </div>

        <section className="cx-more">
          <div className="head">
            <h2>more cases</h2>
            <a className="lnk" href="/cases/">
              view all cases <span aria-hidden="true">&gt;</span>
            </a>
          </div>
          <div className="csp-grid">
            {more.map((c) => (
              <a className="cs-card" href={`/cases/${c.slug}/`} key={c.slug}>
                <img src={c.cover} alt={`${c.name} — lunö studio case`} loading="lazy" decoding="async" />
                <div className="cs-info">
                  <i className="cs-dot" aria-hidden="true" />
                  <b>{c.name}</b>
                  <p>{c.desc}</p>
                  <em>{c.tags}</em>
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
