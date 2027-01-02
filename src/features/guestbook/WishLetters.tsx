import { useEffect, useRef, type Dispatch, type SetStateAction, type CSSProperties } from 'react'
import { BookOpen, Heart, Pause, Play, Quote } from 'lucide-react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { Photo } from '@/shared/components/Photo'
import type { Wedding, Wish } from '@/shared/types/wedding'
import './WishLetters.css'

const petals = Array.from({ length: 9 }, (_, i) => ({
  left: 8 + (i * 31) % 86,
  delay: -(i * 1.7),
  size: 6 + (i % 3) * 3,
  duration: 10 + i % 3 * 2,
}))

type SceneProps = {
  wedding: Wedding
  wishes: Wish[]
  activeIndex: number
  setActiveIndex: Dispatch<SetStateAction<number>>
  playing: boolean
  onToggle: () => void
  onOpenBook: () => void
}

export function WishLetters({ wedding, wishes, activeIndex, setActiveIndex, playing, onToggle, onOpenBook }: SceneProps) {
  const sceneRef = useRef<HTMLDivElement>(null)
  const inView = useInView(sceneRef, { amount: .18 })
  const reduced = useReducedMotion()
  const active = wishes.length ? wishes[activeIndex % wishes.length] : undefined
  const moving = playing && inView && !reduced

  useEffect(() => {
    if (!moving || wishes.length < 2) return
    const timer = window.setInterval(() => setActiveIndex(index => (index + 1) % wishes.length), 4800)
    return () => window.clearInterval(timer)
  }, [moving, wishes.length, setActiveIndex])

  return <div className="wish-visual" ref={sceneRef}>
    <Photo src={wedding.cover} alt="" className="wish-cover" position={wedding.coverPosition}/>
    <div className="wish-visual-shade" aria-hidden="true"/>
    {!reduced && <div className="wish-petals" aria-hidden="true">{petals.map((petal,index) =>
      <span key={index} className="wish-petal" style={{
        left: petal.left + '%',
        width: petal.size + 'px',
        height: petal.size * 1.35 + 'px',
        animationDelay: petal.delay + 's',
        animationDuration: petal.duration + 's',
        animationPlayState: moving ? 'running' : 'paused',
      }} />
    )}</div>}
    <div className="wish-letter-dock" aria-hidden="true">
      <AnimatePresence mode="sync" initial={false}>
        {active && <motion.div key={active.id} className="wish-letter"
          initial={reduced ? false : { opacity: 0, y: 65, rotate: -3, scale: .97 }}
          animate={{ opacity: 1, y: 0, rotate: activeIndex % 2 ? 1.2 : -1.2, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -75, rotate: 3, scale: .95 }}
          transition={{ duration: reduced ? 0 : .85, ease: [.22,1,.36,1] }}>
          <span className="wish-letter-mark"><Heart size={15} fill="currentColor" strokeWidth={1.5}/></span>
          <blockquote>{active.message}</blockquote>
          <span className="wish-letter-signature">— {active.name}</span>
        </motion.div>}
      </AnimatePresence>
      {!active && <div className="wish-letter wish-letter--empty"><Heart size={16} strokeWidth={1.5}/><p>Gửi đôi lời yêu thương đến {wedding.groom.name} &amp; {wedding.bride.name}</p></div>}
    </div>
    <div className="wish-scene-controls">
      <button type="button" onClick={onOpenBook} className="wish-scene-book"><BookOpen size={17}/> Sổ lưu niệm</button>
      {!reduced && <button type="button" className="wish-scene-pause" onClick={onToggle} aria-pressed={!playing} aria-label={playing ? 'Tạm dừng hiệu ứng' : 'Bật hiệu ứng'}>{playing ? <Pause size={18}/> : <Play size={18}/>}</button>}
    </div>
  </div>
}

const burst = Array.from({ length: 8 }, (_, i) => ({
  x: Math.round(Math.cos((i * 45 + 15) * Math.PI / 180) * (45 + i % 3 * 15)),
  y: Math.round(Math.sin((i * 45 + 15) * Math.PI / 180) * 45 - 35),
}))

export function WishReceipt({ message, notice }: { message: string; notice: string }) {
  return <div className="wish-receipt" role="status">
    <div className="wish-envelope" aria-hidden="true">
      <div className="wish-envelope-back"/>
      <div className="wish-envelope-paper"><Heart size={20} fill="currentColor" strokeWidth={1.3}/><span/><span/></div>
      <div className="wish-envelope-pocket"/>
      <div className="wish-envelope-flap"/>
      {burst.map((item,index)=><span key={index} className="wish-heart-burst" style={{ '--wish-dx': item.x + 'px', '--wish-dy': item.y + 'px', '--wish-delay': (index % 3) * 45 + 'ms' } as CSSProperties}>♥</span>)}
    </div>
    <p className="wish-receipt-notice">{notice}</p>
    <p className="wish-receipt-message"><Quote size={15} aria-hidden="true"/>{message}</p>
  </div>
}
