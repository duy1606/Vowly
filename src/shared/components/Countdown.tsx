import { useCountdown } from '@/shared/hooks/useCountdown'

export function Countdown({ date }: { date: string }) {
  const time = useCountdown(date)
  if (time.ended) return <p className="text-vowly-muted">Ngày chung đôi đã đến!</p>
  return <div className="mx-auto my-4 grid w-full max-w-[430px] grid-cols-4 gap-[.6rem]" aria-label="Đếm ngược ngày cưới">
    {([[time.days, 'Ngày'], [time.hours, 'Giờ'], [time.minutes, 'Phút'], [time.seconds, 'Giây']] as const).map(([value, label]) =>
      <div className="grid gap-[.2rem] rounded-[.4rem] border border-vowly-line px-1 py-3" key={label}>
        <strong className="font-vowly-serif text-[clamp(1.6rem,4vw,2.45rem)] font-normal text-vowly-accent tabular-nums">{String(value).padStart(2, '0')}</strong>
        <span className="text-[.73rem] text-vowly-muted">{label}</span>
      </div>,
    )}
  </div>
}
