import { useState } from 'react'
import type { FocalPoint } from '@/shared/types/wedding'
import { Image } from 'lucide-react'

type Props = { src: string; alt: string; className?: string; eager?: boolean; position?: FocalPoint }
export function Photo({ src, alt, className = '', eager = false, position }: Props) {
  const [failedSource, setFailedSource] = useState('')
  return src && failedSource !== src
    ? <img className={className} src={src} alt={alt} style={position ? { objectPosition: position.x + '% ' + position.y + '%' } : undefined} fetchPriority={eager ? 'high' : 'auto'} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailedSource(src)} />
    : <div className={'photo-fallback grid place-content-center justify-items-center gap-[.65rem] bg-[#e8e2da] p-[.8rem] text-center text-[#807a70] ' + className} role="img" aria-label={alt}><Image size={28}/><span>{alt}</span></div>
}
