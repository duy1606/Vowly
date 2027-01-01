import { useEffect, useState } from 'react'
import { getWedding } from '@/shared/services/wedding.service'
import type { Wedding } from '@/shared/types/wedding'

type Result = { status: 'loading' } | { status: 'error'; message: string } | { status: 'success'; wedding: Wedding }
export function useWedding(slug: string, demo = false): Result {
  const [result, setResult] = useState<{ key: string; value: Result }>({ key: '', value: { status: 'loading' } })
  const key = slug + ':' + String(demo)
  useEffect(() => {
    const controller = new AbortController()
    getWedding(slug, controller.signal, demo).then(
      wedding => setResult({ key, value: { status: 'success', wedding } }),
      error => {
        if (!controller.signal.aborted) setResult({ key, value: { status: 'error', message: error instanceof Error ? error.message : 'Không thể tải thiệp.' } })
      },
    )
    return () => controller.abort()
  }, [slug, demo, key])
  return result.key === key ? result.value : { status: 'loading' }
}
