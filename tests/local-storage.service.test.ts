import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  addToLocalStorage,
  clearLocalStorage,
  getLocalStorageItems,
  removeFromLocalStorage,
  updateInLocalStorage
} from '@/services/local-storage.service'
import { createLocalStorageMock } from './create-local-storage-mock'

let storage: ReturnType<typeof createLocalStorageMock>

beforeEach(() => {
  storage = createLocalStorageMock()
  vi.stubGlobal('localStorage', storage)
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('getLocalStorageItems', () => {
  it('returns an empty array when nothing is saved', () => {
    expect(getLocalStorageItems()).toEqual([])
  })

  it('returns the links saved by the vanilla version, including those without `createdAt`', () => {
    const legacy = [{ id: '1', text: 'Old', link: 'https://old.com' }]
    storage.setItem('items', JSON.stringify(legacy))

    expect(getLocalStorageItems()).toEqual(legacy)
  })

  it('returns an empty array for invalid JSON or non-array values', () => {
    storage.setItem('items', '{broken')
    expect(getLocalStorageItems()).toEqual([])

    storage.setItem('items', JSON.stringify({ id: '1' }))
    expect(getLocalStorageItems()).toEqual([])
  })
})

describe('addToLocalStorage', () => {
  it('adds the link at the beginning and sets `createdAt` if missing', () => {
    vi.useFakeTimers()
    vi.setSystemTime(1000)

    addToLocalStorage({ id: '1', text: 'First', link: 'https://a.com' })
    addToLocalStorage({ id: '2', text: 'Second', link: 'https://b.com', createdAt: 5 })

    expect(getLocalStorageItems()).toEqual([
      { id: '2', text: 'Second', link: 'https://b.com', createdAt: 5 },
      { id: '1', text: 'First', link: 'https://a.com', createdAt: 1000 }
    ])
  })
})

describe('updateInLocalStorage', () => {
  it('updates text and link keeping `id` and `createdAt`', () => {
    addToLocalStorage({ id: '1', text: 'Old', link: 'https://old.com', createdAt: 10 })
    addToLocalStorage({ id: '2', text: 'Other', link: 'https://other.com', createdAt: 20 })

    updateInLocalStorage({ id: '1', text: 'New', link: 'https://new.com' })

    expect(getLocalStorageItems()).toEqual([
      { id: '2', text: 'Other', link: 'https://other.com', createdAt: 20 },
      { id: '1', text: 'New', link: 'https://new.com', createdAt: 10 }
    ])
  })
})

describe('removeFromLocalStorage', () => {
  it('removes only the link with the given id', () => {
    addToLocalStorage({ id: '1', text: 'A', link: 'https://a.com', createdAt: 1 })
    addToLocalStorage({ id: '2', text: 'B', link: 'https://b.com', createdAt: 2 })

    removeFromLocalStorage('1')

    expect(getLocalStorageItems().map((item) => item.id)).toEqual(['2'])
  })

  it('does not write when there are no links', () => {
    removeFromLocalStorage('1')

    expect(storage.store.has('items')).toBe(false)
  })
})

describe('clearLocalStorage', () => {
  it('removes the links but keeps the preferences', () => {
    addToLocalStorage({ id: '1', text: 'A', link: 'https://a.com' })
    storage.setItem('link-saver:theme', 'dark')
    storage.setItem('link-saver:sort', '{}')
    storage.setItem('link-saver:view', 'grid')

    clearLocalStorage()

    expect(storage.store.has('items')).toBe(false)
    expect([...storage.store.keys()].sort()).toEqual(['link-saver:sort', 'link-saver:theme', 'link-saver:view'])
  })
})
