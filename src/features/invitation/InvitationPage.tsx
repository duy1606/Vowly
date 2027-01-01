import { Heart, MapPin, CalendarDays, Images, ArrowRight, Gift } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Countdown } from '@/shared/components/Countdown'
import { Photo } from '@/shared/components/Photo'
import { formatEvent } from '@/shared/utils/date'
import type { Wedding } from '@/shared/types/wedding'
import WeddingHero from './WeddingHero'

const weddingSection = 'mt-6 border-t border-vowly-line py-[2.7rem]'
const eventText = 'flex items-center justify-center gap-[.35rem] leading-[1.55] text-vowly-muted'
const twoColumns = 'grid grid-cols-2 gap-[1.3rem]'

export default function InvitationPage({ wedding, galleryUrl, wishesUrl }: { wedding: Wedding; galleryUrl: string; wishesUrl: string }) {
  const vip = wedding.plan === 'vip'

  return <main>
    <WeddingHero wedding={wedding}/>
    <div className="wedding-content">
      <section className="section-heading"><Heart size={24}/><h2>Chúng mình cưới rồi!</h2><p>{wedding.quote}</p><Countdown date={wedding.weddingDate}/></section>
      <section className={twoColumns + ' max-[680px]:gap-[.3rem]'}>
        {[wedding.groom, wedding.bride].map((member, index) => <article className="grid content-start gap-[.42rem] p-[1.1rem] text-center max-[680px]:p-2 max-[680px]:text-[.8rem]" key={index}>
          {member.image && <Photo src={member.image} alt={member.fullName} className="mx-auto mb-[.9rem] aspect-[4/5] w-full max-w-[260px] rounded-[48%_48%_.3rem_.3rem]"/>}
          <p className="eyebrow text-vowly-accent">{index === 0 ? 'CHÚ RỂ' : 'CÔ DÂU'}</p>
          <h3 className="max-[680px]:text-xl">{member.fullName}</h3>
          {member.parents.map(parent => <p className="text-vowly-muted" key={parent}>{parent}</p>)}
          {member.bio && <p className="mt-[.4rem] leading-normal text-vowly-muted">{member.bio}</p>}
        </article>)}
      </section>
      <section className={weddingSection}>
        <header className="section-heading"><CalendarDays size={23}/><h2>Thời gian &amp; địa điểm</h2><p>Hẹn gặp bạn trong ngày đặc biệt của chúng mình.</p></header>
        <div className={twoColumns + ' max-[680px]:grid-cols-1'}>
          {wedding.events.map((event,i) => <article className="grid justify-items-center gap-[.7rem] rounded-lg border border-vowly-line p-6 text-center" key={i}>
            <span className="eyebrow text-vowly-accent">{event.name}</span><h3>{event.venue}</h3>
            <p className={eventText}>{formatEvent(event.date)}</p><p className={eventText}><MapPin className="shrink-0" size={15}/>{event.address}</p>
            {event.mapUrl && /^https?:/.test(event.mapUrl) && <a className="button outline-button" href={event.mapUrl} target="_blank" rel="noreferrer">Xem bản đồ <ArrowRight size={16}/></a>}
          </article>)}
        </div>
      </section>
      {vip && wedding.story.length > 0 && <section className={weddingSection}>
        <header className="section-heading"><Heart size={24}/><h2>Chuyện tình chúng mình</h2></header>
        <div className="mx-auto max-w-[590px]">{wedding.story.map((item,i) => <article className="grid grid-cols-[70px_1fr] gap-4 border-b border-vowly-line py-4" key={i}><span className="font-vowly-serif text-[1.4rem] text-vowly-accent">{item.year}</span><div><h3>{item.title}</h3><p className="mt-[.4rem] leading-[1.6] text-vowly-muted">{item.description}</p></div></article>)}</div>
      </section>}
      <section className={weddingSection}>
        <header className="section-heading"><Images size={23}/><h2>Những khoảnh khắc</h2></header>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(0,1fr))] gap-[.55rem]">
          {wedding.gallery.slice(0, 3).map((image,i) => <Photo className="aspect-[3/4] w-full rounded-[.35rem]" key={i} src={image.src} alt={image.alt}/>)}
        </div>
        <div className="mt-6 flex justify-center"><Link className="button outline-button" to={galleryUrl}>Xem album <ArrowRight size={16}/></Link></div>
      </section>
      {wedding.gifts.length > 0 && <section className={weddingSection}>
        <header className="section-heading"><Gift size={22}/><h2>Hộp mừng cưới</h2></header>
        <div className={twoColumns + ' max-[480px]:grid-cols-1'}>
          {wedding.gifts.map(gift => <article className="grid justify-items-center gap-4 border border-vowly-line p-4 text-center" key={gift.person}><Photo className="aspect-square w-full max-w-[180px] object-contain" src={gift.qrImage} alt={'QR mừng cưới ' + gift.person}/><p>{gift.person}</p></article>)}
        </div>
      </section>}
      {vip && <section className="grid justify-items-center gap-[.9rem] border border-vowly-line px-[1.2rem] py-8 text-center"><Heart size={26}/><h2>Gửi lời chúc yêu thương</h2><p className="leading-[1.65] text-vowly-muted">Để lại đôi lời và nhìn những lời chúc bay lên trong không gian kỷ niệm.</p><Link to={wishesUrl} className="button primary">Gửi lời chúc <ArrowRight size={16}/></Link></section>}
      <footer className="grid justify-items-center gap-[.9rem] px-4 pt-12 pb-4 text-center"><h2>Cảm ơn bạn!</h2><p className="leading-[1.65] text-vowly-muted">Sự hiện diện của bạn là món quà ý nghĩa nhất.</p><Link className="mt-[1.7rem] text-[.85rem] text-vowly-accent" to="/">Vowly ♡</Link></footer>
    </div>
  </main>
}
