const SORT_STORAGE_KEY = 'link-saver:sort'
const VIEW_STORAGE_KEY = 'link-saver:view'

/** @type {import('../types/types.js').SortPreferenceType} */
const DEFAULT_SORT = { dateOrder: 'desc', alphaOrder: 'none' }

/**
 * Load the saved sort preference, falling back to the default one
 *
 * @returns {import('../types/types.js').SortPreferenceType}
 */
const loadSortPreference = () => {
  try {
    const raw = localStorage.getItem(SORT_STORAGE_KEY)
    if (!raw) return { ...DEFAULT_SORT }
    const parsed = JSON.parse(raw)
    const dateOrder = parsed?.dateOrder === 'asc' ? 'asc' : 'desc'
    const alphaOrder = ['none', 'asc', 'desc'].includes(parsed?.alphaOrder) ? parsed.alphaOrder : 'none'
    return { dateOrder, alphaOrder }
  } catch {
    return { ...DEFAULT_SORT }
  }
}

/**
 * Save the sort preference
 *
 * @param {import('../types/types.js').SortPreferenceType} preference
 */
const saveSortPreference = ({ dateOrder, alphaOrder }) => {
  try {
    localStorage.setItem(SORT_STORAGE_KEY, JSON.stringify({ dateOrder, alphaOrder }))
  } catch {
    // Ignore storage errors in restricted environments
  }
}

/**
 * Load the saved view preference, `list` by default
 *
 * @returns {import('../types/types.js').ViewType}
 */
const loadViewPreference = () => {
  try {
    return localStorage.getItem(VIEW_STORAGE_KEY) === 'grid' ? 'grid' : 'list'
  } catch {
    return 'list'
  }
}

/**
 * Save the view preference
 *
 * @param {import('../types/types.js').ViewType} view
 */
const saveViewPreference = (view) => {
  try {
    localStorage.setItem(VIEW_STORAGE_KEY, view)
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export { loadSortPreference, saveSortPreference, loadViewPreference, saveViewPreference }
