import { useState } from 'react'
import { Copy } from 'lucide-react'
import { Photo } from '@/shared/components/Photo'
import { copyText } from '@/shared/utils/share'
import type { Wedding } from '@/shared/types/wedding'

export default function GiftSection({ gifts }: { gifts: Wedding['gifts'] }) {
  const [notice, setNotice] = useState('')
  async function copyAccount(account: string) {
    try { await copyText(account); setNotice('Đã sao chép số tài khoản.') }
    catch { setNotice('Không thể sao chép tự động. Bạn có thể chọn và sao chép số tài khoản.') }
  }
  return <>
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,230px),1fr))] gap-8 text-center">
      {gifts.map((gift,index) => <article key={gift.person + index} className="grid min-w-0 content-start justify-items-center gap-3">
        <h3 className="text-vowly-accent">{gift.person}</h3>
        {gift.qrImage && <Photo src={gift.qrImage} alt={'QR mừng cưới ' + gift.person} className="aspect-square w-full max-w-[180px] bg-white object-contain p-2"/>}
        {gift.bank && <p className="text-sm text-vowly-muted">{gift.bank}</p>}
        {gift.accountName && <p className="text-sm font-medium">{gift.accountName}</p>}
        {gift.accountNumber && <><p className="select-all text-[1rem] tabular-nums wrap-anywhere">{gift.accountNumber}</p><button type="button" className="button outline-button" onClick={() => void copyAccount(gift.accountNumber!)}><Copy size={15}/> Sao chép số tài khoản</button></>}
      </article>)}
    </div>
    <p role="status" className="mt-3 text-center text-sm text-vowly-muted">{notice}</p>
  </>
}
