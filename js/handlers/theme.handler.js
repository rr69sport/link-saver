/** @type {import('../types/types.js').ThemeType[]} */
const VALID_THEMES = ['system', 'light', 'dark']

const THEME_STORAGE_KEY = 'link-saver:theme'

/**
 * Get the saved theme, `system` by default
 *
 * @returns {import('../types/types.js').ThemeType}
 */
const getThemePreference = () => {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY)
    return VALID_THEMES.includes(saved) ? saved : 'system'
  } catch {
    return 'system'
  }
}

/**
 * Save the theme preference
 *
 * @param {import('../types/types.js').ThemeType} theme
 */
const saveThemePreference = (theme) => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Ignore storage errors in restricted environments
  }
}

/**
 * Apply the theme to the `data-theme` attribute of `<html>`
 *
 * @param {string} theme Invalid values fall back to `system`
 */
const applyTheme = (theme) => {
  const normalized = VALID_THEMES.includes(theme) ? theme : 'system'
  document.documentElement.dataset.theme = normalized
}

/**
 * Mark as active the button of the current theme
 *
 * @param {HTMLElement | null} container
 * @param {import('../types/types.js').ThemeType} activeTheme
 */
const updateThemeButtons = (container, activeTheme) => {
  if (!container) return

  const buttons = container.querySelectorAll('[data-theme-option]')
  buttons.forEach((button) => {
    const isActive = button.dataset.themeOption === activeTheme
    button.classList.toggle('theme-switcher__btn--active', isActive)
    button.setAttribute('aria-pressed', String(isActive))
  })
}

/**
 * Apply the saved theme and listen to theme changes
 *
 * @param {HTMLElement | null} container Theme switcher element
 */
const initThemeHandler = (container) => {
  let currentTheme = getThemePreference()
  applyTheme(currentTheme)
  updateThemeButtons(container, currentTheme)

  if (container) {
    container.addEventListener('click', (e) => {
      const button = e.target.closest('[data-theme-option]')
      if (!button) return

      const selectedTheme = /** @type {import('../types/types.js').ThemeType} */ (button.dataset.themeOption)
      if (!VALID_THEMES.includes(selectedTheme) || selectedTheme === currentTheme) return

      currentTheme = selectedTheme
      saveThemePreference(currentTheme)
      applyTheme(currentTheme)
      updateThemeButtons(container, currentTheme)
    })
  }

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  mediaQuery.addEventListener('change', () => {
    if (getThemePreference() === 'system') {
      applyTheme('system')
    }
  })
}

export { THEME_STORAGE_KEY, getThemePreference, applyTheme, initThemeHandler }
