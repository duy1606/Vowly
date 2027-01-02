import { useId, useState, type CSSProperties } from 'react'
import { Copy, ChevronDown } from 'lucide-react'
import { Photo } from '@/shared/components/Photo'
import { copyText } from '@/shared/utils/share'
import type { Wedding } from '@/shared/types/wedding'
import './GiftSection.css'

const confetti = Array.from({ length: 20 }, (_, index) => {
  const angle = (index * 137.5 + 18) * Math.PI / 180
  const distance = 58 + (index % 5) * 13
  return {
    x: Math.round(Math.cos(angle) * distance),
    y: Math.round(Math.sin(angle) * distance - 36),
    rotation: (index % 2 === 0 ? 1 : -1) * (80 + index * 27),
    delay: (index % 4) * 30,
    symbol: index % 5 === 0 ? '♥' : index % 4 === 0 ? '✦' : '',
  }
})

function GiftBox({ opened }: { opened: boolean }) {
  return <span className="gift-scene" aria-hidden="true" data-open={opened}>
    <span className="gift-halo"/>
    <span className="gift-shadow"/>
    <span className="gift-box-body"><span className="gift-ribbon-vertical"/></span>
    <span className="gift-lid">
      <span className="gift-bow"><span/><span/><i/></span>
      <span className="gift-lid-ribbon"/>
    </span>
    {opened && <span className="gift-confetti">{confetti.map((piece,index) =>
      <span key={index} className={'gift-confetti-piece gift-confetti-piece--' + index % 4 + (piece.symbol ? ' gift-confetti-symbol' : '')}
        style={{ '--dx': piece.x + 'px', '--dy': piece.y + 'px', '--rotation': piece.rotation + 'deg', '--delay': piece.delay + 'ms' } as CSSProperties}>{piece.symbol}</span>
    )}</span>}
  </span>
}

export default function GiftSection({ gifts }: { gifts: Wedding['gifts'] }) {
  const [opened, setOpened] = useState(false)
  const [notice, setNotice] = useState('')
  const panelId = useId()
  async function copyAccount(account: string) {
    try { await copyText(account); setNotice('Đã sao chép số tài khoản.') }
    catch { setNotice('Không thể sao chép tự động. Bạn có thể chọn và sao chép số tài khoản.') }
  }

  return <div className="gift-section">
    <button type="button" className="gift-trigger" aria-expanded={opened} aria-controls={panelId}
      onClick={() => { setOpened(value => !value); setNotice('') }}>
      <GiftBox opened={opened}/>
      <span className="gift-trigger-label">{opened ? 'Đóng hộp quà' : 'Chạm để mở hộp quà'}
        <ChevronDown size={16} strokeWidth={1.75} className={opened ? 'gift-arrow gift-arrow--open' : 'gift-arrow'}/>
      </span>
    </button>
    <div id={panelId} hidden={!opened} className="gift-reveal">
      {opened && <>
        <div className="gift-accounts">
          {gifts.map((gift,index) => <article key={gift.person + index} className="gift-account">
            <h3 className="text-vowly-accent">{gift.person}</h3>
            {gift.qrImage && <Photo src={gift.qrImage} alt={'QR mừng cưới ' + gift.person} className="gift-qr" eager/>}
            {gift.bank && <p className="text-sm text-vowly-muted">{gift.bank}</p>}
            {gift.accountName && <p className="text-sm font-medium">{gift.accountName}</p>}
            {gift.accountNumber && <><p className="select-all text-[1rem] tabular-nums wrap-anywhere">{gift.accountNumber}</p><button type="button" className="button outline-button" onClick={() => void copyAccount(gift.accountNumber!)}><Copy size={15}/> Sao chép số tài khoản</button></>}
          </article>)}
        </div>
        {notice && <p role="status" className="mt-3 text-center text-sm text-vowly-muted">{notice}</p>}
      </>}
    </div>
  </div>
}
