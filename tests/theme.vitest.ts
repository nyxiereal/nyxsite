import { describe, expect, test } from 'vitest'
import { readStoredTheme, storeTheme } from '../src/composables/useTheme'

describe('theme storage', () => {
  test('reads a stored light preference', () => {
    expect(readStoredTheme({
      getItem: () => 'light',
      setItem: () => undefined,
    })).toBe(true)
  })

  test('falls back to dark when storage access fails', () => {
    expect(readStoredTheme({
      getItem: () => { throw new DOMException('Blocked', 'SecurityError') },
      setItem: () => undefined,
    })).toBe(false)
  })

  test('does not throw when persistence is blocked', () => {
    expect(() => storeTheme(true, {
      getItem: () => null,
      setItem: () => { throw new DOMException('Blocked', 'SecurityError') },
    })).not.toThrow()
  })
})
