import { describe, expect, it } from 'vitest'

import { extractUniqueTags, getCanonicalTag } from '@/utils/canonical-tag'

describe('getCanonicalTag', () => {
  it('maps known domains and subdomains', () => {
    expect(getCanonicalTag('https://www.youtube.com/watch?v=1')).toBe('YouTube')
    expect(getCanonicalTag('https://youtu.be/abc')).toBe('YouTube')
    expect(getCanonicalTag('https://user.github.io/repo')).toBe('GitHub')
    expect(getCanonicalTag('https://developer.mozilla.org/en-US/')).toBe('MDN')
  })

  it('maps Google, Amazon and Mercado Libre across TLDs', () => {
    expect(getCanonicalTag('https://mail.google.com')).toBe('Google')
    expect(getCanonicalTag('https://www.google.co.uk')).toBe('Google')
    expect(getCanonicalTag('https://www.amazon.es')).toBe('Amazon')
    expect(getCanonicalTag('https://www.mercadolibre.com.ar')).toBe('Mercado Libre')
  })

  it('does not match lookalike domains', () => {
    expect(getCanonicalTag('https://notyoutube.com')).toBe('Notyoutube')
  })

  it('builds a label for unmapped hosts', () => {
    expect(getCanonicalTag('https://www.my-site.com')).toBe('My Site')
    expect(getCanonicalTag('https://blog.example.co.uk')).toBe('Example')
    expect(getCanonicalTag('http://localhost:3000')).toBe('Localhost')
    expect(getCanonicalTag('http://192.168.1.1')).toBe('192.168.1.1')
  })

  it('returns `Otros` for invalid URLs', () => {
    expect(getCanonicalTag('not a url')).toBe('Otros')
    expect(getCanonicalTag('')).toBe('Otros')
  })
})

describe('extractUniqueTags', () => {
  it('returns unique tags sorted alphabetically', () => {
    const items = [
      { id: '1', text: 'a', link: 'https://youtube.com/1' },
      { id: '2', text: 'b', link: 'https://github.com/x' },
      { id: '3', text: 'c', link: 'https://www.youtube.com/2' }
    ]

    expect(extractUniqueTags(items)).toEqual(['GitHub', 'YouTube'])
  })

  it('returns an empty array without items', () => {
    expect(extractUniqueTags([])).toEqual([])
  })
})
