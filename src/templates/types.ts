import type { Wedding, WeddingSection } from '@/shared/types/wedding'
import type { InteractionContext } from '@/shared/services/interaction.service'
export type TemplateProps = {
  wedding: Wedding
  section: WeddingSection
  baseUrl: string
  search: string
  context: InteractionContext
  guest: string
}
