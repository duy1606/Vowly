import { z } from 'zod'
import { wishSchema, wishInputSchema, rsvpInputSchema, rsvpReceiptSchema, type Wish, type WishInput, type RsvpInput, type RsvpReceipt } from '@/shared/types/wedding'

export type InteractionMode = 'preview' | 'remote' | 'unavailable'
export type InteractionContext = { slug: string; previewKey?: string; guestCode?: string; showcase?: boolean }
type WishResult = { status: 'published'; wish: Wish } | { status: 'pending' }
type PreviewRsvp = RsvpInput & RsvpReceipt

// Only illustrative records in the current tab. No customer data is written to localStorage.
const seedWishes: Wish[] = [
  { id: 'sample-1', name: 'Thảo Linh', message: 'Chúc hai bạn trăm năm hạnh phúc!', createdAt: '2027-01-01T00:00:00Z' },
  { id: 'sample-2', name: 'Hoàng Nam', message: 'Một đời bình an và thật nhiều yêu thương!', createdAt: '2027-01-01T00:00:00Z' },
  { id: 'sample-3', name: 'Mai Anh', message: 'Mãi mãi nắm tay nhau nhé!', createdAt: '2027-01-01T00:00:00Z' },
]
type PreviewStore = { wishes: Wish[]; rsvps: PreviewRsvp[]; wishKeys: Map<string, WishResult>; rsvpKeys: Map<string, RsvpReceipt> }
const previewStores = new Map<string, PreviewStore>()
function previewStore(key: string) {
  let store = previewStores.get(key)
  if (!store) {
    store = { wishes: [...seedWishes], rsvps: [], wishKeys: new Map(), rsvpKeys: new Map() }
    previewStores.set(key, store)
  }
  return store
}
function apiRoot() {
  const configured = import.meta.env.VITE_WEDDING_API_BASE_URL?.trim()
  if (!configured) return undefined
  try {
    const url = new URL(configured, window.location.origin)
    if (url.username || url.password || url.search || url.hash) return undefined
    if (url.protocol !== 'https:' && !(import.meta.env.DEV && url.origin === window.location.origin)) return undefined
    return url.href.replace(/\/$/, '')
  } catch { return undefined }
}
export function getInteractionMode(context: InteractionContext): InteractionMode {
  return context.previewKey ? 'preview' : apiRoot() ? 'remote' : 'unavailable'
}
async function request(context: InteractionContext, endpoint: string, init?: RequestInit) {
  const root = apiRoot()
  if (!root || context.previewKey) throw new Error('Chức năng này chưa được kết nối.')
  const response = await fetch(root + '/weddings/' + encodeURIComponent(context.slug) + '/' + endpoint, {
    ...init, credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer',
    headers: { Accept: 'application/json', ...init?.headers },
  })
  if (!response.ok) {
    if (response.status === 429) throw new Error('Bạn thao tác hơi nhanh. Vui lòng thử lại sau.')
    throw new Error('Không thể kết nối lúc này. Vui lòng thử lại.')
  }
  return response.json() as Promise<unknown>
}
const wishResultSchema = z.discriminatedUnion('status', [
  z.object({ status: z.literal('published'), wish: wishSchema }),
  z.object({ status: z.literal('pending') }),
])
function postOptions(body: unknown, idempotencyKey: string): RequestInit {
  return { method: 'POST', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': idempotencyKey }, body: JSON.stringify(body) }
}

export async function listWishes(context: InteractionContext, signal?: AbortSignal): Promise<Wish[]> {
  if (context.previewKey) return [...previewStore(context.previewKey).wishes]
  const data = await request(context, 'wishes?limit=50', { signal })
  return z.object({ items: z.array(wishSchema).max(100) }).parse(data).items
}
export async function sendWish(context: InteractionContext, input: WishInput, idempotencyKey: string): Promise<WishResult> {
  const validated = wishInputSchema.parse(input)
  if (context.previewKey) {
    const store = previewStore(context.previewKey)
    const existing = store.wishKeys.get(idempotencyKey)
    if (existing) return existing
    const wish = { ...validated, id: crypto.randomUUID(), createdAt: new Date().toISOString() }
    store.wishes = [wish, ...store.wishes].slice(0, 50)
    const result = { status: 'published' as const, wish }
    store.wishKeys.set(idempotencyKey, result)
    return result
  }
  return wishResultSchema.parse(await request(context, 'wishes', postOptions(validated, idempotencyKey)))
}
export async function sendRsvp(context: InteractionContext, input: RsvpInput, idempotencyKey: string): Promise<RsvpReceipt> {
  const validated = rsvpInputSchema.parse(input)
  if (context.previewKey) {
    const store = previewStore(context.previewKey)
    const existing = store.rsvpKeys.get(idempotencyKey)
    if (existing) return existing
    const receipt = { id: crypto.randomUUID(), createdAt: new Date().toISOString() }
    store.rsvps = [...store.rsvps, { ...validated, ...receipt }].slice(-100)
    store.rsvpKeys.set(idempotencyKey, receipt)
    return receipt
  }
  return rsvpReceiptSchema.parse(await request(context, 'rsvps', postOptions(context.guestCode ? { ...validated, guestCode: context.guestCode } : validated, idempotencyKey)))
}
function csvCell(value: string | number) {
  const text = String(value)
  // Prevent spreadsheet formula injection.
  const probe = [...text].filter(char => char.charCodeAt(0) >= 32).join('').trimStart()
  const safe = /^[=+@-]/.test(probe) || text.charCodeAt(0) < 32 ? "'" + text : text
  return '"' + safe.replace(/"/g, '""') + '"'
}
export function getPreviewRsvpCsv(context: InteractionContext) {
  if (!context.previewKey) throw new Error('Chỉ có thể xuất dữ liệu xem mẫu. Danh sách khách thật cần quyền của chủ thiệp.')
  const rows = previewStore(context.previewKey).rsvps
  return '\uFEFF' + [
    ['Tên khách mời', 'Tham dự', 'Số người', 'Thời gian xác nhận'],
    ...rows.map(row => [row.name, row.attendance === 'yes' ? 'Có' : 'Không', row.guests, row.createdAt]),
  ].map(row => row.map(csvCell).join(',')).join('\r\n')
}
