import { useEffect, useRef, useState, type PointerEvent } from 'react'
import {
  ArrowLeft, ChevronLeft, ChevronRight, Images, Maximize2,
  Pause, Play, Sparkles, X,
} from 'lucide-react'
import {
  AnimatePresence, motion, useReducedMotion, useScroll, useTransform,
} from 'motion/react'
import { Photo } from '@/shared/components/Photo'
import { PLAN_FEATURES } from '@/shared/utils/plans'
import type { Wedding } from '@/shared/types/wedding'
import './GalleryPage.css'

type GalleryImage = Wedding['gallery'][number]
type ViewerMode = 'lightbox' | 'film'
const SLIDE_DURATION = 5500
const RATIOS = ['aspect-[4/5]', 'aspect-[4/3]', 'aspect-square', 'aspect-[4/3]', 'aspect-[4/5]'] as const
const TILE_PHOTO = 'size-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(.2,.65,.35,1)] motion-safe:group-hover:scale-[1.035] motion-safe:group-focus-visible:scale-[1.035]'
const VIEWER_BUTTON = 'inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-[.45rem] rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/15 disabled:opacity-45 aria-pressed:bg-white/15 aria-pressed:text-[#f4c9d5]'
const PETALS = Array.from({ length: 14 }, (_, index) => ({
  left: (index * 37 + 7) % 100,
  delay: -(index * 1.37),
  duration: 9 + (index % 4) * 2,
  size: 7 + (index % 4) * 2,
}))

function ParallaxPhoto({ image }: { image: GalleryImage }) {
  const frame = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: frame,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])
  return (
    <div className="absolute inset-0" ref={frame}>
      <motion.div className="absolute -inset-y-[6%] inset-x-0" style={{ y }}>
        <Photo src={image.thumbnail || image.src} alt={image.alt} className={TILE_PHOTO} position={image.position}/>
      </motion.div>
    </div>
  )
}

function AlbumTile({
  image, index, vip, templateId, onSelect,
}: {
  image: GalleryImage
  index: number
  vip: boolean
  templateId: Wedding['templateId']
  onSelect: () => void
}) {
  const reduced = useReducedMotion()
  const ratio = templateId === 'minimalist' ? 'aspect-[4/5]' : templateId === 'luxury' ? 'aspect-[4/5]' : templateId === 'blue' ? (index % 2 === 0 ? 'aspect-[4/3]' : 'aspect-[3/4]') : RATIOS[index % RATIOS.length]
  const romantic = templateId === 'romantic'
  const tileStyle = romantic ? 'rounded-sm border border-[#e9d3d5] bg-[#fff9f6] p-[.35rem] shadow-[0_2px_9px_#824c5c12]' : 'bg-transparent p-0'
  const frameStyle = romantic ? 'rounded-[.12rem] ' + (index % 3 === 0 ? '-rotate-[.4deg]' : index % 3 === 1 ? 'rotate-[.4deg]' : '') : templateId === 'luxury' || templateId === 'heritage' ? 'rounded-none border border-vowly-line' : templateId === 'blue' || templateId === 'minimalist' ? 'rounded-none' : 'rounded-lg'
  return (
    <motion.button
      type="button"
      className={'album-tile group block min-w-0 w-full cursor-zoom-in text-left ' + tileStyle}
      initial={reduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduced ? 0 : 0.45, delay: reduced ? 0 : (index % 3) * 0.045 }}
      aria-label={'Xem ảnh ' + (index + 1)}
      onClick={onSelect}
    >
      <div className={'album-frame relative isolate w-full overflow-hidden bg-vowly-accent/10 ' + ratio + ' ' + frameStyle}>
        {vip && !reduced && index < 6
          ? <ParallaxPhoto image={image}/>
          : <Photo src={image.thumbnail || image.src} alt={image.alt} className={TILE_PHOTO} position={image.position}/>}
        <span className="absolute right-[.65rem] bottom-[.65rem] grid size-[34px] translate-y-1.5 place-items-center rounded-full bg-[#1814149c] text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100" aria-hidden="true"><Maximize2 size={17}/></span>
      </div>
    </motion.button>
  )
}

function Petals() {
  return <div className="pointer-events-none absolute inset-0 z-[3] overflow-hidden motion-reduce:hidden" aria-hidden="true">
    {PETALS.map((petal, index) => (
      <span className="album-petal absolute -top-12 rounded-[78%_22%_62%_38%] bg-[linear-gradient(135deg,#ffe6ed,#e7a3b5)] opacity-0 animate-[album-petal-fall_11s_linear_infinite]" key={index} style={{
        left: petal.left + '%',
        width: petal.size + 'px',
        height: petal.size * 1.6 + 'px',
        animationDelay: petal.delay + 's',
        animationDuration: petal.duration + 's',
      }}/>
    ))}
  </div>
}

