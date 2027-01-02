import { useEffect, useRef, useState, type FormEvent } from 'react'
import { BookOpen, ChevronDown } from 'lucide-react'
import { WishLetters, WishReceipt } from './WishLetters'
import { getInteractionMode, listWishes, sendWish, type InteractionContext } from '@/shared/services/wishes.service'
import type { Wedding, Wish } from '@/shared/types/wedding'
import { Field, InteractionNotice, fieldClass } from '@/shared/components/InteractionFields'
import { PLAN_FEATURES } from '@/shared/utils/plans'

export default function GuestbookPage({ wedding, context, guest, embedded = false }: { wedding: Wedding; context: InteractionContext; guest: string; embedded?: boolean }) {
  const mode = getInteractionMode(context)
  const unavailable = mode === 'unavailable' || !wedding.wishesEnabled
  const [wishes, setWishes] = useState<Wish[]>([])
  const [name, setName] = useState(guest)
  const [message, setMessage] = useState('')
  const [playing, setPlaying] = useState(true)
  const [activeIndex, setActiveIndex] = useState(0)
  const [bookOpen, setBookOpen] = useState(false)
  const [receipt, setReceipt] = useState<{ key: string; message: string } | null>(null)
  const book = useRef<HTMLElement>(null)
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
    setSending(true); setNotice(''); setReceipt(null)
    try {
      const result = await sendWish(context, input, requestId.current.key)
      if (result.status === 'published') {
        setWishes(items => [result.wish, ...items.filter(item => item.id !== result.wish.id)].slice(0, 50))
        setActiveIndex(0)
      }
      setReceipt({ key: requestId.current.key, message: input.message })
      setNotice(mode === 'preview' ? 'Đã lưu lời chúc trong phiên này.' : result.status === 'pending' ? 'Lời chúc đã được nhận và đang chờ duyệt.' : 'Cảm ơn bạn đã gửi lời chúc!')
      setMessage(''); requestId.current = null
    } catch { setNotice('Không thể gửi lời chúc. Vui lòng thử lại.') }
    finally { setSending(false) }
  }
  function openBook() {
    setBookOpen(true)
    book.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' })
  }
  const Container = embedded ? 'div' : 'main'
  return <Container className={embedded ? 'guestbook-embedded' : 'wedding-content guestbook-page min-h-[65vh]'}>
    {!embedded && <div className="section-heading"><h1>Gửi yêu thương</h1><p>Để lại lời chúc dành cho {wedding.groom.name} và {wedding.bride.name}.</p></div>}
    {floating && <WishLetters wedding={wedding} wishes={wishes} activeIndex={activeIndex} setActiveIndex={setActiveIndex} playing={playing} onToggle={() => setPlaying(value => !value)} onOpenBook={openBook}/>}
    <div className="guestbook-panel mx-auto my-8 max-w-[620px]"><InteractionNotice preview={mode === 'preview'} unavailable={unavailable}/>
      <form className="wish-form mt-5 grid gap-5" onSubmit={submit}>
        <fieldset disabled={sending || unavailable} className="grid min-w-0 gap-5 disabled:opacity-65">
          <Field label="Tên của bạn"><input className={fieldClass} required value={name} onChange={event => setName(event.target.value)} maxLength={80} placeholder="Nhập tên"/></Field>
          <Field label="Lời chúc"><textarea className={fieldClass + ' resize-y'} required value={message} onChange={event => setMessage(event.target.value)} maxLength={350} rows={4} placeholder="Chúc hai bạn..."/></Field>
          {mode === 'remote' && <p className="text-xs text-vowly-muted">Tên và lời chúc có thể được hiển thị công khai sau khi duyệt.</p>}
          <button className="button primary" type="submit">{sending ? 'Đang gửi…' : 'Gửi lời chúc'}</button>
        </fieldset>
        {receipt ? <WishReceipt key={receipt.key} notice={notice} message={receipt.message}/> : notice && <p role="status" className="text-sm leading-relaxed text-vowly-muted">{notice}</p>}
      </form>
    </div>
    <section className="guestbook-panel wish-book mx-auto max-w-[620px]" ref={book}>
      <button className="wish-book-toggle" type="button" aria-expanded={bookOpen} onClick={() => setBookOpen(value => !value)}>
        <span><BookOpen size={21}/><strong>Sổ lưu niệm</strong></span>
        <span><span className="text-xs text-vowly-muted">{wishes.length} lời chúc</span><ChevronDown size={18} style={{ transform: bookOpen ? 'rotate(180deg)' : 'none' }}/></span>
      </button>
      {bookOpen && <div>
        {loadError && <p className="py-4 text-sm text-vowly-muted">{loadError} <button type="button" className="underline" onClick={() => setRetry(value => value + 1)}>Thử lại</button></p>}
        {!unavailable && !loadError && !wishes.length && <p className="py-4 text-sm text-vowly-muted">Hãy là người đầu tiên gửi lời chúc.</p>}
        {wishes.map(wish => <article className="wish-book-entry" key={wish.id}><p>{wish.message}</p><strong>— {wish.name}</strong></article>)}
      </div>}
    </section>
  </Container>
}
