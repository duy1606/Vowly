import { useState, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, Heart } from 'lucide-react'
import { catalog } from '@/templates/registry'
import CoverArtwork from '@/templates/CoverArtwork'
import { Photo } from '@/shared/components/Photo'
import { PLAN_FEATURES } from '@/shared/utils/plans'
import { SHOWCASE_SLUG } from '@/shared/constants/showcase'
import type { Plan, TemplateId } from '@/shared/types/wedding'

const asset = (name: string) => import.meta.env.BASE_URL + 'demos/images/' + name
const sectionClass = 'scroll-mt-24 border-t border-vowly-line py-[clamp(3.2rem,7vw,6rem)]'
const brand = 'inline-flex items-center gap-1 font-vowly-serif text-[2rem] leading-none tracking-[-.065em]'
const previewUrl = (id: TemplateId, plan: Plan) => '/mau-thiep/' + id + '?plan=' + plan
const common = [
  'Thiệp cưới theo mẫu, cá nhân hóa thông tin',
  'Thông tin hai gia đình, lễ cưới và tiệc cưới',
  'Bản đồ, thêm lịch cưới và đếm ngược',
  'QR mừng cưới khi có thông tin',
  'Đường dẫn thiệp riêng, cố định khi chỉnh sửa',
  'Chia sẻ đường dẫn, xem ảnh toàn màn hình',
]
const comparison: { title: string; standard: string; vip: string; pending?: boolean }[] = [
  { title: 'Album ảnh', standard: '20 ảnh', vip: '50 ảnh' },
  { title: 'Nhạc nền', standard: 'Mặc định', vip: 'Tùy chọn' },
  { title: 'Trình chiếu & hiệu ứng nâng cao', standard: '—', vip: 'Có' },
  { title: 'Timeline chuyện tình yêu', standard: '—', vip: 'Có' },
  { title: 'Link riêng theo tên từng khách', standard: '—', vip: 'Có' },
  { title: 'Sổ lời chúc', standard: 'Cơ bản', vip: 'Hiệu ứng bay', pending: true },
  { title: 'Xác nhận tham dự', standard: 'Có', vip: 'Có', pending: true },
  { title: 'Xuất danh sách tham dự', standard: '—', vip: 'CSV', pending: true },
]
function scrollToSection(event: MouseEvent<HTMLAnchorElement>, id: string) {
  event.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}