function GalleryViewer({
  images, startIndex, mode, vip, couple, templateId, onClose,
}: {
  images: GalleryImage[]
  startIndex: number
  mode: ViewerMode
  vip: boolean
  couple: string
  templateId: Wedding['templateId']
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const swipeStart = useRef<{ x: number; y: number } | null>(null)
  const reduced = useReducedMotion()
  const film = mode === 'film' && vip
  const [active, setActive] = useState(startIndex)
  const [playing, setPlaying] = useState(film && images.length > 1)
  const [petals, setPetals] = useState(film && !reduced && templateId === 'romantic')
  const count = images.length
  const image = images[active]

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const returnFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    if (!dialog.open) dialog.showModal()
    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = oldOverflow
      returnFocus?.focus({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    if (!film || !playing || count < 2) return
    const timer = window.setInterval(() => {
      setActive(index => (index + 1) % count)
    }, SLIDE_DURATION)
    return () => window.clearInterval(timer)
  }, [active, film, playing, count])

  function move(direction: number) {
    if (count < 2) return
    setActive(index => (index + direction + count) % count)
  }
  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return
    swipeStart.current = { x: event.clientX, y: event.clientY }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = swipeStart.current
    swipeStart.current = null
    if (!start || !event.isPrimary) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      move(dx < 0 ? 1 : -1)
    }
  }

  if (!image) return null

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-[#151311] p-0 text-white open:grid open:grid-rows-[auto_minmax(0,1fr)_auto] backdrop:bg-[#151311]"
      aria-label={film ? 'Trình chiếu ảnh cưới' : 'Xem ảnh cưới'}
      onCancel={event => { event.preventDefault(); onClose() }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          move(event.key === 'ArrowLeft' ? -1 : 1)
        }
      }}
    >
      <header className="relative z-[5] flex items-center justify-between gap-3 border-b border-white/10 px-[clamp(.75rem,3vw,2rem)] pt-[max(.65rem,env(safe-area-inset-top))] pb-[.6rem]">
        <button
          className={VIEWER_BUTTON + ' px-[.8rem] text-[.8rem]'}
          type="button"
          onClick={onClose}
          aria-label="Đóng ảnh"
        >
          <ArrowLeft size={19}/><span>Album</span>
        </button>
        <div className="min-w-0 flex-1 truncate text-center font-vowly-serif text-[clamp(1.05rem,3.7vw,1.55rem)]">
          <span>{couple}</span>
          {film && <small className="mt-[.3rem] block font-sans text-[.7rem] text-[#c8bfb3]">Khoảnh khắc ngày cưới</small>}
        </div>
        <button className={VIEWER_BUTTON} type="button" onClick={onClose} aria-label="Đóng trình xem">
          <X size={21}/>
        </button>
      </header>
      <div className="relative isolate min-h-0 overflow-hidden">
        {film && <div
          className="pointer-events-none absolute -inset-[25px] bg-cover bg-center blur-[24px] brightness-[.23] saturate-80"
          style={{ backgroundImage: 'url(' + JSON.stringify(image.src) + ')' }}
          aria-hidden="true"
        />}
        <div
          className="absolute inset-y-0 inset-x-[clamp(2.5rem,5vw,4.8rem)] touch-pan-y overflow-hidden max-[680px]:inset-x-0"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => { swipeStart.current = null }}
          onLostPointerCapture={() => { swipeStart.current = null }}
        >
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              className="pointer-events-none absolute inset-0 grid place-items-center"
              key={active}
              initial={reduced ? false : { opacity: 0, scale: vip ? 1.025 : 1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? {} : { opacity: 0 }}
              transition={{ duration: reduced ? 0 : vip ? 0.55 : 0.24 }}
            >
              <div className={'grid size-full place-items-center overflow-hidden ' + (film && !reduced ? 'animate-[album-ken-burns_5.5s_linear_both]' : '') + (!playing ? ' [animation-play-state:paused]' : '')}>
                <Photo src={image.src} alt={image.alt} className="album-viewer-image size-full object-contain select-none [-webkit-user-drag:none] [&.photo-fallback]:h-auto [&.photo-fallback]:w-[min(70%,400px)] [&.photo-fallback]:aspect-[4/3]" eager/>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        {film && petals && !reduced && <Petals/>}
        {count > 1 && <>
          <button className={VIEWER_BUTTON + ' absolute top-1/2 left-[.6rem] z-[4] -translate-y-1/2 bg-[#151311a0] max-[680px]:min-w-10'} type="button" aria-label="Ảnh trước" onClick={() => move(-1)}><ChevronLeft size={24}/></button>
          <button className={VIEWER_BUTTON + ' absolute top-1/2 right-[.6rem] z-[4] -translate-y-1/2 bg-[#151311a0] max-[680px]:min-w-10'} type="button" aria-label="Ảnh tiếp theo" onClick={() => move(1)}><ChevronRight size={24}/></button>
        </>}
      </div>
      <footer className="relative z-[5] grid justify-items-center gap-[.7rem] px-[clamp(.75rem,3vw,2rem)] pt-[.85rem] pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="flex flex-wrap items-baseline justify-center gap-[.65rem] text-center text-[.82rem] wrap-anywhere text-[#d7d1c9]" aria-live="polite">
          <span className="font-semibold text-white tabular-nums">{active + 1} / {count}</span>
          {image.alt && <span>{image.alt}</span>}
        </div>
        {film && <div className="flex items-center gap-[.55rem]">
          <button className={VIEWER_BUTTON} type="button" aria-label={playing ? 'Tạm dừng trình chiếu' : 'Phát trình chiếu'} disabled={count < 2} onClick={() => setPlaying(value => !value)}>
            {playing ? <Pause size={22}/> : <Play size={22}/>}
          </button>
          {!reduced && <button className={VIEWER_BUTTON} type="button" aria-label={petals ? 'Tắt hiệu ứng cánh hoa' : 'Bật hiệu ứng cánh hoa'} aria-pressed={petals} onClick={() => setPetals(value => !value)}>
            <Sparkles size={19}/>
          </button>}
        </div>}
        {count > 1 && <div className="flex w-full max-w-[760px] justify-center-safe gap-[.45rem] overflow-x-auto p-1 [scrollbar-width:thin]" aria-label="Chọn ảnh">
          {images.map((item, index) => (
            <button className="size-[54px] shrink-0 rounded-[.3rem] border border-transparent bg-transparent p-0.5 opacity-70 aria-[current=true]:border-white aria-[current=true]:opacity-100 max-[680px]:size-[46px]" key={index} type="button" aria-label={'Chọn ảnh ' + (index + 1)} aria-current={active === index ? 'true' : undefined} onClick={() => setActive(index)}>
              <Photo src={item.thumbnail || item.src} alt={item.alt} className="size-full rounded-[.2rem] object-cover p-0 [&.photo-fallback>span]:hidden"/>
            </button>
          ))}
        </div>}
      </footer>
    </dialog>
  )
}

