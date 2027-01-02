import { SHOWCASE_SLUG } from '@/shared/constants/showcase'
import { guestCodeSchema, weddingGuestSchema, weddingSchema, type Wedding } from '@/shared/types/wedding'

function resolveAsset(src: string, directory: URL) {
  if (!src) return ''
  const result = new URL(src, directory)
  if (!['https:', 'http:'].includes(result.protocol)) throw new Error('Đường dẫn tài nguyên không hợp lệ.')
  return result.href
}

function publishedDirectory(slug: string) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error('Đường dẫn thiệp không hợp lệ.')
  // The one official showcase is intentionally bundled and independent of R2.
  if (slug === SHOWCASE_SLUG) return new URL(import.meta.env.BASE_URL + 'showcase/weddings/' + slug + '/', window.location.origin)
  const root = import.meta.env.VITE_WEDDING_ASSETS_BASE_URL?.trim()
  if (!root) throw new Error('Thiệp chưa được kết nối với kho dữ liệu. Vui lòng liên hệ người gửi.')
  const url = new URL(root.replace(/\/$/, '') + '/weddings/' + slug + '/')
  if (url.username || url.password || url.search || url.hash ||
      (url.protocol !== 'https:' && !(import.meta.env.DEV && url.protocol === 'http:'))) {
    throw new Error('Kho dữ liệu thiệp chưa được cấu hình đúng.')
  }
  return url
}

// Catalog samples and the explicit showcase have separate bundled data; all other published links use R2.
export async function getWedding(slug: string, signal?: AbortSignal, demo = false): Promise<Wedding> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error('Đường dẫn thiệp không hợp lệ.')
  const url = demo
    ? new URL(import.meta.env.BASE_URL + 'demos/weddings/' + slug + '.json', window.location.origin)
    : new URL('config.json', publishedDirectory(slug))
  const response = await fetch(url, { signal, cache: demo ? 'default' : 'no-cache', credentials: 'omit' })
  if (!response.ok) throw new Error('Không tìm thấy thiệp cưới.')
  const parsed = weddingSchema.safeParse(await response.json())
  if (!parsed.success) throw new Error('Thông tin thiệp không hợp lệ. Vui lòng liên hệ người gửi.')
  const data = parsed.data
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

// This is an unlisted, shareable display name, not an authentication credential.
export async function getWeddingGuest(slug: string, code: string, signal?: AbortSignal) {
  if (!guestCodeSchema.safeParse(code).success) throw new Error('Đường dẫn khách mời không hợp lệ.')
  const response = await fetch(new URL('guests/' + code + '.json', publishedDirectory(slug)), {
    signal, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer',
  })
  if (!response.ok) throw new Error('Không tìm thấy lời mời dành riêng cho khách.')
  return weddingGuestSchema.parse(await response.json()).name
}
