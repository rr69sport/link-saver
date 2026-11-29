import { printElements, populateTagOptions } from './handlers/elements.handler.js'
import { initThemeHandler } from './handlers/theme.handler.js'
import { initAddLinkFormHandler } from './handlers/add-link-form.handler.js'
import { filterItems, initFiltersHandler } from './handlers/filters.handler.js'
import { updateSortControlsUI, initSortControlsHandler } from './handlers/sort-controls.handler.js'
import { updateViewUI, initViewToggleHandler } from './handlers/view-toggle.handler.js'
import { initEditModalHandler } from './handlers/edit-modal.handler.js'
import { initConfirmModalHandler } from './handlers/confirm-modal.handler.js'
import { sortItems } from './utils/sort-items.js'

import { getLocalStorageItems } from './services/localstorage.service.js'
import { loadSortPreference, loadViewPreference } from './services/preferences.service.js'

const formApp = document.getElementById('form-app')
const listOfLinks = document.getElementById('list-of-links')
const clearAll = document.getElementById('clear-all')
const errorMessage = document.getElementById('error-message')
const inputLink = document.getElementById('link-to-save')
const themeSwitcher = document.getElementById('theme-switcher')
const filterSearch = document.getElementById('filter-search')
const filterTag = document.getElementById('filter-tag')
const sortDateButton = document.getElementById('sort-date')
const sortAlphaButton = document.getElementById('sort-alpha')
const viewToggleButton = document.getElementById('view-toggle')

const editModal = document.getElementById('edit-modal')
const editForm = document.getElementById('edit-form')
const editTitleInput = document.getElementById('edit-title')
const editLinkInput = document.getElementById('edit-link')
const editErrorMessage = document.getElementById('edit-error-message')
const editCancelButton = document.getElementById('edit-cancel')

const confirmModal = document.getElementById('confirm-modal')
const confirmTitle = document.getElementById('confirm-modal-title')
const confirmDescription = document.getElementById('confirm-modal-description')
const confirmCancelButton = document.getElementById('confirm-cancel')
const confirmContinueButton = document.getElementById('confirm-continue')

const savedSort = loadSortPreference()

/**
 * @type {import('./types/types.js').ViewStateType}
 */
const viewState = {
  query: '',
  tag: '',
  dateOrder: savedSort.dateOrder,
  alphaOrder: savedSort.alphaOrder,
  view: loadViewPreference(),
  editingId: null,
  pendingDelete: null
}

/**
 * Get, filter, sort and render the saved links
 */
const renderLinksView = () => {
  const allItems = getLocalStorageItems()
  viewState.tag = populateTagOptions(filterTag, allItems, viewState.tag)

  const visibleItems = sortItems({
    items: filterItems({
      items: allItems,
      query: viewState.query,
      tag: viewState.tag
    }),
    dateOrder: viewState.dateOrder,
    alphaOrder: viewState.alphaOrder
  })
  const emptyMessage =
    allItems.length > 0 && visibleItems.length === 0
      ? 'No hay enlaces que coincidan con el filtro'
      : 'No hay enlaces guardados'

  updateSortControlsUI({
    dateButton: sortDateButton,
    alphaButton: sortAlphaButton,
    state: viewState
  })
  updateViewUI({
    list: listOfLinks,
    button: viewToggleButton,
    state: viewState
  })
  clearAll.disabled = allItems.length === 0
  printElements(listOfLinks, { items: visibleItems, emptyMessage })
}

const editModalHandler = initEditModalHandler({
  modal: editModal,
  form: editForm,
  titleInput: editTitleInput,
  linkInput: editLinkInput,
  errorMessage: editErrorMessage,
  cancelButton: editCancelButton,
  state: viewState,
  onSave: renderLinksView
})

const confirmModalHandler = initConfirmModalHandler({
  modal: confirmModal,
  title: confirmTitle,
  description: confirmDescription,
  cancelButton: confirmCancelButton,
  continueButton: confirmContinueButton,
  state: viewState,
  onConfirm: renderLinksView
})

initAddLinkFormHandler({
  form: formApp,
  linkInput: inputLink,
  errorMessage,
  onAdd: renderLinksView
})

initFiltersHandler({
  searchInput: filterSearch,
  tagSelect: filterTag,
  state: viewState,
  onChange: renderLinksView
})

initSortControlsHandler({
  dateButton: sortDateButton,
  alphaButton: sortAlphaButton,
  state: viewState,
  onChange: renderLinksView
})

initViewToggleHandler({
  list: listOfLinks,
  button: viewToggleButton,
  state: viewState
})

clearAll?.addEventListener('click', () => {
  if (getLocalStorageItems().length === 0) return
  confirmModalHandler.open({ type: 'all' })
})

listOfLinks?.addEventListener('click', (e) => {
  const actionButton = e.target.closest('[data-action]')
  if (!actionButton) return

  const { action, id } = actionButton.dataset

  if (action === 'edit') {
    editModalHandler.open(id)
  }

  if (action === 'delete') {
    const item = getLocalStorageItems().find((entry) => entry.id === id)
    if (item) {
      confirmModalHandler.open({ type: 'single', id, text: item.text })
    }
  }
})

document.addEventListener('DOMContentLoaded', () => {
  initThemeHandler(themeSwitcher)
  renderLinksView()
})
