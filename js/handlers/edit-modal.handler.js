import { getLocalStorageItems, updateInLocalStorage } from '../services/localstorage.service.js'
import { validateUrl } from '../utils/validate_url.js'

/**
 * Handle the edit modal of a saved link
 *
 * @param {{
 *   modal: HTMLDialogElement,
 *   form: HTMLFormElement,
 *   titleInput: HTMLInputElement,
 *   linkInput: HTMLInputElement,
 *   errorMessage: HTMLElement,
 *   cancelButton: HTMLButtonElement,
 *   state: import('../types/types.js').ViewStateType,
 *   onSave: () => void
 * }} options
 * @returns {{ open: (id: string) => void }}
 */
const initEditModalHandler = ({ modal, form, titleInput, linkInput, errorMessage, cancelButton, state, onSave }) => {
  const hideError = () => {
    errorMessage.classList.remove('modal__error--visible')
  }

  const close = () => {
    state.editingId = null
    hideError()
    form.reset()
    if (modal.open) modal.close()
  }

  const open = (id) => {
    const item = getLocalStorageItems().find((entry) => entry.id === id)
    if (!item) return

    state.editingId = id
    titleInput.value = item.text
    linkInput.value = item.link
    hideError()
    modal.showModal()
    titleInput.focus()
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    if (!state.editingId) return

    const updatedText = titleInput.value.trim()
    const updatedLink = linkInput.value.trim()

    if (updatedText !== '' && validateUrl(updatedLink)) {
      updateInLocalStorage(state.editingId, {
        text: updatedText,
        link: updatedLink
      })
      close()
      onSave()
    } else {
      errorMessage.classList.add('modal__error--visible')
    }
  })

  cancelButton.addEventListener('click', close)

  modal.addEventListener('click', (e) => {
    if (e.target === modal) close()
  })

  modal.addEventListener('close', () => {
    state.editingId = null
    hideError()
  })

  return { open }
}

export { initEditModalHandler }
