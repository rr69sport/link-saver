import { ITEMS_STORAGE_KEY } from '@/constants/storage-keys'
import type { LinkItemType } from '@/types'

/**
 * Parse a JSON string into an array of saved links, `null` if empty, invalid or not an array
 */
const toObject = (item: string | null): LinkItemType[] | null => {
  if (!item) return null
  try {
    const parsed = JSON.parse(item)
    return Array.isArray(parsed) ? parsed : null
  } catch {
    return null
  }
}

/**
 * Get all saved links
 */
export const getLocalStorageItems = () => {
  return toObject(localStorage.getItem(ITEMS_STORAGE_KEY)) || []
}

/**
 * Add a link at the beginning of the saved links, setting `createdAt` if missing
 */
export const addToLocalStorage = (item: LinkItemType) => {
  const items = getLocalStorageItems()
  const normalizedItem = {
    ...item,
    createdAt: typeof item.createdAt === 'number' ? item.createdAt : Date.now()
  }
  localStorage.setItem(ITEMS_STORAGE_KEY, JSON.stringify([normalizedItem, ...items]))
}

/**
 * Update the text and link of a saved link, keeping its `id` and `createdAt`
 */
export const updateInLocalStorage = ({ id, text, link }: Pick<LinkItemType, 'id' | 'text' | 'link'>) => {
  const items = getLocalStorageItems()
  const updatedItems = items.map((item) => (item.id === id ? { ...item, text, link } : item))
  localStorage.setItem(ITEMS_STORAGE_KEY, JSON.stringify(updatedItems))
}

/**
 * Remove a saved link by id
 */
export const removeFromLocalStorage = (id: string) => {
  const items = getLocalStorageItems()
  if (items.length > 0) {
    const filteredItems = items.filter((item) => item.id !== id)
    localStorage.setItem(ITEMS_STORAGE_KEY, JSON.stringify(filteredItems))
  }
}

/**
 * Remove all saved links, keeping the rest of the user preferences
 */
export const clearLocalStorage = () => localStorage.removeItem(ITEMS_STORAGE_KEY)
