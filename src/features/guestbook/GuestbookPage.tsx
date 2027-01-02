import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Pause, Play } from 'lucide-react'
import { getInteractionMode, listWishes, sendWish, type InteractionContext } from '@/shared/services/wishes.service'
import type { Wedding, Wish } from '@/shared/types/wedding'
import { Field, InteractionNotice, fieldClass } from '@/shared/components/InteractionFields'
import { Photo } from '@/shared/components/Photo'
import { PLAN_FEATURES } from '@/shared/utils/plans'

export default function GuestbookPage({ wedding, context, guest, embedded = false }: { wedding: Wedding; context: InteractionContext; guest: string; embedded?: boolean }) {
  const mode = getInteractionMode(context)
  const unavailable = mode === 'unavailable' || !wedding.wishesEnabled
  const [wishes, setWishes] = useState<Wish[]>([])
  const [name, setName] = useState(guest)
  const [message, setMessage] = useState('')
  const [playing, setPlaying] = useState(true)
  const [notice, setNotice] = useState('')
  const [sending, setSending] = useState(false)
  const [loadError, setLoadError] = useState('')
  const [retry, setRetry] = useState(0)
  const requestId = useRef<{ payload: string; key: string } | null>(null)
  const { slug, previewKey } = context
  const floating = PLAN_FEATURES[wedding.plan].floatingWishes
  useEffect(() => {
    if (unavailable) return
    const controller = new AbortController()
    listWishes({ slug, previewKey }, controller.signal).then(items => {
      if (!controller.signal.aborted) {
        setWishes(current => [...items, ...current.filter(wish => !items.some(item => item.id === wish.id))].slice(0, 50))
        setLoadError('')
      }
    }).catch(() => { if (!controller.signal.aborted) setLoadError('Chưa thể tải lời chúc. Vui lòng thử lại.') })
    return () => controller.abort()
  }, [slug, previewKey, unavailable, retry])
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (unavailable || sending || !name.trim() || !message.trim()) return
    const input = { name: name.trim().normalize('NFC'), message: message.trim().normalize('NFC') }
    const payload = JSON.stringify(input)
    if (requestId.current?.payload !== payload) requestId.current = { payload, key: crypto.randomUUID() }
    setSending(true); setNotice('')
    try {
      const result = await sendWish(context, input, requestId.current.key)
      if (result.status === 'published') setWishes(items => [result.wish, ...items.filter(item => item.id !== result.wish.id)].slice(0, 50))
      setNotice(mode === 'preview' ? 'Lời chúc đã xuất hiện trong phiên xem mẫu.' : result.status === 'pending' ? 'Lời chúc đã được nhận và đang chờ duyệt.' : 'Cảm ơn bạn đã gửi lời chúc!')
      setMessage(''); requestId.current = null
    } catch { setNotice('Không thể gửi lời chúc. Vui lòng thử lại.') }
    finally { setSending(false) }
  }
  const Container = embedded ? 'div' : 'main'
  return <Container className={embedded ? 'guestbook-embedded' : 'wedding-content min-h-[65vh]'}>
    {!embedded && <div className="section-heading"><h1>Gửi yêu thương</h1><p>Để lại lời chúc dành cho {wedding.groom.name} và {wedding.bride.name}.</p></div>}
    {floating && <div className="guestbook-visual relative isolate overflow-hidden bg-vowly-accent/10 text-white">
      <Photo src={wedding.cover} alt="" className="absolute inset-0 size-full" position={wedding.coverPosition}/>
      <div className="absolute inset-0 bg-black/40"/>
      <div className="absolute inset-0 grid place-content-center px-5 text-center font-vowly-serif text-[clamp(1.8rem,7vw,4rem)] wrap-anywhere [text-shadow:0_1px_12px_#0008]"><p>{wedding.groom.name} &amp; {wedding.bride.name}</p></div>
      {wishes.slice(0, 6).map((wish, index) => <div key={wish.id} aria-hidden="true" className="floating-wish absolute -bottom-36 grid max-w-[47%] gap-1 rounded-xl bg-[#fffefaef] px-3 py-2.5 text-[.8rem] wrap-anywhere text-[#513e45] shadow-sm animate-[float-wish_18s_linear_infinite]" style={{ left: (index % 2 ? 47 : 4) + '%', animationDelay: -(index * 3.2) + 's', animationDuration: (17 + index % 3 * 2) + 's', animationPlayState: playing ? 'running' : 'paused' }}><strong className="text-[#8a5363]">{wish.name}</strong><span>{wish.message}</span></div>)}
      <button type="button" className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full bg-black/60 text-white motion-reduce:hidden" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Tạm dừng hiệu ứng' : 'Bật hiệu ứng'}>{playing ? <Pause size={18}/> : <Play size={18}/>}</button>
    </div>}
    <div className="guestbook-panel mx-auto my-8 max-w-[620px]"><InteractionNotice preview={mode === 'preview'} unavailable={unavailable}/>
      <form className="mt-5 grid gap-5" onSubmit={submit}>
        <fieldset disabled={sending || unavailable} className="grid min-w-0 gap-5 disabled:opacity-65">
          <Field label="Tên của bạn"><input className={fieldClass} required value={name} onChange={event => setName(event.target.value)} maxLength={80} placeholder="Nhập tên"/></Field>
          <Field label="Lời chúc"><textarea className={fieldClass + ' resize-y'} required value={message} onChange={event => setMessage(event.target.value)} maxLength={350} rows={4} placeholder="Chúc hai bạn..."/></Field>
          {mode === 'remote' && <p className="text-xs text-vowly-muted">Tên và lời chúc có thể được hiển thị công khai sau khi duyệt.</p>}
          <button className="button primary" type="submit">{sending ? 'Đang gửi…' : 'Gửi lời chúc'}</button>
        </fieldset>
        {notice && <p role="status" className="text-sm leading-relaxed text-vowly-muted">{notice}</p>}
      </form>
    </div>
    <section className="guestbook-panel mx-auto grid max-w-[620px] gap-3"><h2 className="text-[1.7rem]">Sổ lưu niệm</h2>
      {loadError && <p className="text-sm text-vowly-muted">{loadError} <button type="button" className="underline" onClick={() => setRetry(value => value + 1)}>Thử lại</button></p>}
      {!unavailable && !loadError && !wishes.length && <p className="text-sm text-vowly-muted">Hãy là người đầu tiên gửi lời chúc.</p>}
      {wishes.map(wish => <article className="border-b border-vowly-line py-4 wrap-anywhere" key={wish.id}><strong className="text-sm text-vowly-accent">{wish.name}</strong><p className="mt-2 leading-relaxed text-vowly-muted">{wish.message}</p></article>)}
    </section>
  </Container>
}
