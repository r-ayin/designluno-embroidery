/** 片段：纯文本或带链接 */
export type Rich = (string | { l: string; h: string })[]

export type Block =
  | { t: 'p'; parts: Rich }
  | { t: 'h3s'; text: string }
  | { t: 'lbl'; text: string }
  | { t: 'after'; parts: Rich }
  | { t: 'bl'; items: Rich[] }
  | { t: 'dash'; items: string[] }
  | { t: 'nl'; items: Rich[] }
  | { t: 'table'; head: string[]; rows: string[][] }
  | { t: 'chk'; items: string[] }
  | { t: 'sq'; plain?: boolean; items: { h3: string; p?: Rich }[] }
  | { t: 'items'; its: { h3: string; ps: Rich[] }[] }
  | { t: 'pq'; paras: { b?: string; text: string }[] }
  | { t: 'cta'; b?: string; parts: Rich }
  | { t: 'code'; text: string }
  | { t: 'fig'; img: string; alt: string }
  | { t: 'pair'; imgs: { img: string; alt: string }[] }

export type Section = { h2: string; blocks: Block[]; wide?: boolean }

export type Post = {
  slug: string
  title: string
  desc: string
  date: string
  iso: string
  read: string
  cat: string
  author: string
  icon: string
  cover: string
  coverAlt: string
  lead: Rich[]
  sections: Section[]
  cta: { service: string; price: string; caseLabel: string; caseHref: string }
  next: string[]
}

export const CATEGORIES = ['all', 'branding', 'web design', 'working with a designer']

const WEB_CTA = {
  service: 'we do website design',
  price: 'from $800',
  caseLabel: 'SET, an online store and identity',
  caseHref: '/cases/set/',
}
const BRAND_CTA = {
  service: 'we do brand identity',
  price: 'from $600',
  caseLabel: 'førm, a brand identity',
  caseHref: '/cases/form/',
}

const P5: Post = {
  slug: 'logo-vs-brand-identity',
  title: 'Logo vs Brand Identity: What’s the Difference?',
  desc: 'A logo is one symbol. A brand identity is the whole visual system around it. Here’s the difference — and which one your business really needs.',
  date: 'oct 17, 2026',
  iso: '2026-10-17',
  read: '3 min read',
  cat: 'branding',
  author: 'yana s.',
  icon: 'logovs',
  cover: '/img/blog/logo-vs-brand-identity.webp',
  coverAlt: 'one mark next to a whole identity system, drawn in pink characters',
  lead: [
    ['A logo is one symbol that represents your business. A brand identity is the whole visual system around it: colors, fonts, imagery, graphic elements and the rules for using them. The logo is your signature. The brand identity is your whole style.'],
    ['You can have a logo without a brand identity — but it rarely makes a business look consistent or memorable on its own.'],
  ],
  sections: [
    {
      h2: 'What is a logo?',
      blocks: [
        { t: 'p', parts: ['A logo is the mark people use to recognize you. It can be a word (like Google), a symbol (like Apple), or a mix of both.'] },
        { t: 'p', parts: ['A good logo is simple, recognizable and works at any size — from a website header to a tiny app icon.'] },
        { t: 'p', parts: ['But a logo alone can’t do much. It doesn’t tell you which colors to use in an Instagram post, what your website should look like, or how your packaging should feel.'] },
      ],
    },
    {
      h2: 'What is a brand identity?',
      blocks: [
        { t: 'p', parts: ['A brand identity is everything that makes your brand look and feel like you. It usually includes:'] },
        { t: 'bl', items: [['logo — the main version and its variations'], ['color palette — main and accent colors'], ['typography — fonts for headings and text'], ['imagery — the style of photos and illustrations'], ['graphic elements — patterns, shapes, icons, textures'], ['brand guideline — ', { l: 'the rules that keep it all consistent', h: '/blog/what-is-a-brand-guideline/' }]] },
        { t: 'p', parts: ['Together, these create a recognizable style. You can often tell which brand a post or a package belongs to before you even see the logo. That’s a strong brand identity at work.'] },
      ],
    },
    {
      h2: 'Logo vs brand identity at a glance',
      wide: true,
      blocks: [
        {
          t: 'table',
          head: ['', 'Logo', 'Brand identity'],
          rows: [
            ['What it is', 'One symbol or wordmark', 'A full visual system'],
            ['What it includes', 'The logo and its versions', 'Logo, colors, fonts, imagery, graphic elements, guideline'],
            ['What it does', 'Helps people recognize your name', 'Makes your whole brand consistent and memorable'],
            ['Where it’s used', 'Website header, profile picture, labels', 'Everywhere: website, socials, packaging, ads, print'],
            ['Best for', 'Testing an idea on a small budget', 'Launching, rebranding, growing'],
          ],
        },
      ],
    },
    {
      h2: 'Which one do you need?',
      blocks: [
        { t: 'lbl', text: 'A logo is enough if:' },
        { t: 'bl', items: [['you’re testing an idea and don’t know yet if it will work'], ['your budget is very limited right now'], ['you only need something for a profile picture or a simple landing page']] },
        { t: 'lbl', text: 'You need a brand identity if:' },
        { t: 'bl', items: [['you’re launching a business you’re serious about'], ['your product is premium, but your brand looks cheaper than it is'], ['your website, Instagram and packaging all look slightly different'], ['you’re working with several designers or a team'], ['you want to raise your prices and look the part']] },
        { t: 'p', parts: ['A simple rule: if people will see your brand in more than two places, you need more than a logo.'] },
      ],
    },
    {
      h2: 'Common mistakes',
      blocks: [
        { t: 'h3s', text: 'Ordering a logo and expecting a brand' },
        { t: 'p', parts: ['Many business owners pay for a logo, then wonder why their brand still looks messy. The logo was never the problem — the missing system around it was.'] },
        { t: 'h3s', text: 'Building everything around the logo' },
        { t: 'p', parts: ['The logo is usually the smallest part of what people see. Colors, fonts and photos do most of the work. A great logo with random colors still looks random.'] },
        { t: 'h3s', text: 'Skipping the guideline' },
        { t: 'p', parts: ['Without clear rules, every new post or page slowly drifts away from the original style. A guideline keeps your brand consistent, even when someone else designs for it.'] },
        { t: 'h3s', text: 'Starting with design, not with meaning' },
        { t: 'p', parts: ['A brand identity should come from who you are: your story, your audience, how you want people to feel. When it starts with “make it look modern”, it usually ends up looking like everyone else.'] },
      ],
    },
    {
      h2: 'How we create brand identities at lunö',
      blocks: [
        { t: 'p', parts: ['We start with questions, not sketches. Who are you, who is it for, and what should people feel when they see you?'] },
        { t: 'p', parts: ['Then we research your market, build a moodboard and create a visual concept you approve before we design everything else. Every brand identity includes a logo, color palette, typography and a brand guideline. ', { l: 'Extra materials', h: '/blog/brand-identity-package/' }, ' — business cards, social media templates, packaging — can be added to the package.'] },
        { t: 'p', parts: ['Brand identity projects start at $500 and take from 2 weeks.'] },
        { t: 'cta', b: 'Not sure if you need a logo or a full brand?', parts: [{ l: 'Get a free 15-minute video review of your brand', h: '/#contacts' }, ' — we’ll tell you honestly what you need and what you don’t.'] },
      ],
    },
  ],
  cta: BRAND_CTA,
  next: ['what-is-a-brand-guideline', 'brand-identity-package', 'can-ai-design-your-logo'],
}

