// Prepare an approved wedding for manual R2 upload; never publish or commit customer data automatically.
import { readFile, writeFile, copyFile, mkdir, mkdtemp, realpath } from 'node:fs/promises'
import { dirname, resolve, relative, isAbsolute, sep, posix } from 'node:path'
import { randomBytes } from 'node:crypto'
import { parseArgs } from 'node:util'
import { SHOWCASE_SLUG } from '../src/shared/constants/showcase.ts'
import { weddingSchema, weddingGuestSchema, guestCodeSchema } from '../src/shared/types/wedding.ts'

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: { site: { type: 'string' }, assets: { type: 'string' }, guests: { type: 'string' }, pages: { type: 'boolean' } },
})
if (positionals.length !== 1 || !values.site || !values.assets) {
  throw new Error('Usage: npm run prepare:wedding -- <config.json> --site https://site.example/ --assets https://assets.example/ [--guests guests.json] [--pages]')
}
function httpsBase(value) {
  const url = new URL(value)
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) throw new Error('Site and assets must be public HTTPS base URLs.')
  if (!url.pathname.endsWith('/')) url.pathname += '/'
  return url
}
const site = httpsBase(values.site)
const assets = httpsBase(values.assets)
const configPath = resolve(positionals[0])
const input = weddingSchema.parse(JSON.parse(await readFile(configPath, 'utf8')))
if (input.slug === SHOWCASE_SLUG) throw new Error('This slug is reserved for the official illustrative showcase.')
if (input.status !== 'published') throw new Error('Only customer-approved published weddings may be prepared.')
if (input.expiresAt && Date.parse(input.expiresAt) <= Date.now()) throw new Error('Wedding has expired.')
if (!input.cover.trim()) throw new Error('Cover is required.')
if (values.guests && input.plan !== 'vip') throw new Error('Personalized invitations require VIP.')
if (input.gallery.length > (input.plan === 'vip' ? 50 : 20)) throw new Error('Album exceeds the selected plan limit.')
const sourceDirectory = await realpath(dirname(configPath))
const assetValues = [
  input.cover, input.bride.image, input.groom.image, ...input.gallery.flatMap(image => [image.src, image.thumbnail]),
  ...input.gifts.map(gift => gift.qrImage), input.metadata?.image, input.music?.src,
].filter(Boolean)
const assetFiles = new Map()
for (const ref of assetValues) {
  if (/^https:\/\//i.test(ref)) {
    const external = new URL(ref)
    if (external.username || external.password) throw new Error('Asset URLs must not contain credentials.')
    continue
  }
  // Only explicit safe relative paths within the order directory. No private traversal or reserved output paths.
  if (!/^[a-zA-Z0-9_.\/-]+$/.test(ref) || isAbsolute(ref) || ref.split('/').some(p => p === '.' || p === '..' || !p) ||
      ref === 'config.json' || ref.startsWith('guests/') || !/\.(webp|avif|jpe?g|png|gif|mp3|ogg|m4a|wav)$/i.test(ref)) {
    throw new Error('Invalid relative asset path: ' + ref)
  }
  const file = await realpath(resolve(sourceDirectory, ref))
  const subpath = relative(sourceDirectory, file)
  if (isAbsolute(subpath) || subpath === '..' || subpath.startsWith('..' + sep)) throw new Error('Asset escapes the order directory: ' + ref)
  assetFiles.set(ref, file)
}
const guests = values.guests ? JSON.parse(await readFile(resolve(values.guests), 'utf8')) : []
if (!Array.isArray(guests)) throw new Error('Guest list must be an array of { id, name }.')
const seen = new Set()
const guestRows = guests.map(row => {
  if (!row || typeof row.id !== 'string' || !/^[a-zA-Z0-9_-]{1,64}$/.test(row.id) || seen.has(row.id)) throw new Error('Guest id must be unique and stable: 1–64 letters, numbers, underscores or hyphens.')
  seen.add(row.id)
  return { id: row.id, name: weddingGuestSchema.parse(row).name }
})
// Stable codes are stored privately per wedding, never uploaded as a list.
const privateDirectory = resolve('workspace', 'guest-codes')
await mkdir(privateDirectory, { recursive: true })
const codeFile = resolve(privateDirectory, input.slug + '.json')
let prior = {}
try { prior = JSON.parse(await readFile(codeFile, 'utf8')) }
catch (error) { if (error.code !== 'ENOENT') throw error }
const codes = new Map()
const usedCodes = new Set()
for (const [id, code] of Object.entries(prior)) {
  if (!guestCodeSchema.safeParse(code).success || usedCodes.has(code)) throw new Error('Invalid existing guest codes.')
  codes.set(id, code); usedCodes.add(code)
}
for (const row of guestRows) {
  if (!codes.has(row.id)) {
    let code
    do { code = randomBytes(16).toString('hex') } while (usedCodes.has(code))
    codes.set(row.id, code); usedCodes.add(code)
  }
}
const path = 'w/' + input.slug
const generalLink = values.pages ? site.href + '#/' + path : new URL(path + '/', site).href
const guestLink = code => generalLink + '?g=' + code
const assetDirectory = new URL('weddings/' + input.slug + '/', assets)
const outputRoot = resolve('workspace', 'publish')
await mkdir(outputRoot, { recursive: true })
const output = await mkdtemp(resolve(outputRoot, input.slug + '-'))
const uploadDirectory = resolve(output, 'public', 'weddings', input.slug)
const handoffDirectory = resolve(output, 'private')
await mkdir(uploadDirectory, { recursive: true })
await mkdir(handoffDirectory, { recursive: true })
const json = value => JSON.stringify(value, null, 2) + '\n'
for (const [ref, file] of assetFiles) {
  const target = resolve(uploadDirectory, ref)
  await mkdir(dirname(target), { recursive: true })
  await copyFile(file, target)
}
await writeFile(resolve(uploadDirectory, 'config.json'), json(input))
if (guestRows.length) {
  await mkdir(resolve(uploadDirectory, 'guests'), { recursive: true })
  for (const row of guestRows) {
    await writeFile(resolve(uploadDirectory, 'guests', codes.get(row.id) + '.json'), json({ name: row.name }))
  }
}
await writeFile(codeFile, json(Object.fromEntries(codes)), { mode: 0o600 })
const csvCell = value => {
  const text = String(value)
  const safe = /^[=+@-]/.test(text.trimStart()) || text.charCodeAt(0) < 32 ? "'" + text : text
  return '"' + safe.replace(/"/g, '""') + '"'
}
await writeFile(resolve(handoffDirectory, 'guest-links.csv'), '\uFEFF' + [
  ['ID', 'Tên khách mời', 'Đường dẫn riêng'],
  ...guestRows.map(row => [row.id, row.name, guestLink(codes.get(row.id))]),
].map(row => row.map(csvCell).join(',')).join('\r\n'), { mode: 0o600 })
await writeFile(resolve(handoffDirectory, 'wedding-link.txt'), generalLink + '\n', { mode: 0o600 })
const manifestRecord = {
  slug: input.slug, status: input.status, ...(input.expiresAt ? { expiresAt: input.expiresAt } : {}),
  title: input.metadata?.title || input.groom.name + ' & ' + input.bride.name + ' – Thiệp cưới',
  description: input.metadata?.description || 'Trân trọng kính mời bạn đến dự lễ cưới.',
  image: new URL(input.metadata?.image || input.cover, assetDirectory).href,
}
await writeFile(resolve(handoffDirectory, 'share-manifest-entry.json'), json([manifestRecord]))
const removed = [...codes].filter(([id]) => !seen.has(id)).map(([, code]) => 'weddings/' + input.slug + '/guests/' + posix.basename(code + '.json'))
await writeFile(resolve(handoffDirectory, 'remove-guest-objects.txt'), removed.join('\n') + (removed.length ? '\n' : ''))
console.log('Prepared: ' + output)
console.log('Wedding link (works after assets are uploaded and hosting configured): ' + generalLink)
console.log('Upload only public/ while preserving object keys. Never upload private/ or workspace/guest-codes/.')
if (removed.length) console.log('Remove revoked guest objects from R2 and purge cache; see private/remove-guest-objects.txt.')
