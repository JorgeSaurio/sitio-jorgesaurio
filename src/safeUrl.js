const ALLOWED = ['https:', 'mailto:']

export function safeUrl(url) {
  try {
    return ALLOWED.includes(new URL(url).protocol) ? url : null
  } catch {
    return null
  }
}
