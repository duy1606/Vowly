import type { Wish } from '@/shared/types/wedding'

const sampleWishes: Wish[] = [
  { id: '1', name: 'Thảo Linh', message: 'Chúc hai bạn trăm năm hạnh phúc! ♡', createdAt: '2027-01-01T00:00:00Z' },
  { id: '2', name: 'Hoàng Nam', message: 'Một đời bình an và thật nhiều yêu thương!', createdAt: '2027-01-01T00:00:00Z' },
  { id: '3', name: 'Mai Anh', message: 'Mãi mãi nắm tay nhau nhé!', createdAt: '2027-01-01T00:00:00Z' },
]
const getKey = (key: string) => 'vowly-demo:wishes:' + key
// Demo adapter only. Replace this service with Worker + D1 before public VIP sales.
export function readWishes(key: string): Wish[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(getKey(key)) ?? 'null')
    if (Array.isArray(raw)) return raw.filter((item): item is Wish =>
      item && typeof item.id === 'string' && typeof item.name === 'string' && typeof item.message === 'string' && typeof item.createdAt === 'string')
  } catch { /* Private/incognito mode or invalid storage. */ }
  return key.startsWith('demo:') ? sampleWishes : []
}
export function saveWish(key: string, wish: Wish): Wish[] {
  const wishes = [wish, ...readWishes(key)].slice(0, 100)
  localStorage.setItem(getKey(key), JSON.stringify(wishes))
  return wishes
}
