export type CaseBlock =
  | { t: 'ch'; h: string; em: string; body: string[]; tools?: string[]; list?: string[] }
  | { t: 'pg'; n: number; ar: string; img: string; alt: string }
  | { t: 'one'; img: string; alt: string }
  | { t: 'pair'; imgs: { img: string; alt: string }[] }
  | { t: 'm'; img: string; alt: string }
  | { t: 'nums'; nums: { b: string; s: string; e?: string }[]; note?: string }
  | { t: 'quote'; text: string; name: string; role: string; img: string; alt: string }

export type CaseData = {
  slug: string
  name: string
  tags: string[]
  lead: string
  cover: string
  coverAlt: string
  behance: string
  blocks: CaseBlock[]
  more: string[]
}

export const CASES: CaseData[] = [
  {
    slug: 'set',
    name: 'SET',
    tags: ['#e-commerce', '#ux/ui', '#branding'],
    lead: 'Before, buying a SET bag meant writing to the founder in direct messages. Now the online store sells on its own',
    cover: '/img/case-set-cover.webp',
    coverAlt: 'Designer working on the SET online store product page on a laptop',
    behance: 'https://www.behance.net/gallery/220909775/set-e-commerce-website',
    blocks: [
      {
        t: 'ch',
        h: 'task',
        em: 'task',
        body: [
          'SET is a handmade bag brand. We redesigned its online store from scratch and built a complete brand identity, so the website, posters and business cards finally speak with one voice: natural, calm and crafted with care.',
          'A visitor had to understand the brand at once and find the right bag quickly. The bags are soft, natural and made by hand, and the website had to feel the same way.',
        ],
      },
      {
        t: 'ch',
        h: 'what was wrong before',
        em: 'what',
        body: [
          'The old site was put together by the client on standard Tilda blocks. The composition was weak, the functions were inconvenient, and nothing in it carried the brand’s look or positioning.',
          'The home page held a single link to the catalog, so a new visitor couldn’t tell where they were or what SET was about. In practice, buying a bag meant writing to the founder in direct messages.',
        ],
      },
      { t: 'pg', n: 3, ar: '1200/1407', img: '/img/case-set-cover.webp', alt: 'SET home page: green first screen, collections and bestsellers' },
      {
        t: 'ch',
        h: 'solution',
        em: 'solution',
        body: [
          'We built a real home page. The first screen explains the brand right away, and the key information moved there from pages nobody opened. The palette comes from the bags themselves: soft shades that speak of natural materials.',
          'The interface grew out of a competitor analysis, and every service page, from the 404 to the privacy policy, was designed too, so nothing breaks the experience.',
        ],
      },
      { t: 'pg', n: 2, ar: '1600/1052', img: '/img/case-set-cover.webp', alt: 'SET product page: bag photos, description and recommendations' },
      { t: 'one', img: '/img/case-set-cover.webp', alt: 'SET checkout page' },
      {
        t: 'ch',
        h: 'branding',
        em: 'branding',
        body: [
          'Alongside the website we built SET’s visual identity: colors, type and graphic elements drawn from the products themselves, so the brand feels natural and consistent everywhere.',
          'Posters carry its soft character beyond the screen, and business cards continue the same language in a small, tactile piece. One palette and one logic, from a poster to the checkout.',
        ],
      },
      {
        t: 'pair',
        imgs: [
          { img: '/img/case-set-cover.webp', alt: 'SET brand postcards with logo and dot pattern' },
          { img: '/img/case-set-cover.webp', alt: 'SET woven clothing label: set apart from others' },
        ],
      },
      {
        t: 'ch',
        h: 'result',
        em: 'result',
        body: [
          'Before, buying a SET bag meant writing to the founder. Now customers browse the catalog and order on their own, anytime, without a single message.',
        ],
      },
      {
        t: 'nums',
        nums: [
          { b: '24,346', s: 'sessions', e: '+1178%' },
          { b: '673', s: 'leads', e: '+2221%' },
          { b: '2.8%', s: 'conversion', e: '+1.2' },
          { b: '91%', s: 'of visits from mobile' },
        ],
        note: 'Metrics after the redesign, compared with the period before it.',
      },
      {
        t: 'ch',
        h: 'what we delivered',
        em: 'what',
        body: [
          'The home page, product page and service pages, responsive layouts for desktop, tablet and mobile, a UI kit, and the brand style with posters and business cards. The site is built on Tilda.',
        ],
        tools: ['Figma', 'Photoshop', 'Tilda'],
      },
      {
        t: 'quote',
        text: '“It’s easy and pleasant to work with Yana! The result exceeded expectations, all wishes were taken into account, and all the details were worked out”',
        name: 'Sveta',
        role: 'CEO of “SET”',
        img: '/img/review-sveta.webp',
        alt: 'Sveta, CEO of SET',
      },
    ],
    more: ['beeyawn', 'midas'],
  },
  {
    slug: 'midas',
    name: 'Midas',
    tags: ['#website', '#ux/ui', '#web design'],
    lead: 'Multi-page website for a digital marketing agency',
    cover: '/img/case-midas-cover.webp',
    coverAlt: 'Midas website on a laptop screen — lunö studio case',
    behance: 'https://www.behance.net/gallery/214922059/Midas-website-design',
    blocks: [
      {
        t: 'ch',
        h: 'task',
        em: 'task',
        body: [
          'Midas is a digital marketing agency, and it needed a multi-page website built from scratch.',
          'The brief was demanding: a very bold design without heavy images, animation or video, with many colors that still don’t feel childish, and no slow pages. Each page had to answer one question and let the visitor act without extra clicks, scrolls or waiting. The first screen could take no more than 70–75% of the viewport, so it’s clear there is more below.',
        ],
      },
      {
        t: 'ch',
        h: 'what was hard',
        em: 'what',
        body: [
          'Lots of text and almost no images: the challenge was to make that much text interesting to read.',
          'The client had almost no ready copy, so we started from placeholder text and wrote most of the pages ourselves.',
        ],
      },
      { t: 'pg', n: 4, ar: '1200/1754', img: '/img/case-midas-cover.webp', alt: 'Midas home page: dark first screen, 3D objects and colorful blocks' },
      {
        t: 'ch',
        h: 'solution',
        em: 'solution',
        body: [
          'Instead of photos, 3D objects break up the text, and they stay light, so the pages load fast.',
          'One accent color carries the headings and key elements; secondary colors appear only in some cards, 3D objects and small details. Nothing takes more than one screen, so every page is easy to scan.',
        ],
      },
      { t: 'pg', n: 2, ar: '1200/1122', img: '/img/case-midas-cover.webp', alt: 'Midas cases page with colored case cards' },
      { t: 'pg', n: 2, ar: '1200/1064', img: '/img/case-midas-cover.webp', alt: 'Midas tools page with a grid of colorful service cards' },
      {
        t: 'ch',
        h: 'result',
        em: 'result',
        body: [
          'Every page now answers one question and leads to one action, so visitors get to what they need without extra clicks or waiting. The text reads easily thanks to the 3D accents and a clear color system.',
        ],
      },
      { t: 'nums', nums: [{ b: '8%', s: 'conversion rate after the redesign', e: 'from 2%' }] },
      {
        t: 'ch',
        h: 'what we delivered',
        em: 'what',
        body: [
          'A multi-page website design, responsive layouts for desktop, tablet and mobile, a UI kit, and the copy for the pages.',
        ],
        tools: ['Figma', 'Photoshop'],
      },
      {
        t: 'quote',
        text: '“The sites turned out to be stylish, thoughtful and fully meet our expectations\nIt is pleasant and easy to cooperate with you — your professionalism and attention to detail are felt at every stage of the work”',
        name: 'Danil',
        role: 'founder of “Midas & Media Brothers”',
        img: '/img/review-danil.webp',
        alt: 'Danil, founder of Midas & Media Brothers',
      },
    ],
    more: ['orta', 'form'],
  },
  {
    slug: 'beeyawn',
    name: 'Beeyawn',
    tags: ['#corporate', '#webdesign', '#uidesign'],
    lead: 'Corporate website design',
    cover: '/img/case-bee-cover.webp',
    coverAlt: 'BEEYAWN logo with a glass honeycomb on a dark background — lunö studio case',
    behance: 'https://www.behance.net/gallery/231905489/BEEYAWN-Corporate-website-design',
    blocks: [
      {
        t: 'ch',
        h: 'task',
        em: 'task',
        body: [
          'Beeyawn blends artistic intuition with data-driven insight to craft unforgettable stories. The team has worked across Hollywood, major brand campaigns and streaming platforms, and speaks both the language of cinema and the logic of code.',
          'They needed a corporate website that shows this mix of storytelling and technical expertise, presents the company with confidence and makes its positioning clear to potential clients.',
        ],
      },
      { t: 'pg', n: 4, ar: '1200/1163', img: '/img/case-bee-cover.webp', alt: 'BEEYAWN home page with a cinematic first screen and AI video studio services' },
      {
        t: 'ch',
        h: 'solution',
        em: 'solution',
        body: [
          'A bold visual concept reflects Beeyawn’s expressive, cinematic character. Strong typography and a high-contrast palette give the website a presence of its own.',
          'Responsive layouts keep the experience consistent on every screen, and a UI kit brings the visual direction and the interface elements into one system.',
        ],
      },
      { t: 'pg', n: 3, ar: '1200/1291', img: '/img/case-bee-cover.webp', alt: 'BEEYAWN About page with team approach and mission' },
      { t: 'pg', n: 2, ar: '1200/882', img: '/img/case-bee-cover.webp', alt: 'BEEYAWN Insights page with a grid of article cards' },
      {
        t: 'ch',
        h: 'result',
        em: 'result',
        body: [
          'The final design gives Beeyawn a bold digital presence that brings its cinematic storytelling and data-driven approach together.',
          'We explored references, defined the visual concept, adapted it for every screen size and organized it into a UI kit. Delivered: the corporate website design, responsive layouts and the UI kit.',
        ],
      },
    ],
    more: ['midas', 'orta'],
  },
  {
    slug: 'orta',
    name: 'ORTA',
    tags: ['#corporate website', '#ux/ui', '#web design'],
    lead: 'Corporate website for a multifunctional space in Astana',
    cover: '/img/case-orta-cover.webp',
    coverAlt: 'Orta Community website on a phone screen with the ORTA logo — lunö studio case',
    behance: 'https://www.behance.net/gallery/228406425/Orta-community-corporate-website-design',
    blocks: [
      {
        t: 'ch',
        h: 'task',
        em: 'task',
        body: [
          'Orta Community is a multifunctional space in the heart of Astana, made for events, photo and video shoots and creative projects. We designed its website together with the Uprock agency.',
          'The client wanted a site that feels like the space itself: as colorful as possible, with interesting animation, bold and creative, a place where events and ideas come together.',
        ],
      },
      { t: 'pg', n: 3, ar: '1200/1219', img: '/img/case-orta-cover.webp', alt: 'Orta Community home page with a yellow first screen, bold type and colorful shapes' },
      {
        t: 'ch',
        h: 'solution',
        em: 'solution',
        body: [
          'Saturated colors and large expressive type make the site feel as lively as the place, and the animation adds movement and character without slowing the pages down.',
          'Separate blocks for events, shoots and creative projects let every kind of guest find what they need quickly, and the responsive layouts keep it all together on desktop, tablet and mobile.',
        ],
      },
      { t: 'pg', n: 2, ar: '1200/1022', img: '/img/case-orta-cover.webp', alt: 'Orta Community events page with colorful event cards and filters' },
      {
        t: 'ch',
        h: 'result',
        em: 'result',
        body: [
          'ORTA got a website as lively as the space itself: bright, animated and easy to navigate on any screen. The project received an Uprock award in 2025.',
        ],
      },
      { t: 'ch', h: 'timeline', em: 'timeline', body: ['From the first competitor analysis to the finished UI kit:'] },
      {
        t: 'nums',
        nums: [
          { b: '32', s: 'days from the brief to the ui kit' },
          { b: '20', s: 'days on the visual concept' },
          { b: '5', s: 'days on responsive layouts' },
        ],
      },
      {
        t: 'ch',
        h: 'what we delivered',
        em: 'what',
        body: [
          'The corporate website design, responsive layouts for desktop, tablet and mobile, a UI kit and animation concepts. The result is a digital presence as distinctive as the space itself.',
        ],
      },
      {
        t: 'quote',
        text: '“The design turned out to be very creative and stylish, just what we need!”',
        name: 'Altynai',
        role: 'SMM of “Orta”',
        img: '/img/review-altynai.webp',
        alt: 'Altynai, SMM of Orta',
      },
    ],
    more: ['form', 'project-54'],
  },
  {
    slug: 'form',
    name: 'førm',
    tags: ['#branding', '#identity', '#logo'],
    lead: 'Brand identity for modular autonomous homes',
    cover: '/img/case-form-cover.webp',
    coverAlt: 'førm logo in form red next to modular home units on a cream background',
    behance: 'https://www.behance.net/gallery/257622917/Foerm-Architecture-Firm-Branding',
    blocks: [
      {
        t: 'ch',
        h: 'task',
        em: 'task',
        body: [
          'førm is a company building autonomous modular homes that run off-grid, move with their owners and adapt to the way they live\nWe created an identity for a product that sits between architecture and consumer electronics',
          'We approached the home the way you would approach a device: a clear model line, serial numbers, specifications and a visual language that feels engineered rather than decorative',
        ],
      },
      {
        t: 'ch',
        h: 'concept',
        em: 'concept',
        body: [
          'The name comes from the word “form”: a home that takes the form of your life',
          'The brand is built on two ideas\nAutonomy: your own energy, water and security, without waiting for construction or depending on the grid\nA device with memory: a home built like technology that remembers how you live',
          'Main line: Freedom takes førm',
        ],
      },
      { t: 'm', img: '/img/case-form-cover.webp', alt: 'førm house title slide, brand description and concept, a polaroid with the home module, and black and white business cards in hands' },
      { t: 'm', img: '/img/case-form-cover.webp', alt: 'førm logo description and versions in red, cream, black and white, metal bottles with the logo, and the ø app icon, avatar and nameplate' },
      {
        t: 'ch',
        h: 'logo',
        em: 'logo',
        body: [
          'The wordmark is drawn from solid blocks with narrow slits and 45° cut corners, as if cut from a single sheet of metal\nThe key element is Ø: a rounded square stands for the module, the cut-out for the window, and the slash repeats the same 45° angle as the rest of the letters',
          'It is a førm home in a single character, and it works on its own as an app icon, an avatar, a nameplate or an embossing on the body of the house',
        ],
      },
      { t: 'm', img: '/img/case-form-cover.webp', alt: 'førm merch set, poster with the home module, packaging tape with the logo, and typography in Inter and JetBrains Mono' },
      {
        t: 'ch',
        h: 'identity',
        em: 'identity',
        body: [],
        list: [
          'Colors førm red as the one bold accent, with cream, obsidian and titanium as calm supporting tones',
          'Typography Inter carries headlines and text, JetBrains Mono is the voice of the system: dimensions, prices, coordinates, serial numbers and sensor readings',
          'Icons A set of solid geometric icons in the character of the wordmark',
          'Graphics ASCII-style textures of the home itself, used on color cards and covers',
        ],
      },
      { t: 'm', img: '/img/case-form-cover.webp', alt: 'førm color palette cards with ascii textures: form red, cream, obsidian, titanium, and a poster with the growing word form house' },
      {
        t: 'ch',
        h: 'result',
        em: 'result',
        body: [
          'førm now has a complete identity ready for launch: a name, a logo that works from an app icon to an embossing on the house, and a visual system for the website, signage and print.',
        ],
      },
      {
        t: 'ch',
        h: 'what we delivered',
        em: 'what',
        body: [],
        list: [
          'Name and brand idea',
          'Logo, logo versions and clear-space rules',
          'Color palette, typography and icon set',
          'Brand book with rules and examples',
          'Applications: poster, business cards, merch, packaging tape, signage and work vest',
        ],
      },
      { t: 'm', img: '/img/case-form-cover.webp', alt: 'førm app icon, black and cream business card, and brand book pages: logo versions, clear space, typography, icons, palette and manifesto' },
      { t: 'm', img: '/img/case-form-cover.webp', alt: 'førm logo on a work vest and the closing slide: thanks for watching, brand design by lunö studio' },
    ],
    more: ['midas', 'orta'],
  },
  {
    slug: 'project-54',
    name: 'Project 54',
    tags: ['#webdesign', '#uxuidesign', '#AI'],
    lead: 'AI-powered marketing for energy and industrial technology',
    cover: '/img/case-p54-cover.webp',
    coverAlt: 'Project 54 — lunö studio case',
    behance: 'https://www.behance.net/gallery/230028195/Project-54-Corporate-website-design',
    blocks: [
      { t: 'ch', h: 'about', em: 'about', body: ['Project 54 is an AI marketing company working with energy and industrial technology.'] },
      { t: 'ch', h: 'task', em: 'task', body: ['The team needed a four-page website that explains an unfamiliar category in plain language and leads visitors to one action.'] },
      {
        t: 'ch',
        h: 'solution',
        em: 'solution',
        body: [],
        list: [
          'A clear structure that explains what the product does on the first screen',
          'One accent color and a restrained palette that fits the industry',
          'Pages built around questions visitors actually ask',
          'Responsive layouts for desktop, tablet and mobile',
        ],
      },
      {
        t: 'ch',
        h: 'pages',
        em: 'pages',
        body: [],
        list: ['Main', 'About', 'Insights', 'Contact'],
      },
      { t: 'm', img: '/img/case-p54-cover.webp', alt: 'Project 54 main page' },
      { t: 'm', img: '/img/case-p54-cover.webp', alt: 'Project 54 about page' },
      { t: 'm', img: '/img/case-p54-cover.webp', alt: 'Project 54 insights page' },
      {
        t: 'ch',
        h: 'deliverables',
        em: 'deliverables',
        body: [],
        list: ['Four-page website design', 'Responsive layouts and a UI kit'],
      },
      { t: 'm', img: '/img/case-p54-cover.webp', alt: 'Project 54 article page' },
      { t: 'm', img: '/img/case-p54-cover.webp', alt: 'Project 54 contact form' },
      { t: 'ch', h: 'result', em: 'result', body: ['A website that makes an unfamiliar product understandable and gives the team a system they can extend.'] },
    ],
    more: ['beeyawn', 'midas'],
  },
]

