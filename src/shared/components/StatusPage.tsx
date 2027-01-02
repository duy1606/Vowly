import { Link } from 'react-router-dom'
export function StatusPage({ title, message, backTo = '/', backLabel = 'Về trang mẫu thiệp' }: { title: string; message?: string; backTo?: string; backLabel?: string }) {
  return <main className="status-page"><h1>{title}</h1>{message && <p>{message}</p>}<Link className="button" to={backTo}>{backLabel}</Link></main>
}
