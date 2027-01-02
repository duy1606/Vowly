import { useEffect } from 'react'
import type { Wedding } from '@/shared/types/wedding'

export default function WeddingMetadata({ wedding, canonicalUrl, demo }: { wedding: Wedding; canonicalUrl: string; demo: boolean }) {
  useEffect(() => {
    const oldTitle = document.title
    const title = wedding.metadata?.title || wedding.groom.name + ' & ' + wedding.bride.name + ' – Thiệp cưới'
    const description = wedding.metadata?.description || 'Trân trọng kính mời bạn đến dự lễ cưới của ' + wedding.groom.name + ' và ' + wedding.bride.name + '.'
    document.title = title
    const properties = { 'og:title': title, 'og:description': description, 'og:image': wedding.metadata?.image || wedding.cover, 'og:url': canonicalUrl, 'og:type': 'website' }
    const changes: { element: HTMLMetaElement; old: string | null; added: boolean }[] = []
    for (const [property,content] of Object.entries(properties)) {
      const existing = document.head.querySelector<HTMLMetaElement>(`meta[property="${property}"]`)
      const element = existing || document.createElement('meta')
      changes.push({ element, old: element.getAttribute('content'), added: !existing })
      element.setAttribute('property', property); element.content = content
      if (!existing) document.head.append(element)
    }
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const oldDescription = meta?.getAttribute('content')
    if (meta) meta.content = description
    const robots = document.createElement('meta')
    robots.name = 'robots'; robots.content = 'noindex, nofollow'
    if (!demo) document.head.append(robots)
    return () => {
      robots.remove()
      document.title = oldTitle
      for (const change of changes) {
        if (change.added) change.element.remove()
        else if (change.old !== null) change.element.content = change.old
        else change.element.removeAttribute('content')
      }
      if (meta && oldDescription != null) meta.content = oldDescription
    }
  }, [wedding, canonicalUrl, demo])
  return null
}
