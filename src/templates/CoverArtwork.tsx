import { Photo } from '@/shared/components/Photo'
import type { FocalPoint, TemplateId } from '@/shared/types/wedding'

type Props = { template: TemplateId; image: string; groom: string; bride: string; date: string; position?: FocalPoint; compact?: boolean }

// The same artwork is rendered on the catalog and the real opening screen.
// The frame, portrait ratio and text treatment are deliberately template-specific.
export default function CoverArtwork({ template, image, groom, bride, date, position, compact = false }: Props) {
  const Names = compact ? 'p' : 'h1'
  return <div className={'cover-art cover-art--' + template + (compact ? ' cover-art--compact' : '')}>
    <div className="cover-art-inner">
      <span className="cover-art-kicker">Trân trọng kính mời</span>
      <div className="cover-art-photo"><Photo src={image} alt={compact ? '' : 'Ảnh cưới của cô dâu và chú rể'} position={position} className="size-full" eager={!compact}/></div>
      <Names className="cover-art-names"><span>{groom}</span><i>&amp;</i><span>{bride}</span></Names>
      <p className="cover-art-date">{date}</p>
    </div>
  </div>
}
