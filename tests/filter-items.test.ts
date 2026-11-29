import { describe, expect, it } from 'vitest'

import { filterItems } from '@/libs/filter-items'
import type { LinkItemType } from '@/types'

const ITEMS: LinkItemType[] = [
  { id: '1', text: 'Vue guide', link: 'https://www.youtube.com/watch?v=1' },
  { id: '2', text: 'Astro docs', link: 'https://docs.astro.build/en/' },
  { id: '3', text: 'My repo', link: 'https://github.com/rr69sport/link-saver' }
]

const getIds = (items: LinkItemType[]) => items.map((item) => item.id)

describe('filterItems', () => {
  it('returns every link without query or tag', () => {
    expect(getIds(filterItems({ items: ITEMS, query: '', tag: '' }))).toEqual(['1', '2', '3'])
  })

  it('matches the query in text or link ignoring case and surrounding spaces', () => {
    expect(getIds(filterItems({ items: ITEMS, query: '  ASTRO ', tag: '' }))).toEqual(['2'])
    expect(getIds(filterItems({ items: ITEMS, query: 'github.com', tag: '' }))).toEqual(['3'])
  })

  it('filters by canonical tag', () => {
    expect(getIds(filterItems({ items: ITEMS, query: '', tag: 'YouTube' }))).toEqual(['1'])
  })

  it('combines query and tag', () => {
    expect(getIds(filterItems({ items: ITEMS, query: 'repo', tag: 'GitHub' }))).toEqual(['3'])
    expect(filterItems({ items: ITEMS, query: 'repo', tag: 'YouTube' })).toEqual([])
  })
})
