import type { AlphaOrderType, DateOrderType, LinkItemType } from '@/types'

interface SortItemsOptionsType {
  items: LinkItemType[]
  dateOrder: DateOrderType
  alphaOrder: AlphaOrderType
}

/**
 * Sort links alphabetically if requested, otherwise by saved date
 */
export const sortItems = ({ items, dateOrder, alphaOrder }: SortItemsOptionsType) => {
  const indexed = items.map((item, index) => ({
    item,
    index,
    orderValue: typeof item.createdAt === 'number' ? item.createdAt : items.length - index // Legacy links
  }))

  if (alphaOrder !== 'none') {
    const direction = alphaOrder === 'asc' ? 1 : -1
    return indexed
      .sort(
        (a, b) =>
          a.item.text.localeCompare(b.item.text, 'es', {
            sensitivity: 'base'
          }) * direction
      )
      .map((entry) => entry.item)
  }

  const dateDirection = dateOrder === 'desc' ? -1 : 1
  return indexed
    .sort((a, b) => {
      const diff = (a.orderValue - b.orderValue) * dateDirection
      return diff !== 0 ? diff : (b.index - a.index) * dateDirection
    })
    .map((entry) => entry.item)
}
