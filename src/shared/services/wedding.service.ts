import { weddingSchema, type Wedding } from '@/shared/types/wedding'

function resolveAsset(src: string, directory: URL) {
  if (!src) return ''
  const result = new URL(src, directory)
  if (!['https:', 'http:'].includes(result.protocol)) throw new Error('Đường dẫn tài nguyên không hợp lệ.')
  return result.href
}

// All published customer files come from the same public prefix; no access keys in the browser.
export async function getWedding(slug: string, signal?: AbortSignal, demo = false): Promise<Wedding> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error('Đường dẫn thiệp không hợp lệ.')
  const root = import.meta.env.VITE_WEDDING_ASSETS_BASE_URL?.replace(/\/$/, '')
  const url = !demo && root
    ? new URL(root + '/weddings/' + slug + '/config.json')
    : new URL(import.meta.env.BASE_URL + 'demos/weddings/' + slug + '.json', window.location.origin)
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error('Không tìm thấy thiệp cưới.')
  const data = weddingSchema.parse(await response.json())
  if (data.slug !== slug || data.status !== 'published') throw new Error('Thiệp chưa được xuất bản.')
  if (data.expiresAt && new Date(data.expiresAt).getTime() <= Date.now()) throw new Error('Thiệp đã hết thời hạn sử dụng.')
  const directory = new URL('.', url)
  const asset = (value: string) => resolveAsset(value, directory)
  return {
    ...data,
    cover: asset(data.cover),
    bride: { ...data.bride, image: data.bride.image ? asset(data.bride.image) : undefined },
    groom: { ...data.groom, image: data.groom.image ? asset(data.groom.image) : undefined },
    gallery: data.gallery.map(image => ({ ...image, src: asset(image.src), thumbnail: image.thumbnail ? asset(image.thumbnail) : undefined })),
    gifts: data.gifts.map(gift => ({ ...gift, qrImage: gift.qrImage ? asset(gift.qrImage) : undefined })),
    metadata: data.metadata ? { ...data.metadata, image: data.metadata.image ? asset(data.metadata.image) : undefined } : undefined,
    music: data.music ? { ...data.music, src: asset(data.music.src) } : undefined,
  }
}
