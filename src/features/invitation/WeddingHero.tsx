import { motion, useReducedMotion } from 'motion/react'
import { ChevronDown, ChevronsDown, Pause } from 'lucide-react'
import { Photo } from '@/shared/components/Photo'
import { formatDate } from '@/shared/utils/date'
import type { Wedding } from '@/shared/types/wedding'

export default function WeddingHero({ wedding, guest, autoScrolling, toggleAutoScroll }: { wedding: Wedding; guest: string; autoScrolling: boolean; toggleAutoScroll: () => void }) {
  const reduced = useReducedMotion()
  const date = formatDate(wedding.weddingDate).replaceAll('/', ' · ')
  return <section className={'wedding-hero wedding-hero--' + wedding.templateId} aria-label="Bìa thiệp cưới">
    <div className="wedding-hero-media">
      <Photo src={wedding.cover} alt="Ảnh cưới của cô dâu và chú rể" eager className="wedding-hero-photo" position={wedding.coverPosition}/>
    </div>
    <motion.div className="wedding-hero-copy" initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : .55 }}>
      {wedding.templateId === 'heritage' && <span className="wedding-hero-symbol" aria-hidden="true">囍</span>}
      <p className="wedding-hero-greeting">{wedding.templateId === 'heritage' ? 'Lễ thành hôn' : 'Trân trọng kính mời'}</p>
      {guest && <p className="wedding-hero-guest">{guest}</p>}
      <h1 className="wedding-hero-names"><span>{wedding.groom.name}</span><i>&amp;</i><span>{wedding.bride.name}</span></h1>
      <p className="wedding-hero-date">{date}</p>
      <div className="wedding-hero-actions"><button className="wedding-hero-scroll" type="button" aria-label="Xem nội dung thiệp cưới" onClick={() => document.getElementById('invitation-details')?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' })}>
        <ChevronDown size={22} strokeWidth={1.6}/>
      </button>
      <button className="wedding-hero-auto" data-auto-scroll-control type="button" aria-pressed={autoScrolling} onClick={toggleAutoScroll}>
        {autoScrolling ? <Pause size={17}/> : <ChevronsDown size={19} strokeWidth={1.6}/>}
        {autoScrolling ? 'Dừng cuộn' : 'Tự cuộn'}
      </button></div>
    </motion.div>
  </section>
}
