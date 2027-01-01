import { useState, type FormEvent } from 'react'
import { Heart, Pause, Play, Send } from 'lucide-react'
import { readWishes, saveWish } from '@/shared/services/wishes.service'
import type { Wedding } from '@/shared/types/wedding'

const fieldClass = 'w-full resize-y rounded-[.45rem] border border-vowly-line bg-vowly-paper p-[.9rem] text-vowly-text'
const labelClass = 'grid gap-[.45rem] text-[.9rem] font-semibold'

export default function GuestbookPage({ wedding, storageKey }: { wedding: Wedding; storageKey: string }) {
  const [wishes, setWishes] = useState(() => readWishes(storageKey))
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [playing, setPlaying] = useState(true)
  const [notice, setNotice] = useState('')
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!name.trim() || !message.trim()) return
    try {
      const wish = { id: crypto.randomUUID(), name: name.trim(), message: message.trim(), createdAt: new Date().toISOString() }
      setWishes(saveWish(storageKey, wish))
      setName(''); setMessage(''); setNotice('Lời chúc đã được lưu trên trình duyệt này!')
    } catch {
      setNotice('Không thể lưu lời chúc. Hãy kiểm tra quyền lưu trữ của trình duyệt.')
    }
  }
  return <main className="wedding-content">
    <header className="section-heading"><Heart size={25}/><h1>Gửi yêu thương</h1><p>Gửi một lời chúc dành cho {wedding.groom.name} và {wedding.bride.name}.</p></header>
    <div className="relative isolate h-[54dvh] min-h-[390px] max-h-[600px] overflow-hidden rounded-[.8rem] bg-cover bg-center" style={{ backgroundImage: 'linear-gradient(0deg, #241c28a8, #241c2833), url(' + JSON.stringify(wedding.cover) + ')' }}>
      <div className="absolute inset-0 grid place-content-center justify-items-center font-vowly-serif text-[clamp(2rem,7vw,4rem)] text-white [text-shadow:0_1px_12px_#0008]"><span className="text-[2rem]">♡</span><p>{wedding.groom.name} & {wedding.bride.name}</p></div>
      {wishes.slice(0, 8).map((wish, index) => <div key={wish.id} className="floating-wish absolute -bottom-36 grid max-w-[49%] gap-[.2rem] rounded-2xl bg-[#fffefaed] px-[.95rem] py-3 text-[.82rem] wrap-anywhere text-[#513e45] shadow-[0_5px_25px_#0002] animate-[float-wish_18s_linear_infinite]" style={{ left: (index % 2 ? 44 : 5) + '%', animationDelay: -(index * 2.9) + 's', animationDuration: (17 + index % 3 * 2) + 's', animationPlayState: playing ? 'running' : 'paused' }}><strong className="text-[.78rem] text-[#8a5363]">{wish.name}</strong><span>{wish.message}</span></div>)}
      <button type="button" className="absolute right-[.8rem] bottom-[.8rem] rounded-full bg-black/45 p-[.7rem] text-white motion-reduce:hidden" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Tạm dừng hiệu ứng' : 'Bật hiệu ứng'}>{playing ? <Pause size={18}/> : <Play size={18}/>}</button>
    </div>
    <form className="mx-auto my-8 grid max-w-[620px] gap-[1.1rem]" onSubmit={submit}>
      <label className={labelClass}>Tên của bạn<input className={fieldClass} required value={name} onChange={e => setName(e.target.value)} maxLength={60} placeholder="Nhập tên"/></label>
      <label className={labelClass}>Lời chúc<textarea className={fieldClass} required value={message} onChange={e => setMessage(e.target.value)} maxLength={240} rows={4} placeholder="Chúc hai bạn..."/></label>
      <button className="button primary justify-self-start" type="submit"><Send size={16}/> Gửi lời chúc</button>
      <p role="status" className="text-[.8rem] leading-[1.6] text-vowly-muted">{notice || 'Lời chúc được lưu trên thiết bị này, không đồng bộ giữa các thiết bị.'}</p>
    </form>
    <section className="mx-auto grid max-w-[620px] gap-[.8rem]"><h2 className="mb-[.4rem] text-[1.7rem]">Sổ lưu niệm ({wishes.length})</h2>{wishes.map(wish => <article className="flex gap-[.7rem] rounded-lg border border-vowly-line p-4 wrap-anywhere" key={wish.id}><Heart className="mt-[.3rem] shrink-0 text-vowly-accent" size={16}/><div className="min-w-0"><strong>{wish.name}</strong><p className="mt-[.35rem] leading-normal text-vowly-muted">{wish.message}</p></div></article>)}</section>
  </main>
}
