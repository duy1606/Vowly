import { Suspense } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import WeddingLayout from '@/layouts/WeddingLayout'
import { useWedding } from '@/shared/hooks/useWedding'
import { StatusPage } from '@/shared/components/StatusPage'
import { templateIdSchema, type Wedding, type WeddingSection } from '@/shared/types/wedding'
import { templateRegistry } from '@/templates/registry'

export default function WeddingRoute({ demo = false }: { demo?: boolean }) {
  const params = useParams()
  const location = useLocation()
  const plan = new URLSearchParams(location.search).get('plan') === 'standard' ? 'standard' : 'vip'
  const demoTemplate = templateIdSchema.safeParse(params.templateId)
  const slug = demo ? 'minh-linh' : (params.slug ?? '')
  const result = useWedding(slug, demo)
  const segment = params['*']?.replace(/\/$/, '') || 'invitation'
  if (demo && !demoTemplate.success) return <StatusPage title="Không tìm thấy mẫu thiệp"/>
  if (result.status === 'loading') return <main className="status-page"><p>Đang mở thiệp…</p></main>
  if (result.status === 'error') return <StatusPage title="Không thể mở thiệp" message={result.message}/>
  if (!['invitation', 'gallery', 'wishes'].includes(segment)) return <StatusPage title="Không tìm thấy trang"/>
  const loadedWedding: Wedding = demo && demoTemplate.success ? { ...result.wedding, plan, templateId: demoTemplate.data } : result.wedding
  const wedding = { ...loadedWedding, gallery: loadedWedding.gallery.slice(0, loadedWedding.plan === 'vip' ? 50 : 20) }
  const section = segment as WeddingSection
  if (section === 'wishes' && wedding.plan !== 'vip') return <StatusPage title="Trang lời chúc dành cho gói VIP"/>
  const Template = templateRegistry[wedding.templateId]
  const baseUrl = demo ? '/mau-thiep/' + wedding.templateId : '/w/' + wedding.slug
  const search = demo ? '?plan=' + plan : ''
  const key = demo ? 'demo:' + wedding.templateId + ':' + wedding.plan : wedding.slug
  return <WeddingLayout key={key} wedding={wedding} baseUrl={baseUrl} search={search} demo={demo}>
    <Suspense fallback={<main className="status-page">Đang tải mẫu thiệp…</main>}>
      <Template wedding={wedding} section={section} baseUrl={baseUrl} search={search} storageKey={key}/>
    </Suspense>
  </WeddingLayout>
}
