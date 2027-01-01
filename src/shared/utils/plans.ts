import type { Plan } from '@/shared/types/wedding'

export const PLAN_FEATURES = {
  standard: { price: '49.000đ', maxPhotos: 20, slideshow: false, timeline: false, floatingWishes: false, customMusic: false, personalizedGuest: false, rsvpExport: false },
  vip: { price: '99.000đ', maxPhotos: 50, slideshow: true, timeline: true, floatingWishes: true, customMusic: true, personalizedGuest: true, rsvpExport: true },
} satisfies Record<Plan, Record<string, string | number | boolean>>
export const defaultMusic = { src: import.meta.env.BASE_URL + 'demos/music/vowly-demo.mp3', title: 'Vowly – Giai điệu ngày cưới' }