const P6: Post = {
  slug: 'brand-identity-package',
  title: 'What’s Included in a Brand Identity Package?',
  desc: 'Logo, colors, fonts, guideline — what should a brand identity package include? A clear checklist of the essentials, the extras and what to ask before you hire a designer.',
  date: 'oct 9, 2026',
  iso: '2026-10-09',
  read: '3 min read',
  cat: 'branding',
  author: 'yana s.',
  icon: 'box',
  cover: '/img/blog/brand-identity-package.webp',
  coverAlt: 'a package drawn in pink characters',
  lead: [
    ['A standard brand identity package includes a logo with its variations, a color palette, typography, graphic elements and a brand guideline that explains how to use them. Extras like business cards, social media templates or packaging are usually added on top.'],
    ['But packages vary a lot between designers. Two offers called “brand identity” can include completely different things — so it’s worth knowing what to look for.'],
  ],
  sections: [
    {
      h2: 'The essentials: what every package should include',
      blocks: [
        { t: 'h3s', text: '1. Research and strategy' },
        { t: 'p', parts: ['Before any design, a good designer should understand your business, your audience and your competitors. This step is what makes a brand feel like you — not like a template. Some designers skip it to save time. It usually shows.'] },
        { t: 'h3s', text: '2. Visual concept' },
        { t: 'p', parts: ['A moodboard or a concept that shows the direction before the final design. You should be able to react to it and say “yes, that” or “not quite” early on — not after everything is finished.'] },
        { t: 'h3s', text: '3. Logo and its variations' },
        { t: 'p', parts: [{ l: 'Not just one logo', h: '/blog/logo-vs-brand-identity/' }, ', but a small family:'] },
        { t: 'bl', items: [['main logo'], ['horizontal or vertical version'], ['icon or short version (for profile pictures, favicons, small sizes)'], ['versions for light and dark backgrounds']] },
        { t: 'h3s', text: '4. Color palette' },
        { t: 'p', parts: ['Main and accent colors with exact codes for screen and print, plus how to combine them.'] },
        { t: 'h3s', text: '5. Typography' },
        { t: 'p', parts: ['Fonts for headings and body text, with sizes and weights. Ideally with notes on licensing — some fonts need to be purchased for commercial use.'] },
        { t: 'h3s', text: '6. Graphic elements' },
        { t: 'p', parts: ['Patterns, shapes, icons or textures that make your brand recognizable even without the logo.'] },
        { t: 'h3s', text: '7. Brand guideline' },
        { t: 'p', parts: [{ l: 'A document that brings everything together', h: '/blog/what-is-a-brand-guideline/' }, ' and explains the rules: how to use the logo, colors and fonts, and what to avoid. This keeps your brand consistent when someone else designs for it.'] },
        { t: 'h3s', text: '8. Final files' },
        { t: 'p', parts: ['All logo files in the right formats: vector (SVG, PDF, AI or EPS) for print and scaling, PNG for web, plus color codes and font files or links. Without the right files, you’ll struggle every time you need to make something new.'] },
      ],
    },
    {
      h2: 'The extras: what’s often added on top',
      blocks: [
        { t: 'p', parts: ['These depend on your business and are usually priced separately or included in bigger packages:'] },
        { t: 'bl', items: [['business cards and stationery'], ['social media templates and profile designs'], ['packaging and labels'], ['presentation or pitch deck template'], ['email signature'], ['merch: tote bags, stickers, uniforms'], ['signage and print materials'], ['brand illustrations or a custom icon set']] },
        { t: 'p', parts: ['You don’t need all of them at once. Start with what your customers will see first — for most businesses, that’s the website and social media.'] },
      ],
    },
    {
      h2: 'How much does a brand identity package cost?',
      blocks: [
        { t: 'p', parts: ['Prices vary a lot depending on who you hire and what’s included. ', { l: 'A freelancer on a marketplace', h: '/blog/freelancer-vs-design-studio-vs-agency/' }, ' might charge a few hundred dollars for a logo-focused package. Large agencies can charge tens of thousands for a full brand strategy and identity.'] },
        { t: 'p', parts: ['Instead of comparing prices alone, compare what’s included. A cheaper package without research, a concept stage or a guideline can end up costing more — when you need to redo it a year later.'] },
      ],
    },
    {
      h2: '6 questions to ask before you hire a designer',
      blocks: [
        { t: 'nl', items: [['What exactly is included? Ask for a written list.'], ['Do you research my market and competitors? Or do you go straight to design?'], ['Will I see a concept before the final design?'], ['How many rounds of revisions are included?'], ['What files will I receive at the end? You should get vector files and full rights to use them.'], ['What’s the timeline — and what happens if it’s late?']] },
        { t: 'p', parts: ['A good designer answers all of these upfront, without you having to ask twice.'] },
      ],
    },
    {
      h2: 'What’s included at lunö',
      blocks: [
        { t: 'p', parts: ['Every brand identity project at lunö includes:'] },
        { t: 'bl', items: [['research of your market and competitors'], ['moodboard and visual concept for your approval'], ['logo and its variations'], ['color palette'], ['typography'], ['brand guideline'], ['2–3 rounds of revisions'], ['all final files']] },
        { t: 'p', parts: ['Extras like business cards, social media templates or packaging can be added depending on your business. We agree on the full scope and price before we start — in writing, with no surprises.'] },
        { t: 'p', parts: ['Brand identity starts at $500 and takes from 2 weeks. And if we’re more than 20% late, your next project is 20% off.'] },
        { t: 'cta', b: 'Want to know what your brand actually needs?', parts: [{ l: 'Get a free 15-minute video review', h: '/#contacts' }, ' — or just tell us about your project.'] },
      ],
    },
  ],
  cta: BRAND_CTA,
  next: ['logo-vs-brand-identity', 'what-is-a-brand-guideline', 'freelancer-vs-design-studio-vs-agency'],
}


const P7: Post = {
  slug: 'freelancer-vs-design-studio-vs-agency',
  title: 'Freelancer vs Design Studio vs Agency: Who Should Design Your Brand?',
  desc: 'Freelancer, design studio or agency? An honest comparison of cost, speed, quality and risk — and how to choose the right fit for your brand.',
  date: 'sep 30, 2026',
  iso: '2026-09-30',
  read: '3 min read',
  cat: 'working with a designer',
  author: 'yana s.',
  icon: 'three',
  cover: '/img/blog/freelancer-vs-design-studio-vs-agency.webp',
  coverAlt: 'one, a few and many circles drawn in pink characters',
  lead: [
    ['There’s no single right answer. A freelancer is usually the cheapest and most flexible option, but the most risky. An agency offers the full package and big-team resources, at a big-team price and pace. A design studio sits in between: a small, focused team with agency-level quality, faster timelines and a more personal approach.'],
    ['The right choice depends on your budget, your timeline and how much you want to be involved.'],
  ],
  sections: [
    {
      h2: 'Freelancer',
      blocks: [
        { t: 'p', parts: ['One person who handles your project on their own.'] },
        { t: 'lbl', text: 'Pros' },
        { t: 'bl', items: [['usually the lowest price'], ['flexible and easy to talk to'], ['great for small, clearly defined tasks']] },
        { t: 'lbl', text: 'Cons' },
        { t: 'bl', items: [['quality varies a lot — from excellent to very weak'], ['one person can’t do everything: strategy, branding, web design and development'], ['if they get sick, busy or disappear, your project stops'], ['often no clear process, contract or deadlines']] },
        { t: 'p', parts: ['Best for: small tasks, tight budgets, or when you’ve worked with them before and trust them.'] },
      ],
    },
    {
      h2: 'Design studio',
      blocks: [
        { t: 'p', parts: ['A small team focused on design — usually branding and websites — often led by its founder.'] },
        { t: 'lbl', text: 'Pros' },
        { t: 'bl', items: [['high quality with a clear point of view and style'], ['a structured process: research, concept, design, launch'], ['faster than an agency, with fewer layers of approval'], ['you talk directly to the people who design your brand'], ['branding, web design and development in one place']] },
        { t: 'lbl', text: 'Cons' },
        { t: 'bl', items: [['more expensive than most freelancers'], ['limited capacity — good studios can have a waiting list'], ['usually not the right fit for huge, multi-channel campaigns']] },
        { t: 'p', parts: ['Best for: startups and growing businesses that want a strong brand and website without agency prices or timelines.'] },
      ],
    },
    {
      h2: 'Agency',
      blocks: [
        { t: 'p', parts: ['A large company with many departments: strategy, design, development, marketing, media.'] },
        { t: 'lbl', text: 'Pros' },
        { t: 'bl', items: [['everything under one roof, including advertising and marketing'], ['can handle big, complex projects'], ['lots of resources and specialists']] },
        { t: 'lbl', text: 'Cons' },
        { t: 'bl', items: [['the highest price'], ['longer timelines — often several months'], ['more layers between you and the actual designer'], ['smaller projects can get less attention']] },
        { t: 'p', parts: ['Best for: large companies with big budgets, many products and long-term marketing needs.'] },
      ],
    },
    { h2: 'Freelancer vs studio vs agency at a glance', wide: true, blocks: [] },
    {
      h2: 'How to choose: 5 questions to ask yourself',
      blocks: [
        { t: 'nl', items: [['What’s my budget? Be honest. It narrows the choice fast.'], ['How soon do I need it? If you need to launch in a month, a large agency is rarely the answer.'], ['How big is the project? A logo tweak is a freelancer job. A brand and website from scratch needs a team with a process.'], ['How involved do I want to be? If you don’t want to manage the project yourself, choose someone with clear stages and regular updates.'], ['How much risk can I take? If a missed deadline or a disappearing designer would really hurt your business, don’t save money in the wrong place.']] },
      ],
    },
    {
      h2: 'Red flags, whoever you hire',
      blocks: [
        { t: 'bl', items: [['no portfolio or only a few unrelated works'], ['they start designing without asking about your business'], [{ l: 'no written agreement on price, scope and timeline', h: '/blog/how-to-write-a-design-brief/' }], ['no concept stage — they go straight to the final design'], ['vague answers about revisions and deadlines'], ['full payment upfront with no stages'], ['slow, unclear communication before you even start']] },
        { t: 'p', parts: ['If you notice two or more of these — keep looking.'] },
      ],
    },
    {
      h2: 'Why we chose to be a design studio',
      blocks: [
        { t: 'p', parts: ['lunö is a design studio for brands and websites. We chose this format on purpose: we wanted agency-level quality without agency-level waiting.'] },
        { t: 'p', parts: ['That means:'] },
        { t: 'bl', items: [['you talk directly to the people who design your brand — no account managers passing notes'], ['a clear process — research, moodboard and concept approval before the final design'], ['fast timelines — ', { l: 'a landing page in 2–3 weeks', h: '/blog/how-long-does-it-take-to-design-a-website/' }, ', brand identity from 2 weeks'], ['deadlines we put money on — if we’re more than 20% late, your next project is 20% off'], ['branding, web design and development in one place — no need to manage five freelancers'], ['a fixed price agreed upfront — 50% to start, 50% before handover']] },
        { t: 'cta', b: 'Still not sure who to hire?', parts: [{ l: 'Get a free 15-minute video review of your site or brand', h: '/#contacts' }, '. Even if we’re not the right fit, we’ll tell you honestly what you need.'] },
      ],
    },
  ],
  cta: WEB_CTA,
  next: ['how-to-write-a-design-brief', 'brand-identity-package', 'how-long-does-it-take-to-design-a-website'],
}

