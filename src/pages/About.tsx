import { Shell, Contacts } from '../components/Shell'

const FEEL = [
  {
    img: '/img/icon-star.webp',
    h: 'you talk to a real person',
    p: 'no managers in the middle and no long email chains. you work directly with the designer',
  },
  {
    img: '/img/icon-adv-4.webp',
    h: 'meaning in every detail',
    p: 'we start with the idea and carry it through ascii, glyphs, interface and code, so nothing gets lost along the way',
  },
  {
    img: '/img/icon-adv-2.webp',
    h: 'no surprises',
    p: 'you’ll know the price, the timeline, and what you’re getting before we start. if something can’t be done, we’ll tell you',
  },
  {
    img: '/img/icon-adv-5.webp',
    h: 'you don’t need a perfect brief',
    p: 'just tell us what you’re working on, and we’ll figure out the rest together',
  },
]

const DARK_ROW = [
  'dentistry',
  'creative spaces',
  'marketing',
  'energy',
  'architecture',
  'real estate',
  'film production',
  'AI',
  'fashion',
  'e-commerce',
]
const PINK_ROW = [...DARK_ROW].reverse()

export default function About() {
  return (
    <Shell skip={false}>
      <main id="content" className="ab">
        <section className="ab-hero">
          <img
            className="ab-cover"
            src="/img/about-cover.webp"
            alt="ascii art illustration made of pink characters"
            width={2000}
            height={872}
            {...({ fetchpriority: "high" } as any)}
            decoding="async"
          />
          <p className="tags">product · ux/ui · branding · development</p>
          <div className="ab-face">
            <div className="pet">
              <img className="pet-svg" src="/img/cat/base.webp" alt="" decoding="async" />
              <div className="pet-say" aria-hidden="true">
                <span>Yana, founder</span>
              </div>
            </div>
          </div>
          <div className="ab-txt">
            <h1>
              hi, we’re <em>lunö studio</em>
            </h1>
            <p>
              we design brands, websites, and products
              <br className="dt" /> around real people and real goals
            </p>
          </div>
          <a className="btn btn-pink" href="/cases/">
            <i />
            view cases
          </a>
        </section>

        <div className="stack">
          <section className="ab-about ab-big-wrap" id="abTrack">
            <div className="ab-big-stick">
              <p className="label">#about us</p>
              <p className="ab-big" id="abBig">
                lunö is an independent design studio. we make <em>brand identities, logos and websites</em> for
                startups and growing businesses across europe and the us. over the last 4 years we’ve designed
                everything from one-page landings to large digital systems.
                <br />
                we work with <em>any business</em> that makes something real, from toothbrushes to travel agencies.
                just not casinos or <em>get-rich-quick</em> courses.
              </p>
            </div>
          </section>

          <section className="bh" aria-labelledby="bhH">
            <p className="label">#behind lunö</p>
            <h2 id="bhH" className="bh-q">
              <span className="bh-p" aria-hidden="true">
                (
              </span>
              hi, I’m yana. I started lunö because I wanted founders to have{' '}
              <span className="pink">one person responsible</span> for <span className="pink">the whole thing</span>:
              the idea behind the brand, how it looks, and how it works on the site.
              <span className="bh-p r" aria-hidden="true">
                )
              </span>
            </h2>
            <div className="bh-row">
              <img
                src="/img/yana-behind.webp"
                alt="Yana, founder of lunö studio, on a street at night"
                width={306}
                height={392}
                loading="lazy"
                decoding="async"
              />
              <div className="bh-t">
                <p>when strategy, design and code sit with different people, something always gets lost between them.</p>
                <p>
                  before lunö I worked on all kinds of projects, from small landings to complex products, and I kept
                  seeing the same thing: brands with a great product that looked like they didn’t care.
                </p>
                <p>
                  today I lead every project myself, from the first call to launch. you always talk to the person who
                  actually designs your brand.
                </p>
                <span className="bh-s">— yana s.</span>
              </div>
            </div>
          </section>

          <section className="ab-h">
            <p className="label">#how to work with us</p>
            <h2 className="reveal">what working with us feels like</h2>
            <div className="ab-feel">
              {FEEL.map((f) => (
                <div className="reveal" key={f.h}>
                  <div>
                    <img src={f.img} alt="" loading="lazy" decoding="async" />
                    <h3>{f.h}</h3>
                  </div>
                  <p>{f.p}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="quote card q-pink">
            <div className="q-open ascii" data-q="open" aria-hidden="true" />
            <div className="q-close ascii" data-q="close" aria-hidden="true" />
            <blockquote className="reveal">
              for me, design is about{' '}
              <span className="pink">listening, asking questions and making sense of complexity.</span> it’s not about
              decoration or trends. it’s about clarity, structure and decisions that help brands feel understandable
              and trustworthy.
            </blockquote>
            <p className="author">
              <span className="pink">— yana s.</span>founder of lunö studio
            </p>
          </section>

          <section className="tools" aria-label="industries we work in">
            <div className="tl-x" aria-hidden="true">
              <div className="tl-r tl-dark">
                <div className="tl-in rev">
                  {[...DARK_ROW, ...DARK_ROW].map((w, i) => (
                    <span key={`d${i}`}>
                      <span>{w}</span>
                      <img src="/img/icon-star-cream.webp" alt="" width={26} height={26} />
                    </span>
                  ))}
                </div>
              </div>
              <div className="tl-r tl-pink">
                <div className="tl-in">
                  {[...PINK_ROW, ...PINK_ROW].map((w, i) => (
                    <span key={`p${i}`}>
                      <span>{w}</span>
                      <img className="dk" src="/img/icon-star.webp" alt="" width={26} height={26} />
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <p className="sr">
              industries we work in: e-commerce, fashion, AI, film production, real estate, architecture, energy,
              marketing, creative spaces, dentistry
            </p>
          </section>
        </div>
      </main>
      <div className="main2 stack ab-contacts" style={{ paddingTop: 120 }}>
        <Contacts />
      </div>
    </Shell>
  )
}
