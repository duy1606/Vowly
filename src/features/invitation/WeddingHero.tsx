import { motion, useReducedMotion } from 'motion/react'
import { Photo } from '@/shared/components/Photo'
import { formatDate } from '@/shared/utils/date'
import type { Wedding } from '@/shared/types/wedding'

export default function WeddingHero({ wedding, guest }: { wedding: Wedding; guest: string }) {
  const reduced = useReducedMotion()
  const date = formatDate(wedding.weddingDate)
  const entrance = {
    initial: reduced ? false as const : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: .65 },
  }
  const photo = (className: string) => <Photo src={wedding.cover} alt="Ảnh cưới của cô dâu và chú rể" eager className={className} position={wedding.coverPosition}/>
  const names = <>{wedding.groom.name}<i className="mx-[.14em] text-[.73em]">&amp;</i>{wedding.bride.name}</>
  const greeting = guest ? 'Trân trọng kính mời ' + guest : 'Trân trọng kính mời'
  switch (wedding.templateId) {
    case 'minimalist':
      return <section className="mx-auto grid max-w-[1000px] justify-items-center px-4 py-[clamp(1.6rem,4vw,4rem)] text-center">
        <motion.div {...entrance} className="grid w-full min-w-0 justify-items-center gap-3">
          <p className="eyebrow text-vowly-accent">{greeting}</p>
          <h1 className="max-w-full text-[clamp(2.4rem,6.7vw,5.4rem)] leading-[1.15]">{names}</h1>
          <p className="tracking-[.13em] text-vowly-muted">{date}</p>
        </motion.div>
        <div className="mt-7 w-full max-w-[850px]">{photo('aspect-[4/3] w-full object-[66%_center] sm:aspect-[16/9]')}</div>
      </section>
    case 'romantic':
      return <section className="relative mx-auto grid max-w-[960px] grid-cols-[1fr_1fr] items-center gap-[clamp(1.3rem,5vw,4rem)] px-[clamp(1rem,4vw,3rem)] py-[clamp(1.8rem,5vw,4.5rem)] max-[680px]:grid-cols-1">
        <div className="relative mx-auto w-full max-w-[510px]"><div className="absolute inset-[-8px_8px_8px_-8px] rounded-t-[48%] border border-[#bb8b95]" aria-hidden="true"/>{photo('relative aspect-[4/4.6] w-full rounded-t-[48%] object-[54%_center] max-[680px]:aspect-[4/3.9]')}</div>
        <motion.div {...entrance} className="grid min-w-0 justify-items-center gap-3 text-center">
          <p className="eyebrow text-vowly-accent">{greeting}</p>
          <h1 className="text-[clamp(2.75rem,7vw,5.8rem)] leading-[1.12] italic text-vowly-accent"><span className="block">{wedding.groom.name}</span><span className="block text-[.6em]">&amp;</span><span className="block">{wedding.bride.name}</span></h1>
          <span aria-hidden="true" className="h-px w-16 bg-vowly-line"/>
          <p className="tracking-[.13em] text-vowly-muted">{date}</p>
        </motion.div>
      </section>
    case 'luxury':
      return <section className="relative mx-auto min-w-0 max-w-[1350px] p-[clamp(.8rem,3vw,2.3rem)]">
        <div className="grid grid-cols-[1.05fr_.95fr] items-stretch border border-[#b39660] max-[680px]:grid-cols-1">
          {photo('aspect-[5/4] h-full min-h-[290px] w-full object-[68%_center] sm:aspect-[4/4.6]')}
          <motion.div {...entrance} className="grid min-w-0 content-center justify-items-center gap-5 px-[clamp(1.1rem,3vw,2.5rem)] py-12 text-center text-[#e8cfa6]">
            <p className="eyebrow">{greeting}</p><span className="h-px w-16 bg-[#b39660]" aria-hidden="true"/>
            <h1 className="text-[clamp(2.65rem,6vw,5rem)] leading-[1.16]">{names}</h1>
            <p className="font-vowly-serif text-[1.3rem] tracking-[.1em]">{date}</p><span className="h-px w-16 bg-[#b39660]" aria-hidden="true"/>
            <p className="text-sm text-vowly-muted">Hẹn gặp bạn trong ngày chung đôi.</p>
          </motion.div>
        </div>
      </section>
    case 'heritage':
      return <section className="bg-[#922d38] p-[clamp(.8rem,3vw,2rem)] text-[#ffebc8]">
        <div className="mx-auto grid max-w-[1100px] grid-cols-[.9fr_1.1fr] items-center gap-[clamp(1rem,3vw,2rem)] border-[5px] border-double border-[#d4af78] p-[clamp(.8rem,3vw,2rem)] max-[680px]:grid-cols-1">
          <motion.div {...entrance} className="grid min-w-0 justify-items-center gap-4 py-6 text-center">
            <span className="eyebrow">{greeting}</span><span aria-hidden="true" className="h-px w-20 bg-[#e6be8a]/70"/>
            <p className="font-vowly-serif text-[clamp(1.1rem,2.5vw,1.7rem)] italic">Lễ thành hôn</p>
            <h1 className="text-[clamp(2.35rem,5.7vw,4.8rem)] leading-[1.18]">{names}</h1>
            <p className="tracking-[.12em]">{date}</p>
            <p className="max-w-[300px] text-sm leading-relaxed text-[#f7e7d2]">Hân hạnh được đón tiếp bạn trong ngày vui của hai gia đình.</p>
          </motion.div>
          <div className="border border-[#d4af78] p-1.5">{photo('aspect-[4/5] w-full object-[65%_center] max-[680px]:aspect-[4/3]')}</div>
        </div>
      </section>
    case 'blue':
      return <section className="mx-auto max-w-[1200px] px-[clamp(1rem,4vw,3.5rem)] py-[clamp(1.8rem,4vw,4rem)]">
        <div className="flex justify-between gap-3 border-y border-vowly-line py-3 text-[.72rem] tracking-[.04em] text-vowly-accent"><span>THIỆP MỜI LỄ CƯỚI</span><span className="shrink-0">{date}</span></div>
        <div className="mt-5 grid grid-cols-[.83fr_1.17fr] items-center gap-[clamp(1rem,4vw,4rem)] max-[680px]:grid-cols-1">
          <motion.div {...entrance} className="min-w-0 border-l border-vowly-line py-5 pl-[clamp(1rem,3vw,2rem)] max-[680px]:py-2">
            <p className="font-vowly-serif italic text-vowly-muted">{greeting}</p>
            <h1 className="mt-4 text-[clamp(2.8rem,6.4vw,6rem)] leading-[1.13]">{wedding.groom.name}<br/><i className="text-vowly-accent">&amp; {wedding.bride.name}</i></h1>
            <p className="mt-5 max-w-[330px] leading-relaxed text-vowly-muted">Cùng chia sẻ niềm hạnh phúc trong ngày trọng đại của chúng mình.</p>
          </motion.div>
          {photo('aspect-square w-full object-[59%_center] max-[680px]:aspect-[4/3]')}
        </div>
      </section>
  }
}
