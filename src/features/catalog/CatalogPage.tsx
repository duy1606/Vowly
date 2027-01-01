import { useState, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Heart, Images, Link2, Sparkles } from 'lucide-react'
import { catalog } from '@/templates/registry'
import type { Plan, TemplateId } from '@/shared/types/wedding'
import { Photo } from '@/shared/components/Photo'

const cover = import.meta.env.BASE_URL + 'demos/images/cover.webp'
const gallery = import.meta.env.BASE_URL + 'demos/images/gallery-01.webp'
const sectionClass = 'scroll-mt-24 border-t border-vowly-line py-[clamp(3.5rem,7vw,6.5rem)]'
const brand = 'inline-flex items-center gap-1 font-vowly-serif text-[2rem] leading-none tracking-[-.065em]'
const previewUrl = (id: TemplateId, plan: Plan) => '/mau-thiep/' + id + '?plan=' + plan
const packageFeatures = [
  'Thiệp cưới cá nhân hóa theo mẫu đã chọn',
  'Thông tin lễ cưới và bản đồ chỉ đường',
  'Album ảnh, nhạc nền và hộp mừng cưới',
  'Chia sẻ thiệp qua đường dẫn',
]
const vipFeatures = ['Album tối đa 50 ảnh', 'Trình chiếu ảnh với hiệu ứng chuyển cảnh', 'Dòng thời gian câu chuyện tình yêu', 'Sổ lưu niệm và hiệu ứng lời chúc bay']
function scrollToSection(event: MouseEvent<HTMLAnchorElement>, id: string) {
  event.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}

function Brand() {
  return <Link to="/" className={brand} aria-label="Vowly – Trang chủ">Vowly<Heart size={16} strokeWidth={1.4} className="self-start text-[#937a56]"/></Link>
}

function TemplateArtwork({ id }: { id: TemplateId }) {
  if (id === 'heritage') return <div className="flex h-full w-full flex-col overflow-hidden bg-[#922d38] p-[5%] text-center text-[#f5d8ae] shadow-xl">
    <div className="flex h-full flex-col items-center border border-[#e1b77b]/80 px-[7%] py-[7%]">
      <span className="text-[.58rem] tracking-[.08em]">LỄ THÀNH HÔN</span>
      <span className="mt-[4%] h-px w-1/3 bg-[#e1b77b]/70" aria-hidden="true"/>
      <p className="mt-[7%] font-vowly-serif text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.15]">Minh <i>&amp;</i> Linh</p>
      <Photo src={gallery} alt="Thiệp Hỷ Duyên với ảnh cưới trong khung vàng" className="mt-[7%] min-h-0 w-full flex-1 border border-[#e1b77b] object-[51%_center] p-0.5"/>
      <span className="mt-[6%] text-[.58rem] tracking-[.1em]">20 · 05 · 2028</span>
    </div>
  </div>
  if (id === 'blue') return <div className="flex h-full w-full flex-col overflow-hidden bg-[#f4f7fa] p-[6%] text-[#415f81] shadow-xl">
    <div className="flex items-center justify-between border-b border-[#a8bed1] pb-[5%] text-[.52rem] tracking-[.08em]"><span>OUR WEDDING</span><span>20.05.28</span></div>
    <Photo src={gallery} alt="Mẫu Something Blue theo phong cách tạp chí" className="mt-[5%] h-[47%] w-full object-[43%_center]"/>
    <div className="mt-auto border-l border-[#a8bed1] pl-[6%]">
      <p className="font-vowly-serif text-[clamp(1.7rem,3.4vw,2.65rem)] leading-[1.08]">Minh<br/><i>&amp; Linh</i></p>
      <span className="mt-2 block text-[.52rem] uppercase tracking-[.08em]">Trân trọng kính mời</span>
    </div>
  </div>
  if (id === 'luxury') return <div className="flex h-full w-full flex-col justify-between border border-[#b89b60]/70 bg-[#25231f] p-[7%] text-center text-[#e8d1a1] shadow-xl">
    <span className="text-[.52rem] tracking-[.23em]">THE WEDDING OF</span>
    <Photo src={cover} alt="Mẫu Golden Hour với ảnh cưới trong vườn" className="mx-auto mt-[7%] h-[53%] w-full border border-[#b89b60]/50 object-[68%_center] p-[3px]"/>
    <p className="mt-auto font-vowly-serif text-[clamp(1.4rem,3vw,2.4rem)] leading-none">Minh <i>&amp;</i> Linh</p>
    <p className="mt-[5%] text-[.57rem] tracking-[.19em]">20 · 05 · 2028</p>
  </div>
  if (id === 'romantic') return <div className="relative flex h-full w-full flex-col items-center overflow-hidden bg-[#fff7f5] p-[7%] text-center text-[#945e6c] shadow-xl">
    <span className="relative z-[1] text-[.55rem] uppercase tracking-[.23em]">Our Wedding</span>
    <p className="relative z-[1] mt-[4%] font-vowly-serif text-[clamp(1.5rem,3vw,2.2rem)] leading-none">Minh <i>&amp;</i> Linh</p>
    <Photo src={gallery} alt="Mẫu Rose Garden với ảnh cặp đôi" className="mt-[7%] min-h-0 w-full flex-1 rounded-t-[48%] object-[52%_center]"/>
    <span className="mt-[5%] text-[.57rem] tracking-[.08em]">20 THÁNG 05, 2028</span>
  </div>
  return <div className="flex h-full w-full flex-col items-center bg-[#fffdf7] p-[7%] text-center text-[#4d5744] shadow-xl">
    <Photo src={cover} alt="Mẫu The Minimal với ảnh cưới thanh lịch" className="h-[61%] w-full rounded-t-[48%] object-[69%_center]"/>
    <span className="mt-[7%] text-[.52rem] tracking-[.075em]">TRÂN TRỌNG KÍNH MỜI</span>
    <p className="mt-[3%] font-vowly-serif text-[clamp(1.5rem,3vw,2.2rem)] leading-none">Minh <i>&amp;</i> Linh</p>
    <span className="mt-auto text-[.57rem] tracking-[.19em]">20 · 05 · 2028</span>
  </div>
}

