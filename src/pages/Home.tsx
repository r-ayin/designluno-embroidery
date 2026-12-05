import { Shell, Contacts } from '../components/Shell'
import { Star } from '../components/Ornaments'

const CASES = [
  {
    i: 0,
    href: '/cases/set/',
    name: 'SET',
    tags: '#e-commerce · ux/ui · branding',
    desc: 'online store and brand identity for handmade bags',
    img: '/img/case-set-cover.webp',
    alt: 'SET — lunö studio case',
  },
  {
    i: 1,
    href: '/cases/midas/',
    name: 'Midas',
    tags: '#corporate · ux/ui',
    desc: 'bold multi-page website for a digital marketing agency',
    img: '/img/case-midas-cover.webp',
    alt: 'Midas — lunö studio case',
  },
  {
    i: 2,
    href: '/cases/beeyawn/',
    name: 'Beeyawn',
    tags: '#corporate · ux/ui',
    year: '2025',
    desc: 'corporate website for an ai-powered production studio',
    img: '/img/case-bee-cover.webp',
    alt: 'Beeyawn — lunö studio case',
  },
  {
    i: 3,
    href: '/cases/form/',
    name: 'førm',
    tags: '#branding',
    desc: 'brand identity for a company building modular autonomous homes',
    img: '/img/case-form-cover.webp',
    alt: 'førm — lunö studio case',
  },
]

const SERVICES = [
  {
    title: 'brand identity',
    price: 'from $600 · 3–4 weeks',
    lead: 'a logo, colors and type that make you recognizable, plus guidelines that keep everything consistent long after we’re done.',
    list: [
      'research & positioning',
      'moodboard & concept directions',
      'logo & variations',
      'colors & typography',
      'brand guidelines (pdf)',
      'social media kit & launch assets',
    ],
  },
  {
    title: 'website design',
    price: 'from $800 · 2–6 weeks',
    lead: 'a website that explains what you do on the first screen and leads visitors to one action: contacting you or buying.',
    list: [
      'audit of your current site & competitors',
      'structure & wireframes',
      'desktop & mobile design',
      'interactions & animation',
      'design system in figma',
      'handoff ready for any developer',
    ],
  },
  {
    title: 'development',
    price: 'from $500 · from 2 weeks',
    lead: 'we build exactly what we designed, on a cms you can edit yourself. changing a text or a photo won’t need a developer.',
    list: [
      'responsive front-end',
      'cms setup',
      'animations & interactions',
      'basic seo & analytics',
      'speed & accessibility checks',
      'launch + 30 days of free support',
    ],
  },
]

const ADVANTAGES = [
  {
    icon: '/img/icon-adv-1.webp',
    title: 'deadlines with a guarantee',
    text: 'a landing page in 2–3 weeks, a full website in 4–6 weeks. if we’re more than 20% late, your next project is 20% off.',
  },
  {
    icon: '/img/icon-adv-2.webp',
    title: 'a fixed price, in writing',
    text: 'you know the full cost before we start. 50% upfront, 50% before handover. nothing gets added without your ok.',
  },
  {
    icon: '/img/icon-adv-3.webp',
    title: 'you see the direction first',
    text: 'you approve the concept before we design the pages, so the final result holds no surprises.',
  },
  {
    icon: '/img/icon-adv-4.webp',
    title: 'straight answers',
    text: 'if an idea could hurt your brand, we’ll tell you, and we’ll bring a better option with it.',
  },
  {
    icon: '/img/icon-adv-5.webp',
    title: 'updates you don’t have to chase',
    text: 'regular updates in whatsapp or telegram. you always know what’s done and what’s next.',
  },
]

const AWARDS = [
  { project: 'lunö studio', year: '2026', title: 'WD web design of the day', img: '/img/awards/wdod.webp' },
  { project: 'lunö studio', year: '2026', title: 'CSSDA UI award', img: '/img/awards/cssda-ui.webp' },
  { project: 'lunö studio', year: '2026', title: 'CSSDA UX award', img: '/img/awards/cssda-ux.webp' },
  { project: 'lunö studio', year: '2026', title: 'CSSDA innovation award', img: '/img/awards/cssda-inn.webp' },
  { project: 'lunö studio', year: '2026', title: 'CSSDA special kudos' },
  { project: 'lunö studio', year: '2026', title: 'WD awards nominee', img: '/img/awards/wd.webp' },
]

