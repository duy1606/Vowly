import { useEffect, useState } from 'react'
import { getWedding, getWeddingGuest } from '@/shared/services/wedding.service'
import type { Wedding } from '@/shared/types/wedding'

type Result = { status: 'loading' } | { status: 'error'; message: string }
  | { status: 'guest-error' } | { status: 'success'; wedding: Wedding; guest: string }
export function useWedding(slug: string, demo = false, guestCode = ''): Result {
  const [result, setResult] = useState<{ key: string; value: Result }>({ key: '', value: { status: 'loading' } })
  const key = slug + ':' + String(demo) + ':' + guestCode
  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      try {
        const wedding = await getWedding(slug, controller.signal, demo)
        let guest = ''
        if (!demo && guestCode && wedding.plan === 'vip') {
          try { guest = await getWeddingGuest(slug, guestCode, controller.signal) }
          catch {
            if (!controller.signal.aborted) setResult({ key, value: { status: 'guest-error' } })
            return
          }
        }
        if (!controller.signal.aborted) setResult({ key, value: { status: 'success', wedding, guest } })
      } catch (error) {
        if (!controller.signal.aborted) setResult({ key, value: { status: 'error', message: error instanceof Error ? error.message : 'Không thể tải thiệp.' } })
      }
    }
    void load()
    return () => controller.abort()
  }, [slug, demo, guestCode, key])
  return result.key === key ? result.value : { status: 'loading' }
}