export const CASE_BY_SLUG = Object.fromEntries(CASES.map((c) => [c.slug, c]))

/** 列表页卡片数据（与原站 cw-grid 顺序一致） */
export const CASE_CARDS = [
  { slug: 'set', name: 'SET', desc: 'online store and brand identity for handmade bags', tags: '#e-commerce · ux/ui · branding', cover: '/img/case-set-cover.webp' },
  { slug: 'midas', name: 'Midas', desc: 'bold multi-page website for a digital marketing agency', tags: '#corporate · ux/ui', cover: '/img/case-midas-cover.webp' },
  { slug: 'beeyawn', name: 'Beeyawn', desc: 'corporate website for an ai-powered production studio', tags: '#corporate · ux/ui', cover: '/img/case-bee-cover.webp' },
  { slug: 'orta', name: 'ORTA', desc: 'colorful animated website for a creative community space', tags: '#community · ux/ui', cover: '/img/case-orta-cover.webp' },
  { slug: 'form', name: 'førm', desc: 'brand identity for a company building modular autonomous homes', tags: '#branding', cover: '/img/case-form-cover.webp' },
  { slug: 'project-54', name: 'Project 54', desc: 'four-page website for an ai marketing company in energy', tags: '#corporate · ux/ui', cover: '/img/case-p54-cover.webp' },
]
