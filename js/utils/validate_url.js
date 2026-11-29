/**
 * Check if a string is a valid `http:` or `https:` URL
 *
 * @param {string} url
 * @returns {boolean}
 *
 * ```js
 * validateUrl('https://example.com'): true
 * validateUrl('ftp://example.com'): false
 * ```
 */
const validateUrl = (url) => {
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

export { validateUrl }
