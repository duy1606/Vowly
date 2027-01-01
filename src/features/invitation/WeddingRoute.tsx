import { Suspense } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import WeddingLayout from '@/layouts/WeddingLayout'
import { useWedding } from '@/shared/hooks/useWedding'
import { StatusPage } from '@/shared/components/StatusPage'
import { templateIdSchema, type Wedding, type WeddingSection } from '@/shared/types/wedding'
import { catalog, templateRegistry } from '@/templates/registry'
import { PLAN_FEATURES, defaultMusic } from '@/shared/utils/plans'
import { invitationUrl } from '@/shared/utils/share'
import WeddingMetadata from './WeddingMetadata'

export default function WeddingRoute({ demo = false }: { demo?: boolean }) {
  const params = useParams()
  const location = useLocation()
  const query = new URLSearchParams(location.search)
  const plan = query.get('plan') === 'standard' ? 'standard' : 'vip'
  const sampleTemplate = templateIdSchema.safeParse(params.templateId)
  const slug = demo ? 'minh-linh' : (params.slug ?? '')
  const result = useWedding(slug, demo)
  const segment = params['*']?.replace(/\/$/, '') || 'invitation'
  if (demo && !sampleTemplate.success) return <StatusPage title="Không tìm thấy mẫu thiệp"/>
  if (result.status === 'loading') return <main className="status-page"><p>Đang mở thiệp…</p></main>
  if (result.status === 'error') return <StatusPage title="Không thể mở thiệp" message={result.message}/>
  if (!['invitation', 'gallery', 'wishes', 'rsvp'].includes(segment)) return <StatusPage title="Không tìm thấy trang"/>
  const sample = demo && sampleTemplate.success ? catalog.find(item => item.id === sampleTemplate.data) : undefined
  const loadedWedding: Wedding = sample ? {
    ...result.wedding, plan, templateId: sample.id,
    cover: new URL(import.meta.env.BASE_URL + 'demos/images/' + sample.cover, window.location.origin).href,
  } : result.wedding
  const features = PLAN_FEATURES[loadedWedding.plan]
  const wedding: Wedding = { ...loadedWedding, gallery: loadedWedding.gallery.slice(0, features.maxPhotos), music: features.customMusic ? loadedWedding.music || defaultMusic : defaultMusic }
  const section = segment as WeddingSection
  if (section === 'wishes' && !wedding.wishesEnabled) return <StatusPage title="Sổ lời chúc chưa mở"/>
  if (section === 'rsvp' && !wedding.rsvpEnabled) return <StatusPage title="Xác nhận tham dự chưa mở"/>
  const Template = templateRegistry[wedding.templateId]
  const baseUrl = demo ? '/mau-thiep/' + wedding.templateId : '/w/' + wedding.slug
  const guest = features.personalizedGuest ? (query.get('guest') ?? '').trim().normalize('NFC').slice(0,80) : ''
  const canonicalParams = new URLSearchParams()
  if (demo) canonicalParams.set('plan', plan)
  const canonicalSearch = canonicalParams.size ? '?' + canonicalParams.toString() : ''
  if (guest) canonicalParams.set('guest', guest)
  const search = canonicalParams.size ? '?' + canonicalParams.toString() : ''
  const key = demo ? 'preview:' + wedding.templateId + ':' + wedding.plan : wedding.slug
  const context = { slug: wedding.slug, previewKey: demo ? key : undefined }
  return <>
    <WeddingMetadata wedding={wedding} canonicalUrl={invitationUrl(baseUrl, canonicalSearch)}/>
    <WeddingLayout key={key} wedding={wedding} baseUrl={baseUrl} search={search} canonicalSearch={canonicalSearch} demo={demo} guest={guest}>
    <Suspense fallback={<main className="status-page">Đang tải mẫu thiệp…</main>}>
      <Template wedding={wedding} section={section} baseUrl={baseUrl} search={search} context={context} guest={guest}/>
    </Suspense>
  </WeddingLayout>
  </>
}
