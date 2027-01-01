import { motion, useReducedMotion } from 'motion/react'
import { Heart } from 'lucide-react'
import { Photo } from '@/shared/components/Photo'
import { formatDate } from '@/shared/utils/date'
import type { Wedding } from '@/shared/types/wedding'

export default function WeddingHero({ wedding }: { wedding: Wedding }) {
  const reduced = useReducedMotion()
  const date = formatDate(wedding.weddingDate)
  const entrance = {
    initial: reduced ? false as const : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: .8 },
  }
  if (wedding.templateId === 'heritage') return (
    <section className="bg-[#922d38] p-[clamp(.75rem,3vw,2rem)] text-[#f8deb8]">
      <div className="mx-auto grid max-w-[1120px] grid-cols-[.9fr_1.1fr] items-center gap-[clamp(1rem,3vw,2.5rem)] border-[5px] border-double border-[#d4af78]/80 p-[clamp(.8rem,3vw,2.5rem)] max-[680px]:grid-cols-1">
        <motion.div {...entrance} className="grid min-w-0 justify-items-center gap-4 py-6 text-center">
          <span className="eyebrow text-[#f8deb8]">TRÂN TRỌNG KÍNH MỜI</span>
          <span className="h-px w-20 bg-[#e6be8a]/70" aria-hidden="true"/>
          <p className="font-vowly-serif text-[clamp(1.15rem,2.6vw,2rem)] italic">Lễ thành hôn</p>
          <h1 className="text-[clamp(2.55rem,5.8vw,5.1rem)] leading-[1.2]">
            {wedding.groom.name}<i className="mx-[.12em] text-[.65em]">&amp;</i>{wedding.bride.name}
          </h1>
          <Heart size={21} strokeWidth={1.15}/>
          <p className="text-[clamp(.95rem,1.7vw,1.1rem)] tracking-[.12em]">{date}</p>
          <p className="max-w-[300px] text-sm leading-relaxed text-[#f7e7d2]">Hân hạnh được đón tiếp bạn trong ngày vui của hai gia đình.</p>
        </motion.div>
        <div className="border border-[#d4af78] p-1.5">
          <Photo src={wedding.cover} alt="Cô dâu và chú rể" eager className="aspect-[4/5] w-full object-[68%_center] max-[680px]:aspect-[4/3]"/>
        </div>
      </div>
    </section>
  )
  if (wedding.templateId === 'blue') return (
    <section className="mx-auto max-w-[1200px] px-[clamp(1rem,4vw,3.5rem)] py-[clamp(1.8rem,4vw,4rem)]">
      <div className="flex justify-between gap-3 border-y border-vowly-line py-3 text-[.7rem] tracking-[.08em] text-vowly-accent">
        <span>THIỆP MỜI LỄ CƯỚI</span><span>{date}</span>
      </div>
      <div className="mt-5 grid grid-cols-[.83fr_1.17fr] items-center gap-[clamp(1rem,4vw,4rem)] max-[680px]:grid-cols-1">
        <motion.div {...entrance} className="relative min-w-0 border-l border-vowly-line py-5 pl-[clamp(1rem,3vw,2rem)] max-[680px]:py-1">
          <p className="text-[clamp(.95rem,2vw,1.35rem)] font-vowly-serif italic text-vowly-muted">Ngày chúng mình nên duyên.</p>
          <h1 className="mt-4 text-[clamp(3rem,6vw,6.5rem)] leading-[1.13]">{wedding.groom.name}<br/><i className="text-vowly-accent">&amp; {wedding.bride.name}</i></h1>
          <p className="mt-5 max-w-[340px] leading-relaxed text-vowly-muted">Trân trọng mời bạn cùng chia sẻ niềm hạnh phúc trong ngày trọng đại.</p>
        </motion.div>
        <Photo src={wedding.cover} alt="Ảnh cưới cô dâu chú rể" eager className="aspect-[1/1] w-full object-[65%_center] max-[680px]:aspect-[4/3]"/>
      </div>
      <div className="mt-5 flex items-center justify-between gap-3 border-b border-vowly-line pb-3 text-xs text-vowly-muted"><span>Hẹn gặp bạn tại lễ cưới</span><Heart size={16} strokeWidth={1.4}/></div>
    </section>
  )
  const heroTheme = wedding.templateId === 'romantic'
    ? 'm-[.8rem] rounded-[10rem_10rem_.45rem_.45rem]'
    : wedding.templateId === 'luxury' ? 'm-4 border border-[#b39660] p-2' : ''
  return <section className={'relative grid h-[min(760px,83dvh)] min-h-[440px] items-end justify-items-center overflow-hidden text-white max-[680px]:h-[72dvh] max-[680px]:min-h-[390px] ' + heroTheme}>
    <Photo src={wedding.cover} alt="Ảnh cưới cô dâu chú rể" className="absolute inset-0 size-full object-[center_40%] max-[680px]:object-[74%_center]" eager/>
    <div className="absolute inset-0 bg-[linear-gradient(180deg,#0000_18%,#1e20123b_50%,#10130fc7_100%)]"/>
    <motion.div {...entrance} className="relative z-[1] grid w-full min-w-0 justify-items-center gap-[.7rem] px-4 pt-[2.2rem] pb-[3.6rem] text-center">
      <span className="eyebrow">LỄ THÀNH HÔN</span>
      <h1 className="text-[clamp(2.6rem,9.5vw,6.5rem)] leading-[1.15]">{wedding.groom.name}<i className="mx-[.13em] text-[.65em] font-normal">&amp;</i>{wedding.bride.name}</h1>
      <p className="text-[1.05rem] tracking-[.12em]">{date}</p>
      <span className="my-[.2rem] h-px w-[68px] bg-white/50"/>
      <span>Trân trọng kính mời</span>
    </motion.div>
  </section>
}
