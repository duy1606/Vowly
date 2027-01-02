import { Fragment, lazy, Suspense, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react'
import { Countdown } from '@/shared/components/Countdown'
import { Photo } from '@/shared/components/Photo'
import { formatEvent } from '@/shared/utils/date'
import { addToCalendar } from '@/shared/utils/calendar'
import { PLAN_FEATURES } from '@/shared/utils/plans'
import type { Wedding, TemplateId } from '@/shared/types/wedding'
import WeddingHero from './WeddingHero'
import GiftSection from './GiftSection'
import type { InteractionContext } from '@/shared/services/interaction.service'
const RsvpPage = lazy(() => import('@/features/rsvp/RsvpPage'))

type SectionId = 'summary' | 'family' | 'events' | 'story' | 'gallery' | 'gifts' | 'rsvp' | 'wishes' | 'finale'
const orders: Record<TemplateId, SectionId[]> = {
  minimalist: ['summary','family','events','gallery','story','gifts','rsvp','wishes','finale'],
  romantic: ['summary','family','story','events','gallery','rsvp','gifts','wishes','finale'],
  luxury: ['summary','events','gallery','family','story','rsvp','gifts','wishes','finale'],
  heritage: ['family','events','summary','gallery','story','rsvp','gifts','wishes','finale'],
  blue: ['events','summary','family','gallery','story','rsvp','wishes','gifts','finale'],
}
function Section({ children, title, className = '', id }: { children: ReactNode; title?: string; className?: string; id?: string }) {
  const reduced = useReducedMotion()
  return <motion.section id={id} className={'inv-section ' + className} initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .08 }} transition={{ duration: .5 }}>
    {title && <header className="inv-heading"><h2>{title}</h2></header>}
    {children}
  </motion.section>
}
function EventList({ wedding }: { wedding: Wedding }) {
  return <div className="inv-event-grid">{wedding.events.map((event,index) => {
    const maps = event.mapUrl && /^https?:\/\//i.test(event.mapUrl)
      ? event.mapUrl : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(event.venue + ', ' + event.address)
    return <article key={event.name + index} className="inv-event">
      <p className="eyebrow text-vowly-accent">{event.name}</p>
      <h3 className="mt-2 text-[clamp(1.4rem,3vw,2rem)]">{event.venue}</h3>
      <p className="mt-3 leading-relaxed font-medium">{formatEvent(event.date)}</p>
      <p className="mt-2 leading-relaxed text-vowly-muted">{event.address}</p>
      <div className="inv-actions mt-5">
        <a className="button outline-button !px-3 !py-2.5" href={maps} target="_blank" rel="noopener noreferrer"><MapPin size={15}/> Bản đồ</a>
        <button className="button outline-button !px-3 !py-2.5" type="button" onClick={() => addToCalendar(wedding, event, index)}><CalendarDays size={15}/> Thêm vào lịch</button>
      </div>
    </article>
  })}</div>
}
export default function InvitationPage({ wedding, galleryUrl, wishesUrl, guest, context }: { wedding: Wedding; galleryUrl: string; wishesUrl: string; guest: string; context: InteractionContext }) {
  const features = PLAN_FEATURES[wedding.plan]
  const sections: Record<SectionId, ReactNode> = {
    summary: <Section className="inv-summary"><h2 className="mb-4">Chúng mình cưới rồi!</h2>{wedding.quote && <blockquote>{wedding.quote}</blockquote>}<Countdown date={wedding.weddingDate}/></Section>,
    family: <Section title={wedding.templateId === 'heritage' ? 'Hai bên gia đình' : 'Cô dâu & chú rể'}>
      <div className="inv-family">{[wedding.groom, wedding.bride].map((member,index) => <article key={index}>
        {member.image && <Photo src={member.image} alt={member.fullName} position={member.imagePosition} className="inv-portrait object-cover"/>}
        <p className="eyebrow text-vowly-accent">{wedding.templateId === 'heritage' ? (index === 0 ? 'NHÀ TRAI' : 'NHÀ GÁI') : (index === 0 ? 'CHÚ RỂ' : 'CÔ DÂU')}</p>
        <h3 className="mt-2 text-[clamp(1.3rem,3.2vw,1.9rem)]">{member.fullName}</h3>
        <div className="mt-3 grid gap-1.5 text-sm leading-relaxed text-vowly-muted">{member.parents.map((parent,i) => <p key={i}>{parent}</p>)}</div>
        {member.bio && <p className="mt-4 text-sm leading-relaxed text-vowly-muted">{member.bio}</p>}
      </article>)}</div>
    </Section>,
    events: <Section id="wedding-events" title="Thời gian & địa điểm"><EventList wedding={wedding}/></Section>,
    story: features.timeline && wedding.story.length > 0 && <Section title="Chuyện tình chúng mình">
      <div className="inv-timeline">{wedding.story.map((item,i) => <article key={i}><span className="font-vowly-serif text-[1.45rem] text-vowly-accent">{item.year}</span><div className="min-w-0"><h3 className="text-[1.25rem]">{item.title}</h3><p className="mt-2 leading-relaxed text-vowly-muted">{item.description}</p></div></article>)}</div>
    </Section>,
    gallery: wedding.gallery.length > 0 && <Section title="Những khoảnh khắc">
      <div className="inv-memories">{wedding.gallery.slice(0,4).map((image,i) => <div key={i} className="min-w-0"><Photo src={image.thumbnail || image.src} alt={image.alt} position={image.position}/></div>)}</div>
      <div className="mt-7 flex justify-center"><Link className="button outline-button" to={galleryUrl}>Xem album <ArrowRight size={16}/></Link></div>
    </Section>,
    gifts: wedding.gifts.length > 0 && <Section title="Hộp mừng cưới"><GiftSection gifts={wedding.gifts}/></Section>,
    rsvp: wedding.rsvpEnabled && <Section id="wedding-rsvp" title="Hẹn gặp bạn tại lễ cưới"><p className="mx-auto mb-6 max-w-[480px] text-center leading-relaxed text-vowly-muted">Để chúng mình chuẩn bị đón tiếp thật chu đáo, bạn hãy xác nhận tham dự nhé.</p><Suspense fallback={<p role="status" className="text-center text-sm text-vowly-muted">Đang tải xác nhận…</p>}><RsvpPage wedding={wedding} context={context} guest={guest} embedded/></Suspense></Section>,
    wishes: wedding.wishesEnabled && <Section title="Gửi lời chúc yêu thương"><div className="grid justify-items-center gap-5 text-center"><p className="max-w-[480px] leading-relaxed text-vowly-muted">{features.floatingWishes ? 'Để lại đôi lời và nhìn những lời chúc bay trong không gian kỷ niệm.' : 'Để lại đôi lời dành cho cô dâu và chú rể.'}</p><Link to={wishesUrl} className="button outline-button">Gửi lời chúc <ArrowRight size={16}/></Link></div></Section>,
    finale: <Section className="inv-finale"><h2>Cảm ơn bạn!</h2><p className="max-w-[440px] text-vowly-muted leading-relaxed">Sự hiện diện của bạn là món quà ý nghĩa nhất.</p><p className="mt-2 font-vowly-serif text-[1.4rem] italic text-vowly-accent">{wedding.groom.name} &amp; {wedding.bride.name}</p><Link className="mt-5 text-xs text-vowly-muted" to="/">Vowly ♡</Link></Section>,
  }
  return <main>
    <WeddingHero wedding={wedding} guest={guest}/>
    <div className="invitation-quick-actions">
      <button className="button outline-button" type="button" onClick={() => document.getElementById('wedding-events')?.scrollIntoView({ behavior: 'instant' })}><MapPin size={16}/> Lịch & địa điểm</button>
      {wedding.rsvpEnabled && <button className="button primary" type="button" onClick={() => document.getElementById('wedding-rsvp')?.scrollIntoView({ behavior: 'instant' })}>Xác nhận tham dự <ArrowRight size={16}/></button>}
    </div>
    <div className="invitation-body">{orders[wedding.templateId].map(id => sections[id] && <Fragment key={id}>{sections[id]}</Fragment>)}</div>
  </main>
}
