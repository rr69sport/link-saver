import { removeFromLocalStorage, clearLocalStorage } from '../services/localstorage.service.js'

/**
 * Handle the irreversible delete confirmation modal
 *
 * @param {{
 *   modal: HTMLDialogElement,
 *   title: HTMLElement,
 *   description: HTMLElement,
 *   cancelButton: HTMLButtonElement,
 *   continueButton: HTMLButtonElement,
 *   state: import('../types/types.js').ViewStateType,
 *   onConfirm: () => void
 * }} options
 * @returns {{ open: (deletePayload: import('../types/types.js').DeletePayloadType) => void }}
 */
const initConfirmModalHandler = ({ modal, title, description, cancelButton, continueButton, state, onConfirm }) => {
  const close = () => {
    state.pendingDelete = null
    if (modal.open) modal.close()
  }

  const open = (deletePayload) => {
    state.pendingDelete = deletePayload

    if (deletePayload.type === 'all') {
      const warning = document.createElement('span')
      warning.className = 'modal__warning'
      warning.textContent = 'Esta acción no es reversible.'

      description.textContent = 'Se eliminarán todos los enlaces guardados. '
      description.append(warning)
      title.textContent = 'Confirmar eliminación'
    } else {
      const prefix = document.createElement('span')
      prefix.className = 'modal__title-prefix'
      prefix.textContent = 'Se eliminará '

      title.textContent = ''
      title.append(prefix, `"${deletePayload.text}"`)
      description.textContent = 'Esta acción no es reversible.'
    }

    modal.showModal()
    cancelButton.focus()
  }

  cancelButton.addEventListener('click', close)

  continueButton.addEventListener('click', () => {
    const pending = state.pendingDelete
    if (!pending) return

    if (pending.type === 'all') {
      clearLocalStorage()
    }

    if (pending.type === 'single') {
      removeFromLocalStorage(pending.id)
    }

    close()
    onConfirm()
  })

  modal.addEventListener('click', (e) => {
    if (e.target === modal) close()
  })

  modal.addEventListener('close', () => {
    state.pendingDelete = null
  })

  return { open }
}

export { initConfirmModalHandler }