const REVIEWS = [
  {
    n: '01 / 05',
    quote: (
      <>
        The team created a truly stylish brand identity for my company. They listened carefully to everything I asked for
        and <span className="pink">delivered high-quality work, fast.</span> I’d definitely recommend them, and I’ll be
        back for the website!
      </>
    ),
    img: '/img/review-anton.webp',
    alt: 'Anton G., founder at førm',
    name: 'Anton G.',
    role: 'Founder at Førm',
    href: '/cases/form/',
  },
  {
    n: '02 / 05',
    quote: (
      <>
        Working with Yana was easy and genuinely enjoyable. She took every request into account, thought through every
        detail, and <span className="pink">the result went beyond what we expected.</span>
      </>
    ),
    img: '/img/review-sveta.webp',
    alt: 'Sveta, CEO at SET',
    name: 'Sveta',
    role: 'CEO at SET',
    href: '/cases/set/',
  },
  {
    n: '03 / 05',
    quote: (
      <>
        Thank you, Yana! The websites came out{' '}
        <span className="pink">stylish and well thought through, exactly what we wanted.</span> You can feel the care
        and attention to detail at every stage.
      </>
    ),
    img: '/img/review-danil.webp',
    alt: 'Danil, Founder at Midas',
    name: 'Danil',
    role: 'Founder at Midas',
    href: '/cases/midas/',
  },
  {
    n: '04 / 05',
    quote: (
      <>
        The design turned out <span className="pink">creative and stylish, just what we needed.</span> Thank you!
      </>
    ),
    img: '/img/review-altynai.webp',
    alt: 'Altynai, Social Media Manager at ORTA',
    name: 'Altynai',
    role: 'Social Media Manager at ORTA',
    href: '/cases/orta/',
  },
  {
    n: '05 / 05',
    quote: (
      <>
        Yana designed the website for our consulting firm and was professional from day one. She listened closely, then
        came back with ideas we hadn’t thought of, and{' '}
        <span className="pink">they made the final site much stronger.</span>
      </>
    ),
    img: '/img/review-alexandra.webp',
    alt: 'Alexandra, Lawyer at Ruskapital',
    name: 'Alexandra',
    role: 'Lawyer at Ruskapital',
  },
]

const PROCESS = [
  { n: '01', title: 'send us a brief', text: 'tell us what you’re building, who it’s for, and what you want to change.' },
  {
    n: '02',
    title: 'one conversation',
    text: 'we discuss the task, align on goals, and define the right direction together. you get a fixed quote and a timeline.',
  },
  {
    n: '03',
    title: 'you see the direction',
    text: 'we collect references, build a moodboard and show you the visual direction. you approve it before we design any pages.',
  },
  {
    n: '04',
    title: 'design & build',
    text: 'we design every page for desktop and mobile, then build it. you see progress every week.',
  },
  {
    n: '05',
    title: 'launch',
    text: 'final revisions, all source files handed over, launch and 30 days of free support.',
  },
]

const FAQ = [
  {
    q: 'what do you do, and who for?',
    a: 'brand identities, websites and landing pages, from design to development. we work with founders and businesses of any size and industry.',
  },
  {
    q: 'not sure what you want yet?',
    a: 'that’s normal, most clients aren’t at the start. bring a feeling, a few screenshots or just your story. we’ll ask questions, collect references and show you a visual direction before we design anything.',
  },
  {
    q: 'what if you don’t like the result?',
    a: 'no unpleasant surprises at the end: you approve the concept first, and only then do we design the rest. 3 rounds of revisions are included.',
  },
  {
    q: 'what if you miss the deadline?',
    a: 'the timeline is agreed in writing before we start. if a delay on our side pushes it more than 20% past the agreed date, you get 20% off your next project.',
  },
  {
    q: 'will there be extra costs?',
    a: 'no. price and scope are fixed in writing before we start. you pay 50% upfront and 50% before handover. if you want to add something along the way, we’ll quote it first. after the final payment, all source files and full rights are yours.',
  },
  {
    q: 'we’re in a different time zone. is that a problem?',
    a: 'not at all. we work remotely, reply within 24 hours on weekdays and schedule calls at a time that suits you. after launch we stay around for fixes, and can look after the site or hand everything over to your team.',
  },
]

