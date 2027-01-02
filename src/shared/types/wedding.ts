import { z } from 'zod'

export const templateIdSchema = z.enum(['minimalist', 'romantic', 'luxury', 'heritage', 'blue'])
export const planSchema = z.enum(['standard', 'vip'])
const displayText = z.string().trim().min(1).transform(value => value.normalize('NFC'))
const positionSchema = z.object({ x: z.number().min(0).max(100), y: z.number().min(0).max(100) })
const coupleMember = z.object({
  name: displayText,
  fullName: displayText,
  parents: z.array(displayText),
  bio: z.string().optional(),
  image: z.string().optional(),
  imagePosition: positionSchema.optional(),
})
export const weddingSchema = z.object({
  schemaVersion: z.literal(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  templateId: templateIdSchema,
  plan: planSchema,
  status: z.enum(['published', 'draft']),
  bride: coupleMember,
  groom: coupleMember,
  cover: z.string(),
  coverPosition: positionSchema.optional(),
  weddingDate: z.iso.datetime({ offset: true }),
  quote: z.string(),
  events: z.array(z.object({
    name: displayText, date: z.iso.datetime({ offset: true }), endDate: z.iso.datetime({ offset: true }).optional(),
    venue: displayText, address: displayText, mapUrl: z.url().optional(),
  }).refine(event => !event.endDate || Date.parse(event.endDate) > Date.parse(event.date), 'Giờ kết thúc phải sau giờ bắt đầu')).min(1),
  gallery: z.array(z.object({ src: z.string(), alt: z.string(), thumbnail: z.string().optional(), position: positionSchema.optional() })),
  story: z.array(z.object({ year: z.string(), title: displayText, description: z.string() })).default([]),
  gifts: z.array(z.object({ person: displayText, qrImage: z.string().optional(), bank: z.string().optional(), accountNumber: z.string().trim().min(1).max(64).optional(), accountName: z.string().optional() }).refine(gift => Boolean(gift.qrImage || gift.accountNumber), 'Thông tin mừng cưới cần QR hoặc số tài khoản')).default([]),
  music: z.object({ src: z.string(), title: z.string() }).optional(),
  metadata: z.object({ title: z.string().optional(), description: z.string().optional(), image: z.string().optional() }).optional(),
  wishesEnabled: z.boolean().default(true),
  rsvpEnabled: z.boolean().default(true),
  expiresAt: z.iso.datetime({ offset: true }).optional(),
})
// Guest records are individually addressed by a random, unlisted code, not embedded in config.json.
export const guestCodeSchema = z.string().regex(/^[a-f0-9]{32}$/)
export const weddingGuestSchema = z.object({ name: z.string().trim().min(1).max(80).transform(value => value.normalize('NFC')) })
export type Wedding = z.infer<typeof weddingSchema>
export type TemplateId = z.infer<typeof templateIdSchema>
export type Plan = z.infer<typeof planSchema>
export type FocalPoint = z.infer<typeof positionSchema>
export type WeddingSection = 'invitation' | 'gallery' | 'wishes' | 'rsvp'
export const wishSchema = z.object({
  id: z.string().min(1), name: z.string().min(1).max(80), message: z.string().min(1).max(350), createdAt: z.iso.datetime({ offset: true }),
})
export const wishInputSchema = z.object({ name: z.string().trim().min(1).max(80), message: z.string().trim().min(1).max(350) })
export const rsvpInputSchema = z.object({
  name: z.string().trim().min(1).max(80),
  attendance: z.enum(['yes', 'no']),
  guests: z.number().int().min(0).max(5),
}).refine(value => value.attendance === 'yes' ? value.guests >= 1 : value.guests === 0)
export const rsvpReceiptSchema = z.object({ id: z.string().min(1), createdAt: z.iso.datetime({ offset: true }) })
export type Wish = z.infer<typeof wishSchema>
export type WishInput = z.infer<typeof wishInputSchema>
export type RsvpInput = z.infer<typeof rsvpInputSchema>
export type RsvpReceipt = z.infer<typeof rsvpReceiptSchema>