const P8: Post = {
  slug: 'how-long-does-it-take-to-design-a-website',
  title: 'How Long Does It Take to Design a Website?',
  desc: 'A landing page takes 2–3 weeks, a full website 1–2 months. Here’s what affects the timeline, what slows projects down and how to launch faster.',
  date: 'sep 22, 2026',
  iso: '2026-09-22',
  read: '2 min read',
  cat: 'web design',
  author: 'yana s.',
  icon: 'clock',
  cover: '/img/blog/how-long-does-it-take-to-design-a-website.webp',
  coverAlt: 'an hourglass drawn in pink characters',
  lead: [
    ['A simple landing page usually takes 2–3 weeks. A multi-page business website takes about 1–2 months. A large website or online store can take 2–4 months or more. These timelines include research, design, revisions and approvals — development can add a few more weeks.'],
    ['The biggest factor isn’t the designer’s speed. It’s how clear the goals are and how quickly decisions get made.'],
  ],
  sections: [
    {
      h2: 'Typical timelines by website type',
      wide: true,
      blocks: [
        { t: 'p', parts: ['If you also need ', { l: 'a new brand identity', h: '/blog/brand-identity-package/' }, ', add about 2–4 weeks before the website design starts.'] },
        { t: 'fig', img: '/img/blog/how-long-does-it-take-to-design-a-website.webp', alt: 'design time for a landing page, a business website, an online store and a large platform' },
      ],
    },
    {
      h2: 'The stages of website design',
      blocks: [
        { t: 'h3s', text: '1. Brief and research (a few days to 1 week)' },
        { t: 'p', parts: [{ l: 'Getting to know your business, audience, goals and competitors', h: '/blog/how-to-write-a-design-brief/' }, '. This stage decides whether the site will feel like you or like a template.'] },
        { t: 'h3s', text: '2. Moodboard and visual concept (about 1 week)' },
        { t: 'p', parts: ['References and the key screen — usually the first screen of the homepage. You approve the direction before the rest is designed.'] },
        { t: 'h3s', text: '3. Design of all pages (1–4 weeks)' },
        { t: 'p', parts: ['The full design based on the approved concept: every page, block and element.'] },
        { t: 'h3s', text: '4. Mobile and tablet versions (a few days to 1 week)' },
        { t: 'p', parts: ['Most visitors come from phones, so this step is not optional.'] },
        { t: 'h3s', text: '5. Revisions (a few days to 1 week)' },
        { t: 'p', parts: ['Usually 2–3 rounds of feedback and changes.'] },
        { t: 'h3s', text: '6. Development and launch (1–4+ weeks)' },
        { t: 'p', parts: ['Building the site on a platform or in code, testing it and going live. This depends a lot on the platform and the complexity.'] },
      ],
    },
    {
      h2: 'What slows a website project down',
      blocks: [
        { t: 'bl', items: [['No content. Texts and photos that arrive late are the #1 reason projects stall.'], ['Unclear goals. “Make it modern” without knowing who the site is for leads to many rounds of guessing.'], ['Slow feedback. Every week of waiting for approval is a week added to the deadline.'], ['Too many decision-makers. When five people approve every screen, the project moves at the speed of the slowest one.'], ['Changing scope. Adding new pages or features halfway through resets part of the work.'], ['Skipping the concept stage. It seems faster, but redoing a finished design takes much longer.']] },
      ],
    },
    {
      h2: 'How to launch your website faster',
      blocks: [
        { t: 'nl', items: [['Prepare your content early — texts, photos, logos, product info.'], [{ l: 'Collect references', h: '/blog/how-to-explain-to-a-designer-what-you-want/' }, ' — sites you like and don’t like, with a line on why.'], ['Choose one decision-maker who gives final feedback.'], ['Reply to feedback requests within 1–2 days.'], ['Start with what matters most. A strong landing page now is better than a perfect 20-page site in six months. You can add pages later.']] },
      ],
    },
    {
      h2: 'How long it takes at lunö',
      wide: true,
      blocks: [
        { t: 'table', head: ['Project', 'Timeline'], rows: [['Landing page', '2–3 weeks'], ['Corporate website', '1–1.5 months'], ['Brand identity', 'from 2 weeks'], ['Development', 'from 2 weeks']] },
        { t: 'p', parts: ['These timelines include approvals. We share a clear schedule before we start and keep you updated at every stage.'] },
        { t: 'p', parts: ['And we put money on it: if a delay on our side pushes the project more than 20% past the agreed timeline, you get 20% off your next order.'] },
        { t: 'cta', b: 'Need a website soon?', parts: [{ l: 'Tell us about your project', h: '/#contacts' }, ' and we’ll send you a realistic timeline — or get a free 15-minute video review of your current site.'] },
      ],
    },
  ],
  cta: WEB_CTA,
  next: ['signs-your-website-is-losing-customers', 'how-to-write-a-design-brief', 'freelancer-vs-design-studio-vs-agency'],
}


const P9: Post = {
  slug: 'signs-your-website-is-losing-customers',
  title: '5 Signs Your Website Is Losing You Customers',
  desc: 'Visitors come, look and leave? Here are 5 signs your website is quietly losing you customers — and simple ways to fix each one.',
  date: 'sep 12, 2026',
  iso: '2026-09-12',
  read: '3 min read',
  cat: 'web design',
  author: 'yana s.',
  icon: 'leak',
  cover: '/img/blog/signs-your-website-is-losing-customers.webp',
  coverAlt: 'a falling chart drawn in pink characters',
  lead: [
    ['If people visit your website but don’t call, book or buy, the problem is rarely your product. Usually it’s one of five things: visitors don’t understand what you offer, the site doesn’t build trust, there’s no clear next step, it’s hard to use on a phone, or your brand looks cheaper than what you actually sell.'],
    ['The good news: most of these can be fixed without rebuilding everything.'],
  ],
  sections: [
    {
      h2: '1. Visitors don’t understand what you do in 5 seconds',
      blocks: [
        { t: 'p', parts: ['People decide whether to stay or leave in a few seconds. If your first screen says something like “Welcome to our website” or “Innovative solutions for your success”, they leave without knowing what you sell.'] },
        { t: 'p', parts: ['How to check: show your homepage to someone who doesn’t know your business for 5 seconds. Then ask: what does this company do, and who is it for? If they can’t answer — that’s the problem.'] },
        { t: 'p', parts: ['How to fix it: your first screen should answer three questions — what you offer, who it’s for, and what to do next. Clear beats clever.'] },
      ],
    },
    {
      h2: '2. Nothing makes people trust you',
      blocks: [
        { t: 'p', parts: ['Online, people can’t shake your hand. They look for proof: reviews, cases, real photos, faces, numbers, guarantees. Without them, even a great offer feels risky.'] },
        { t: 'p', parts: ['How to check: count how many trust signals visitors see before they reach your contact form. If it’s zero or one — you’re asking for trust you haven’t earned yet.'] },
        { t: 'p', parts: ['How to fix it: add reviews with names and photos, a few cases with results, real photos of your team or product, and any guarantee you can offer.'] },
      ],
    },
    {
      h2: '3. There’s no clear next step',
      blocks: [
        { t: 'p', parts: ['Some websites have five different buttons on one screen. Others have none until the very bottom. In both cases, visitors don’t know what to do — so they do nothing.'] },
        { t: 'p', parts: ['How to check: what is the one action you want visitors to take? Can you find that button within a second on every page?'] },
        { t: 'p', parts: ['How to fix it: choose one main action — book a call, get a quote, buy now — and make it the most visible button on the page. Repeat it after key sections, not just at the end.'] },
      ],
    },
    {
      h2: '4. It’s frustrating on a phone',
      blocks: [
        { t: 'p', parts: ['For most businesses, more than half of visitors come from mobile. If text is tiny, buttons are hard to tap, images load slowly or the menu doesn’t work — they won’t wait.'] },
        { t: 'p', parts: ['How to check: open your site on your phone, in a weak signal area. Try to find a price and contact you. Was it easy?'] },
        { t: 'p', parts: ['How to fix it: design for mobile first, not as an afterthought. Large readable text, big buttons, compressed images and a simple menu.'] },
        { t: 'fig', img: '/img/blog/signs-your-website-is-losing-customers.webp', alt: 'a cramped phone screen of a made-up brand with pink notes on what goes wrong' },
      ],
    },
    {
      h2: '5. Your website looks cheaper than your product',
      blocks: [
        { t: 'p', parts: ['This is the one most owners don’t notice. ', { l: 'Your product is premium, but the site uses a template', h: '/blog/why-your-brand-looks-cheap/' }, ', stock photos and random fonts. Visitors judge quality in seconds — and they assume your product is as average as your website.'] },
        { t: 'p', parts: ['How to check: put your homepage next to your top three competitors. Would a stranger know which one is the best?'] },
        { t: 'p', parts: ['How to fix it: ', { l: 'a consistent visual identity', h: '/blog/logo-vs-brand-identity/' }, ' — your own colors, typography, real photos and a design that reflects the quality of what you sell. It’s often the difference between “just looking” and “I’ll take it”.'] },
      ],
    },
    {
      h2: 'Quick self-check',
      blocks: [
        { t: 'p', parts: ['Go through this list with your website open:'] },
        { t: 'chk', items: ['A stranger understands what we do within 5 seconds', 'There are reviews, cases or other proof before the contact form', 'There’s one clear main button on every page', 'The site is easy to use on a phone', 'Our site looks as good as our product — and different from competitors'] },
        { t: 'p', parts: ['If you didn’t tick two or more, your website is probably costing you customers right now.'] },
      ],
    },
    {
      h2: 'Want a second pair of eyes?',
      blocks: [
        { t: 'p', parts: ['It’s hard to see your own website the way a new visitor does. That’s why we offer a free 15-minute video review.'] },
        { t: 'p', parts: ['We’ll go through your site on video and show you:'] },
        { t: 'bl', items: [['what a new visitor sees in the first few seconds'], ['the 3 biggest things holding your site back'], ['1 quick fix you can make yourself this week']] },
        { t: 'p', parts: ['No pressure, no sales pitch — just honest feedback from a design studio that builds websites for growing brands.'] },
        { t: 'cta', parts: [{ l: 'Get your free website review', h: '/#contacts' }] },
      ],
    },
  ],
  cta: WEB_CTA,
  next: ['why-your-brand-looks-cheap', 'how-long-does-it-take-to-design-a-website', 'how-to-explain-to-a-designer-what-you-want'],
}

