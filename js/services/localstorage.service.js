const ls = localStorage
const ITEMS_STORAGE_KEY = 'items'

/**
 * Serialize a value to a JSON string
 *
 * @param {unknown} item
 * @returns {string}
 */
const toString = (item) => JSON.stringify(item)

/**
 * Parse a JSON string into an array of saved links
 *
 * @param {string | null} item
 * @returns {import('../types/types.js').LinkItemType[] | null} `null` if empty, invalid or not an array
 */
const toObject = (item) => {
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
 *
 * @returns {import('../types/types.js').LinkItemType[]}
 */
const getLocalStorageItems = () => {
  return toObject(ls.getItem(ITEMS_STORAGE_KEY)) || []
}

/**
 * Add a link at the beginning of the saved links, setting `createdAt` if missing
 *
 * @param {import('../types/types.js').LinkItemType} item
 */
const addToLocalStorage = (item) => {
  const items = getLocalStorageItems()
  const normalizedItem = {
    ...item,
    createdAt: typeof item.createdAt === 'number' ? item.createdAt : Date.now()
  }
  ls.setItem(ITEMS_STORAGE_KEY, toString([normalizedItem, ...items]))
}

/**
 * Update the text and link of a saved link, keeping its `id` and `createdAt`
 *
 * @param {string} id
 * @param {Pick<import('../types/types.js').LinkItemType, 'text' | 'link'>} changes
 */
const updateInLocalStorage = (id, { text, link }) => {
  const items = getLocalStorageItems()
  const updatedItems = items.map((item) => (item.id === id ? { ...item, text, link } : item))
  ls.setItem(ITEMS_STORAGE_KEY, toString(updatedItems))
}

/**
 * Remove a saved link by id
 *
 * @param {string} id
 */
const removeFromLocalStorage = (id) => {
  const items = getLocalStorageItems()
  if (items.length > 0) {
    const filteredItems = items.filter((item) => item.id !== id)
    ls.setItem(ITEMS_STORAGE_KEY, toString(filteredItems))
  }
}

/**
 * Remove all saved links, keeping the rest of the user preferences
 *
 */
const clearLocalStorage = () => ls.removeItem(ITEMS_STORAGE_KEY)

export { addToLocalStorage, getLocalStorageItems, updateInLocalStorage, removeFromLocalStorage, clearLocalStorage }
