import { useCountdown } from '@/shared/hooks/useCountdown'
export function Countdown({ date }: { date: string }) {
  const time = useCountdown(date)
  if (time.ended) return <p className="mt-5 text-vowly-muted">Ngày chung đôi đã đến!</p>
  return <div className="mx-auto mt-7 grid w-full max-w-[440px] grid-cols-4 divide-x divide-vowly-line" aria-label="Đếm ngược ngày cưới">
    {([[time.days, 'Ngày'], [time.hours, 'Giờ'], [time.minutes, 'Phút'], [time.seconds, 'Giây']] as const).map(([value, label]) =>
      <div className="grid min-w-0 gap-1 px-1 py-2 text-center" key={label}>
        <strong className="font-vowly-serif text-[clamp(1.35rem,5vw,2.4rem)] font-normal text-vowly-accent tabular-nums break-words">{String(value).padStart(2, '0')}</strong>
        <span className="text-xs text-vowly-muted">{label}</span>
      </div>,
    )}
  </div>
}
