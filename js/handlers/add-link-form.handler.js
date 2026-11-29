import { nanoid as generateId } from 'https://cdn.jsdelivr.net/npm/nanoid/nanoid.js'

import { addToLocalStorage } from '../services/localstorage.service.js'
import { validateUrl } from '../utils/validate_url.js'

/**
 * Handle the form that saves a new link
 *
 * @param {{
 *   form: HTMLFormElement,
 *   linkInput: HTMLInputElement,
 *   errorMessage: HTMLElement,
 *   onAdd: () => void
 * }} options
 */
const initAddLinkFormHandler = ({ form, linkInput, errorMessage, onAdd }) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault()

    const formData = new FormData(form)

    /** @type {import('../types/types.js').LinkItemType} */
    const data = {
      id: generateId(),
      text: String(formData.get('title') ?? '').trim(),
      link: String(formData.get('link') ?? '').trim(),
      createdAt: Date.now()
    }

    if (data.text !== '' && validateUrl(data.link)) {
      addToLocalStorage(data)
      onAdd()
      form.reset()
    } else {
      errorMessage.classList.add('error-message--visible')
      form.link.disabled = true

      setTimeout(() => {
        errorMessage.classList.remove('error-message--visible')
        linkInput.disabled = false
      }, 2000)
    }
  })
}

export { initAddLinkFormHandler }
