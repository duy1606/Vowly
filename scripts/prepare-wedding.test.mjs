import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, writeFile, readdir, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const script = fileURLToPath(new URL('./prepare-wedding.mjs', import.meta.url))
const seed = JSON.parse(await readFile(new URL('../public/demos/weddings/minh-linh.json', import.meta.url), 'utf8'))
async function fixture(t, changes = {}) {
  const dir = await mkdtemp(resolve(tmpdir(), 'vowly-publish-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  const config = { ...seed, slug: 'test-wedding', cover: 'cover.webp', gallery: [], music: undefined, ...changes }
  await writeFile(resolve(dir, 'config.json'), JSON.stringify(config))
  await writeFile(resolve(dir, 'cover.webp'), 'fixture bytes')
  await writeFile(resolve(dir, 'guests.json'), JSON.stringify([{ id: 'guest-1', name: 'Anh An' }]))
  const run = (add = []) => spawnSync(process.execPath, [script, 'config.json', '--site', 'https://example.com/', '--assets', 'https://assets.example.com/', ...add], { cwd: dir, encoding: 'utf8' })
  return { dir, run }
}
test('publishes separate public objects, private links, and stable guest codes', async t => {
  const { dir, run } = await fixture(t)
  const first = run(['--guests', 'guests.json'])
  assert.equal(first.status, 0, first.stderr)
  const root = resolve(dir, 'workspace', 'publish')
  const [folder] = await readdir(root)
  const output = resolve(root, folder)
  const publicDir = resolve(output, 'public', 'weddings', 'test-wedding')
  const [record] = await readdir(resolve(publicDir, 'guests'))
  assert.match(record, /^[a-f0-9]{32}\.json$/)
  assert.deepEqual(JSON.parse(await readFile(resolve(publicDir, 'guests', record), 'utf8')), { name: 'Anh An' })
  assert.equal((await readFile(resolve(output, 'private', 'wedding-link.txt'), 'utf8')).trim(), 'https://example.com/w/test-wedding/')
  assert.match(await readFile(resolve(output, 'private', 'guest-links.csv'), 'utf8'), new RegExp('https://example.com/w/test-wedding/\\?g=' + record.slice(0, -5)))
  assert.ok(!(await readFile(resolve(publicDir, 'config.json'), 'utf8')).includes('Anh An'))
  const second = run(['--guests', 'guests.json', '--pages'])
  assert.equal(second.status, 0, second.stderr)
  const newFolder = (await readdir(root)).find(name => name !== folder)
  const secondOutput = resolve(root, newFolder)
  assert.deepEqual(await readdir(resolve(secondOutput, 'public', 'weddings', 'test-wedding', 'guests')), [record])
  assert.match(await readFile(resolve(secondOutput, 'private', 'guest-links.csv'), 'utf8'), /https:\/\/example\.com\/#\/w\/test-wedding\?g=/)
  const third = run()
  assert.equal(third.status, 0, third.stderr)
  const thirdFolder = (await readdir(root)).find(name => name !== folder && name !== newFolder)
  assert.match(await readFile(resolve(root, thirdFolder, 'private', 'remove-guest-objects.txt'), 'utf8'), new RegExp(record))
})
test('rejects drafts and missing/unsafe relative assets', async t => {
  const draft = await fixture(t, { status: 'draft' })
  assert.notEqual(draft.run().status, 0)
  const missing = await fixture(t, { cover: 'not-found.webp' })
  assert.notEqual(missing.run().status, 0)
  const unsafe = await fixture(t, { cover: '../cover.webp' })
  assert.notEqual(unsafe.run().status, 0)
})
test('rejects personalized guest lists on Standard', async t => {
  const { run } = await fixture(t, { plan: 'standard' })
  assert.notEqual(run(['--guests', 'guests.json']).status, 0)
})
