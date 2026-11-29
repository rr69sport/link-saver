import { getCanonicalTag } from '../utils/canonical-tag.util.js'

/**
 * Filter links by search query (text or link) and canonical tag
 *
 * @param {{
 *   items: import('../types/types.js').LinkItemType[],
 *   query: string,
 *   tag: string
 * }} options
 * @returns {import('../types/types.js').LinkItemType[]}
 */
const filterItems = ({ items, query, tag }) => {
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

/**
 * Update the filter state on every search or tag change
 *
 * @param {{
 *   searchInput: HTMLInputElement,
 *   tagSelect: HTMLSelectElement,
 *   state: import('../types/types.js').ViewStateType,
 *   onChange: () => void
 * }} options
 */
const initFiltersHandler = ({ searchInput, tagSelect, state, onChange }) => {
  searchInput.addEventListener('input', () => {
    state.query = searchInput.value
    onChange()
  })

  tagSelect.addEventListener('change', () => {
    state.tag = tagSelect.value
    onChange()
  })
}

export { filterItems, initFiltersHandler }
