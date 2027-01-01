import InvitationPage from '@/features/invitation/InvitationPage'
import GalleryPage from '@/features/gallery/GalleryPage'
import GuestbookPage from '@/features/guestbook/GuestbookPage'
import type { TemplateProps } from './types'

export default function TemplateContent({ wedding, section, baseUrl, search, storageKey }: TemplateProps) {
  switch (section) {
    case 'gallery': return <GalleryPage wedding={wedding}/>
    case 'wishes': return <GuestbookPage wedding={wedding} storageKey={storageKey}/>
    default: return <InvitationPage wedding={wedding} galleryUrl={baseUrl + '/gallery' + search} wishesUrl={baseUrl + '/wishes' + search}/>
  }
}