const P10: Post = {
  slug: 'can-ai-design-your-logo',
  title: 'Can AI Design Your Logo? What You Get and What You Miss',
  desc: 'AI logo generators are fast and cheap. But what do you actually get — and what’s missing? An honest look at AI logos vs working with a designer.',
  date: 'sep 3, 2026',
  iso: '2026-09-03',
  read: '3 min read',
  cat: 'branding',
  author: 'yana s.',
  icon: 'spark',
  cover: '/img/blog/can-ai-design-your-logo.webp',
  coverAlt: 'an ai sparkle drawn in pink characters',
  lead: [
    ['Yes, AI can generate a logo in seconds — and for a quick test or a side project, that might be enough. But AI gives you an image, not a brand. You usually miss uniqueness, strategy, a full visual system and proper files for real use. For a business you’re serious about, those gaps start to cost more than the logo itself.'],
  ],
  sections: [
    {
      h2: 'What AI does well',
      blocks: [
        { t: 'p', parts: ['Let’s be fair. AI tools have real strengths:'] },
        { t: 'bl', items: [['Speed. Dozens of options in a minute.'], ['Price. Free or almost free.'], ['Inspiration. A quick way to explore directions and see what you like.'], ['No pressure. You can play around without talking to anyone.']] },
        { t: 'p', parts: ['If you just need something for a weekend project or want to test an idea before investing, AI can help.'] },
      ],
    },
    {
      h2: 'What you miss with an AI logo',
      blocks: [
        { t: 'h3s', text: '1. Uniqueness' },
        { t: 'p', parts: ['AI learns from existing images and combines patterns it has seen before. That’s why AI logos often feel familiar — and similar to many others. In a crowded market, looking like everyone else is the opposite of what a logo is for.'] },
        { t: 'h3s', text: '2. Strategy' },
        { t: 'p', parts: ['A designer starts with questions: who are your customers, who are your competitors, how should people feel? AI starts with a prompt. It doesn’t know your market, your story or what makes you different — so it can’t design for it.'] },
        { t: 'h3s', text: '3. A full brand, not just a mark' },
        { t: 'p', parts: [{ l: 'A logo alone doesn’t make a brand', h: '/blog/logo-vs-brand-identity/' }, '. You also need colors, fonts, imagery and ', { l: 'rules that work together', h: '/blog/what-is-a-brand-guideline/' }, ' on your website, Instagram and packaging. AI gives you one picture. Everything else is still up to you.'] },
        { t: 'h3s', text: '4. Files you can actually use' },
        { t: 'p', parts: ['Most AI tools produce a raster image (PNG or JPG). For real use, you need vector files that scale without losing quality, versions for light and dark backgrounds, a small icon version and exact color codes. Turning an AI image into proper files usually means paying a designer anyway.'] },
        { t: 'h3s', text: '5. Legal clarity' },
        { t: 'p', parts: ['The rules around owning and protecting AI-generated images are still unclear and differ between countries. If you plan to trademark your logo, check this carefully — a custom logo designed by a person is usually much simpler to protect.'] },
        { t: 'h3s', text: '6. Someone who can fix it' },
        { t: 'p', parts: ['“Can you make it a bit warmer?” “Can the icon work on a dark background?” With AI, you start over and hope. With a designer, you get exactly the change you asked for — and an explanation of why something works or doesn’t.'] },
      ],
    },
    { h2: 'AI logo vs designer at a glance', wide: true, blocks: [] },
    {
      h2: 'When an AI logo is enough',
      blocks: [
        { t: 'bl', items: [['you’re testing an idea and don’t know yet if it will work'], ['it’s a personal or hobby project'], ['you need a placeholder for a few weeks'], ['you want inspiration before talking to a designer']] },
      ],
    },
    {
      h2: 'When it’s time to work with a designer',
      blocks: [
        { t: 'bl', items: [['you’re launching a business you’re serious about'], ['your product is premium and needs to look the part'], ['you want to stand out in a crowded market'], ['you need a consistent brand across your website, socials and packaging'], ['you plan to trademark your logo']] },
      ],
    },
    {
      h2: 'What about designers who use AI?',
      blocks: [
        { t: 'p', parts: ['Many designers today use AI for routine tasks — like generating mockups, speeding up research or exploring variations. That’s fine. The difference is who makes the decisions.'] },
        { t: 'p', parts: ['The ideas, the strategy, the taste and the final design should come from a person who understands your business. AI can help with the work. It can’t do the thinking for you.'] },
      ],
    },
    {
      h2: 'Tried AI and didn’t love the result?',
      blocks: [
        { t: 'p', parts: ['You’re not alone. Many of our clients come to us after trying AI tools or templates — with something that looks fine, but doesn’t feel like them.'] },
        { t: 'p', parts: ['At lunö, every brand starts with your story, your audience and how you want people to feel. Then we turn it into a logo, colors, fonts and a guideline that work together everywhere.'] },
        { t: 'p', parts: ['Brand identity starts at $500 and takes from 2 weeks.'] },
        { t: 'cta', parts: [{ l: 'Get a free 15-minute video review of your current logo or brand', h: '/#contacts' }, ' — we’ll tell you honestly what’s working and what’s not.'] },
      ],
    },
  ],
  cta: BRAND_CTA,
  next: ['logo-vs-brand-identity', 'why-your-brand-looks-cheap', 'brand-identity-package'],
}

