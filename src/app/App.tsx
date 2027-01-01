import { BrowserRouter, HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { lazy, Suspense, useEffect } from 'react'
import CatalogPage from '@/features/catalog/CatalogPage'
import { StatusPage } from '@/shared/components/StatusPage'

const WeddingRoute = lazy(() => import('@/features/invitation/WeddingRoute'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return null
}
export default function App() {
  // GitHub Pages serves static files only; hash URLs keep invitation deep links refreshable.
  // Local development and Cloudflare hosting retain normal path-based URLs.
  const Router = import.meta.env.MODE === 'pages' ? HashRouter : BrowserRouter
  return <Router><ScrollToTop/><Suspense fallback={<main className="status-page">Đang tải thiệp…</main>}><Routes>
    <Route path="/" element={<CatalogPage/>}/>
    <Route path="/mau-thiep/:templateId/*" element={<WeddingRoute demo/>}/>
    <Route path="/demo/:templateId/*" element={<WeddingRoute demo/>}/>
    <Route path="/w/:slug/*" element={<WeddingRoute/>}/>
    <Route path="*" element={<StatusPage title="Trang không tồn tại"/>}/>
  </Routes></Suspense></Router>
}
