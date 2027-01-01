import { useState, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Heart, Images, Mail, Music2, Sparkles } from 'lucide-react'
import { catalog } from '@/templates/registry'
import type { Plan } from '@/shared/types/wedding'
import { Photo } from '@/shared/components/Photo'

const cover = import.meta.env.BASE_URL + 'demos/images/cover.webp'
const brand = 'mr-auto whitespace-nowrap font-vowly-serif text-[2rem] tracking-[-.07em]'
const catalogSection = 'border-t border-vowly-line py-12'
const priceCard = 'flex flex-col gap-4 rounded-[.9rem] border border-vowly-line bg-[#fffdf9] p-6'
const priceLine = 'flex items-center gap-[.6rem] text-vowly-muted'
function scrollToSection(event: MouseEvent<HTMLAnchorElement>, id: string) {
  // Do not replace a HashRouter route with a section anchor on GitHub Pages.
  event.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}

export default function CatalogPage() {
  const [plan, setPlan] = useState<Plan>('vip')
  return (
    <div className="mx-auto max-w-[1250px] px-[clamp(1rem,4vw,3.5rem)]">
      <header className="flex h-20 items-center gap-[1.8rem] border-b border-vowly-line text-[.9rem] max-[680px]:h-[65px] max-[680px]:gap-4">
        <Link to="/" className={brand}>Vowly<span className="ml-[.15em] text-[#88745b]">♡</span></Link>
        <a href="#templates" onClick={event => scrollToSection(event, 'templates')}>Mẫu thiệp</a>
        <a href="#pricing" onClick={event => scrollToSection(event, 'pricing')}>Bảng giá</a>
      </header>
      <main>
        <section className="grid grid-cols-2 items-center gap-[clamp(1rem,5vw,5rem)] py-[3.8rem] pb-[4.2rem] max-[680px]:grid-cols-1 max-[680px]:py-[2.3rem]">
          <div>
            <h1 className="text-[clamp(2.6rem,6vw,5.3rem)] leading-[1.06] tracking-[-.045em]">Ngày trọng đại,<br/>một lời mời <em className="font-normal text-vowly-accent">thật đẹp.</em></h1>
            <p className="mt-[1.4rem] mb-[1.8rem] max-w-[440px] leading-[1.8] text-vowly-muted">Thiệp cưới trực tuyến dành riêng cho câu chuyện tình yêu của bạn. Chia sẻ niềm vui đến mọi người chỉ bằng một đường dẫn.</p>
            <a className="button primary" href="#templates" onClick={event => scrollToSection(event, 'templates')}>Khám phá mẫu thiệp <ArrowUpRight size={18}/></a>
          </div>
          <div className="min-w-0">
            <Photo src={cover} alt="Cô dâu chú rể trong một khu vườn" eager className="aspect-[4/5] w-full rounded-[47%_47%_1rem_1rem] object-center max-[680px]:aspect-[4/3] max-[680px]:rounded-[48%_48%_.5rem_.5rem]"/>
          </div>
        </section>
        <section className={catalogSection} id="templates">
          <div className="mb-[1.65rem] flex items-end justify-between gap-4 max-[680px]:flex-col max-[680px]:items-start">
            <div><h2>Chọn phong cách của bạn</h2><p className="mt-[.55rem] text-vowly-muted">Trải nghiệm trực tiếp thiệp cưới và album.</p></div>
            <div className="flex shrink-0 self-center rounded-full border border-vowly-line p-[.3rem] max-[680px]:self-start" aria-label="Chọn gói demo">
              {(['standard','vip'] as const).map(item => <button type="button" aria-pressed={plan===item} key={item} className={'rounded-full px-[.85rem] py-[.55rem] text-[.85rem] ' + (plan===item?'bg-vowly-accent text-vowly-on-accent':'')} onClick={() => setPlan(item)}>{item === 'standard' ? 'Standard' : 'VIP'}</button>)}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-5 max-[680px]:grid-cols-2 max-[680px]:gap-[.9rem]">
            {catalog.map(item => (
              <article key={item.id}>
                <Link className="flex aspect-[4/5] flex-col items-center justify-center overflow-hidden rounded-[.8rem] p-[1.2rem] max-[680px]:p-[.6rem]" to={'/demo/' + item.id + '?plan=' + plan} style={{ background: item.color }}>
                  <Photo src={cover} alt={'Demo mẫu ' + item.title} className={'aspect-[3/4] w-4/5 object-cover ' + (item.id === 'romantic' ? 'rounded-[.3rem] border-[5px] border-[#fff7f4]' : item.id === 'luxury' ? 'rounded-none border border-[#bca16c]' : 'rounded-[48%_48%_.2rem_.2rem]')}/>
                  <div className={'pt-[.7rem] font-vowly-serif text-[clamp(1.4rem,3vw,2rem)] ' + (item.id === 'luxury' ? 'text-[#e4c998]' : '')}>Minh <i>&</i> Linh</div>
                </Link>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <div><h3 className="max-[680px]:text-[1.2rem]">{item.title}</h3><p className="mt-[.3rem] text-[.85rem] text-vowly-muted max-[680px]:text-xs">{item.description}</p></div>
                  <Link className="shrink-0 rounded-full border border-vowly-line p-[.65rem] max-[680px]:p-[.4rem]" to={'/demo/' + item.id + '?plan=' + plan} aria-label={'Xem demo ' + item.title}><ArrowUpRight size={22}/></Link>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className={catalogSection + ' text-center'} id="pricing">
          <h2>Chọn gói thiệp phù hợp</h2>
          <div className="mx-auto mt-8 grid max-w-[780px] grid-cols-2 gap-4 text-left max-[680px]:grid-cols-1">
            <article className={priceCard}>
              <h3>Standard</h3><strong className="font-vowly-serif text-[2.4rem] text-vowly-accent">49.000đ</strong>
              <p className={priceLine}><Mail size={18}/> Thiệp cưới trực tuyến</p>
              <p className={priceLine}><Images size={18}/> Album tối đa 20 ảnh</p>
              <p className={priceLine}><Music2 size={18}/> Nhạc nền mặc định</p>
              <Link className="button outline-button mt-auto" to="/demo/minimalist?plan=standard">Trải nghiệm Standard</Link>
            </article>
            <article className={priceCard}>
              <h3>VIP</h3><strong className="font-vowly-serif text-[2.4rem] text-vowly-accent">99.000đ</strong>
              <p className={priceLine}><Images size={18}/> Album tối đa 50 ảnh</p>
              <p className={priceLine}><Sparkles size={18}/> Hiệu ứng nâng cao</p>
              <p className={priceLine}><Heart size={18}/> Lời chúc bay và sổ lưu niệm</p>
              <Link className="button primary mt-auto" to="/demo/romantic?plan=vip">Trải nghiệm VIP</Link>
            </article>
          </div>
        </section>
      </main>
      <footer className="flex items-center gap-4 border-t border-vowly-line py-[1.6rem] text-[.85rem] text-vowly-muted max-[680px]:flex-wrap">
        <Link to="/" className={brand}>Vowly<span className="ml-[.15em] text-[#88745b]">♡</span></Link><p>Thiệp cưới trực tuyến · Bản demo</p>
      </footer>
    </div>
  )
}