export default function Home() {
  return (
    <Shell home>
      <main id="top">
        <section className="hero hero-c" id="content">
          <p className="hc-av">
            <Star className="hc-star" />
            available for projects
          </p>
          <h1 className="hc-h">
            <span className="h1-a">
              brands and websites
              <br className="hc-br" /> that look as good
            </span>{' '}
            <span className="h1-b">
              as your product
              <br className="hc-br" /> actually is
            </span>
          </h1>
          <div
            className="cat"
            aria-hidden="true"
            data-iris-src="/img/cat/iris.webp"
            data-iris="37"
            data-vw="418"
            data-vh="770"
            data-sockets='[{"cx": 164.83, "cy": 467.81, "rx": 25.48, "ry": 20.31}, {"cx": 263.97, "cy": 467.41, "rx": 25.08, "ry": 19.91}]'
          >
            <div className="cat-pet">
              <img className="cat-layer cat-omamori" src="/img/cat/omamori.webp" alt="" decoding="async" />
              <canvas className="cat-iris-cv" />
              <div className="cat-say">
                <span>Luna, head of the studio</span>
              </div>
            </div>
          </div>
          <div className="hc-bot">
            <p className="hero-sub">
              strategy, identity, ux/ui and development in one studio. one brief, one timeline, one team responsible for
              the result.
            </p>
            <a className="btn btn-dark" href="#contacts">
              <i />
              discuss a project
            </a>
          </div>
        </section>

        <div className="stack">
          <section id="about" className="about card reveal">
            <p className="label">#about us</p>
            <h2 className="sr">about lunö</h2>
            <p className="about-text" id="aboutText">
              lunö is an independent design <br className="lb" />
              studio founded by yana s. we <br className="lb" />
              design{' '}
              <span className="pink">
                brand identities and <br className="lb" />
                websites
              </span>{' '}
              for founders <img className="eye" src="/img/icon-eye.webp" alt="" loading="lazy" decoding="async" />
              in <br className="lb" />
              europe and the us, from one‑page <br className="lb" />
              landings{' '}
              <span className="nw">
                to <span className="pill">complex digital systems</span>
              </span>
            </p>
            <a className="lnk" href="/about/">
              more about the studio <span aria-hidden="true">&gt;</span>
            </a>
          </section>

          <section id="cases" className="cases cs-wide">
            <div className="cs-head">
              <div>
                <p className="label">#cases</p>
                <h2 className="h40 cs-title">
                  selected <span className="pink">cases</span>
                </h2>
              </div>
              <a className="lnk" href="/cases/">
                see all cases <span aria-hidden="true">&gt;</span>
              </a>
            </div>
            <div className="cs-stack" id="csStack">
              {CASES.map((c) => (
                <a className="cs-card cs-full" href={c.href} style={{ ['--i' as string]: c.i }} key={c.href}>
                  <div className="cs-top">
                    <i className="cs-dot" aria-hidden="true" />
                    <b className="cs-name">{c.name}</b>
                    <div className="cs-meta">
                      <em>{c.tags}</em>
                      {c.year && <span className="cs-y">{c.year}</span>}
                      <p>{c.desc}</p>
                    </div>
                  </div>
                  <div className="cs-img">
                    <img src={c.img} alt={c.alt} width={1600} height={900} loading="lazy" decoding="async" />
                  </div>
                </a>
              ))}
            </div>
          </section>

          <section id="services" className="services sv">
            <div className="sv-track" id="svTrack">
              <div className="sv-stage">
                <div className="sv-mq" aria-hidden="true">
                  <div className="sv-mq-in" id="svMq">
                    {[0, 1, 2].map((k) => (
                      <span className="sv-w" key={k}>
                        #our services
                        <span className="sv-st">
                          <img className="sv-star" src="/img/icon-star.webp" alt="" loading="lazy" decoding="async" />
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
                <h2 className="sv-h">services</h2>
                <div className="sv-cards">
                  {SERVICES.map((s, i) => (
                    <article className="sv-card" data-i={i} key={s.title}>
                      <div className="sv-top">
                        <h3>{s.title}</h3>
                        <span className="sv-pr">{s.price}</span>
                      </div>
                      <p className="sv-lead">{s.lead}</p>
                      <ul className="sv-li">
                        {s.list.map((li, j) => (
                          <li key={li}>
                            <b>{'0' + (j + 1)}</b> {li}
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="adv av" style={{ ['--n' as string]: 5 }}>
            <div className="av-stage">
              <div className="av-left">
                <div className="av-head">
                  <p className="label">#our advantages</p>
                  <h2 className="h40 reveal">
                    what you can <span className="pink">count on</span>
                  </h2>
                </div>
                <ol className="av-list" id="avList">
                  {ADVANTAGES.map((a, i) => (
                    <li className={`av-item${i === 0 ? ' on' : ''}`} data-icon={a.icon} key={a.title}>
                      <h3 className="av-t">{a.title}</h3>
                      <div className="av-d">
                        <p>{a.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="av-art" aria-hidden="true">
                {ADVANTAGES.map((a, i) => (
                  <img className="av-ico" src={a.icon} alt="" key={a.icon} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
                ))}
              </div>
            </div>
          </section>

          <section className="stats" aria-label="lunö in numbers">
            <div className="st st-pink reveal">
              <p>our clients raised their prices after a rebrand by up to</p>
              <b>
                30<sup>%</sup>
              </b>
              <img src="/img/icon-stat-1.webp" width={50} height={50} alt="" loading="lazy" decoding="async" />
            </div>
            <div className="st st-dark reveal">
              <p>years designing brands and websites</p>
              <b>4+</b>
              <img src="/img/icon-stat-2.webp" width={50} height={48} alt="" loading="lazy" decoding="async" />
            </div>
            <div className="st st-beige reveal">
              <p>of projects delivered on time</p>
              <b>
                95<sup>%</sup>
              </b>
              <img src="/img/icon-stat-3.webp" width={50} height={50} alt="" loading="lazy" decoding="async" />
            </div>
          </section>

          <section className="awards" aria-labelledby="awH">
            <p className="label">#awards</p>
            <h2 className="h40" id="awH">
              awards and <span className="pink">nominations</span>
            </h2>
            <ul className="aw-list">
              {AWARDS.map((a) => (
                <li className="aw-row" data-img={a.img} key={a.title}>
                  <span className="aw-p">
                    <b>{a.project}</b>
                    <span>{a.year}</span>
                  </span>
                  <span className="aw-t">{a.title}</span>
                  <i className="aw-dot" aria-hidden="true" />
                </li>
              ))}
            </ul>
            <div className="aw-prev" aria-hidden="true" />
          </section>

          <section id="reviews" className="reviews rq-wrap">
            <div className="rq-head">
              <div>
                <p className="label">#reviews</p>
                <h2 className="h40 reveal">
                  what <span className="pink">clients</span> say
                </h2>
              </div>
              <div className="nt-ctl">
                <button type="button" className="nt-b" data-d={-1} aria-label="previous review">
                  [&lt;]
                </button>
                <button type="button" className="nt-b" data-d={1} aria-label="next review">
                  [&gt;]
                </button>
              </div>
            </div>
            <div className="rq-row" id="rqRow" tabIndex={0} aria-label="client reviews, scroll sideways">
              {REVIEWS.map((r, i) => (
                <figure className="rq card" aria-label={`review ${i + 1} of 5`} key={r.n}>
                  <div className="rq-q ascii" data-q="open" aria-hidden="true" />
                  <span className="rq-n">{r.n}</span>
                  <blockquote>{r.quote}</blockquote>
                  <figcaption>
                    <img src={r.img} width={96} height={96} alt={r.alt} loading="lazy" decoding="async" />
                    <span>
                      <b>{r.name}</b>
                      {r.role}
                    </span>
                    {r.href && (
                      <a className="rq-case" href={r.href}>
                        see the case [&gt;]
                      </a>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section id="process" className="process pw" style={{ ['--n' as string]: 5 }}>
            <div className="pw-stage">
              <div className="pw-left">
                <p className="label">#process</p>
                <h2 className="h40">
                  how we <span className="pink">work</span>
                </h2>
              </div>
              <div className="pw-drum">
                <ol className="pw-list">
                  {PROCESS.map((s) => (
                    <li className="pw-step" key={s.n}>
                      <img className="pw-num" src={`/img/num-${s.n}.webp`} alt={`step ${s.n}`} loading="lazy" decoding="async" />
                      <div className="pw-c">
                        <h3>{s.title}</h3>
                        <p>{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          <section id="faq" className="faq">
            <p className="label">#faq</p>
            <div className="faq-head">
              <h2 className="h40 reveal">questions before we start</h2>
              <a className="btn btn-pink" href="#contacts">
                <i />
                discuss a&nbsp;project
              </a>
            </div>
            <div className="fq-grid reveal">
              {[FAQ.slice(0, 3), FAQ.slice(3)].map((row, ri) => (
                <div className="fq-row" key={ri}>
                  {row.map((f, fi) => {
                    const idx = ri * 3 + fi + 1
                    return (
                      <div className={`fq${idx === 1 ? ' open' : ''}`} key={f.q}>
                        <button type="button" aria-expanded={idx === 1} aria-controls={`fa${idx}`}>
                          <span className="q">
                            <span className="qn">{'0' + idx}</span>
                            <span className="qt">{f.q}</span>
                          </span>
                          <span className="pl" aria-hidden="true" />
                        </button>
                        <p className="a" id={`fa${idx}`} role="region">
                          {f.a}
                        </p>
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </section>

          <Contacts />
        </div>
      </main>
    </Shell>
  )
}
