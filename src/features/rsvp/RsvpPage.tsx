import { useRef, useState, type FormEvent } from 'react'
import { Check, Download } from 'lucide-react'
import type { Wedding, RsvpInput } from '@/shared/types/wedding'
import { getInteractionMode, sendRsvp, getPreviewRsvpCsv, type InteractionContext } from '@/shared/services/rsvp.service'
import { downloadFile } from '@/shared/utils/share'
import { Field, InteractionNotice, fieldClass } from '@/shared/components/InteractionFields'

export default function RsvpPage({ wedding, context, guest, embedded = false }: { wedding: Wedding; context: InteractionContext; guest: string; embedded?: boolean }) {
  const mode = getInteractionMode(context)
  const unavailable = mode === 'unavailable' || !wedding.rsvpEnabled
  const [name, setName] = useState(guest)
  const [attendance, setAttendance] = useState<RsvpInput['attendance']>('yes')
  const [guests, setGuests] = useState(1)
  const [sending, setSending] = useState(false)
  const [success, setSuccess] = useState(false)
  const [notice, setNotice] = useState('')
  const requestId = useRef<{ payload: string; key: string } | null>(null)
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (unavailable || sending || !name.trim()) return
    const input = { name: name.trim().normalize('NFC'), attendance, guests: attendance === 'yes' ? guests : 0 }
    const payload = JSON.stringify(input)
    if (requestId.current?.payload !== payload) requestId.current = { payload, key: crypto.randomUUID() }
    setSending(true); setNotice('')
    try {
      await sendRsvp(context, input, requestId.current.key)
      setSuccess(true); requestId.current = null
    } catch (error) { setNotice(error instanceof Error ? error.message : 'Không thể gửi xác nhận. Vui lòng thử lại.') }
    finally { setSending(false) }
  }
  const Container = embedded ? 'div' : 'main'
  return <Container className={embedded ? '' : 'wedding-content min-h-[65vh]'}>
    {!embedded && <header className="section-heading"><h1>Xác nhận tham dự</h1><p>Hãy cho {wedding.groom.name} và {wedding.bride.name} biết bạn có thể đến chung vui không nhé.</p></header>}
    <div className="mx-auto max-w-[520px]">
      <InteractionNotice preview={mode === 'preview'} unavailable={unavailable}/>
      {success ? <div className="my-10 grid justify-items-center gap-4 text-center" role="status">
        <Check size={28} className="text-vowly-accent"/>
        <h2 className="text-[1.7rem]">{mode === 'preview' ? 'Đã ghi nhận trong phiên xem mẫu' : 'Cảm ơn bạn đã xác nhận!'}</h2>
        <p className="text-sm text-vowly-muted">{attendance === 'yes' ? 'Hẹn gặp bạn trong ngày cưới.' : 'Cảm ơn bạn đã dành thời gian phản hồi.'}</p>
        {mode === 'preview' && <button className="button outline-button" onClick={() => setSuccess(false)}>Thử xác nhận khác</button>}
      </div> : <form className="mt-6 grid gap-5" onSubmit={submit}>
        <fieldset className="grid min-w-0 gap-5 disabled:opacity-65" disabled={unavailable || sending}>
          <Field label="Tên khách mời"><input className={fieldClass} value={name} readOnly={Boolean(context.guestCode)} onChange={event => setName(event.target.value)} required maxLength={80} autoComplete="name" placeholder="Nhập tên của bạn"/></Field>
          <fieldset className="grid gap-3"><legend className="mb-2 text-sm font-medium">Bạn có thể tham dự không?</legend>
            {([['yes','Mình sẽ tham dự'],['no','Rất tiếc, mình không thể đến']] as const).map(([value,label]) => <label key={value} className="flex cursor-pointer items-center gap-3 border-b border-vowly-line py-3 text-sm"><input name="attendance" type="radio" value={value} checked={attendance === value} onChange={() => setAttendance(value)} className="size-4 accent-vowly-accent"/>{label}</label>)}
          </fieldset>
          {attendance === 'yes' && <Field label="Số người tham dự (bao gồm bạn)"><select className={fieldClass} value={guests} onChange={event => setGuests(Number(event.target.value))}>{[1,2,3,4,5].map(count => <option key={count} value={count}>{count} người</option>)}</select></Field>}
          {mode === 'remote' && <p className="text-xs leading-relaxed text-vowly-muted">Khi gửi, tên và thông tin tham dự của bạn sẽ được chia sẻ với chủ thiệp để chuẩn bị đón tiếp.</p>}
          <button type="submit" className="button primary">{sending ? 'Đang gửi…' : 'Gửi xác nhận'}</button>
        </fieldset>
        {notice && <p role="alert" className="text-sm text-vowly-muted">{notice}</p>}
      </form>}
      {mode === 'preview' && !context.showcase && wedding.plan === 'vip' && !embedded && <div className="mt-8 border-t border-vowly-line pt-5">
        <button className="button outline-button w-full" type="button" onClick={() => downloadFile(getPreviewRsvpCsv(context), 'vowly-xac-nhan-mau.csv', 'text/csv;charset=utf-8')}><Download size={17}/> Xuất CSV xem mẫu</button>
        <p className="mt-2 text-center text-xs text-vowly-muted">Chỉ xuất các xác nhận trong phiên xem mẫu này.</p>
      </div>}
    </div>
  </Container>
}
