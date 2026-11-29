import { saveViewPreference } from '../services/preferences.service.js'

/**
 * Update the list layout class and the toggle button
 *
 * @param {{
 *   list: HTMLElement,
 *   button: HTMLButtonElement,
 *   state: import('../types/types.js').ViewStateType
 * }} options
 */
const updateViewUI = ({ list, button, state }) => {
  const isGrid = state.view === 'grid'

  list.classList.toggle('link-list--grid', isGrid)
  button.textContent = isGrid ? 'Columna' : 'Cuadrícula'
  button.setAttribute('aria-pressed', String(isGrid))
}

/**
 * Toggle and save the list view on every button click
 *
 * @param {{
 *   list: HTMLElement,
 *   button: HTMLButtonElement,
 *   state: import('../types/types.js').ViewStateType
 * }} options
 * @returns {void}
 */
const initViewToggleHandler = ({ list, button, state }) => {
  button.addEventListener('click', () => {
    state.view = state.view === 'grid' ? 'list' : 'grid'
    saveViewPreference(state.view)
    updateViewUI({ list, button, state })
  })
}

export { updateViewUI, initViewToggleHandler }
