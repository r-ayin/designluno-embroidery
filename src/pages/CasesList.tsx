import { Shell, Contacts } from '../components/Shell'
import { CASE_CARDS } from '../data/cases'

export default function CasesList() {
  return (
    <Shell>
      <main id="content" className="blog casesp">
        <h1>
          our <span className="pink">case</span> studies
        </h1>
        <section className="cwall" aria-label="all cases">
          <div className="cw-grid">
            {CASE_CARDS.map((c, i) => (
              <a className="dg-card" href={`/cases/${c.slug}/`} style={{ ['--i' as string]: i }} key={c.slug}>
                <img
                  src={c.cover}
                  alt={`${c.name} — lunö studio case`}
                  width={1600}
                  height={900}
                  loading={i < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                <div className="dg-plate">
                  <b>{c.name}</b>
                  <p>{c.desc}</p>
                  <em>{c.tags}</em>
                  <i className="dg-dot" aria-hidden="true" />
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>
      <div className="main2 stack cl-after">
        <Contacts />
      </div>
    </Shell>
  )
}
