import fs from 'node:fs'
import path from 'node:path'

const mk = (p) => fs.mkdirSync(path.dirname(p), { recursive: true })

const entries = {
  about: `import { createRoot } from 'react-dom/client'
import '../styles/index.css'
import About from '../pages/About'
import { useBoot } from '../components/Ornaments'
function App() { useBoot(); return <About /> }
createRoot(document.getElementById('root')!).render(<App />)
`,
  cases: `import { createRoot } from 'react-dom/client'
import '../styles/index.css'
import CasesList from '../pages/CasesList'
import { useBoot } from '../components/Ornaments'
function App() { useBoot(); return <CasesList /> }
createRoot(document.getElementById('root')!).render(<App />)
`,
  case: `import { createRoot } from 'react-dom/client'
import '../styles/index.css'
import CaseDetail from '../pages/CaseDetail'
import { useBoot } from '../components/Ornaments'
const slug = document.getElementById('root')!.dataset.slug!
function App() { useBoot(); return <CaseDetail slug={slug} /> }
createRoot(document.getElementById('root')!).render(<App />)
`,
  blog: `import { createRoot } from 'react-dom/client'
import '../styles/index.css'
import Blog from '../pages/Blog'
import { useBoot } from '../components/Ornaments'
function App() { useBoot(); return <Blog /> }
createRoot(document.getElementById('root')!).render(<App />)
`,
  post: `import { createRoot } from 'react-dom/client'
import '../styles/index.css'
import Post from '../pages/Post'
import { useBoot } from '../components/Ornaments'
const slug = document.getElementById('root')!.dataset.slug!
function App() { useBoot(); return <Post slug={slug} /> }
createRoot(document.getElementById('root')!).render(<App />)
`,
  privacy: `import { createRoot } from 'react-dom/client'
import '../styles/index.css'
import { Privacy } from '../pages/Legal'
import { useBoot } from '../components/Ornaments'
function App() { useBoot(); return <Privacy /> }
createRoot(document.getElementById('root')!).render(<App />)
`,
  cookies: `import { createRoot } from 'react-dom/client'
import '../styles/index.css'
import { Cookies } from '../pages/Legal'
import { useBoot } from '../components/Ornaments'
function App() { useBoot(); return <Cookies /> }
createRoot(document.getElementById('root')!).render(<App />)
`,
}

for (const [k, v] of Object.entries(entries)) {
  mk(`src/entries/${k}.tsx`)
  fs.writeFileSync(`src/entries/${k}.tsx`, v)
}

const page = (title, desc, canonical, entry, slug) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="#F7F2E3">
<meta property="og:type" content="website">
<meta property="og:site_name" content="lunö studio">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary_large_image">
</head>
<body>
<div id="root"${slug ? ` data-slug="${slug}"` : ''}></div>
<script type="module" src="/src/entries/${entry}.tsx"></script>
</body>
</html>
`

const pages = [
  [
    'about/index.html',
    'about',
    'about lunö studio — design studio that gives visuals a meaning',
    'design studio that gives visuals a meaning: brand identities, websites and digital products for startups and growing businesses, from idea to interface.',
    'https://designluno.com/about/',
    null,
  ],
  [
    'cases/index.html',
    'cases',
    'case studies | lunö studio',
    'case studies by lunö studio: brand identities, websites and online stores for startups and growing businesses.',
    'https://designluno.com/cases/',
    null,
  ],
  [
    'blog/index.html',
    'blog',
    'blog | lunö studio',
    'notes from lunö studio on branding, websites and working with a designer.',
    'https://designluno.com/blog/',
    null,
  ],
  [
    'privacy/index.html',
    'privacy',
    'privacy policy | lunö studio',
    'How lunö studio collects, uses and protects your personal information when you use designluno.com or contact us.',
    'https://designluno.com/privacy/',
    null,
  ],
  [
    'cookies/index.html',
    'cookies',
    'cookie policy | lunö studio',
    'Which cookies designluno.com uses, why we use them, and how to change or withdraw your cookie choice at any time.',
    'https://designluno.com/cookies/',
    null,
  ],
]

const caseMeta = {
  set: [
    'set — e-commerce website and brand identity | lunö studio',
    'Case study: redesigned online store and brand identity for the handmade bag brand SET. UX/UI, branding and development by lunö studio.',
  ],
  midas: [
    'midas — website design for a marketing agency | lunö studio',
    'Case study: a bold multi-page website for the digital marketing agency Midas with 3D accents. UX/UI design by lunö studio, conversion from 2% to 8%.',
  ],
  beeyawn: [
    'beeyawn — corporate website for an ai studio | lunö studio',
    'Case study: a bold corporate website for Beeyawn, an AI-powered production studio. Responsive layouts and UI kit by lunö studio.',
  ],
  orta: [
    'orta community — website for a creative space | lunö studio',
    'Case study: a colorful, animated website for Orta Community, a creative space in Astana. UX/UI by lunö studio with Uprock agency.',
  ],
  form: [
    'førm — brand identity for modular autonomous homes | lunö studio',
    'Case study: brand identity for førm, a company building modular autonomous homes. Name, logo, colors, type, icons and applications by lunö studio.',
  ],
  'project-54': [
    'project 54 — ai marketing company website | lunö studio',
    'Case study: a four-page website for Project 54, an AI marketing company in energy. UX/UI design by lunö studio.',
  ],
}
for (const [slug, [t, d]] of Object.entries(caseMeta)) {
  pages.push([`cases/${slug}/index.html`, 'case', t, d, `https://designluno.com/cases/${slug}/`, slug])
}

const blogSrc = fs.readFileSync('src/data/blog.ts', 'utf8')
const posts = []
for (const m of blogSrc.matchAll(/const P\d+: Post = \{[\s\S]*?slug: '([^']+)'[\s\S]*?title: '([^']+)'[\s\S]*?desc: '([^']+)'/g)) {
  posts.push({ slug: m[1], title: m[2], desc: m[3] })
}
posts.forEach(({ slug, title, desc }) => {
  pages.push([
    `blog/${slug}/index.html`,
    'post',
    `${title} | lunö studio`,
    desc.replace(/"/g, '&quot;'),
    `https://designluno.com/blog/${slug}/`,
    slug,
  ])
})

for (const [file, entry, title, desc, canonical, slug] of pages) {
  mk(file)
  fs.writeFileSync(file, page(title, desc, canonical, entry, slug))
}
console.log('generated', pages.length, 'html pages')
