import { getCanonicalTag } from '@/utils/canonical-tag'
import type { LinkItemType } from '@/types'

interface FilterItemsOptionsType {
  items: LinkItemType[]
  query: string
  tag: string
}

/**
 * Filter links by search query (text or link) and canonical tag
 */
export const filterItems = ({ items, query, tag }: FilterItemsOptionsType) => {
  const normalizedQuery = query.trim().toLowerCase()

  return items.filter((item) => {
    const matchesTag = !tag || getCanonicalTag(item.link) === tag
    if (!matchesTag) return false

    if (!normalizedQuery) return true
    const textMatch = item.text.toLowerCase().includes(normalizedQuery)
    const linkMatch = item.link.toLowerCase().includes(normalizedQuery)
    return textMatch || linkMatch
  })
}
