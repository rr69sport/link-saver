import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { applyTheme, getThemePreference, saveThemePreference } from '@/services/theme.service'
import { createLocalStorageMock } from './create-local-storage-mock'

let storage: ReturnType<typeof createLocalStorageMock>

beforeEach(() => {
  storage = createLocalStorageMock()
  vi.stubGlobal('localStorage', storage)
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('getThemePreference', () => {
  it('defaults to `system`', () => {
    expect(getThemePreference()).toBe('system')
  })

  it('returns the saved theme from the vanilla key', () => {
    storage.setItem('link-saver:theme', 'dark')

    expect(getThemePreference()).toBe('dark')
  })

  it('falls back to `system` for unknown values or unavailable storage', () => {
    storage.setItem('link-saver:theme', 'purple')
    expect(getThemePreference()).toBe('system')

    vi.stubGlobal('localStorage', createLocalStorageMock({ isThrowing: true }))
    expect(getThemePreference()).toBe('system')
  })
})

describe('saveThemePreference', () => {
  it('saves the theme and ignores storage errors', () => {
    saveThemePreference('light')
    expect(storage.store.get('link-saver:theme')).toBe('light')

    vi.stubGlobal('localStorage', createLocalStorageMock({ isThrowing: true }))
    expect(() => saveThemePreference('dark')).not.toThrow()
  })
})

describe('applyTheme', () => {
  it('sets `data-theme` on the root element, invalid values become `system`', () => {
    const documentElement = { dataset: {} as Record<string, string> }
    vi.stubGlobal('document', { documentElement })

    applyTheme('dark')
    expect(documentElement.dataset.theme).toBe('dark')

    applyTheme('nope')
    expect(documentElement.dataset.theme).toBe('system')
  })
})
