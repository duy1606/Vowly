import { lazy } from 'react'
import type { TemplateId } from '@/shared/types/wedding'

export const templateRegistry = {
  minimalist: lazy(() => import('./minimalist')),
  romantic: lazy(() => import('./romantic')),
  luxury: lazy(() => import('./luxury')),
}
export const catalog: { id: TemplateId; title: string; description: string; color: string }[] = [
  { id: 'minimalist', title: 'The Minimal', description: 'Nhẹ nhàng, tinh tế, tông kem thanh lịch.', color: '#f3eadb' },
  { id: 'romantic', title: 'Rose Garden', description: 'Lãng mạn như những cánh hồng.', color: '#f7e4e6' },
  { id: 'luxury', title: 'Golden Hour', description: 'Tông đen vàng, sang trọng và ấm áp.', color: '#26221d' },
]
