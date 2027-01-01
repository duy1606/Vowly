import { useRef, useState, type ReactNode } from 'react'
import { Heart, Images, Mail, Music2, VolumeX, ArrowLeft } from 'lucide-react'
import { NavLink, Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import type { Wedding } from '@/shared/types/wedding'

type Props = { wedding: Wedding; baseUrl: string; search: string; demo: boolean; children: ReactNode }
const weddingLink = ({ isActive }: { isActive: boolean }) => 'flex items-center gap-[.35rem] rounded-full px-[.65rem] py-2 text-[.82rem] max-[680px]:gap-1 max-[680px]:px-[.4rem] max-[680px]:text-xs max-[680px]:[&_svg]:w-3.5 ' + (isActive ? 'bg-vowly-accent/10 font-bold text-vowly-accent' : '')

export default function WeddingLayout({ wedding, baseUrl, search, demo, children }: Props) {
  const audio = useRef<HTMLAudioElement>(null)
  const [opened, setOpened] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [notice, setNotice] = useState('')
  const reduced = useReducedMotion()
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
    {!opened ? <main className="grid min-h-dvh place-content-center bg-[radial-gradient(ellipse_at_center,var(--paper),color-mix(in_srgb,var(--accent),var(--paper)_80%))] p-6">
      <motion.div className="grid w-[min(440px,calc(100vw-3rem))] justify-items-center gap-[1.2rem] rounded-[.3rem] border border-vowly-line bg-vowly-paper px-8 py-[3.2rem] text-center shadow-[0_18px_90px_#2520191b]" initial={reduced ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}>
        <div className="relative p-[.8rem] text-vowly-accent">
          <Mail size={50} strokeWidth={1}/>
          <Heart className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[36%] rounded-full bg-vowly-accent fill-vowly-paper p-1 text-vowly-paper" size={23}/>
        </div>
        <span className="eyebrow">YOU ARE INVITED</span>
        <h1 className="text-[clamp(2.5rem,10vw,4rem)] tracking-[-.045em]">{wedding.groom.name} <i className="text-vowly-accent">&</i> {wedding.bride.name}</h1>
        <p className="leading-[1.65] text-vowly-muted">Trân trọng kính mời bạn đến dự lễ cưới của chúng mình.</p>
        <button className="button primary" type="button" onClick={openInvitation}>Mở thiệp <Heart size={15}/></button>
      </motion.div>
      {demo && <Link className="mt-6 flex items-center justify-center gap-[.4rem] text-[.85rem] text-vowly-muted" to="/"><ArrowLeft size={16}/> Chọn mẫu khác</Link>}
    </main> : <>
      <header className="sticky top-0 z-10 flex min-h-[66px] items-center justify-between gap-4 border-b border-vowly-line bg-vowly-paper px-[clamp(1rem,4vw,3rem)] py-[.65rem] max-[680px]:gap-[.35rem] max-[680px]:px-[.65rem] max-[680px]:py-[.45rem]">
        <NavLink className="font-vowly-serif text-[1.45rem] whitespace-nowrap max-[680px]:text-[1.1rem]" to={baseUrl + search} end>{wedding.groom.name} <i className="text-vowly-accent">&</i> {wedding.bride.name}</NavLink>
        <nav className="flex items-center gap-[.3rem]" aria-label="Điều hướng thiệp">
          <NavLink className={weddingLink} end to={baseUrl + search}><Mail size={16}/><span>Thiệp</span></NavLink>
          <NavLink className={weddingLink} to={baseUrl + '/gallery' + search}><Images size={16}/><span>Album</span></NavLink>
          {wedding.plan === 'vip' && <NavLink className={weddingLink} to={baseUrl + '/wishes' + search}><Heart size={16}/><span>Lời chúc</span></NavLink>}
        </nav>
      </header>
      {children}
      {wedding.music && <button type="button" className="fixed right-[1.1rem] bottom-[1.1rem] z-20 rounded-full bg-vowly-accent p-[.9rem] text-vowly-on-accent shadow-[0_6px_20px_#0003]" aria-label={playing ? 'Tắt nhạc' : 'Bật nhạc'} title={wedding.music.title} onClick={() => void toggleMusic()}>{playing ? <Music2 className="motion-safe:animate-[spin_6s_linear_infinite]" size={20}/> : <VolumeX size={20}/>}</button>}
      {notice && <p className="fixed right-4 bottom-20 z-20 max-w-[270px] rounded-lg border border-vowly-line bg-vowly-paper p-[.6rem] text-[.8rem]" role="status">{notice}</p>}
    </>}
  </div>
}
