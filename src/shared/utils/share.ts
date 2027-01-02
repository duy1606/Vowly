export async function copyText(text: string) {
  if (navigator.clipboard?.writeText) {
    try { await navigator.clipboard.writeText(text); return } catch { /* fallback on older webviews */ }
  }
  const field = document.createElement('textarea')
  field.value = text
  field.setAttribute('readonly', '')
  field.style.position = 'fixed'
  field.style.opacity = '0'
  const previous = document.activeElement
  document.body.appendChild(field)
  field.select()
  try { if (!document.execCommand('copy')) throw new Error('Không thể sao chép.') }
  finally { field.remove(); if (previous instanceof HTMLElement) previous.focus() }
}
export function downloadFile(content: string, filename: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  document.body.append(anchor)
  anchor.click()
  anchor.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
export function invitationUrl(path: string, search = '') {
  const root = new URL(import.meta.env.BASE_URL, window.location.origin)
  if (import.meta.env.MODE === 'pages') return root.href + '#' + path + search
  // Cloudflare serves the generated wedding metadata at /w/<slug>/index.html.
  const cleanPath = /^\/w\/[a-z0-9-]+$/.test(path) ? path + '/' : path
  return new URL(cleanPath.replace(/^\//, '') + search, root).href
}