function Brand() {
  return <Link to="/" className={brand} aria-label="Vowly – Trang chủ">Vowly<Heart size={16} strokeWidth={1.4} className="self-start text-[#937a56]"/></Link>
}
function configuredContact() {
  try { const url = new URL(import.meta.env.VITE_CONTACT_URL || ''); return url.protocol === 'https:' && !url.username && !url.password ? url.href : undefined } catch { return undefined }
}
export default function CatalogPage() {
  const [plan, setPlan] = useState<Plan>('vip')
  const contactUrl = configuredContact()
  const orderLink = contactUrl || '#ordering'
  const openOrder = contactUrl ? undefined : (event: MouseEvent<HTMLAnchorElement>) => scrollToSection(event, 'ordering')
  return <div className="min-h-screen bg-[#fbf9f4]">
    <header className="sticky top-0 z-20 border-b border-vowly-line bg-[#fbf9f4]/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-[68px] max-w-[1280px] items-center justify-between gap-3 px-[clamp(1rem,4vw,3.5rem)]">
        <Brand/>
        <nav className="flex items-center gap-[clamp(.75rem,3vw,2.4rem)] text-sm max-[600px]:text-xs" aria-label="Điều hướng chính">
          <a className="hover:text-vowly-accent" href="#templates" onClick={event => scrollToSection(event, 'templates')}>Mẫu thiệp</a>
          <a className="hover:text-vowly-accent" href="#pricing" onClick={event => scrollToSection(event, 'pricing')}>Bảng giá</a>
          <a className="max-[840px]:hidden hover:text-vowly-accent" href="#ordering" onClick={event => scrollToSection(event, 'ordering')}>Cách đặt thiệp</a>
        </nav>
        <a className="button primary !px-3.5 max-[680px]:!py-2.5 max-[680px]:text-xs max-[360px]:!px-2.5" href={orderLink} onClick={openOrder}>Đặt thiệp <ArrowUpRight size={15} className="max-[390px]:hidden"/></a>
      </div>
    </header>
    <main className="mx-auto max-w-[1280px] px-[clamp(1rem,4vw,3.5rem)]">
      <section className="grid grid-cols-[1fr_1fr] items-center gap-[clamp(1.8rem,5vw,5rem)] py-[clamp(2.6rem,6vw,5.5rem)] max-[800px]:grid-cols-1">
        <div className="max-w-[590px]">
          <p className="mb-4 text-xs font-medium uppercase tracking-[.1em] text-vowly-accent">Thiệp cưới trực tuyến</p>
          <h1 className="text-[clamp(2.7rem,5.3vw,5.1rem)] leading-[1.16]">Ngày trọng đại,<br/>một lời mời <em className="font-normal text-vowly-accent">thật đẹp.</em></h1>
          <p className="mt-5 max-w-[465px] text-[clamp(1rem,1.5vw,1.1rem)] leading-[1.85] text-vowly-muted">Một tấm thiệp mang dấu ấn của hai bạn. Gửi lời mời, chia sẻ album cưới và lưu giữ những khoảnh khắc yêu thương bằng một đường dẫn.</p>
          <div className="mt-7 flex flex-wrap items-center gap-4"><a className="button primary !px-6 !py-4" href="#templates" onClick={event => scrollToSection(event,'templates')}>Khám phá mẫu thiệp <ArrowUpRight size={18}/></a><a className="text-sm font-medium text-vowly-accent underline underline-offset-4" href="#pricing" onClick={event => scrollToSection(event,'pricing')}>Xem bảng giá</a></div>
          <p className="mt-4 text-sm text-vowly-muted">Từ {PLAN_FEATURES.standard.price} / thiệp</p>
          <Link className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-vowly-accent underline underline-offset-4" to={'/w/' + SHOWCASE_SLUG}>Mở thiệp Minh &amp; Linh hoàn chỉnh <ArrowRight size={15}/></Link>
        </div>
        <div className="relative isolate min-w-0 pb-3 pl-3"><div aria-hidden="true" className="absolute inset-0 top-4 right-4 -z-10 rounded-t-[45%] border border-[#b9ad92]"/><Photo src={asset('cover.webp')} alt="Cặp đôi trong khu vườn hoa" eager className="aspect-[1/1.05] w-full rounded-t-[45%] object-[68%_center] max-[800px]:aspect-[5/4]"/></div>
      </section>
      <section className={sectionClass} id="templates">
        <div className="mb-8 flex items-end justify-between gap-5 max-[680px]:flex-col max-[680px]:items-start">
          <div><h2>Bộ sưu tập thiệp cưới</h2><p className="mt-3 max-w-[530px] leading-relaxed text-vowly-muted">Năm phong cách, từ thanh lịch tối giản đến truyền thống Việt Nam. Chọn mẫu phù hợp với câu chuyện của hai bạn.</p></div>
          <div className="flex shrink-0 items-center gap-1 rounded-full border border-vowly-line p-1" role="group" aria-label="Chọn gói thiệp">
            {(['standard','vip'] as const).map(item => <button type="button" aria-pressed={plan===item} key={item} className={'min-w-[92px] rounded-full px-4 py-2.5 text-sm font-medium transition '+(plan===item?'bg-vowly-accent text-vowly-on-accent':'text-vowly-muted')} onClick={()=>setPlan(item)}>{item==='standard'?'Standard':'VIP'}</button>)}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-x-[clamp(1rem,3vw,2rem)] gap-y-9 max-[760px]:grid-cols-2 max-[460px]:gap-x-3 max-[460px]:gap-y-7">
          {catalog.map(item => <article key={item.id} className="group min-w-0">
            <Link className="relative flex aspect-[4/5.25] items-center justify-center overflow-hidden p-[10%]" to={previewUrl(item.id,plan)} style={{ background: item.color }} aria-label={'Xem mẫu '+item.title}>
              <div className="h-full w-full transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"><CoverArtwork template={item.id} image={asset(item.cover)} groom="Minh" bride="Linh" date="20 · 05 · 2028" compact/></div>
            </Link>
            <h3 className="mt-3 text-[clamp(1.1rem,2.5vw,1.65rem)]">{item.title}</h3><p className="mt-1 text-[.82rem] leading-relaxed text-vowly-muted">{item.description}</p>
            <Link className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-vowly-accent" to={previewUrl(item.id,plan)}>Xem mẫu <ArrowRight size={15}/></Link>
          </article>)}
        </div>
      </section>
      <section className={sectionClass} id="pricing">
        <div className="mx-auto mb-8 max-w-[650px] text-center"><h2>Chọn gói thiệp phù hợp</h2><p className="mt-3 leading-relaxed text-vowly-muted">Mỗi gói đều sử dụng được cả năm mẫu thiệp.</p></div>
        <div className="mx-auto max-w-[880px]">
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            {(['standard','vip'] as const).map(item=><article className={'grid gap-3 p-[clamp(1rem,3vw,2rem)] '+(item==='vip'?'border border-[#bdc8b3] bg-[#edf0e8]':'border border-vowly-line bg-[#fffdf8]')} key={item}><h3>{item==='vip'?'VIP':'Standard'}</h3><div><strong className="block font-vowly-serif text-[clamp(1.45rem,4vw,2.65rem)] leading-tight font-normal text-vowly-accent">{PLAN_FEATURES[item].price}</strong><span className="text-xs text-vowly-muted">/ thiệp</span></div><Link className={'button !px-2.5 text-center max-[460px]:text-xs '+(item==='vip'?'primary':'outline-button')} to={previewUrl(item==='vip'?'romantic':'minimalist',item)}>Xem mẫu {item==='vip'?'VIP':'Standard'}</Link></article>)}
          </div>
          <div className="mt-7"><h3 className="mb-4 text-[1.25rem]">Có trong cả hai gói</h3><ul className="grid gap-3 sm:grid-cols-2">{common.map(item=><li className="flex items-start gap-2 text-sm leading-relaxed" key={item}><Check size={16} className="mt-0.5 shrink-0 text-vowly-accent"/>{item}</li>)}</ul></div>
          <div className="mt-8 overflow-hidden border-y border-vowly-line">
            <table className="w-full table-fixed text-left text-[.84rem]"><colgroup><col className="w-[50%]"/><col className="w-[25%]"/><col className="w-[25%]"/></colgroup><thead className="bg-[#f1eee5]"><tr><th className="p-3 font-medium">Tính năng</th><th className="p-3 font-medium text-center">Standard</th><th className="p-3 font-medium text-center">VIP</th></tr></thead><tbody>{comparison.map(row=><tr className="border-t border-vowly-line" key={row.title}><th scope="row" className="p-3 font-normal">{row.title}{row.pending&&<span className="ml-1 align-super text-[.65rem]">*</span>}</th><td className="p-2 text-center break-words">{row.standard}</td><td className="p-2 text-center font-medium text-vowly-accent break-words">{row.vip}</td></tr>)}</tbody></table>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-vowly-muted">* Lời chúc, xác nhận tham dự và xuất CSV hiện có thể trải nghiệm trên mẫu thiệp. Đồng bộ dữ liệu khách thật sẽ được mở khi kết nối dịch vụ lưu trữ.</p>
        </div>
      </section>
      <section className={sectionClass} id="ordering">
        <div className="grid grid-cols-[.9fr_1.1fr] items-center gap-[clamp(2rem,6vw,5rem)] max-[760px]:grid-cols-1">
          <Photo src={asset('gallery-01.webp')} alt="Khoảnh khắc cô dâu chú rể bên nhau" className="aspect-[5/4] w-full object-[48%_center]"/>
          <div><h2>Đặt thiệp trong 3 bước</h2><ol className="mt-6 grid gap-5">{[
            ['Chọn mẫu và gói thiệp','Tìm mẫu thiệp yêu thích và chọn Standard hoặc VIP.'],
            ['Gửi thông tin và ảnh cưới','Chuẩn bị tên hai bạn, ngày giờ, địa điểm, ảnh cưới và thông tin mừng cưới nếu có.'],
            ['Nhận và chia sẻ thiệp','Duyệt nội dung, nhận link thiệp chính thức và link dành riêng cho từng khách nếu chọn VIP.'],
          ].map(([title,description],i)=><li key={title} className="flex items-start gap-4 border-b border-vowly-line pb-4"><span className="font-vowly-serif text-[1.7rem] leading-none text-vowly-accent">{i+1}.</span><div><h3 className="font-sans text-[1rem] font-medium">{title}</h3><p className="mt-1 text-sm leading-relaxed text-vowly-muted">{description}</p></div></li>)}</ol>
          {contactUrl ? <a className="button primary mt-6" href={contactUrl}>Liên hệ đặt thiệp <ArrowUpRight size={17}/></a> : <><p className="mt-5 text-sm text-vowly-muted">Kênh liên hệ đặt thiệp đang được chuẩn bị.</p><a className="button primary mt-4" href="#templates" onClick={event=>scrollToSection(event,'templates')}>Chọn mẫu thiệp <ArrowRight size={16}/></a></>}
          </div>
        </div>
      </section>
    </main>
    <footer className="border-t border-vowly-line bg-[#f3f0e7]"><div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-5 px-[clamp(1rem,4vw,3.5rem)] py-7"><Brand/><nav className="flex flex-wrap gap-5 text-sm text-vowly-muted" aria-label="Điều hướng cuối trang"><a href="#templates" onClick={event=>scrollToSection(event,'templates')}>Mẫu thiệp</a><a href="#pricing" onClick={event=>scrollToSection(event,'pricing')}>Bảng giá</a>{contactUrl&&<a href={contactUrl}>Liên hệ</a>}</nav><p className="text-xs text-vowly-muted">© {new Date().getFullYear()} Vowly</p></div></footer>
  </div>
}
