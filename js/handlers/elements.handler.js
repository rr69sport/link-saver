import { getLocalStorageItems } from '../services/localstorage.service.js'
import { getCanonicalTag, extractUniqueTags } from '../utils/canonical-tag.util.js'

/**
 * Create the list item of a saved link
 *
 * @param {import('../types/types.js').LinkItemType['id']} id
 * @param {import('../types/types.js').LinkItemType['text']} text
 * @param {import('../types/types.js').LinkItemType['link']} link
 * @returns {HTMLLIElement}
 */
const createElement = (id, text, link) => {
  const itemEl = document.createElement('li')
  itemEl.className = 'link-list__item'

  const contentEl = document.createElement('div')
  contentEl.className = 'link-list__content'

  const linkEl = document.createElement('a')
  linkEl.className = 'link-list__link'
  linkEl.href = link
  linkEl.target = '_blank'
  linkEl.rel = 'noreferrer'
  linkEl.textContent = text

  const metaEl = document.createElement('div')
  metaEl.className = 'link-list__meta'

  const tagEl = document.createElement('span')
  tagEl.className = 'link-list__tag'
  tagEl.textContent = getCanonicalTag(link)

  const urlEl = document.createElement('span')
  urlEl.className = 'link-list__url'
  urlEl.textContent = link

  metaEl.append(tagEl, urlEl)
  contentEl.append(linkEl, metaEl)

  const actionsEl = document.createElement('div')
  actionsEl.className = 'link-list__actions'

  const editBtn = document.createElement('button')
  editBtn.type = 'button'
  editBtn.dataset.action = 'edit'
  editBtn.dataset.id = id
  editBtn.className = 'button button--secondary link-list__action'
  editBtn.textContent = 'Editar'

  const deleteBtn = document.createElement('button')
  deleteBtn.type = 'button'
  deleteBtn.dataset.action = 'delete'
  deleteBtn.dataset.id = id
  deleteBtn.className = 'button button--danger-subtle link-list__action'
  deleteBtn.textContent = 'Borrar'

  actionsEl.append(editBtn, deleteBtn)
  itemEl.append(contentEl, actionsEl)

  return itemEl
}

/**
 * Create the list items of the links, or an empty state if there are none
 *
 * @param {import('../types/types.js').LinkItemType[]} [items]
 * @param {string} [emptyMessage]
 * @returns {DocumentFragment}
 */
const createElements = (items = getLocalStorageItems(), emptyMessage = 'No hay enlaces guardados') => {
  const fragment = document.createDocumentFragment()

  if (items.length === 0) {
    const emptyEl = document.createElement('li')
    emptyEl.className = 'link-list__empty'
    emptyEl.textContent = emptyMessage
    fragment.appendChild(emptyEl)
    return fragment
  }

  items.forEach(({ id, text, link }) => {
    fragment.appendChild(createElement(id, text, link))
  })

  return fragment
}

/**
 * Render the links inside an element, replacing its content
 *
 * @param {HTMLElement | null} appendTo
 * @param {{ items?: import('../types/types.js').LinkItemType[], emptyMessage?: string }} [options]
 */
const printElements = (appendTo, options = {}) => {
  if (!appendTo) return
  const { items = getLocalStorageItems(), emptyMessage = 'No hay enlaces guardados' } = options
  appendTo.textContent = ''
  appendTo.appendChild(createElements(items, emptyMessage))
}

/**
 * Fill the tag select with the tags of the links
 *
 * @param {HTMLSelectElement | null} selectElement
 * @param {import('../types/types.js').LinkItemType[]} items
 * @param {string} [currentTag]
 * @returns {string} The selected tag, empty if the current one no longer exists
 */
const populateTagOptions = (selectElement, items, currentTag = '') => {
  if (!selectElement) return ''

  const tags = extractUniqueTags(items)
  const nextTag = tags.includes(currentTag) ? currentTag : ''

  selectElement.textContent = ''

  const defaultOption = document.createElement('option')
  defaultOption.value = ''
  defaultOption.textContent = 'Todos los tags'
  selectElement.appendChild(defaultOption)

  tags.forEach((tag) => {
    const option = document.createElement('option')
    option.value = tag
    option.textContent = tag
    selectElement.appendChild(option)
  })

  selectElement.value = nextTag
  return nextTag
}

export { createElement, createElements, printElements, populateTagOptions }
