/**
 * Check if a string is a valid `http:` or `https:` URL
 *
 * ```ts
 * validateUrl('https://example.com') // true
 * validateUrl('ftp://example.com') // false
 * ```
 */
export const validateUrl = (url: string) => {
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}
