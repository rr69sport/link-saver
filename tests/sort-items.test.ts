import { describe, expect, it } from 'vitest'

import { sortItems } from '@/utils/sort-items'
import type { LinkItemType } from '@/types'

const getIds = (items: LinkItemType[]) => items.map((item) => item.id)

const ITEMS: LinkItemType[] = [
  { id: 'b', text: 'banana', link: 'https://b.com', createdAt: 200 },
  { id: 'a', text: 'Álamo', link: 'https://a.com', createdAt: 300 },
  { id: 'c', text: 'cereza', link: 'https://c.com', createdAt: 100 }
]

describe('sortItems by date', () => {
  it('sorts newest first with `desc`', () => {
    expect(getIds(sortItems({ items: ITEMS, dateOrder: 'desc', alphaOrder: 'none' }))).toEqual(['a', 'b', 'c'])
  })

  it('sorts oldest first with `asc`', () => {
    expect(getIds(sortItems({ items: ITEMS, dateOrder: 'asc', alphaOrder: 'none' }))).toEqual(['c', 'b', 'a'])
  })

  it('keeps legacy links without `createdAt` in saved order (newest first)', () => {
    const legacy: LinkItemType[] = [
      { id: '1', text: 'x', link: 'https://x.com' },
      { id: '2', text: 'y', link: 'https://y.com' },
      { id: '3', text: 'z', link: 'https://z.com' }
    ]

    expect(getIds(sortItems({ items: legacy, dateOrder: 'desc', alphaOrder: 'none' }))).toEqual(['1', '2', '3'])
    expect(getIds(sortItems({ items: legacy, dateOrder: 'asc', alphaOrder: 'none' }))).toEqual(['3', '2', '1'])
  })
})

describe('sortItems alphabetically', () => {
  it('ignores accents and case with `asc`', () => {
    expect(getIds(sortItems({ items: ITEMS, dateOrder: 'desc', alphaOrder: 'asc' }))).toEqual(['a', 'b', 'c'])
  })

  it('reverses with `desc`', () => {
    expect(getIds(sortItems({ items: ITEMS, dateOrder: 'desc', alphaOrder: 'desc' }))).toEqual(['c', 'b', 'a'])
  })
})

describe('sortItems', () => {
  it('does not mutate the original array', () => {
    const copy = [...ITEMS]
    sortItems({ items: ITEMS, dateOrder: 'asc', alphaOrder: 'none' })

    expect(ITEMS).toEqual(copy)
  })
})
