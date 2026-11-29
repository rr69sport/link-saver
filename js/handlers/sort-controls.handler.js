import { saveSortPreference } from '../services/preferences.service.js'

/** @type {Record<import('../types/types.js').AlphaOrderType, import('../types/types.js').AlphaOrderType>} */
const NEXT_ALPHA_ORDER = { none: 'asc', asc: 'desc', desc: 'none' }

/**
 * Update the text and active state of the sort buttons
 *
 * @param {{
 *   dateButton: HTMLButtonElement,
 *   alphaButton: HTMLButtonElement,
 *   state: import('../types/types.js').ViewStateType
 * }} options
 */
const updateSortControlsUI = ({ dateButton, alphaButton, state }) => {
  const isAlphaActive = state.alphaOrder !== 'none'

  dateButton.textContent = state.dateOrder === 'desc' ? 'Guardado: Más recientes' : 'Guardado: Más antiguos'
  dateButton.classList.toggle('sort-controls__btn--active', !isAlphaActive)
  dateButton.setAttribute('aria-pressed', String(!isAlphaActive))

  if (state.alphaOrder === 'asc') {
    alphaButton.textContent = 'Alfabético: A → Z'
  } else if (state.alphaOrder === 'desc') {
    alphaButton.textContent = 'Alfabético: Z → A'
  } else {
    alphaButton.textContent = 'Alfabético'
  }

  alphaButton.classList.toggle('sort-controls__btn--active', isAlphaActive)
  alphaButton.setAttribute('aria-pressed', String(isAlphaActive))
}

/**
 * Update and save the sort state on every sort button click
 *
 * @param {{
 *   dateButton: HTMLButtonElement,
 *   alphaButton: HTMLButtonElement,
 *   state: import('../types/types.js').ViewStateType,
 *   onChange: () => void
 * }} options
 */
const initSortControlsHandler = ({ dateButton, alphaButton, state, onChange }) => {
  dateButton.addEventListener('click', () => {
    if (state.alphaOrder !== 'none') {
      state.alphaOrder = 'none'
    } else {
      state.dateOrder = state.dateOrder === 'desc' ? 'asc' : 'desc'
    }
    saveSortPreference(state)
    onChange()
  })

  alphaButton.addEventListener('click', () => {
    state.alphaOrder = NEXT_ALPHA_ORDER[state.alphaOrder]
    saveSortPreference(state)
    onChange()
  })
}

export { updateSortControlsUI, initSortControlsHandler }
