// Build-time Open Graph pages. No browser data, API credentials or guest names are needed.
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { resolve } from 'node:path'

const landingOnly = process.argv.includes('--landing-only')
const siteValue = process.env.VOWLY_PUBLIC_SITE_URL
if (!siteValue) throw new Error('Set VOWLY_PUBLIC_SITE_URL to the public HTTPS site (including trailing slash).')
const site = new URL(siteValue.endsWith('/') ? siteValue : siteValue + '/')
if (site.protocol !== 'https:' || site.search || site.hash || site.username || site.password) throw new Error('Invalid HTTPS site URL.')
const out = resolve('dist')
const index = await readFile(resolve(out,'index.html'), 'utf8')
const escape = value => String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')
function metaHtml(base,{ title,description,image,url }) {
  const tags = {
    'og:type':'website','og:site_name':'Vowly','og:locale':'vi_VN','og:title':title,'og:description':description,'og:image':image,'og:url':url,
  }
  const meta = Object.entries(tags).map(([key,value]) => '<meta property="' + key + '" content="' + escape(value) + '" />').join('\n    ')
  return base.replace(/<title>.*?<\/title>/s, () => '<title>' + escape(title) + '</title>')
    .replace(/<meta name="description"[^>]*>/, () => '<meta name="description" content="' + escape(description) + '" />')
    .replace('</head>', () => '    ' + meta + '\n    <link rel="canonical" href="' + escape(url) + '" />\n  </head>')
}
const landing = { title:'Vowly – Thiệp cưới trực tuyến',description:'Thiệp cưới trực tuyến dành riêng cho câu chuyện của hai bạn.',image:new URL('demos/images/cover.webp',site).href,url:site.href }
await writeFile(resolve(out,'index.html'),metaHtml(index,landing))
if (landingOnly) { console.log('Landing share metadata generated (HashRouter shares use this common preview).'); process.exit(0) }
if (!process.env.VOWLY_SHARE_MANIFEST) {
  console.log('No published-wedding manifest supplied; landing metadata only.')
  // Cloudflare Pages matches static files before its default SPA fallback (without a 404.html).
  await rm(resolve(out,'_redirects'), { force: true })
  process.exit(0)
}
const records = JSON.parse(await readFile(resolve(process.env.VOWLY_SHARE_MANIFEST), 'utf8'))
if (!Array.isArray(records)) throw new Error('Share manifest must be an array.')
const seen = new Set()
for (const item of records) {
  if (!item || item.status !== 'published') continue
  if (item.expiresAt && (!Number.isFinite(Date.parse(item.expiresAt)) || Date.parse(item.expiresAt) <= Date.now())) continue
  if (typeof item.slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug) || seen.has(item.slug)) throw new Error('Invalid or duplicate wedding slug.')
  seen.add(item.slug)
  if (typeof item.title !== 'string' || !item.title.trim() || typeof item.description !== 'string' || !item.description.trim()) throw new Error('Missing title/description for ' + item.slug)
  const image = new URL(item.image)
  if (image.protocol !== 'https:' || image.username || image.password) throw new Error('Share image must be a public HTTPS URL.')
  const directory = resolve(out,'w',item.slug)
  await mkdir(directory,{ recursive:true })
  const url = new URL('w/' + item.slug + '/', site).href
  await writeFile(resolve(directory,'index.html'),metaHtml(index,{ title:item.title.slice(0,160),description:item.description.slice(0,320),image:image.href,url }).replace('</head>', '    <meta name="robots" content="noindex, nofollow" />\n  </head>'))
}
// Remove catch-all rewrite so the generated wedding HTML is actually served by Pages.
await rm(resolve(out,'_redirects'), { force: true })
console.log('Generated share metadata for ' + seen.size + ' published wedding(s).')
