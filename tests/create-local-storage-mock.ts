/**
 * Create an in-memory `localStorage`, optionally throwing on every call
 */
export const createLocalStorageMock = ({ isThrowing = false }: { isThrowing?: boolean } = {}) => {
  const store = new Map<string, string>()

  const guard = () => {
    if (isThrowing) throw new Error('Storage unavailable')
  }

  return {
    store,
    getItem: (key: string) => {
      guard()
      return store.get(key) ?? null
    },
    setItem: (key: string, value: string) => {
      guard()
      store.set(key, value)
    },
    removeItem: (key: string) => {
      guard()
      store.delete(key)
    }
  }
}