export default function GalleryPage({ wedding, embedded = false }: { wedding: Wedding; embedded?: boolean }) {
  const vip = PLAN_FEATURES[wedding.plan].slideshow
  const images = wedding.gallery.slice(0, PLAN_FEATURES[wedding.plan].maxPhotos)
  const [viewer, setViewer] = useState<{ index: number; mode: ViewerMode } | null>(null)
  const reduced = useReducedMotion()
  const [showAll, setShowAll] = useState(false)
  const visibleImages = embedded && !showAll ? images.slice(0, 5) : images
  const Container = embedded ? 'div' : 'main'
  return (
    <Container className={embedded ? 'album-embedded' : 'wedding-content album-page min-h-[70vh]'}>
      <motion.div className={embedded ? "album-controls" : "section-heading pb-[clamp(1.5rem,4vw,2.8rem)]"}
        initial={reduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.55 }}
      >
        {!embedded && <><Images size={24}/><h1>Album ảnh cưới</h1><p>Những khoảnh khắc chúng mình luôn muốn giữ lại.</p></>}
        {vip && images.length > 0 && <button className="button primary mt-[.45rem]" type="button" onClick={() => setViewer({ index: 0, mode: 'film' })}>
          <Play size={17} fill="currentColor"/> Xem trình chiếu
        </button>}
      </motion.div>
      {images.length > 0
        ? <div className="album-grid">
            {visibleImages.map((image, index) => <AlbumTile key={index} image={image} index={index} vip={vip} templateId={wedding.templateId} onSelect={() => setViewer({ index, mode: 'lightbox' })}/>)}
          </div>
        : <p className="text-center text-vowly-muted">Chưa có ảnh.</p>}
      {embedded && images.length > 5 && <div className="album-controls"><button className="button outline-button" type="button" onClick={() => setShowAll(value => !value)}>{showAll ? "Thu gọn album" : "Xem tất cả " + images.length + " ảnh"}</button></div>}
      {viewer && <GalleryViewer
        images={images}
        startIndex={viewer.index}
        mode={viewer.mode}
        vip={vip}
        couple={wedding.groom.name + ' & ' + wedding.bride.name}
        templateId={wedding.templateId}
        onClose={() => setViewer(null)}
      />}
    </Container>
  )
}
