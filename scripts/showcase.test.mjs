import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile, readdir, stat } from 'node:fs/promises'
import { resolve } from 'node:path'
import { weddingSchema, guestCodeSchema, weddingGuestSchema } from '../src/shared/types/wedding.ts'
import { SHOWCASE_SLUG } from '../src/shared/constants/showcase.ts'

const base = resolve('public/showcase/weddings', SHOWCASE_SLUG)
test('showcase is a complete VIP invitation with valid local assets and enabled interactions', async () => {
  const data = weddingSchema.parse(JSON.parse(await readFile(resolve(base,'config.json'), 'utf8')))
  assert.equal(data.slug, SHOWCASE_SLUG)
  assert.equal(data.status, 'published')
  assert.equal(data.plan, 'vip')
  assert.equal(data.events.length, 2)
  assert.ok(data.gallery.length >= 3)
  assert.ok(data.story.length >= 3)
  assert.equal(data.rsvpEnabled, true)
  assert.equal(data.wishesEnabled, true)
  const refs = [data.cover, data.music?.src, data.metadata?.image, ...data.gallery.map(image => image.src), ...data.gifts.map(gift => gift.qrImage)]
  for (const ref of refs) {
    assert.ok(ref)
    const path = resolve(base, ref)
    assert.ok(path.startsWith(resolve('public') + '/'))
    assert.ok((await stat(path)).size > 0, ref)
  }
  // A showcase gift is intentionally non-payment: no bank account number exists.
  assert.ok(data.gifts.length && data.gifts.every(gift => !gift.accountNumber))
  const guests = await readdir(resolve(base,'guests'))
  assert.ok(guests.length)
  for (const file of guests) {
    guestCodeSchema.parse(file.replace(/\.json$/, ''))
    weddingGuestSchema.parse(JSON.parse(await readFile(resolve(base,'guests',file),'utf8')))
  }
})