const P11: Post = {
  slug: 'how-to-write-a-design-brief',
  title: 'How to Write a Design Brief (Free Template)',
  desc: 'A clear design brief saves weeks of back-and-forth. Here’s what to include, common mistakes to avoid and a free copy-paste template.',
  date: 'aug 25, 2026',
  iso: '2026-08-25',
  read: '3 min read',
  cat: 'working with a designer',
  author: 'yana s.',
  icon: 'brief',
  cover: '/img/blog/how-to-write-a-design-brief.webp',
  coverAlt: 'a brief and a pencil drawn in pink characters',
  lead: [
    ['A design brief is a short document that tells a designer what you need: who you are, who it’s for, what the project should achieve, what you like and don’t like, and your budget and deadline. It doesn’t need to be long or perfect — one or two pages is enough. A free template is at the end of this article.'],
  ],
  sections: [
    {
      h2: 'Why a brief matters',
      blocks: [
        { t: 'p', parts: ['A good brief saves time and money for both sides. The designer understands the task faster, makes fewer wrong guesses, and you get fewer ', { l: '“nice, but not us” moments', h: '/blog/how-to-explain-to-a-designer-what-you-want/' }, '.'] },
        { t: 'p', parts: ['It also helps you. Writing a brief forces you to think about your goals before spending money — and makes it easier to ', { l: 'compare offers from different designers', h: '/blog/freelancer-vs-design-studio-vs-agency/' }, '.'] },
      ],
    },
    {
      h2: 'What to include in a design brief',
      blocks: [
        { t: 'h3s', text: '1. About your business' },
        { t: 'p', parts: ['What you do, how long you’ve been doing it and what makes you different. Add your story if it matters — why you started is often the most useful part for a designer.'] },
        { t: 'h3s', text: '2. The project' },
        { t: 'p', parts: ['What exactly you need: a logo, a full brand identity, a landing page, a website, or all of it. Is it a new brand or a redesign? If it’s a redesign, what’s wrong with the current one?'] },
        { t: 'h3s', text: '3. Goals' },
        { t: 'p', parts: ['What should the new design achieve? More bookings, higher prices, a new audience, a product launch? Be specific: “look more premium so we can raise prices by 20%” is far more useful than “look better”.'] },
        { t: 'h3s', text: '4. Audience' },
        { t: 'p', parts: ['Who are your customers? Age, location, what they care about, where else they shop. The same design can work brilliantly for one audience and fail for another.'] },
        { t: 'h3s', text: '5. Feeling and style' },
        { t: 'p', parts: ['How should people feel when they see your brand? Try to pick three words — for example calm, warm, natural or bold, smart, fast.'] },
        { t: 'h3s', text: '6. References' },
        { t: 'p', parts: ['5–10 examples you like — websites, brands, packaging, anything — with one line on what you like about each. Plus 2–3 things you don’t like or want to avoid.'] },
        { t: 'h3s', text: '7. Competitors' },
        { t: 'p', parts: ['2–3 competitors and what you think of their brand: what’s good and what you want to do differently.'] },
        { t: 'h3s', text: '8. Content and materials' },
        { t: 'p', parts: ['What you already have: logo, photos, texts, brand colors. What still needs to be created — and by whom.'] },
        { t: 'h3s', text: '9. Budget and timeline' },
        { t: 'p', parts: ['Even a rough range helps. A realistic budget and deadline let the designer suggest the best option for you, instead of guessing.'] },
        { t: 'h3s', text: '10. Decision-maker' },
        { t: 'p', parts: ['Who gives final approval? One clear decision-maker makes projects much faster.'] },
        { t: 'fig', img: '/img/blog/how-to-write-a-design-brief.webp', alt: 'the nine parts of a design brief, filled in for a made-up studio' },
      ],
    },
    {
      h2: 'Free design brief template',
      blocks: [
        { t: 'p', parts: ['Copy this, fill in what you can, and send it to your designer. Leave anything you’re not sure about blank — a good designer will help you figure it out.'] },
        { t: 'code', text: `DESIGN BRIEF

1. ABOUT US
Business name:
What we do (1–2 sentences):
What makes us different:
Our story (optional):

2. THE PROJECT
What we need: logo / brand identity / landing page / website / other
New or redesign:
If redesign — what's wrong with the current one:

3. GOALS
What should the new design achieve:
How will we know it worked:

4. AUDIENCE
Who our customers are:
What they care about:

5. FEELING
3 words that describe how our brand should feel:
1.
2.
3.

6. REFERENCES
What we like (link + why):
-
-
-
What we don't like or want to avoid:
-
-

7. COMPETITORS
Name + what we think of their brand:
-
-

8. CONTENT
What we already have (logo, photos, texts, colors):
What still needs to be created:

9. BUDGET AND TIMELINE
Budget range:
Ideal launch date:
Is the date fixed or flexible:

10. CONTACT
Who gives final approval:
Best way to reach us:` },
      ],
    },
    {
      h2: 'Common brief mistakes',
      blocks: [
        { t: 'bl', items: [['Describing the design instead of the goal. “Blue, with a big photo” is less useful than “we want families to trust us”.'], ['Using vague words without examples. “Modern” and “clean” mean different things to different people. Add references.'], ['Hiding the budget. It doesn’t make the price lower — it just makes the offer less accurate.'], ['Writing a novel. A 15-page brief usually means nobody reads it carefully. One or two pages is enough.'], ['Forgetting what you don’t want. Often it’s faster to say “definitely not this” than to describe the perfect result.']] },
      ],
    },
    {
      h2: 'Don’t have a brief? That’s fine too',
      blocks: [
        { t: 'p', parts: ['Many great projects start without one. If filling in the template feels hard, you can also just tell us about your business in your own words — a feeling, a story, a few screenshots. At lunö, we ask the right questions and build the brief together with you.'] },
        { t: 'cta', b: 'Ready to start?', parts: [{ l: 'Send us your brief — or just tell us about your project', h: '/#contacts' }, '. Not sure yet? Get a free 15-minute video review of your current site or brand.'] },
      ],
    },
  ],
  cta: WEB_CTA,
  next: ['how-to-explain-to-a-designer-what-you-want', 'freelancer-vs-design-studio-vs-agency', 'how-long-does-it-take-to-design-a-website'],
}

const P12: Post = {
  slug: 'why-your-brand-looks-cheap',
  title: 'Why Your Brand Looks Cheaper Than Your Product',
  desc: 'Great product, but your brand looks cheap? Here are 7 common reasons — from too many fonts to stock photos — and how to make your brand look as good as what you sell.',
  date: 'aug 14, 2026',
  iso: '2026-08-14',
  read: '3 min read',
  cat: 'branding',
  author: 'yana s.',
  icon: 'tag',
  cover: '/img/blog/why-your-brand-looks-cheap.webp',
  coverAlt: 'a price tag drawn in pink characters',
  lead: [
    ['Usually it’s not one big mistake, but many small ones: too many fonts, random colors, stock photos, a logo from a generator, and a website, Instagram and packaging that all look slightly different. People judge quality in seconds — and inconsistency reads as “cheap”, even when the product isn’t.'],
    ['The fix isn’t more decoration. It’s a clear, consistent visual system.'],
  ],
  sections: [
    {
      h2: 'Why it matters',
      blocks: [
        { t: 'p', parts: ['Customers can’t touch your product online. They judge it by what they see. If your brand looks average, they assume your product is average too — and they compare you on price.'] },
        { t: 'p', parts: ['A brand that looks as good as your product does the opposite. It builds trust before the first conversation, makes higher prices feel fair and helps you stand out from competitors.'] },
      ],
    },
    {
      h2: '1. Too many fonts',
      blocks: [
        { t: 'p', parts: ['Three fonts on one page, a different one on Instagram, another on the packaging. Each choice might look fine on its own, but together they feel chaotic.'] },
        { t: 'p', parts: ['Fix: one or two fonts, used consistently. One for headings, one for text. That’s usually enough.'] },
        { t: 'fig', img: '/img/blog/why-your-brand-looks-cheap.webp', alt: 'five clashing fonts next to a calm pair of two' },
      ],
    },
    {
      h2: '2. Random colors',
      blocks: [
        { t: 'p', parts: ['A pink that’s slightly different on every platform. A new accent color for every post. Colors chosen “because they look nice today”.'] },
        { t: 'p', parts: ['Fix: a defined palette with exact color codes, and clear rules for which color is used where.'] },
        { t: 'fig', img: '/img/blog/why-your-brand-looks-cheap.webp', alt: 'a scatter of random colors next to a three-color system' },
      ],
    },
    {
      h2: '3. Stock photos',
      blocks: [
        { t: 'p', parts: ['The same smiling people in offices that appear on thousands of other websites. Stock photos instantly make a brand feel generic — and visitors notice.'] },
        { t: 'p', parts: ['Fix: real photos of your product, team and space, even if they’re simple. If you need stock, choose images that match your style and edit them consistently.'] },
      ],
    },
    {
      h2: '4. A logo from a generator or template',
      blocks: [
        { t: 'p', parts: [{ l: 'It was quick and cheap', h: '/blog/can-ai-design-your-logo/' }, '. But a template logo can belong to anyone — and probably already does. It also rarely comes with versions for different sizes and backgrounds.'] },
        { t: 'p', parts: ['Fix: a logo designed for your business, with variations for every use — from the website header to a tiny profile picture.'] },
      ],
    },
    {
      h2: '5. Every platform looks different',
      blocks: [
        { t: 'p', parts: ['Your website feels minimal, your Instagram is colorful, your packaging is vintage. Each was made at a different time, by a different person. Customers see three brands instead of one.'] },
        { t: 'p', parts: ['Fix: ', { l: 'a brand guideline that everyone follows', h: '/blog/what-is-a-brand-guideline/' }, ' — you, your team and every designer you work with.'] },
      ],
    },
    {
      h2: '6. Too much, everywhere',
      blocks: [
        { t: 'p', parts: ['Shadows, gradients, five types of icons, animations on every block, text in every corner. Premium brands usually do the opposite: fewer elements, more space, clear focus.'] },
        { t: 'p', parts: ['Fix: remove before you add. White space is one of the cheapest ways to look more expensive.'] },
      ],
    },
    {
      h2: '7. Small details nobody fixed',
      blocks: [
        { t: 'p', parts: ['Blurry logos, stretched images, typos, broken links, ', { l: 'a website that looks broken on a phone', h: '/blog/signs-your-website-is-losing-customers/' }, '. Each one is small. Together, they say “nobody really cares here”.'] },
        { t: 'p', parts: ['Fix: check your website and socials like a new customer would — on a phone, on a slow connection, with fresh eyes. Or ask someone who doesn’t know your business.'] },
      ],
    },
    {
      h2: 'How to make your brand look as good as your product',
      blocks: [
        { t: 'nl', items: [['Start with meaning, not decoration. Decide how you want people to feel — calm, bold, premium, playful — and let that guide every choice.'], ['Build a system, not a set of random assets. Logo, colors, fonts, imagery and rules that work together.'], ['Apply it everywhere at once. Website, Instagram, packaging, business cards. Consistency is what makes a brand feel established.'], ['Invest where customers look first. For most businesses, that’s the website and social media.'], ['Keep it simple. Fewer, better elements almost always look more expensive.']] },
      ],
    },
    {
      h2: 'Not sure what’s holding your brand back?',
      blocks: [
        { t: 'p', parts: ['Sometimes it’s one thing. Sometimes it’s ten small ones. It’s hard to see when you look at your own brand every day.'] },
        { t: 'p', parts: ['At lunö, we help brands look as good as what they actually do — through research, a clear visual concept and a consistent identity across every touchpoint.'] },
        { t: 'cta', parts: [{ l: 'Get a free 15-minute video review of your brand', h: '/#contacts' }, ' — we’ll show you what makes it look cheaper than it is, and what to fix first.'] },
      ],
    },
  ],
  cta: BRAND_CTA,
  next: ['signs-your-website-is-losing-customers', 'what-is-a-brand-guideline', 'logo-vs-brand-identity'],
}

