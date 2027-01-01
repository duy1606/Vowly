import { Link } from 'react-router-dom'
export function StatusPage({ title, message }: { title: string; message?: string }) {
  return <main className="status-page"><h1>{title}</h1>{message && <p>{message}</p>}<Link className="button" to="/">Về trang mẫu thiệp</Link></main>
}