export default function CatalogPage() {
  const [plan, setPlan] = useState<Plan>('vip')
  const contact = import.meta.env.VITE_CONTACT_URL?.trim()
  const contactUrl = contact?.startsWith('https://') ? contact : undefined
  return (
    <div className="min-h-screen bg-[#fbf9f4]">
      <header className="sticky top-0 z-20 border-b border-vowly-line bg-[#fbf9f4]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between gap-5 px-[clamp(1rem,4vw,3.5rem)] max-[600px]:h-[64px] max-[600px]:gap-3">
          <Brand/>
          <nav className="flex items-center gap-[clamp(1rem,3vw,2.4rem)] text-sm max-[600px]:gap-4 max-[600px]:text-[.82rem]" aria-label="Điều hướng chính">
            <a className="transition hover:text-vowly-accent" href="#templates" onClick={event => scrollToSection(event, 'templates')}>Mẫu thiệp</a>
            <a className="transition hover:text-vowly-accent" href="#pricing" onClick={event => scrollToSection(event, 'pricing')}>Bảng giá</a>
            <a className="max-[670px]:hidden transition hover:text-vowly-accent" href="#ordering" onClick={event => scrollToSection(event, 'ordering')}>Cách đặt thiệp</a>
          </nav>
          <a className="button primary max-[670px]:hidden" href={contactUrl ?? '#templates'} onClick={contactUrl ? undefined : event => scrollToSection(event, 'templates')}>{contactUrl ? 'Liên hệ đặt thiệp' : 'Chọn mẫu thiệp'} <ArrowUpRight size={16}/></a>
        </div>
      </header>
      <main className="mx-auto max-w-[1280px] px-[clamp(1rem,4vw,3.5rem)]">
        <section className="grid grid-cols-[1fr_1.05fr] items-center gap-[clamp(2rem,5vw,5.5rem)] py-[clamp(2.8rem,6vw,6rem)] max-[800px]:grid-cols-1 max-[800px]:gap-9">
          <div className="max-w-[590px]">
            <div className="mb-6 flex items-center gap-3 text-[.72rem] font-semibold uppercase tracking-[.075em] text-vowly-accent"><span className="h-px w-8 bg-vowly-accent"/>Thiệp cưới trực tuyến</div>
            <h1 className="text-[clamp(2.5rem,5.1vw,5rem)] leading-[1.17]">Ngày trọng đại,<br/>một lời mời <em className="font-normal text-vowly-accent">thật đẹp.</em></h1>
            <p className="mt-6 max-w-[440px] text-[clamp(1rem,1.5vw,1.12rem)] leading-[1.85] text-vowly-muted">Kể câu chuyện tình yêu theo cách của riêng bạn. Gửi lời mời đầy yêu thương đến gia đình và bạn bè, chỉ với một đường dẫn.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a className="button primary !px-6 !py-4" href="#templates" onClick={event => scrollToSection(event, 'templates')}>Khám phá mẫu thiệp <ArrowUpRight size={19}/></a>
              <a className="inline-flex items-center gap-2 border-b border-vowly-line pb-1 text-sm font-medium text-vowly-accent" href="#pricing" onClick={event => scrollToSection(event, 'pricing')}>Xem bảng giá <ArrowDown size={15}/></a>
            </div>
          </div>
          <div className="relative isolate min-w-0 pb-5 pl-4 max-[800px]:pl-2">
            <div aria-hidden="true" className="absolute inset-0 top-5 right-5 -z-10 rounded-t-[46%] border border-[#b9ad92]"/>
            <Photo src={cover} alt="Cô dâu chú rể trong khu vườn hoa trắng" eager className="aspect-[1/1.02] w-full rounded-t-[46%] object-[69%_center] max-[800px]:aspect-[5/4] max-[800px]:rounded-t-[42%]"/>
            <div className="absolute right-0 bottom-0 grid gap-1 border border-[#e4dbc9] bg-[#fffdf8] px-5 py-4 shadow-[0_8px_32px_#382b1617] text-center">
              <span className="font-vowly-serif text-[1.45rem] italic text-vowly-accent">Minh &amp; Linh</span>
              <span className="text-[.62rem] tracking-[.19em] text-vowly-muted">20 · 05 · 2028</span>
            </div>
          </div>
        </section>

        <section className={sectionClass} id="templates">
          <div className="mb-8 flex items-end justify-between gap-5 max-[680px]:flex-col max-[680px]:items-start">
            <div>
              <h2>Thiệp cưới mang dấu ấn riêng</h2>
              <p className="mt-3 max-w-[500px] leading-relaxed text-vowly-muted">Chọn thiết kế phù hợp với phong cách của hai bạn và mở thiệp để khám phá từng chi tiết.</p>
            </div>
            <div className="flex shrink-0 items-center gap-1 rounded-full border border-vowly-line p-1" role="group" aria-label="Chọn gói thiệp">
              {(['standard','vip'] as const).map(item => <button type="button" aria-pressed={plan === item} key={item} className={'min-w-[94px] rounded-full px-4 py-2.5 text-sm font-medium transition ' + (plan === item ? 'bg-vowly-accent text-vowly-on-accent' : 'text-vowly-muted hover:text-vowly-text')} onClick={() => setPlan(item)}>{item === 'standard' ? 'Standard' : 'VIP'}</button>)}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-x-[clamp(1rem,3vw,2rem)] gap-y-10 max-[760px]:grid-cols-2 max-[430px]:grid-cols-1">
            {catalog.map(item => (
              <article key={item.id} className="group">
                <Link className="relative flex aspect-[4/4.8] items-center justify-center overflow-hidden p-[12%]" to={previewUrl(item.id, plan)} style={{ background: item.color }} aria-label={'Xem mẫu ' + item.title}>
                  <div className="h-full w-[84%] transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"><TemplateArtwork id={item.id}/></div>
                  <span aria-hidden="true" className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full bg-[#fffdf5] text-[#444a3d] shadow-sm transition group-hover:bg-[#516247] group-hover:text-white"><ArrowUpRight size={22}/></span>
                </Link>
                <div className="mt-5 flex items-start justify-between gap-3">
                  <div><h3 className="text-[1.65rem]">{item.title}</h3><p className="mt-1.5 text-sm leading-relaxed text-vowly-muted">{item.description}</p></div>
                </div>
                <Link className="mt-4 inline-flex items-center gap-2 border-b border-vowly-line pb-1.5 text-sm font-medium text-vowly-accent" to={previewUrl(item.id, plan)}>Xem mẫu thiệp <ArrowRight size={16}/></Link>
              </article>
            ))}
          </div>
        </section>

        <section className={sectionClass} id="pricing">
          <div className="mx-auto mb-10 max-w-[680px] text-center"><h2>Chọn gói thiệp phù hợp</h2><p className="mt-3 leading-relaxed text-vowly-muted">Từ một lời mời tinh tế đến không gian lưu giữ những khoảnh khắc đáng nhớ.</p></div>
          <div className="mx-auto grid max-w-[940px] grid-cols-2 gap-5 max-[680px]:grid-cols-1">
            <article className="flex flex-col border border-vowly-line bg-[#fffdf8] p-[clamp(1.5rem,3vw,2.4rem)]">
              <div className="flex items-center justify-between gap-4"><h3 className="text-[1.9rem]">Standard</h3><Heart size={23} strokeWidth={1.3} className="text-vowly-accent"/></div>
              <p className="mt-2 text-sm text-vowly-muted">Thanh lịch và đầy đủ cho ngày cưới.</p>
              <div className="mt-6 flex items-baseline gap-2"><strong className="font-vowly-serif text-[3rem] leading-none font-normal text-vowly-accent">49.000đ</strong><span className="text-sm text-vowly-muted">/ thiệp</span></div>
              <ul className="my-7 grid gap-3 border-t border-vowly-line pt-6 text-sm leading-relaxed text-vowly-text">
                {packageFeatures.map(item => <li className="flex items-start gap-3" key={item}><Check size={17} className="mt-0.5 shrink-0 text-vowly-accent"/>{item}</li>)}
                <li className="flex items-start gap-3"><Check size={17} className="mt-0.5 shrink-0 text-vowly-accent"/>Album tối đa 20 ảnh</li>
              </ul>
              <Link className="button outline-button mt-auto" to={previewUrl('minimalist', 'standard')}>Xem mẫu Standard <ArrowUpRight size={17}/></Link>
            </article>
            <article className="flex flex-col border border-[#c1c9b7] bg-[#edf0e8] p-[clamp(1.5rem,3vw,2.4rem)]">
              <div className="flex items-center justify-between gap-4"><h3 className="text-[1.9rem]">VIP</h3><Sparkles size={23} strokeWidth={1.3} className="text-vowly-accent"/></div>
              <p className="mt-2 text-sm text-vowly-muted">Thêm cảm xúc, thêm những kỷ niệm.</p>
              <div className="mt-6 flex items-baseline gap-2"><strong className="font-vowly-serif text-[3rem] leading-none font-normal text-vowly-accent">99.000đ</strong><span className="text-sm text-vowly-muted">/ thiệp</span></div>
              <ul className="my-7 grid gap-3 border-t border-[#c1c9b7] pt-6 text-sm leading-relaxed text-vowly-text">
                {['Tất cả tính năng của Standard', ...vipFeatures].map(item => <li className="flex items-start gap-3" key={item}><Check size={17} className="mt-0.5 shrink-0 text-vowly-accent"/>{item}</li>)}
              </ul>
              <Link className="button primary mt-auto" to={previewUrl('romantic', 'vip')}>Xem mẫu VIP <ArrowUpRight size={17}/></Link>
            </article>
          </div>
        </section>

        <section className={sectionClass} id="ordering">
          <div className="grid grid-cols-[.9fr_1.1fr] items-center gap-[clamp(2rem,6vw,6rem)] max-[760px]:grid-cols-1">
            <Photo src={gallery} alt="Cô dâu chú rể cười hạnh phúc bên nhau" className="aspect-[5/4] w-full object-[48%_center]"/>
            <div>
              <h2>Chỉ cần chuẩn bị câu chuyện của hai bạn</h2>
              <div className="mt-6 grid gap-5">
                {[
                  { icon: Heart, title: 'Chọn thiết kế và gói thiệp', description: 'Tìm mẫu thiệp bạn yêu thích và chọn Standard hoặc VIP.' },
                  { icon: Images, title: 'Gửi thông tin và ảnh cưới', description: 'Chuẩn bị tên cô dâu chú rể, ngày giờ, địa điểm, ảnh cưới và thông tin mừng cưới nếu có.' },
                  { icon: Link2, title: 'Nhận đường dẫn thiệp cưới', description: 'Kiểm tra nội dung thiệp trước khi chia sẻ đường dẫn đến khách mời.' },
                ].map(({ icon: Icon, title, description }) => <div key={title} className="flex items-start gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-full border border-vowly-line text-vowly-accent"><Icon size={19} strokeWidth={1.5}/></span><div><h3 className="font-sans text-[1rem] font-semibold">{title}</h3><p className="mt-1 text-sm leading-relaxed text-vowly-muted">{description}</p></div></div>)}
              </div>
              <a className="button primary mt-7" href={contactUrl ?? '#templates'} onClick={contactUrl ? undefined : event => scrollToSection(event, 'templates')}>{contactUrl ? 'Liên hệ đặt thiệp' : 'Tìm mẫu thiệp của bạn'} <ArrowUpRight size={17}/></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-vowly-line bg-[#f3f0e7]">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-6 px-[clamp(1rem,4vw,3.5rem)] py-7">
          <div><Brand/><p className="mt-2 text-sm text-vowly-muted">Lưu giữ yêu thương, gửi trao hạnh phúc.</p></div>
          <nav className="flex flex-wrap gap-5 text-sm text-vowly-muted" aria-label="Điều hướng cuối trang">
            <a href="#templates" onClick={event => scrollToSection(event, 'templates')}>Mẫu thiệp</a>
            <a href="#pricing" onClick={event => scrollToSection(event, 'pricing')}>Bảng giá</a>
            {contactUrl && <a href={contactUrl}>Liên hệ</a>}
          </nav>
          <p className="text-xs text-vowly-muted">© {new Date().getFullYear()} Vowly</p>
        </div>
      </footer>
    </div>
  )
}
