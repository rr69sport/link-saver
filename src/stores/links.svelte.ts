import { nanoid } from 'nanoid'

import { filterItems } from '@/libs/filter-items'
import {
  addToLocalStorage,
  clearLocalStorage,
  getLocalStorageItems,
  removeFromLocalStorage,
  updateInLocalStorage
} from '@/services/local-storage.service'
import {
  loadSortPreference,
  loadViewPreference,
  saveSortPreference,
  saveViewPreference
} from '@/services/preferences.service'
import { extractUniqueTags } from '@/utils/canonical-tag'
import { sortItems } from '@/utils/sort-items'
import type { AlphaOrderType, DateOrderType, DeletePayloadType, LinkItemType, ViewType } from '@/types'

const NEXT_ALPHA_ORDER: Record<AlphaOrderType, AlphaOrderType> = { none: 'asc', asc: 'desc', desc: 'none' }

const createLinksStore = () => {
  let items = $state.raw<LinkItemType[]>([])
  let isLoaded = $state(false)
  let query = $state('')
  let tag = $state('')
  let dateOrder = $state<DateOrderType>('desc')
  let alphaOrder = $state<AlphaOrderType>('none')
  let view = $state<ViewType>('list')
  let editingId = $state<string | null>(null)
  let pendingDelete = $state<DeletePayloadType | null>(null)

  const tags = $derived(extractUniqueTags(items))
  const visibleItems = $derived(sortItems({ items: filterItems({ items, query, tag }), dateOrder, alphaOrder }))
  const editingItem = $derived(items.find((item) => item.id === editingId) ?? null)
  const emptyMessage = $derived(
    items.length > 0 && visibleItems.length === 0
      ? 'No hay enlaces que coincidan con el filtro'
      : 'No hay enlaces guardados'
  )

  // Read the saved links, dropping a tag filter that no longer exists
  const refreshItems = () => {
    items = getLocalStorageItems()
    if (!tags.includes(tag)) tag = ''
  }

  const saveSort = () => saveSortPreference({ dateOrder, alphaOrder })

  return {
    get items() {
      return items
    },
    get isLoaded() {
      return isLoaded
    },
    get query() {
      return query
    },
    set query(value: string) {
      query = value
    },
    get tag() {
      return tag
    },
    set tag(value: string) {
      tag = value
    },
    get dateOrder() {
      return dateOrder
    },
    get alphaOrder() {
      return alphaOrder
    },
    get view() {
      return view
    },
    get editingItem() {
      return editingItem
    },
    get pendingDelete() {
      return pendingDelete
    },
    get tags() {
      return tags
    },
    get visibleItems() {
      return visibleItems
    },
    get emptyMessage() {
      return emptyMessage
    },

    /** Read links and preferences, only available in the browser */
    load: () => {
      const savedSort = loadSortPreference()
      dateOrder = savedSort.dateOrder
      alphaOrder = savedSort.alphaOrder
      view = loadViewPreference()
      refreshItems()
      isLoaded = true
    },

    add: ({ text, link }: Pick<LinkItemType, 'text' | 'link'>) => {
      addToLocalStorage({ id: nanoid(), text, link, createdAt: Date.now() })
      refreshItems()
    },

    openEdit: (id: string) => {
      if (items.some((item) => item.id === id)) editingId = id
    },

    closeEdit: () => {
      editingId = null
    },

    saveEdit: ({ text, link }: Pick<LinkItemType, 'text' | 'link'>) => {
      if (!editingId) return

      updateInLocalStorage({ id: editingId, text, link })
      editingId = null
      refreshItems()
    },

    requestDelete: (payload: DeletePayloadType) => {
      if (payload.type === 'all' && items.length === 0) return
      pendingDelete = payload
    },

    cancelDelete: () => {
      pendingDelete = null
    },

    confirmDelete: () => {
      if (!pendingDelete) return

      if (pendingDelete.type === 'all') clearLocalStorage()
      if (pendingDelete.type === 'single') removeFromLocalStorage(pendingDelete.id)

      pendingDelete = null
      refreshItems()
    },

    // Active alphabetical order goes back to date order
    toggleDateOrder: () => {
      if (alphaOrder !== 'none') {
        alphaOrder = 'none'
      } else {
        dateOrder = dateOrder === 'desc' ? 'asc' : 'desc'
      }
      saveSort()
    },

    cycleAlphaOrder: () => {
      alphaOrder = NEXT_ALPHA_ORDER[alphaOrder]
      saveSort()
    },

    toggleView: () => {
      view = view === 'grid' ? 'list' : 'grid'
      saveViewPreference(view)
    }
  }
}

export const linksStore = createLinksStore()
