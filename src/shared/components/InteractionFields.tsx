import type { ReactNode } from 'react'

export const fieldClass = 'min-w-0 w-full rounded-sm border border-vowly-line bg-vowly-paper px-3.5 py-3 text-base text-vowly-text outline-offset-2 disabled:opacity-60'
export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="grid min-w-0 gap-2 text-sm font-medium">{label}{children}</label>
}
export function InteractionNotice({ preview, unavailable }: { preview: boolean; unavailable: boolean }) {
  if (preview) return <p className="text-xs leading-relaxed text-vowly-muted">Chỉ lưu trong phiên mở thiệp này, chưa gửi đến chủ thiệp. Vui lòng không nhập dữ liệu thật.</p>
  if (unavailable) return <p role="status" className="text-sm leading-relaxed text-vowly-muted">Chức năng này chưa được kết nối. Vui lòng liên hệ cô dâu hoặc chú rể.</p>
  return null
}