const P1: Post = {
  slug: 'website-first-screen',
  title: 'What Should Be on Your Website’s First Screen?',
  desc: 'Visitors decide in seconds whether to stay. Here’s what your website’s first screen needs to say, what to cut, and a checklist to test your own.',
  date: 'nov 18, 2026',
  iso: '2026-11-18',
  read: '3 min read',
  cat: 'web design',
  author: 'yana s.',
  icon: 'screen',
  cover: '/img/blog/website-first-screen.webp',
  coverAlt: 'a website first screen drawn in pink characters',
  lead: [
    ['The first screen is everything a visitor sees before they scroll. On a phone, that’s not much space. And it does most of the work: if it doesn’t make sense in a few seconds, a lot of people won’t scroll at all.'],
    ['We redesign a lot of homepages at lunö, and the first screen is almost always where we start. Usually the problem isn’t that it looks bad. It’s that it doesn’t say anything clear.'],
  ],
  sections: [
    {
      h2: 'The questions your first screen has to answer',
      blocks: [
        { t: 'p', parts: ['A new visitor arrives with a few questions in their head. They won’t spend long looking for the answers.'] },
        { t: 'h3s', text: 'What is this?' },
        { t: 'p', parts: ['Your headline should say what you do in plain words. Not “Elevate your journey”, not “Welcome to our website”. Something like “Pilates studio in central Lisbon” or “Branding and websites for growing brands”.'] },
        { t: 'p', parts: ['Clever headlines are fun to write. But if a visitor has to think about what you mean, you’ve probably lost them.'] },
        { t: 'h3s', text: 'Is it for me?' },
        { t: 'p', parts: ['The line under the headline is a good place to say who you help, or what problem you solve. People stay when they recognize themselves. “For founders who need a website that actually brings in clients” works better than a general promise about quality.'] },
        { t: 'h3s', text: 'Why should I trust you?' },
        { t: 'p', parts: ['You don’t need a whole reviews section up here. A small signal is enough: a star rating, a short quote, “100+ projects”, a couple of client logos, a guarantee. Anything real that makes you feel less like a stranger.'] },
        { t: 'p', parts: ['Only use numbers and quotes that are true. Visitors are good at sensing when something is made up.'] },
        { t: 'h3s', text: 'What do I do next?' },
        { t: 'p', parts: ['One main button with a clear action. “Book a call”, “See prices”, “Get a free review”. Not “Learn more”, which tells people nothing.'] },
        { t: 'p', parts: ['If you have two buttons, make one clearly secondary. When there are four equal buttons, people usually click none of them.'] },
        { t: 'h3s', text: 'What does it feel like?' },
        { t: 'p', parts: ['This one isn’t written anywhere, but visitors still pick it up. The image, colors and type tell people whether you’re premium or budget, calm or energetic, serious or playful. ', { l: 'Make sure that feeling matches what you actually sell', h: '/blog/why-your-brand-looks-cheap/' }, '.'] },
        { t: 'fig', img: '/img/blog/website-first-screen.webp', alt: 'a first screen wireframe with pink notes on what goes where' },
      ],
    },
    {
      h2: 'What you can cut',
      blocks: [
        { t: 'p', parts: ['The first screen gets crowded fast. These are the things we remove most often:'] },
        {
          t: 'bl',
          items: [
            ['sliders that rotate between five messages (most people only see the first one)'],
            ['long paragraphs about your history'],
            ['a menu with twelve items'],
            ['pop-ups that appear before the page has even loaded'],
            ['autoplay video with sound'],
            [{ l: 'a stock photo that could belong to any company', h: '/blog/website-looks-like-competitors/' }],
          ],
        },
        { t: 'p', parts: ['None of these are terrible on their own. They just compete with the one thing you want people to understand.'] },
      ],
    },
    {
      h2: 'Before and after',
      blocks: [
        { t: 'p', parts: ['Here’s a typical first screen we see:'] },
        { t: 'pq', paras: [{ b: 'Welcome to Bloom Studio', text: '' }, { text: 'Where innovation meets excellence. [Learn more]' }] },
        { t: 'p', parts: ['It looks fine. But a visitor still doesn’t know if Bloom Studio is a florist, a yoga studio or a design agency.'] },
        { t: 'p', parts: ['Here’s a version that does its job:'] },
        {
          t: 'pq',
          paras: [
            { b: 'Yoga and pilates in central Berlin', text: '' },
            { text: 'Small classes for beginners, so you’re never lost at the back of the room.' },
            { text: '★ 4.9 from 200+ reviews' },
            { text: '[Book your first class free]' },
          ],
        },
        { t: 'p', parts: ['Nothing fancy. Just clear. (Bloom Studio is made up, by the way. The pattern isn’t.)'] },
        {
          t: 'pair',
          imgs: [
            { img: '/img/blog/website-first-screen.webp', alt: 'the first screen of the made-up Bloom Studio, with pink notes on what is missing' },
            { img: '/img/blog/website-first-screen.webp', alt: 'the fixed first screen of the made-up Bloom Studio, with pink notes' },
          ],
        },
      ],
    },
    {
      h2: 'A checklist for your own first screen',
      blocks: [
        { t: 'p', parts: ['Open your homepage on your phone and go through this:'] },
        {
          t: 'chk',
          items: [
            'The headline says what we do in plain words',
            'It’s clear who it’s for',
            'There’s at least one real trust signal',
            'There’s one main button with a clear action',
            'The image shows our real product, place or people',
            'It looks as good as what we sell',
            'Nothing pops up or moves before people can read',
          ],
        },
        { t: 'p', parts: ['A good extra test: show your first screen to someone for five seconds, then hide it. Ask what you do and who it’s for. Their answer tells you more than any analytics.'] },
      ],
    },
    {
      h2: 'Want a second opinion?',
      blocks: [
        { t: 'p', parts: ['It’s hard to judge your own homepage. You already know what you mean, so it always looks clear to you.'] },
        { t: 'p', parts: ['In a free 15-minute video review, we’ll look at your first screen the way a new visitor does and tell you what we’d change first.'] },
        { t: 'cta', parts: [{ l: 'Get your free review', h: '/#contacts' }] },
      ],
    },
  ],
  cta: WEB_CTA,
  next: ['website-looks-like-competitors', 'signs-your-website-is-losing-customers', 'how-long-does-it-take-to-design-a-website'],
}

