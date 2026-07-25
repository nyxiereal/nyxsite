import { ref, watch } from 'vue'

const themeKey = 'nyx-theme'

type ThemeStorage = Pick<Storage, 'getItem' | 'setItem'>

export function readStoredTheme(storage?: ThemeStorage) {
  try {
    return (storage ?? window.localStorage).getItem(themeKey) === 'light'
  } catch {
    return false
  }
}

export function storeTheme(isLight: boolean, storage?: ThemeStorage) {
  try {
    (storage ?? window.localStorage).setItem(themeKey, isLight ? 'light' : 'dark')
  } catch {
    // The selected theme still applies for this visit when storage is unavailable.
  }
}

export function useTheme() {
  const light = ref(readStoredTheme())

  watch(light, (isLight) => {
    const theme = isLight ? 'light' : 'dark'
    storeTheme(isLight)
    document.documentElement.dataset.theme = theme
    document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute(
      'content',
      isLight ? '#f0eadc' : '#11100f',
    )
  }, { immediate: true })

  return light
}
