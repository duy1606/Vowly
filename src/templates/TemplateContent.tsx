import { lazy, Suspense } from 'react'
import InvitationPage from '@/features/invitation/InvitationPage'
import type { TemplateProps } from './types'

const GalleryPage = lazy(() => import('@/features/gallery/GalleryPage'))
const GuestbookPage = lazy(() => import('@/features/guestbook/GuestbookPage'))
const RsvpPage = lazy(() => import('@/features/rsvp/RsvpPage'))

export default function TemplateContent({ wedding, section, baseUrl, search, context, guest }: TemplateProps) {
  return <Suspense fallback={<main className="status-page">Đang tải…</main>}>
    {section === 'gallery' ? <GalleryPage wedding={wedding}/>
      : section === 'wishes' ? <GuestbookPage wedding={wedding} context={context} guest={guest}/>
      : section === 'rsvp' ? <RsvpPage wedding={wedding} context={context} guest={guest}/>
      : <InvitationPage wedding={wedding} galleryUrl={baseUrl + '/gallery' + search} wishesUrl={baseUrl + '/wishes' + search} rsvpUrl={baseUrl + '/rsvp' + search} guest={guest}/>}
  </Suspense>
}
