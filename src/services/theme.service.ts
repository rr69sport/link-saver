import { THEME_STORAGE_KEY } from '@/constants/storage-keys'
import type { ThemeType } from '@/types'

const VALID_THEMES: string[] = ['system', 'light', 'dark'] satisfies ThemeType[]

const isTheme = (value: string | null): value is ThemeType => value !== null && VALID_THEMES.includes(value)

/**
 * Get the saved theme, `system` by default
 */
export const getThemePreference = (): ThemeType => {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY)
    return isTheme(saved) ? saved : 'system'
  } catch {
    return 'system'
  }
}

/**
 * Save the theme preference
 */
export const saveThemePreference = (theme: ThemeType) => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Ignore storage errors
  }
}

/**
 * Apply the theme to the `data-theme` attribute of `<html>`, invalid values fall back to `system`
 */
export const applyTheme = (theme: string) => {
  document.documentElement.dataset.theme = isTheme(theme) ? theme : 'system'
}
