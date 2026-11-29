/**
 * Single source of truth for the types shared across the project.
 * Import them in `.js` files with `import('../types.js').TypeName`.
 */

export interface LinkItemType {
  id: string
  text: string
  link: string
  /** Missing in legacy saved links */
  createdAt?: number
}

export type ThemeType = 'system' | 'light' | 'dark'

export type DateOrderType = 'asc' | 'desc'

export type AlphaOrderType = 'none' | 'asc' | 'desc'

export type ViewType = 'list' | 'grid'

export interface SortPreferenceType {
  dateOrder: DateOrderType
  alphaOrder: AlphaOrderType
}

export type DeletePayloadType = { type: 'all' } | { type: 'single'; id: string; text: string }

export interface ViewStateType {
  query: string
  tag: string
  dateOrder: DateOrderType
  alphaOrder: AlphaOrderType
  view: ViewType
  editingId: string | null
  pendingDelete: DeletePayloadType | null
}
