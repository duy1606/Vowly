import { Fragment, lazy, Suspense, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, MapPin, ChevronsDown, Pause } from 'lucide-react'
import { useAutoScroll } from '@/shared/hooks/useAutoScroll'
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
const GalleryPage = lazy(() => import('@/features/gallery/GalleryPage'))
const GuestbookPage = lazy(() => import('@/features/guestbook/GuestbookPage'))
const sectionLoading = <p role="status" className="text-center text-sm text-vowly-muted">Đang tải…</p>

type SectionId = 'summary' | 'family' | 'events' | 'story' | 'gallery' | 'gifts' | 'rsvp' | 'wishes' | 'finale'
const orders: Record<TemplateId, SectionId[]> = {
  minimalist: ['summary','family','events','gallery','story','gifts','rsvp','wishes','finale'],
  romantic: ['summary','family','story','events','gallery','rsvp','gifts','wishes','finale'],
  luxury: ['summary','events','gallery','family','story','rsvp','gifts','wishes','finale'],
  heritage: ['family','events','summary','gallery','story','rsvp','gifts','wishes','finale'],
  blue: ['events','summary','family','gallery','story','rsvp','wishes','gifts','finale'],
}
function Section({ children, title, className = '', id }: { children: ReactNode; title?: string; className?: string; id?: string }) {
  return <section id={id} className={'inv-section ' + className}>
    <div className="inv-section-inner">
      {title && <div className="inv-heading"><h2>{title}</h2></div>}
      {children}
    </div>
  </section>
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
export default function InvitationPage({ wedding, guest, context }: { wedding: Wedding; guest: string; context: InteractionContext }) {
  const features = PLAN_FEATURES[wedding.plan]
  const autoScroll = useAutoScroll()
  const sections: Record<SectionId, ReactNode> = {
    summary: <Section className="inv-summary"><h2 className="mb-4">Chúng mình cưới rồi!</h2>{wedding.quote && <blockquote>{wedding.quote}</blockquote>}<Countdown date={wedding.weddingDate}/></Section>,
    family: <Section className="inv-family-section" title={wedding.templateId === 'heritage' ? 'Hai bên gia đình' : 'Cô dâu & chú rể'}>
      <div className="inv-family">{[wedding.groom, wedding.bride].map((member,index) => <article key={index}>
        {member.image && <Photo src={member.image} alt={member.fullName} position={member.imagePosition} className="inv-portrait object-cover"/>}
        <p className="eyebrow text-vowly-accent">{wedding.templateId === 'heritage' ? (index === 0 ? 'NHÀ TRAI' : 'NHÀ GÁI') : (index === 0 ? 'CHÚ RỂ' : 'CÔ DÂU')}</p>
        <h3 className="mt-2 text-[clamp(1.3rem,3.2vw,1.9rem)]">{member.fullName}</h3>
        <div className="mt-3 grid gap-1.5 text-sm leading-relaxed text-vowly-muted">{member.parents.map((parent,i) => <p key={i}>{parent}</p>)}</div>
        {member.bio && <p className="mt-4 text-sm leading-relaxed text-vowly-muted">{member.bio}</p>}
      </article>)}</div>
    </Section>,
    events: <Section className="inv-events-section" id="wedding-events" title="Thời gian & địa điểm"><EventList wedding={wedding}/></Section>,
    story: features.timeline && wedding.story.length > 0 && <Section title="Chuyện tình chúng mình">
      <div className="inv-timeline">{wedding.story.map((item,i) => <article key={i}><span className="font-vowly-serif text-[1.45rem] text-vowly-accent">{item.year}</span><div className="min-w-0"><h3 className="text-[1.25rem]">{item.title}</h3><p className="mt-2 leading-relaxed text-vowly-muted">{item.description}</p></div></article>)}</div>
    </Section>,
    gallery: wedding.gallery.length > 0 && <Section className="inv-gallery-section" title="Những khoảnh khắc">
      <Suspense fallback={sectionLoading}><GalleryPage wedding={wedding} embedded/></Suspense>
    </Section>,
    gifts: wedding.gifts.length > 0 && <Section className="inv-gifts-section" title="Hộp mừng cưới"><GiftSection gifts={wedding.gifts}/></Section>,
    rsvp: wedding.rsvpEnabled && <Section className="inv-rsvp-section" id="wedding-rsvp" title="Hẹn gặp bạn tại lễ cưới"><p className="mx-auto mb-6 max-w-[480px] text-center leading-relaxed text-vowly-muted">Để chúng mình chuẩn bị đón tiếp thật chu đáo, bạn hãy xác nhận tham dự nhé.</p><Suspense fallback={<p role="status" className="text-center text-sm text-vowly-muted">Đang tải xác nhận…</p>}><RsvpPage wedding={wedding} context={context} guest={guest} embedded/></Suspense></Section>,
    wishes: wedding.wishesEnabled && <Section className="inv-wishes-section" title="Gửi lời chúc yêu thương">
      <Suspense fallback={sectionLoading}><GuestbookPage wedding={wedding} context={context} guest={guest} embedded/></Suspense>
    </Section>,
    finale: <Section className="inv-finale"><h2>Cảm ơn bạn!</h2><p className="max-w-[440px] text-vowly-muted leading-relaxed">Sự hiện diện của bạn là món quà ý nghĩa nhất.</p><p className="mt-2 font-vowly-serif text-[1.4rem] italic text-vowly-accent">{wedding.groom.name} &amp; {wedding.bride.name}</p><Link className="mt-5 text-xs text-vowly-muted" to="/">{context.showcase ? 'Thiệp mẫu Vowly' : 'Vowly ♡'}</Link></Section>,
  }
  return <main>
    <WeddingHero wedding={wedding} guest={guest} autoScrolling={autoScroll.running} toggleAutoScroll={autoScroll.toggle}/>
    <div id="invitation-details" className="invitation-body">{orders[wedding.templateId].map(id => sections[id] && <Fragment key={id}>{sections[id]}</Fragment>)}</div>
    {autoScroll.activated && <button className="wedding-auto-scroll" data-auto-scroll-control type="button" aria-pressed={autoScroll.running} onClick={autoScroll.toggle} aria-label={autoScroll.running ? 'Tạm dừng tự cuộn thiệp' : 'Tiếp tục tự cuộn thiệp'}>
      {autoScroll.running ? <Pause size={18}/> : <ChevronsDown size={20}/>}
      <span>{autoScroll.running ? 'Dừng cuộn' : 'Tự cuộn'}</span>
    </button>}
  </main>
}
