import { SORT_STORAGE_KEY, VIEW_STORAGE_KEY } from '@/constants/storage-keys'
import type { AlphaOrderType, SortPreferenceType, ViewType } from '@/types'

const DEFAULT_SORT: SortPreferenceType = { dateOrder: 'desc', alphaOrder: 'none' }
const ALPHA_ORDERS: AlphaOrderType[] = ['none', 'asc', 'desc']

/**
 * Load the saved sort preference, falling back to the default one
 */
export const loadSortPreference = (): SortPreferenceType => {
  try {
    const raw = localStorage.getItem(SORT_STORAGE_KEY)
    if (!raw) return { ...DEFAULT_SORT }
    const parsed = JSON.parse(raw)
    const dateOrder = parsed?.dateOrder === 'asc' ? 'asc' : 'desc'
    const alphaOrder = ALPHA_ORDERS.includes(parsed?.alphaOrder) ? parsed.alphaOrder : 'none'
    return { dateOrder, alphaOrder }
  } catch {
    return { ...DEFAULT_SORT }
  }
}

/**
 * Save the sort preference
 */
export const saveSortPreference = ({ dateOrder, alphaOrder }: SortPreferenceType) => {
  try {
    localStorage.setItem(SORT_STORAGE_KEY, JSON.stringify({ dateOrder, alphaOrder }))
  } catch {
    // Ignore storage errors
  }
}

/**
 * Load the saved view preference, `list` by default
 */
export const loadViewPreference = (): ViewType => {
  try {
    return localStorage.getItem(VIEW_STORAGE_KEY) === 'grid' ? 'grid' : 'list'
  } catch {
    return 'list'
  }
}

/**
 * Save the view preference
 */
export const saveViewPreference = (view: ViewType) => {
  try {
    localStorage.setItem(VIEW_STORAGE_KEY, view)
  } catch {
    // Ignore storage errors
  }
}
