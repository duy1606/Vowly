import { z } from 'zod'

export const templateIdSchema = z.enum(['minimalist', 'romantic', 'luxury', 'heritage', 'blue'])
export const planSchema = z.enum(['standard', 'vip'])
const coupleMember = z.object({
  name: z.string().min(1),
  fullName: z.string().min(1),
  parents: z.array(z.string()),
  bio: z.string().optional(),
  image: z.string().optional(),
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
  weddingDate: z.iso.datetime({ offset: true }),
  quote: z.string(),
  events: z.array(z.object({
    name: z.string(), date: z.iso.datetime({ offset: true }),
    venue: z.string(), address: z.string(), mapUrl: z.url().optional(),
  })).min(1),
  gallery: z.array(z.object({ src: z.string(), alt: z.string() })),
  story: z.array(z.object({ year: z.string(), title: z.string(), description: z.string() })).default([]),
  gifts: z.array(z.object({ person: z.string(), qrImage: z.string() })).default([]),
  music: z.object({ src: z.string(), title: z.string() }).optional(),
  expiresAt: z.iso.datetime({ offset: true }).optional(),
})
export type Wedding = z.infer<typeof weddingSchema>
export type TemplateId = z.infer<typeof templateIdSchema>
export type Plan = z.infer<typeof planSchema>
export type Wish = { id: string; name: string; message: string; createdAt: string }
export type WeddingSection = 'invitation' | 'gallery' | 'wishes'
