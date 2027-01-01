import { useRef, useState, type ReactNode } from 'react'
import { Heart, Images, Mail, Music2, VolumeX, ArrowLeft } from 'lucide-react'
import { NavLink, Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { Photo } from '@/shared/components/Photo'
import { formatDate } from '@/shared/utils/date'
import type { Wedding } from '@/shared/types/wedding'

type Props = { wedding: Wedding; baseUrl: string; search: string; demo: boolean; children: ReactNode }
const weddingLink = ({ isActive }: { isActive: boolean }) => 'flex items-center gap-[.35rem] rounded-full px-[.65rem] py-2 text-[.82rem] max-[680px]:gap-1 max-[680px]:px-[.4rem] max-[680px]:text-xs max-[680px]:[&_svg]:w-3.5 ' + (isActive ? 'bg-vowly-accent/10 font-bold text-vowly-accent' : '')

export default function WeddingLayout({ wedding, baseUrl, search, demo, children }: Props) {
  const audio = useRef<HTMLAudioElement>(null)
  const [opened, setOpened] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [notice, setNotice] = useState('')
  const reduced = useReducedMotion()
  const heritage = wedding.templateId === 'heritage'
  const blue = wedding.templateId === 'blue'
  async function toggleMusic() {
    if (!audio.current) return
    if (!audio.current.paused) { audio.current.pause(); return }
    try { await audio.current.play(); setNotice('') } catch { setNotice('Không thể phát nhạc. Bạn có thể thử lại.') }
  }
  function openInvitation() {
    setOpened(true)
    if (audio.current) void toggleMusic()
  }
  return <div className={'min-h-screen bg-vowly-paper text-vowly-text theme-' + wedding.templateId}>
    {wedding.music && <audio ref={audio} src={wedding.music.src} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => { setPlaying(false); setNotice('Không thể tải nhạc nền.') }}/>}
    {!opened ? <main className="grid min-h-dvh place-content-center bg-[radial-gradient(ellipse_at_center,var(--paper),color-mix(in_srgb,var(--accent),var(--paper)_84%))] p-4 sm:p-8">
      <motion.div className={'grid w-[min(850px,calc(100vw-2rem))] grid-cols-[.9fr_1.1fr] overflow-hidden border border-vowly-line bg-vowly-paper shadow-[0_18px_90px_#25201920] max-[640px]:max-w-[420px] max-[640px]:grid-cols-1 ' + (heritage ? 'border-[5px] border-double border-[#d9ab76] bg-[#922d38] p-2' : blue ? 'p-3 sm:p-5' : '')} initial={reduced ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}>
        <div className={'relative min-h-[440px] max-[640px]:min-h-0 max-[640px]:aspect-[5/3] ' + (blue ? 'sm:order-2' : heritage ? 'border border-[#ddb77b]' : '')}>
          <Photo src={wedding.cover} alt="Ảnh cưới của cô dâu chú rể" eager className="absolute inset-0 size-full object-[68%_center]"/>
        </div>
        <div className={'grid content-center justify-items-center gap-4 px-[clamp(1.25rem,4vw,3rem)] py-10 text-center max-[640px]:py-7 ' + (heritage ? 'border border-[#ddb77b] bg-[#fff7ec] sm:ml-2 max-[640px]:mt-2' : blue ? 'sm:order-1 sm:justify-items-start sm:text-left sm:pl-6' : '')}>
          <div className="relative text-vowly-accent">
            <Mail size={43} strokeWidth={1}/>
            <Heart className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[36%] rounded-full bg-vowly-accent fill-vowly-paper p-1 text-vowly-paper" size={21}/>
          </div>
          <span className="eyebrow text-vowly-muted">TRÂN TRỌNG KÍNH MỜI</span>
          <h1 className="text-[clamp(2.25rem,7vw,4.1rem)] leading-[1.18]">{wedding.groom.name} <i className="text-vowly-accent">&amp;</i> {wedding.bride.name}</h1>
          <p className="text-[.9rem] tracking-[.16em] text-vowly-accent">{formatDate(wedding.weddingDate)}</p>
          <span aria-hidden="true" className="h-px w-12 bg-vowly-line"/>
          <p className="max-w-[280px] text-sm leading-relaxed text-vowly-muted">Thân mời bạn đến chung vui trong ngày hạnh phúc của chúng mình.</p>
          <button className="button primary mt-2 px-8" type="button" onClick={openInvitation}>Mở thiệp <Heart size={15}/></button>
        </div>
      </motion.div>
      {demo && <Link className="mt-5 flex items-center justify-center gap-[.4rem] text-[.85rem] text-vowly-muted" to="/"><ArrowLeft size={16}/> Chọn mẫu khác</Link>}
    </main> : <>
      <header className="sticky top-0 z-10 flex min-h-[66px] items-center justify-between gap-4 border-b border-vowly-line bg-vowly-paper px-[clamp(1rem,4vw,3rem)] py-[.65rem] max-[680px]:gap-[.35rem] max-[680px]:px-[.65rem] max-[680px]:py-[.45rem]">
        <NavLink className="font-vowly-serif text-[1.45rem] whitespace-nowrap max-[680px]:text-[1.04rem] max-[360px]:text-[.88rem]" to={baseUrl + search} end>{wedding.groom.name} <i className="text-vowly-accent">&</i> {wedding.bride.name}</NavLink>
        <nav className="flex items-center gap-[.3rem]" aria-label="Điều hướng thiệp">
          <NavLink className={weddingLink} end to={baseUrl + search}><Mail size={16}/><span>Thiệp</span></NavLink>
          <NavLink className={weddingLink} to={baseUrl + '/gallery' + search}><Images size={16}/><span>Album</span></NavLink>
          {wedding.plan === 'vip' && <NavLink className={weddingLink} to={baseUrl + '/wishes' + search}><Heart size={16}/><span>Lời chúc</span></NavLink>}
        </nav>
      </header>
      {children}
      {demo && <div className="border-t border-vowly-line px-4 py-5 text-center"><Link className="inline-flex items-center gap-2 text-sm text-vowly-muted" to="/"><ArrowLeft size={16}/> Khám phá mẫu thiệp khác</Link></div>}
      {wedding.music && <button type="button" className="fixed right-[1.1rem] bottom-[1.1rem] z-20 rounded-full bg-vowly-accent p-[.9rem] text-vowly-on-accent shadow-[0_6px_20px_#0003]" aria-label={playing ? 'Tắt nhạc' : 'Bật nhạc'} title={wedding.music.title} onClick={() => void toggleMusic()}>{playing ? <Music2 className="motion-safe:animate-[spin_6s_linear_infinite]" size={20}/> : <VolumeX size={20}/>}</button>}
      {notice && <p className="fixed right-4 bottom-20 z-20 max-w-[270px] rounded-lg border border-vowly-line bg-vowly-paper p-[.6rem] text-[.8rem]" role="status">{notice}</p>}
    </>}
  </div>
}