const P2: Post = {
  slug: 'website-looks-like-competitors',
  title: 'Why Your Website Looks Like Your Competitors’ (and How to Fix It)',
  desc: 'Same layout, same stock photos, same “passionate about quality”. Here’s why so many websites in one niche look alike, and what to do so yours doesn’t.',
  date: 'nov 10, 2026',
  iso: '2026-11-10',
  read: '3 min read',
  cat: 'web design',
  author: 'yana s.',
  icon: 'twins',
  cover: '/img/blog/website-looks-like-competitors.webp',
  coverAlt: 'two identical web pages drawn in pink characters',
  lead: [
    ['Open your website. Now open your three biggest competitors in new tabs and click between them. If you had to cover the logos, could you tell which one is yours?'],
    ['For a lot of businesses, the honest answer is no. Same hero photo of someone smiling at a laptop. Same blue. Same three icons under “why choose us”. Same line about being passionate about quality.'],
    ['It’s not because you or your designer did a bad job. It usually happens for a few very ordinary reasons.'],
  ],
  sections: [
    {
      h2: 'Why it happens',
      blocks: [
        { t: 'h3s', text: 'Everyone starts from the same templates' },
        { t: 'p', parts: ['Most website builders have a few hundred templates. Your competitors used them too. Even when you change the colors and photos, the structure stays the same, and structure is a big part of what people remember.'] },
        { t: 'h3s', text: 'Everyone looks at the same references' },
        { t: 'p', parts: ['When designers research a niche, they look at the leaders in that niche. Then they make something similar, because similar feels safe. Do this across a whole industry for a few years and you end up with fifty clinic websites that are basically one website.'] },
        { t: 'h3s', text: '“Make it modern” means the same thing to everyone' },
        { t: 'p', parts: ['If the brief is just “modern and clean”, you’ll get whatever modern and clean looks like this year. So will your competitors. Trends are a shared language. That’s exactly why they don’t make you stand out.'] },
        { t: 'h3s', text: 'Nobody asked what makes you different' },
        { t: 'p', parts: ['This is the big one. A website can only look different if the designer knows what’s different about you. Your story, your audience, the thing customers always mention in reviews. If nobody asks, the design falls back on what the industry usually looks like.'] },
        { t: 'h3s', text: 'Stock photos' },
        { t: 'p', parts: ['The same photos really do show up on thousands of sites. Visitors may not consciously recognize them, but they notice that something feels generic.'] },
        { t: 'fig', img: '/img/blog/website-looks-like-competitors.webp', alt: 'four identical made-up clinic websites next to one that tells its own story' },
      ],
    },
    {
      h2: 'How to make your website look like you',
      blocks: [
        { t: 'h3s', text: 'Start with the research, not the design' },
        { t: 'p', parts: ['Before we design anything at lunö, we look at your competitors on purpose. We write down what almost all of them do: the colors, the layouts, the photos, the phrases. That list is useful because it tells you what to avoid.'] },
        { t: 'p', parts: ['Then we look for the gap. Maybe every competitor is cold and corporate, and you could be warm. Maybe they’re all minimal and beige, and you could be bold. The gap is where your brand gets room to be noticed.'] },
        { t: 'h3s', text: 'Find words for how you feel' },
        { t: 'p', parts: ['We ask clients to ', { l: 'describe their project with feelings', h: '/blog/how-to-explain-to-a-designer-what-you-want/' }, ', not design terms. How should people feel when they land on your site? Calm? Curious? Like they’re in good hands?'] },
        { t: 'p', parts: ['Out of a long list of words, we keep a few that really fit. For ', { l: 'ORTA community', h: '/cases/orta/' }, ' it was modern, creative and free. Those words then decide almost everything else, from the font to the grid.'] },
        { t: 'h3s', text: 'Turn those feelings into design decisions' },
        { t: 'p', parts: ['This is where a site stops being generic. Every feeling gets a specific job. For ORTA, “creative” became big, bold typography and bright brand colors. “Free” became lots of white space and a simple, open grid.'] },
        { t: 'p', parts: ['When every choice has a reason, the result is hard to copy, because nobody else has the same reasons.'] },
        { t: 'h3s', text: 'Use your own photos' },
        { t: 'p', parts: ['Even simple photos of your real product, team or space beat polished stock. They’re also something your competitors literally can’t have.'] },
        { t: 'h3s', text: 'Say something only you can say' },
        { t: 'p', parts: [{ l: 'Read the first line on your homepage', h: '/blog/website-first-screen/' }, '. Could a competitor put it on their site without changing a word? If yes, rewrite it. Use something specific: who you work with, how you do it, what customers say about you.'] },
      ],
    },
    {
      h2: 'A quick test you can do today',
      blocks: [
        { t: 'p', parts: ['Take screenshots of your homepage and three competitors. Remove the logos. Show them to a friend who doesn’t know your business and ask which one is yours.'] },
        { t: 'p', parts: ['If they guess right, great. If they hesitate, your website is probably blending in, and some of your potential customers are choosing someone else without really noticing the difference.'] },
      ],
    },
    {
      h2: 'Want us to take a look?',
      blocks: [
        { t: 'p', parts: ['We can do this comparison for you. In a free 15-minute video review, we’ll look at your site next to your competitors, show you where it blends in, and suggest what could make it stand out.'] },
        { t: 'cta', parts: [{ l: 'Get your free review', h: '/#contacts' }] },
      ],
    },
  ],
  cta: WEB_CTA,
  next: ['website-first-screen', 'why-your-brand-looks-cheap', 'signs-your-website-is-losing-customers'],
}

const P3: Post = {
  slug: 'how-to-explain-to-a-designer-what-you-want',
  title: 'How to explain to a designer what you want',
  desc: 'Don’t know how to describe your brand to a designer? 7 simple ways to explain what you want — no design jargon needed.',
  date: 'nov 2, 2026',
  iso: '2026-11-02',
  read: '5 min read',
  cat: 'working with a designer',
  author: 'yana s.',
  icon: 'talk',
  cover: '/img/blog/how-to-explain-to-a-designer-what-you-want.webp',
  coverAlt: 'two speech bubbles drawn in pink characters',
  lead: [
    ['You don’t need to speak “design” to get a great design. Start with how you want people to feel, show what you like and what you don’t, explain who it’s for and what it should achieve. A good designer will turn that into a visual direction — and check it with you before designing anything.'],
    ['Below are 7 simple ways to do it, plus a short checklist you can send to any designer.'],
  ],
  sections: [
    {
      h2: 'Why it’s so hard to explain what you want',
      blocks: [
        { t: 'p', parts: ['Most of our clients start the same way: “sorry, I don’t really know what I want.”'] },
        { t: 'p', parts: ['But they always do. They know how they want customers to feel. They know what makes them cringe. They just don’t have the words for it — because designers and business owners speak different languages.'] },
        { t: 'p', parts: ['You say “modern”. The designer hears one of a hundred things: minimal, bold, techy, colorful, clean. Two weeks later you get something nice. It’s just not you. And now it’s even harder to explain what’s wrong.'] },
        { t: 'p', parts: ['The good news: you don’t need to learn design language. You just need to describe your brand in your own words — and here’s how.'] },
      ],
    },
    {
      h2: '7 ways to explain to a designer what you want',
      blocks: [
        {
          t: 'items',
          its: [
            { h3: '1. Start with feelings, not looks', ps: [['Instead of describing colors or fonts, describe how people should feel when they see your brand. Calm? Excited? Safe? Curious?'], ['Try this: write down every word that comes to mind when you think about your business. Don’t filter. Then circle the 3 that feel most like you — and pick the main one.'], ['For example: a wellness studio might land on calm, warm, natural. A tech startup — smart, fast, bold. These three words will guide almost every design decision later.']] },
            { h3: '2. Collect what you like — not only websites', ps: [['Screenshots are a designer’s favorite brief. Save anything that gives you the right feeling: websites, packaging, posters, interiors, photos, even a song or a movie scene.'], ['It doesn’t need to be from your industry. A hotel website might inspire a clinic. A record cover might inspire a coffee brand.'], ['For each reference, add one line: what exactly do you like here? The color? The calm? The big bold type? This turns a random collection into a real direction.']] },
            { h3: '3. Show what you don’t like', ps: [['This is just as useful — and often easier. What makes you cringe? What looks cheap, cold or “not us”?'], ['Maybe it’s stock photos of smiling people in suits. Maybe it’s neon gradients. Maybe it’s your competitor’s website. Telling a designer what to avoid saves weeks of guessing.']] },
            { h3: '4. Tell your story', ps: [['Why did you start this business? What makes it different? What do your customers say about you?'], ['A designer doesn’t just make things pretty — they translate your story into visuals. The more they know about you, the more the result will feel like you, not like a template.']] },
            { h3: '5. Describe your audience', ps: [['Who are your customers? How old are they, what do they care about, where else do they shop or spend time online?'], ['The same “modern” looks very different for a 22-year-old student and a 45-year-old business owner. Your audience shapes the design as much as you do.']] },
            { h3: '6. Talk about goals, not just looks', ps: [['What should the new design do? Get more bookings? Make your brand look more premium so you can raise prices? Help people understand what you offer in 5 seconds?'], ['A design that looks great but doesn’t do its job isn’t a great design. Clear goals help a designer make smart decisions, not just pretty ones.']] },
            { h3: '7. Use comparisons', ps: [['If you can’t describe it, compare it: “like this brand, but warmer”, “like this site, but less serious”, “something between Apple and a cozy bookstore”.'], ['Comparisons are a shortcut. They give the designer a starting point and a direction to move in.']] },
          ],
        },
        { t: 'fig', img: '/img/blog/how-to-explain-to-a-designer-what-you-want.webp', alt: 'vague requests next to three words and references with notes' },
      ],
    },
    {
      h2: 'What a good designer should do on their side',
      blocks: [
        { t: 'p', parts: ['Explaining what you want isn’t only your job. A good designer helps you get there. Here’s what to expect:'] },
        {
          t: 'sq',
          items: [
            { h3: 'They ask a lot of questions —', p: ['about your business, your audience, what you love and what you hate.'] },
            { h3: 'They research your market —', p: ['so you don’t end up looking like your competitors.'] },
            { h3: 'They show a moodboard or visual concept first —', p: ['so you can react before the real design starts.'] },
            { h3: 'They explain their choices —', p: ['every color and font should have a reason, not just “it’s trendy”.'] },
            { h3: 'They include revisions —', p: ['because the first version is a conversation, not a final answer.'] },
          ],
        },
        { t: 'after', parts: ['If a designer skips straight to the final design without any of this, that’s usually where “nice, but not us” comes from.'] },
      ],
    },
    {
      h2: 'How it works in practice: the ORTA community website',
      blocks: [
        { t: 'p', parts: ['When ', { l: 'ORTA community', h: '/cases/orta/' }, ' came to us, they already had references and a clear idea of what they wanted. Our job was to turn it into a system.'] },
        { t: 'p', parts: ['We started by listing every emotion and association the project brought up — and kept the three that truly felt like them: modern, creative, free.'] },
        { t: 'p', parts: ['Then we built a moodboard and collected references from brands and sites that carried those feelings. After that, every feeling became a concrete design decision:'] },
        { t: 'dash', items: ['creative → bold, oversized typography and bright brand colors', 'free → white space and a simple, open grid'] },
        { t: 'p', parts: ['Only then did we plan each block of the site. The result feels like ORTA — because every choice traces back to how they wanted people to feel.'] },
      ],
    },
    {
      h2: 'A quick checklist to send to your designer',
      blocks: [
        { t: 'p', parts: [{ l: 'Copy this, fill in what you can', h: '/blog/how-to-write-a-design-brief/' }, ', and leave the rest blank. Even half of it is a great start.'] },
        {
          t: 'sq',
          plain: true,
          items: [
            { h3: '5–10 references you like — with one line on what you like about each' },
            { h3: '2–3 things you don’t like or want to avoid' },
            { h3: 'Your story — why you started and what makes you different' },
            { h3: 'Your audience — who they are and what they care about' },
            { h3: 'Your goal — what the new design should help you achieve' },
            { h3: 'Your deadline and budget — even a rough range helps' },
          ],
        },
      ],
    },
    {
      h2: 'You don’t need a perfect brief',
      blocks: [
        { t: 'p', parts: ['Most great projects don’t start with a 10-page brief. They start with a feeling, a few screenshots and “I’ll know it when I see it”. That’s enough — as long as your designer knows how to ask the right questions.'] },
        { t: 'p', parts: ['That’s exactly how we work at lunö. Bring a feeling, a story or a folder of screenshots — we’ll turn it into a brand and website that feels like you.'] },
      ],
    },
  ],
  cta: WEB_CTA,
  next: ['how-to-write-a-design-brief', 'freelancer-vs-design-studio-vs-agency', 'brand-identity-package'],
}

