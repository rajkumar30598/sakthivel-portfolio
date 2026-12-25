// Finishes the build: page text goes into dist/index.html so it shows before JavaScript loads,
// plus the link-preview and search details. Link previews need the full site address:
// Netlify and Vercel supply it; elsewhere run `SITE_URL=https://example.com npm run build`.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { render } from '../dist-ssr/entry-server.js'

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const netlify = process.env.NETLIFY ? process.env.URL : ''
const site = (process.env.SITE_URL || netlify || (host ? `https://${host}` : '')).replace(/\/+$/, '')
const title = 'Sakthivel Vellaidurai | Hospital project consultancy'
const description = 'Hospitals, managed from first drawing to handover. Four hospital projects and 834 beds across India and Oman.'
const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Sakthivel Vellaidurai',
  jobTitle: 'Hospital Project Manager',
  description,
  address: { '@type': 'PostalAddress', addressLocality: 'Trichy', addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'SRM University' },
  knowsAbout: ['Hospital construction', 'Project management', 'Quality management', 'MEP commissioning'],
  sameAs: ['https://www.linkedin.com/in/sakthivel-vellaidurai-87b73b172'],
  ...(site && { url: `${site}/`, image: `${site}/photo.jpg` }),
}
const image = `${site || '.'}/og.jpg`
const social = [
  ['property', 'og:type', 'website'],
  ['property', 'og:site_name', 'S4'],
  ['property', 'og:title', title],
  ['property', 'og:description', description],
  ['property', 'og:image', image],
  ['property', 'og:image:width', '1200'],
  ['property', 'og:image:height', '630'],
  ['property', 'og:image:alt', 'S4 logo, Sakthivel Vellaidurai, and an illustrated hospital under construction'],
  ...(site ? [['property', 'og:url', `${site}/`]] : []),
  ['name', 'twitter:card', 'summary_large_image'],
  ['name', 'twitter:image', image],
].map(([key, name, content]) => `<meta ${key}="${name}" content="${content}" />`)
if (site) social.push(`<link rel="canonical" href="${site}/" />`)
social.push(`<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`)

const dist = new URL('../dist/', import.meta.url)
let html = await readFile(new URL('index.html', dist), 'utf8')
for (const [marker, text] of [['<!--app-->', render()], ['<!--social-->', social.join('\n    ')], ['<title>Sakthivel Vellaidurai</title>', `<title>${title}</title>`]]) {
  if (!html.includes(marker)) throw new Error(`Marker missing from dist/index.html: ${marker}`)
  html = html.replace(marker, () => text)
}
await writeFile(new URL('index.html', dist), html)
await writeFile(new URL('robots.txt', dist), `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}`)
if (site) await writeFile(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}/</loc></url></urlset>\n`)
await rm(new URL('../dist-ssr', import.meta.url), { recursive: true })
console.log(`Prerendered dist/index.html${site ? ` for ${site}` : '. No SITE_URL set, so link previews will not show an image yet.'}`)
