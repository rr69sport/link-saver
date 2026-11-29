import { describe, expect, it } from 'vitest'

import { validateUrl } from '@/utils/validate-url'

describe('validateUrl', () => {
  it('accepts http and https URLs', () => {
    expect(validateUrl('https://example.com')).toBe(true)
    expect(validateUrl('http://example.com/path?q=1')).toBe(true)
  })

  it('rejects other protocols', () => {
    expect(validateUrl('ftp://example.com')).toBe(false)
    expect(validateUrl('javascript:alert(1)')).toBe(false)
  })

  it('rejects invalid strings', () => {
    expect(validateUrl('')).toBe(false)
    expect(validateUrl('not a url')).toBe(false)
    expect(validateUrl('example.com')).toBe(false)
  })
})