const P4: Post = {
  slug: 'what-is-a-brand-guideline',
  title: 'What Is a Brand Guideline and Do You Need One?',
  desc: 'A brand guideline keeps your logo, colors and fonts consistent everywhere. Here’s what’s inside one and when your business actually needs it.',
  date: 'oct 26, 2026',
  iso: '2026-10-26',
  read: '3 min read',
  cat: 'branding',
  author: 'yana s.',
  icon: 'book',
  cover: '/img/blog/what-is-a-brand-guideline.webp',
  coverAlt: 'an open brand guide drawn in pink characters',
  lead: [
    ['A brand guideline is a short manual that explains how to use your brand: your logo, colors, fonts, imagery and tone of voice. It makes sure your brand looks the same on your website, Instagram, packaging and business cards — no matter who designs them.'],
    ['If you plan to grow, hire people or work with more than one designer, you need one. If you’re just testing an idea, a simple one-page version is enough.'],
  ],
  sections: [
    {
      h2: 'What is a brand guideline, in plain words?',
      blocks: [
        { t: 'p', parts: ['Think of it as the instruction manual for your brand.'] },
        { t: 'p', parts: ['You’ve invested in a logo, a color palette and a visual style. A guideline explains how to use them correctly — so they don’t slowly fall apart over time.'] },
        { t: 'p', parts: ['Without it, things drift. Someone stretches your logo to fit a banner. Your Instagram uses one pink, your website another. ', { l: 'A new freelancer', h: '/blog/freelancer-vs-design-studio-vs-agency/' }, ' picks a “similar” font. Each change is small, but together they make your brand look messy — and messy reads as cheap.'] },
        { t: 'p', parts: ['A guideline is also called a brand book, brand guide or style guide. They all mean roughly the same thing.'] },
      ],
    },
    {
      h2: 'What’s inside a brand guideline',
      blocks: [
        { t: 'p', parts: ['Every guideline is different, but most include these parts:'] },
        { t: 'h3s', text: 'Logo' },
        { t: 'p', parts: ['All versions of your logo (main, horizontal, icon), the minimum size, how much empty space to keep around it, which backgrounds it works on — and examples of what not to do: stretching, recoloring, adding shadows.'] },
        { t: 'h3s', text: 'Colors' },
        { t: 'p', parts: ['Your main and secondary colors with exact codes for screen (HEX, RGB) and print (CMYK). Plus how to combine them — for example, which color is for buttons and which is only an accent.'] },
        { t: 'h3s', text: 'Typography' },
        { t: 'p', parts: ['Which fonts you use for headings, body text and small details, in what sizes and weights. This alone makes a huge difference to how consistent your brand feels.'] },
        { t: 'h3s', text: 'Imagery and graphic elements' },
        { t: 'p', parts: ['What kind of photos fit your brand (bright or moody, people or products, real or stock), plus patterns, icons, shapes and textures that are part of your visual language.'] },
        { t: 'h3s', text: 'Tone of voice' },
        { t: 'p', parts: ['How your brand talks: friendly or formal, playful or serious, short or detailed. A few examples of “we say this, not that” help a lot.'] },
        { t: 'h3s', text: 'Examples in use' },
        { t: 'p', parts: ['How everything comes together on real things: social media posts, a website page, business cards, packaging. This is often the most useful part for whoever uses the guideline next.'] },
        { t: 'fig', img: '/img/blog/what-is-a-brand-guideline.webp', alt: 'six pages of a brand guideline: logo, colors, typography, imagery, tone of voice, examples' },
      ],
    },
    {
      h2: 'Do you actually need one?',
      blocks: [
        { t: 'lbl', text: 'You definitely need a guideline if:' },
        { t: 'bl', items: [['you work with more than one designer, agency or freelancer'], ['you’re hiring a team or a social media manager'], ['you have many touchpoints: website, socials, packaging, print, ads'], ['you’ve just invested in a new brand and want it to stay consistent']] },
        { t: 'lbl', text: 'A simple version is enough if:' },
        { t: 'bl', items: [['you’re just starting and testing your idea'], ['you do all the design and content yourself'], ['you have only one or two touchpoints for now']] },
        { t: 'p', parts: ['A simple version can be just one page: logo, colors, fonts and two or three rules. You can grow it into a full guideline later.'] },
      ],
    },
    {
      h2: 'How long should a brand guideline be?',
      blocks: [
        { t: 'p', parts: ['As short as possible, as long as necessary. A small business usually needs 10–20 pages. A large company with many products can have 100+.'] },
        { t: 'p', parts: ['The best guideline is the one people actually open. Clear examples beat long explanations every time.'] },
      ],
    },
    {
      h2: 'Can you make one yourself?',
      blocks: [
        { t: 'p', parts: ['You can make a basic one — especially if you already have a logo, colors and fonts. Put them on one page with clear rules and examples.'] },
        { t: 'p', parts: ['But if your brand doesn’t have a clear system yet, a guideline won’t fix that. It can only describe what already exists. That’s why a guideline is usually created ', { l: 'together with the brand identity', h: '/blog/brand-identity-package/' }, ', not after it.'] },
      ],
    },
    {
      h2: 'Brand guidelines at lunö',
      blocks: [
        { t: 'p', parts: ['At lunö, a brand guideline is included in every brand identity project — together with your logo, color palette and fonts. We make it practical: clear rules, real examples, and nothing you’ll never use.'] },
        { t: 'p', parts: ['So whoever works on your brand next — you, your team or another designer — can keep it looking the way it should.'] },
        { t: 'cta', b: 'Thinking about a new brand or a refresh?', parts: [{ l: 'Get a free 15-minute video review of your brand', h: '/#contacts' }, ' — we’ll tell you what’s working and what’s holding it back.'] },
      ],
    },
  ],
  cta: BRAND_CTA,
  next: ['logo-vs-brand-identity', 'brand-identity-package', 'why-your-brand-looks-cheap'],
}

export const POSTS: Post[] = [P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, P11, P12]

export const POST_BY_SLUG = Object.fromEntries(POSTS.map((p) => [p.slug, p]))
