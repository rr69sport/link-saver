import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  loadSortPreference,
  loadViewPreference,
  saveSortPreference,
  saveViewPreference
} from '@/services/preferences.service'
import { createLocalStorageMock } from './create-local-storage-mock'

let storage: ReturnType<typeof createLocalStorageMock>

beforeEach(() => {
  storage = createLocalStorageMock()
  vi.stubGlobal('localStorage', storage)
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('sort preference', () => {
  it('defaults to newest first without alphabetical order', () => {
    expect(loadSortPreference()).toEqual({ dateOrder: 'desc', alphaOrder: 'none' })
  })

  it('round-trips a saved preference using the vanilla key', () => {
    saveSortPreference({ dateOrder: 'asc', alphaOrder: 'desc' })

    expect(JSON.parse(storage.store.get('link-saver:sort') as string)).toEqual({
      dateOrder: 'asc',
      alphaOrder: 'desc'
    })
    expect(loadSortPreference()).toEqual({ dateOrder: 'asc', alphaOrder: 'desc' })
  })

  it('sanitizes unexpected values', () => {
    storage.setItem('link-saver:sort', JSON.stringify({ dateOrder: 'x', alphaOrder: 'y' }))

    expect(loadSortPreference()).toEqual({ dateOrder: 'desc', alphaOrder: 'none' })
  })

  it('falls back to the default for invalid JSON', () => {
    storage.setItem('link-saver:sort', '{broken')

    expect(loadSortPreference()).toEqual({ dateOrder: 'desc', alphaOrder: 'none' })
  })

  it('does not throw when storage is unavailable', () => {
    vi.stubGlobal('localStorage', createLocalStorageMock({ isThrowing: true }))

    expect(loadSortPreference()).toEqual({ dateOrder: 'desc', alphaOrder: 'none' })
    expect(() => saveSortPreference({ dateOrder: 'asc', alphaOrder: 'none' })).not.toThrow()
  })
})

describe('view preference', () => {
  it('defaults to `list`', () => {
    expect(loadViewPreference()).toBe('list')
  })

  it('round-trips `grid` using the vanilla key', () => {
    saveViewPreference('grid')

    expect(storage.store.get('link-saver:view')).toBe('grid')
    expect(loadViewPreference()).toBe('grid')
  })

  it('falls back to `list` for unknown values', () => {
    storage.setItem('link-saver:view', 'cards')

    expect(loadViewPreference()).toBe('list')
  })

  it('does not throw when storage is unavailable', () => {
    vi.stubGlobal('localStorage', createLocalStorageMock({ isThrowing: true }))

    expect(loadViewPreference()).toBe('list')
    expect(() => saveViewPreference('grid')).not.toThrow()
  })
})
