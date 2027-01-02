import { useEffect, useRef, useState, type ReactNode, type FormEvent } from 'react'
import { Music2, VolumeX, ArrowLeft, Share2, Copy } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { formatDate } from '@/shared/utils/date'
import { copyText, invitationUrl } from '@/shared/utils/share'
import { PLAN_FEATURES } from '@/shared/utils/plans'
import CoverArtwork from '@/templates/CoverArtwork'
import type { Wedding, WeddingSection } from '@/shared/types/wedding'

type Props = { wedding: Wedding; baseUrl: string; search: string; canonicalSearch: string; demo: boolean; showcase?: boolean; section: WeddingSection; guest: string; children: ReactNode }


export default function WeddingLayout({ wedding, baseUrl, search, canonicalSearch, demo, showcase = false, section, guest, children }: Props) {
  const audio = useRef<HTMLAudioElement>(null)
  const [opened, setOpened] = useState(false)
  const [opening, setOpening] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [notice, setNotice] = useState('')
  const [musicAllowed, setMusicAllowed] = useState(true)
  const [personalName, setPersonalName] = useState(guest)
  const [params, setParams] = useSearchParams()
  const reduced = useReducedMotion()
  const features = PLAN_FEATURES[wedding.plan]
  useEffect(() => {
    if (!opening) return
    const timer = window.setTimeout(() => { setOpened(true); setOpening(false); window.scrollTo({ top: 0, behavior: 'instant' }) }, reduced ? 0 : 420)
    return () => window.clearTimeout(timer)
  }, [opening, reduced])
  async function toggleMusic() {
    if (!audio.current) return
    if (!audio.current.paused) { audio.current.pause(); setMusicAllowed(false); return }
    setMusicAllowed(true)
    try { await audio.current.play(); setNotice('') } catch { setNotice('Không thể phát nhạc. Bạn có thể thử lại.') }
  }
  function openInvitation() {
    if (opening) return
    if (audio.current && audio.current.paused && musicAllowed) void toggleMusic()
    setOpening(true)
  }
  async function share(personalized = false) {
    const url = invitationUrl(baseUrl, personalized ? search : canonicalSearch)
    const title = wedding.groom.name + ' & ' + wedding.bride.name
    try {
      if (!personalized && navigator.share) await navigator.share({ title, text: 'Trân trọng kính mời bạn đến dự lễ cưới.', url })
      else { await copyText(url); setNotice('Đã sao chép đường dẫn thiệp.') }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      try { await copyText(url); setNotice('Đã sao chép đường dẫn thiệp.') } catch { setNotice('Không thể sao chép. Hãy sao chép đường dẫn trên thanh địa chỉ.') }
    }
  }
  function personalize(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = new URLSearchParams(params)
    const value = personalName.trim().normalize('NFC').slice(0,80)
    if (value) next.set('guest', value); else next.delete('guest')
    setParams(next, { replace: true })
  }
  return <div className={'wedding-shell min-h-screen bg-vowly-paper text-vowly-text theme-' + wedding.templateId}>
    {wedding.music && <audio ref={audio} src={wedding.music.src} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => { setPlaying(false); setNotice('Không thể tải nhạc nền.') }}/>}
    {!opened ? <main className="wedding-envelope">
      <motion.div className="wedding-envelope-card" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }}>
        <div className="envelope-stage" data-opening={opening}>
          <div className="envelope-flap" aria-hidden="true"/><div className="envelope-pocket" aria-hidden="true"/>
          <div className="envelope-paper"><CoverArtwork template={wedding.templateId} image={wedding.cover} groom={wedding.groom.name} bride={wedding.bride.name} date={formatDate(wedding.weddingDate)} position={wedding.coverPosition}/></div>
        </div>
        <div className="mt-6 grid justify-items-center gap-4 text-center">
          {guest ? <p className="max-w-full min-w-0 font-vowly-serif text-[1.15rem] wrap-anywhere">Kính mời {guest}</p> : <p className="max-w-[280px] text-sm leading-relaxed text-vowly-muted">Thân mời bạn đến chung vui trong ngày hạnh phúc của chúng mình.</p>}
          <button className="button primary min-w-[158px]" type="button" disabled={opening} onClick={openInvitation}>{opening ? 'Đang mở thiệp…' : 'Mở thiệp'}</button>
        </div>
      </motion.div>
      {demo && features.personalizedGuest && <form className="grid w-full max-w-[380px] gap-2 text-center" onSubmit={personalize}>
        <label className="text-xs text-vowly-muted" htmlFor="guest-preview">Thử cá nhân hóa tên khách mời (VIP)</label>
        <div className="flex gap-2"><input id="guest-preview" className="min-w-0 flex-1 rounded-full border border-vowly-line bg-vowly-paper px-3 py-2 text-sm" value={personalName} onChange={event => setPersonalName(event.target.value)} maxLength={80} placeholder="Ví dụ: Bạn An"/><button className="button outline-button !px-3 !py-2" type="submit">Áp dụng</button></div>
        {guest && <button className="inline-flex items-center justify-center gap-2 text-xs text-vowly-accent" type="button" onClick={() => void share(true)}><Copy size={14}/> Sao chép link cá nhân hóa</button>}
      </form>}
      {showcase && <p className="max-w-[300px] text-center text-xs leading-relaxed text-vowly-muted">Thiệp minh họa của Vowly · Không phải lời mời thực tế</p>}
      {demo && <Link className="flex items-center gap-2 text-sm text-vowly-muted" to="/"><ArrowLeft size={16}/> Chọn mẫu khác</Link>}
    </main> : <>
      {section !== 'invitation' && <div className="wedding-back"><Link to={baseUrl + search}><ArrowLeft size={17}/> Về thiệp cưới</Link></div>}
      {children}
      <div className="wedding-share">
        <button className="button outline-button" type="button" onClick={() => void share()} aria-label="Chia sẻ thiệp chung"><Share2 size={16}/> Chia sẻ thiệp</button>
      </div>
      {showcase && <p className="border-t border-vowly-line px-4 py-5 text-center text-xs leading-relaxed text-vowly-muted">Thiệp minh họa của Vowly. Xác nhận tham dự và lời chúc chỉ được lưu trong phiên xem này.</p>}
      {demo && <div className="border-t border-vowly-line px-4 py-5 text-center"><Link className="inline-flex items-center gap-2 text-sm text-vowly-muted" to="/"><ArrowLeft size={16}/> Khám phá mẫu thiệp khác</Link></div>}
    </>}
    {wedding.music && <button type="button" className="wedding-music" aria-label={playing ? 'Tắt nhạc' : 'Bật nhạc'} aria-pressed={playing} title={wedding.music.title} onClick={() => void toggleMusic()}>{playing ? <Music2 size={20}/> : <VolumeX size={20}/>}</button>}
    {notice && <div className="wedding-notice" role="status"><span>{notice}</span><button type="button" className="shrink-0 underline" onClick={() => setNotice('')}>Đóng</button></div>}
  </div>
}
