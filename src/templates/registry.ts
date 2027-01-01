import { lazy } from 'react'
import type { TemplateId } from '@/shared/types/wedding'

export const templateRegistry = {
  minimalist: lazy(() => import('./minimalist')),
  romantic: lazy(() => import('./romantic')),
  luxury: lazy(() => import('./luxury')),
  heritage: lazy(() => import('./heritage')),
  blue: lazy(() => import('./blue')),
}
export const catalog: { id: TemplateId; title: string; description: string; color: string; cover: string }[] = [
  { id: 'minimalist', title: 'The Minimal', description: 'Nhẹ nhàng, tinh tế, tông kem thanh lịch.', color: '#f3eadb', cover: 'cover.webp' },
  { id: 'romantic', title: 'Rose Garden', description: 'Lãng mạn như những cánh hồng.', color: '#f7e4e6', cover: 'gallery-01.webp' },
  { id: 'luxury', title: 'Golden Hour', description: 'Tông đen vàng, sang trọng và ấm áp.', color: '#26221d', cover: 'cover.webp' },
  { id: 'heritage', title: 'Hỷ Duyên', description: 'Sắc đỏ hỷ, nét đẹp truyền thống Việt.', color: '#e8d0bc', cover: 'gallery-01.webp' },
  { id: 'blue', title: 'Something Blue', description: 'Xanh phấn nhẹ nhàng, bố cục hiện đại.', color: '#dce6ef', cover: 'gallery-01.webp' },
]
