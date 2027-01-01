import type { Wedding, WeddingSection } from '@/shared/types/wedding'
export type TemplateProps = {
  wedding: Wedding
  section: WeddingSection
  baseUrl: string
  search: string
  storageKey: string
}
